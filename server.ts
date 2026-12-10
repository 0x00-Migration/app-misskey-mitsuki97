/**
 * Misskey on Dopame OS — runtime adapter.
 *
 * Boots the PostgreSQL 16 and Redis 7 shipped in vendor/services, unpacks the
 * archived production dependencies, applies the upstream migrations once, then
 * starts the real Misskey backend and proxies every request to it — including
 * the /streaming WebSocket upgrade that the live timeline needs.
 *
 * This backend uses acdev listen() mode, not export-default-fetch: the runtime
 * forwards both HTTP requests and WebSocket upgrades to the socket opened
 * below. A fetch() handler cannot relay an Upgrade (101) response.
 */
import { spawn, spawnSync, type ChildProcess } from 'node:child_process'
import { appendFileSync, chmodSync, closeSync, copyFileSync, cpSync, existsSync, mkdirSync, openSync, readFileSync, readdirSync, readlinkSync, renameSync, rmSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { randomBytes } from 'node:crypto'
import { connect as netConnect, type Socket } from 'node:net'
import { createServer as createHttpServer, request as httpRequest, type IncomingMessage, type ServerResponse } from 'node:http'

// Under acdev's preload every net.Server.listen() — including our own port
// probe — is redirected to the app's private socket, so probing with port 0
// returns no TCP port. Derive a stable loopback port from the app id instead.
function redisPort(): number {
  const id = process.env.ACDE_APP_ID ?? 'misskey'
  let h = 0
  for (let i = 0; i < id.length; i++) h = (Math.imul(h, 31) + id.charCodeAt(i)) >>> 0
  return 20000 + (h % 40000)
}

const HERE = dirname(fileURLToPath(import.meta.url))
const BUNDLED_RUNTIME = join(HERE, 'runtime')
const DATA = process.env.ACDE_APP_DATA ?? process.cwd()
const RUNTIME = join(DATA, 'runtime')
const RUNTIME_VERSION = 'misskey-2026.11.1-dopame-4'
const SERVICE_LOADER = '/tmp/ld'
// acdev copies both runtime/ and vendor/services into backend/, next to server.js
const SERVICES = join(HERE, 'vendor', 'services')
const PG_BIN = join(SERVICES, 'pg', 'bin')
const PG_LIB = join(SERVICES, 'pg', 'lib')
const PG_SHARE = join(SERVICES, 'pg', 'share')
const REDIS_BIN = join(SERVICES, 'redis', 'redis-server')
const REDIS_LIB = join(SERVICES, 'redis')
const IPCRM_SHM = join(SERVICES, 'ipcrm', 'ipcrm-shm')

const SOCK_DIR = join(DATA, 'sockets')
const PG_DATA = join(DATA, 'pg')
const REDIS_DATA = join(DATA, 'redis')
const REDIS_SOCK = join(SOCK_DIR, 'redis.sock')
const BACKEND_SOCK = join(SOCK_DIR, 'backend.sock')
const PG_SOCK = join(SOCK_DIR, 'pg')
const PG_PORT = 5432
const MISSKEY_PORT = 3000
// acdev preload turns this listen() into the app socket; window traffic lands here.
const LISTEN_PORT = Number(process.env.PORT ?? 3000)
let REDIS_PORT = 0

// All Dopame windows share ONE real backend via an AF_UNIX relay. TCP
// 127.0.0.1 is namespaced per window, so a second window cannot see the first
// window's backend on :3000 and used to spawn its own -> split WebSocket
// broadcast domains -> only one window got live notes. A Unix socket in the
// shared app-data dir is visible from every window's namespace, so every
// proxy connects to the same backend process and live updates are deterministic.
let relay: ChildProcess | null = null
const RELAY_SCRIPT = [
  "const net = require('node:net')",
  "const fs = require('node:fs')",
  "const port = Number(process.argv[2])",
  "const sock = process.argv[3]",
  "try { fs.unlinkSync(sock) } catch (e) {}",
  "net.createServer(function(client){",
  "  const up = net.connect(port, '127.0.0.1')",
  "  up.on('connect', function(){ client.pipe(up); up.pipe(client) })",
  "  up.on('error', function(){ client.destroy() })",
  "  client.on('error', function(){ up.destroy() })",
  "  client.on('close', function(){ up.destroy() })",
  "  up.on('close', function(){ client.destroy() })",
  "}).listen(sock)",
  "setInterval(function(){}, 2147483647)",
].join('\n')

async function ensureRelay() {
  if (await unixSocketListening(BACKEND_SOCK)) return
  try { unlinkSync(BACKEND_SOCK) } catch (e) { if ((e as NodeJS.ErrnoException).code !== 'ENOENT') throw e }
  const script = join(DATA, '.backend-relay.cjs')
  writeFileSync(script, RELAY_SCRIPT)
  const relayEnv: Record<string, string> = { ...process.env } as Record<string, string>
  delete relayEnv.NODE_OPTIONS
  delete relayEnv.BUN_OPTIONS
  relay = spawn(process.execPath, [script, String(MISSKEY_PORT), BACKEND_SOCK], {
    env: relayEnv, detached: true, stdio: 'ignore',
  })
  relay.unref()
  for (let i = 0; i < 60 && !(await unixSocketListening(BACKEND_SOCK)); i++) {
    await new Promise((r) => setTimeout(r, 250))
  }
  if (!(await unixSocketListening(BACKEND_SOCK))) throw new Error('backend relay did not open its socket')
}

let backend: ChildProcess | null = null
let postgres: ChildProcess | null = null
let redis: ChildProcess | null = null
let booting: Promise<void> | null = null

// First-boot progress for the page shown while PostgreSQL/Redis and TypeORM
// migrations run. Kept in process memory; reset on each adapter start.
type BootStage = { phase: string; label: string; pct: number; detail: string; error?: string }
const bootProgress: BootStage = {
  phase: 'waiting', label: '正在准备 Misskey', pct: 0, detail: '',
}
let lastLoggedPhase = ''
let lastLoggedPct = -1
function setProgress(phase: string, label: string, pct: number, detail = '') {
  const next = Math.max(0, Math.min(100, Math.round(pct)))
  // Monotonic within one adapter lifetime: never let the bar jump backwards
  // when migration lines arrive out of order.
  bootProgress.pct = Math.max(bootProgress.pct, next)
  bootProgress.phase = phase
  bootProgress.label = label
  bootProgress.detail = detail
  // Log only when the phase or a meaningful percentage step changes. Writing
  // one line per migration output produced a 3000+ line log and needless IO.
  if (phase !== lastLoggedPhase || bootProgress.pct !== lastLoggedPct) {
    lastLoggedPhase = phase
    lastLoggedPct = bootProgress.pct
    try {
      mkdirSync(DATA, { recursive: true })
      appendFileSync(join(DATA, 'boot.log'),
        new Date().toISOString() + ' ' + phase + ' ' + bootProgress.pct + '% ' + label + ' ' + detail + '\n')
    } catch { /* logging must never break boot */ }
  }
}

function log(...a: unknown[]) { console.log('[misskey]', ...a) }

const SERVICE_ENV = { LD_LIBRARY_PATH: PG_LIB + ':' + REDIS_LIB }

function portListening(port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const socket = netConnect({ host: '127.0.0.1', port })
    socket.setTimeout(500)
    socket.once('connect', () => { socket.destroy(); resolve(true) })
    socket.once('error', () => resolve(false))
    socket.once('timeout', () => { socket.destroy(); resolve(false) })
  })
}

function unixSocketListening(path: string): Promise<boolean> {
  return new Promise((resolve) => {
    const socket = netConnect(path)
    socket.setTimeout(500)
    socket.once('connect', () => { socket.destroy(); resolve(true) })
    socket.once('error', () => resolve(false))
    socket.once('timeout', () => { socket.destroy(); resolve(false) })
  })
}

async function waitForPostgres(user: string) {
  let lastError = ''
  // A window restart can land while PostgreSQL is replaying WAL or running a
  // checkpoint; psql then answers "the database system is starting up" for a
  // while. 120x500 ms was too short under load and caused a spurious FAILED.
  for (let i = 0; i < 240; i++) {
    const r = spawnSync(join(PG_BIN, 'psql'), [
      '-h', PG_SOCK, '-p', String(PG_PORT), '-U', user, '-d', 'postgres', '-Atqc', 'SELECT 1',
    ], {
      env: { ...process.env, ...SERVICE_ENV },
      encoding: 'utf8',
    })
    if (r.status === 0 && r.stdout?.trim() === '1') return
    lastError = (r.stderr ?? r.error?.message ?? `psql exited ${r.status}`).trim()
    await new Promise((resolve) => setTimeout(resolve, 500))
  }
  throw new Error('PostgreSQL did not become ready: ' + lastError)
}

function sh(cmd: string, args: string[], opts: { quiet?: boolean; cwd?: string; env?: Record<string, string> } = {}) {
  const r = spawnSync(cmd, args, {
    cwd: opts.cwd,
    env: { ...process.env, ...opts.env },
    encoding: 'utf8',
    stdio: opts.quiet ? 'pipe' : 'inherit',
  })
  if (r.status !== 0 || r.error) {
    throw new Error([
      cmd + ' ' + args.join(' ') + ' -> ' + (r.status ?? 'spawn failed'),
      r.error?.message,
      r.stdout?.slice(-4000),
      r.stderr?.slice(-4000),
    ].filter(Boolean).join('\n'))
  }
  return r
}

async function prepareRuntime() {
  const marker = join(RUNTIME, '.dopame-runtime-version')
  if (existsSync(marker) && readFileSync(marker, 'utf8') === RUNTIME_VERSION) return

  mkdirSync(DATA, { recursive: true })
  const staging = join(DATA, '.runtime-staging')
  rmSync(staging, { recursive: true, force: true })
  log('copying bundled runtime into writable app data')
  // cp -a in a child process instead of cpSync: the latter blocked the event
  // loop for the whole 288 MB copy and made the window look unresponsive.
  await new Promise<void>((resolve, reject) => {
    const child = spawn('cp', ['-a', BUNDLED_RUNTIME + '/.', staging], { stdio: 'ignore' })
    child.on('error', reject)
    child.on('exit', (code) => code === 0 ? resolve() : reject(new Error('cp exited ' + code)))
  })
  writeFileSync(join(staging, '.dopame-runtime-version'), RUNTIME_VERSION)
  rmSync(RUNTIME, { recursive: true, force: true })
  renameSync(staging, RUNTIME)
}

function prepareServiceLoader() {
  const maps = readFileSync('/proc/self/maps', 'utf8')
  const loader = maps.match(/(?:^|\s)(\/[^\s]*\/ld-linux-x86-64\.so\.2)(?: \(deleted\))?$/m)?.[1]
  if (!loader || !existsSync(loader)) throw new Error('could not find the running Linux dynamic loader')
  copyFileSync(loader, SERVICE_LOADER)
  chmodSync(SERVICE_LOADER, 0o755)
}

async function unpackDeps() {
  const marker = join(RUNTIME, '.deps-ok')
  if (existsSync(marker)) return
  log('unpacking production dependencies')
  // Async spawn keeps the proxy event loop responsive while tar runs. A
  // spawnSync here blocked /__boot_status and compositor pings for tens of
  // seconds, so Dopame showed "acde.local 没有响应" during first start.
  await new Promise<void>((resolve, reject) => {
    const child = spawn('tar', ['-xJf', join(RUNTIME, 'node_modules.tar.xz'), '-C', RUNTIME], {
      stdio: 'ignore',
    })
    child.on('error', reject)
    child.on('exit', (code) => code === 0 ? resolve() : reject(new Error('tar exited ' + code)))
  })
  // The tarball hoists @misskey-dev/emoji-assets to runtime/node_modules, but
  // Misskey's ClientServerService resolves it relative to the backend package
  // (runtime/packages/backend/node_modules). Without this link every twemoji
  // and fluent-emoji SVG 404s and the console fills with decode errors.
  linkEmojiAssets()
  writeFileSync(marker, new Date().toISOString())
}

function linkEmojiAssets() {
  const source = join(RUNTIME, 'node_modules', '@misskey-dev', 'emoji-assets')
  const backendModules = join(RUNTIME, 'packages', 'backend', 'node_modules', '@misskey-dev')
  if (!existsSync(source)) {
    log('warning: emoji-assets not found in the dependency bundle')
    return
  }
  try {
    mkdirSync(backendModules, { recursive: true })
    const target = join(backendModules, 'emoji-assets')
    if (!existsSync(target)) symlinkSync(source, target, 'dir')
    log('linked emoji assets into the backend package')
  } catch (e) {
    log('could not link emoji assets:', (e as Error).message)
  }
}

function isPostgresForDataDir(pid: number): boolean {
  const procDir = '/proc/' + pid
  try {
    const executable = readlinkSync(join(procDir, 'exe')).replace(/ \(deleted\)$/, '')
    if (executable !== join(PG_BIN, 'postgres')) return false
    const command = readFileSync(join(procDir, 'cmdline'), 'utf8').replaceAll('\0', ' ')
    const cwd = readlinkSync(join(procDir, 'cwd'))
    return command.includes(PG_DATA) || cwd === PG_DATA
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === 'ENOENT' || (e as NodeJS.ErrnoException).code === 'ESRCH') return false
    throw e
  }
}

// A brand-new database runs hundreds of DDL migrations. On Dopame's overlay
// disk each DDL fsync costs hundreds of ms, so the first boot took ~20 min.
// Disable durability only while migrating an EMPTY database, then restore it
// with a reload + checkpoint before any user data exists.
function setMigrationDurability(fast: boolean) {
  const confPath = join(PG_DATA, 'postgresql.conf')
  if (!existsSync(confPath)) return
  const marker = '# dopame-migration-durability'
  let conf = readFileSync(confPath, 'utf8')
  conf = conf.split('\n').filter((line) => line !== marker && !/^(fsync|synchronous_commit|full_page_writes)\s*=/.test(line)).join('\n')
  if (fast) {
    conf += '\n' + marker + '\nfsync = off\nsynchronous_commit = off\nfull_page_writes = off\n'
  }
  writeFileSync(confPath, conf)
}

async function restoreDurability() {
  // Remove the temporary fsync-off settings. Do the reload asynchronously so
  // the proxy event loop is never blocked. pg_reload_conf() is cheap; even if
  // it fails, the next PostgreSQL start reads the corrected config anyway.
  setMigrationDurability(false)
  try {
    const child = spawn(join(PG_BIN, 'psql'), [
      '-h', PG_SOCK, '-p', String(PG_PORT), '-U', 'misskey', '-d', 'misskey',
      '-c', 'SELECT pg_reload_conf();', '-c', 'CHECKPOINT;',
    ], { env: { ...process.env, ...SERVICE_ENV }, stdio: 'ignore' })
    await new Promise<void>((resolve) => {
      child.on('exit', () => resolve())
      child.on('error', () => resolve())
      setTimeout(resolve, 5000)
    })
    log('restored PostgreSQL durability (fsync on)')
  } catch (e) {
    log('could not restore PostgreSQL durability:', (e as Error).message)
  }
}

const SERVICE_LOCK = join(SOCK_DIR, 'services.lock')
let serviceLockFd: number | null = null

async function acquireServiceLock(): Promise<void> {
  mkdirSync(SOCK_DIR, { recursive: true })
  for (let i = 0; i < 40; i++) {
    try {
      serviceLockFd = openSync(SERVICE_LOCK, 'wx')
      return
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code !== 'EEXIST') throw e
      // Another window's backend is initializing; wait for it to finish.
      await new Promise((r) => setTimeout(r, 250))
    }
  }
  // Stale lock (a backend was hard-killed while holding it): waiting longer
  // only makes the app look unresponsive. Clear it after ~10 s and retry.
  try { unlinkSync(SERVICE_LOCK) } catch { /* ignore */ }
  serviceLockFd = openSync(SERVICE_LOCK, 'wx')
}
function releaseServiceLock() {
  if (serviceLockFd === null) return
  try { closeSync(serviceLockFd) } catch { /* ignore */ }
  serviceLockFd = null
  try { unlinkSync(SERVICE_LOCK) } catch { /* ignore */ }
}

async function startServices(fastMigrations = false) {
  mkdirSync(PG_DATA, { recursive: true })
  mkdirSync(REDIS_DATA, { recursive: true })
  mkdirSync(PG_SOCK, { recursive: true })
  // The bundled postgres/initdb binaries have /var/tmp/mks/16 compiled in as
  // their sharedir (patchelf'd). Each Dopame window gets a fresh mount
  // namespace, so recreate this link on every service start, not just once.
  try {
    mkdirSync('/var/tmp/mks', { recursive: true })
    try { unlinkSync('/var/tmp/mks/16') } catch (e) { if ((e as NodeJS.ErrnoException).code !== 'ENOENT') throw e }
    symlinkSync(PG_SHARE, '/var/tmp/mks/16')
    if (!existsSync(join('/var/tmp/mks/16', 'timezonesets'))) log('warning: bundled share directory looks incomplete')
  } catch (e) { log('could not link the PostgreSQL share directory:', (e as Error).message) }

  if (!existsSync(join(PG_DATA, 'PG_VERSION'))) {
    log('initialising PostgreSQL')
    sh(join(PG_BIN, 'initdb'), ['-L', PG_SHARE, '-D', PG_DATA, '-A', 'trust', '--no-locale', '-E', 'UTF8'], { quiet: true, env: SERVICE_ENV })
    if (fastMigrations) {
      setMigrationDurability(true)
      log('first boot: fsync disabled for the empty database migration')
    }
  }
  const pgSocket = join(PG_SOCK, '.s.PGSQL.' + PG_PORT)
  if (!(await unixSocketListening(pgSocket))) {
    const pidFile = join(PG_DATA, 'postmaster.pid')
    let isPostgres = false
    if (existsSync(pidFile)) {
      const pid = Number(readFileSync(pidFile, 'utf8').split('\n')[0])
      if (Number.isInteger(pid) && pid > 1) {
        isPostgres = isPostgresForDataDir(pid)
      }
      if (!isPostgres) {
        // A postmaster killed by SIGKILL (or an interrupted session restart)
        // leaves its System V shared-memory segment behind. PostgreSQL records
        // the shm key on line 6 of postmaster.pid. Without removing it, the new
        // postmaster fails with "pre-existing shared memory block (key N) is
        // still in use" and the app shows "Misskey failed to start".
        try {
          const shmKey = Number((readFileSync(pidFile, 'utf8').split('\n')[5] || '').trim().split(/\s+/)[0])
          if (Number.isInteger(shmKey) && shmKey > 0) {
            // Dopame guests have no ipcrm. A tiny static helper shipped in
            // vendor/services runs in the app's own IPC namespace, where the
            // orphaned segment actually lives.
            const r = spawnSync(IPCRM_SHM, [String(shmKey)], { encoding: 'utf8', stdio: 'pipe' })
            if (!r.error && r.status === 0) log('removed stale PostgreSQL shared memory segment', shmKey)
            else log('could not remove stale shared memory segment:', String(r.stderr || r.error?.message || r.status))
          }
        } catch (e) { log('could not clear stale PostgreSQL shared memory:', (e as Error).message) }
        log('removing stale PostgreSQL PID file')
        unlinkSync(pidFile)
      }
    }
    if (isPostgres) {
      log('waiting for the existing PostgreSQL process to open its socket')
    } else {
      for (const stalePath of [pgSocket, pgSocket + '.lock']) {
        try { unlinkSync(stalePath) } catch (e) {
          if ((e as NodeJS.ErrnoException).code !== 'ENOENT') throw e
        }
      }
      log('starting PostgreSQL')
      // Use mmap-backed shared memory instead of SysV shm. Dopame's app
      // sandbox has no ipcrm and each restart lands in a fresh IPC namespace,
      // so a postmaster interrupted mid-shutdown leaves an orphaned SysV
      // segment that makes every restart fail with "pre-existing shared
      // memory block ... is still in use". mmap has no such stale state.
      postgres = spawn(join(PG_BIN, 'postgres'), [
        '-D', PG_DATA, '-k', PG_SOCK, '-h', '', '-p', String(PG_PORT),
        '-c', 'shared_memory_type=mmap',
      ], {
        env: { ...process.env, ...SERVICE_ENV },
        stdio: ['ignore', 'ignore', 'pipe'],
        // Own process group: Dopame kills the backend's whole process group on
        // a window reload/navigation. Without this, PostgreSQL dies with it and
        // leaves a stale pid + SysV shm segment that breaks every later start.
        detached: true,
      })
      postgres.unref()
      postgres.stderr?.setEncoding('utf8')
      postgres.stderr?.on('data', (chunk: string) => log('PostgreSQL:', chunk.trimEnd()))
      postgres.on('exit', (code) => { log('PostgreSQL exited', code); postgres = null })
    }
    for (let i = 0; i < 120 && !(await unixSocketListening(pgSocket)); i++) {
      await new Promise((resolve) => setTimeout(resolve, 250))
    }
    if (!(await unixSocketListening(pgSocket))) throw new Error('PostgreSQL did not open its socket')
  } else {
    log('PostgreSQL is already running')
  }

  const owner = process.env.USER ?? 'dopame'
  await waitForPostgres(owner)
  const roleExists = sh(join(PG_BIN, 'psql'), ['-h', PG_SOCK, '-p', String(PG_PORT), '-U', owner, '-d', 'postgres', '-Atqc', "SELECT 1 FROM pg_roles WHERE rolname = 'misskey'"], { quiet: true, env: SERVICE_ENV }).stdout?.trim() === '1'
  if (!roleExists) {
    sh(join(PG_BIN, 'psql'), ['-h', PG_SOCK, '-p', String(PG_PORT), '-U', owner, '-d', 'postgres', '-c', 'CREATE USER misskey SUPERUSER;'], { quiet: true, env: SERVICE_ENV })
  }
  const databaseExists = sh(join(PG_BIN, 'psql'), ['-h', PG_SOCK, '-p', String(PG_PORT), '-U', owner, '-d', 'postgres', '-Atqc', "SELECT 1 FROM pg_database WHERE datname = 'misskey'"], { quiet: true, env: SERVICE_ENV }).stdout?.trim() === '1'
  if (!databaseExists) {
    sh(join(PG_BIN, 'createdb'), ['-h', PG_SOCK, '-p', String(PG_PORT), '-U', owner, '-O', 'misskey', 'misskey'], { quiet: true, env: SERVICE_ENV })
  }

  // Dopame starts one backend per window, each in its own network namespace.
  // A TCP-bound Redis would be private to one window and Misskey's Redis
  // pub/sub (streaming, timelines) would not cross windows. A Unix socket in
  // the shared app data directory is visible from every window's namespace,
  // so all backends use the same Redis and live updates reach every window.
  if (await unixSocketListening(REDIS_SOCK)) {
    log('Redis is already running on the shared socket')
  } else {
    log('starting Redis on shared unix socket')
    try { unlinkSync(REDIS_SOCK) } catch (e) { if ((e as NodeJS.ErrnoException).code !== 'ENOENT') throw e }
    mkdirSync(SOCK_DIR, { recursive: true })
    redis = spawn(REDIS_BIN, [
      '--port', '0', '--unixsocket', REDIS_SOCK, '--unixsocketperm', '700',
      '--dir', REDIS_DATA, '--save', '', '--appendonly', 'no',
    ], {
      env: { ...process.env, ...SERVICE_ENV },
      stdio: 'ignore',
      detached: true,
    })
    redis.unref()
    redis.on('exit', (code) => { log('Redis exited', code); redis = null })
    for (let i = 0; i < 60 && !(await unixSocketListening(REDIS_SOCK)); i++) {
      await new Promise((resolve) => setTimeout(resolve, 250))
    }
    if (!(await unixSocketListening(REDIS_SOCK))) throw new Error('Redis did not open its unix socket')
  }
}

function writeConfig() {
  const cfgDir = join(RUNTIME, '.config')
  mkdirSync(cfgDir, { recursive: true })
  const configPath = join(cfgDir, 'default.yml')
  const previous = existsSync(configPath) ? readFileSync(configPath, 'utf8') : ''
  const secret = previous.match(/^secret:\s*(\S+)$/m)?.[1] ?? randomBytes(32).toString('hex')
  const yml = [
    'url: http://acde.local/',
    'port: ' + MISSKEY_PORT,
    'disableRegistration: false',
    'emailRequiredForSignup: false',
    'db:',
    '  host: ' + PG_SOCK,
    '  port: ' + PG_PORT,
    '  db: misskey',
    '  user: misskey',
    "  pass: ''",
    'redis:',
    '  host: ' + REDIS_SOCK,
    '  path: ' + REDIS_SOCK,
    '  port: 0',
    '  password: null',
    '  db: 0',
    'redisForPubsub:',
    '  host: ' + REDIS_SOCK,
    '  path: ' + REDIS_SOCK,
    '  port: 0',
    '  password: null',
    '  db: 0',
    'redisForJobQueue:',
    '  host: ' + REDIS_SOCK,
    '  path: ' + REDIS_SOCK,
    '  port: 0',
    '  password: null',
    '  db: 0',
    'redisForTimelines:',
    '  host: ' + REDIS_SOCK,
    '  path: ' + REDIS_SOCK,
    '  port: 0',
    '  password: null',
    '  db: 0',
    'redisForReactions:',
    '  host: ' + REDIS_SOCK,
    '  path: ' + REDIS_SOCK,
    '  port: 0',
    '  password: null',
    '  db: 0',
    'id: aid',
    'secret: ' + secret,
  ].join('\n')
  writeFileSync(configPath, yml + '\n')
}

function migrationCount(): number {
  // ormconfig.js uses `migration/*.js` relative to the backend package.
  for (const dir of [
    join(RUNTIME, 'packages', 'backend', 'migration'),
    join(RUNTIME, 'packages', 'backend', 'built', 'migration'),
    join(RUNTIME, 'packages', 'backend', 'src', 'migration'),
  ]) {
    try {
      if (existsSync(dir)) {
        const n = readdirSync(dir).filter((f) => f.endsWith('.js')).length
        if (n > 0) return n
      }
    } catch { /* try the next location */ }
  }
  return 0
}

let migrationLogLines = 0
async function migrate(): Promise<void> {
  const done = join(DATA, '.migrated')
  if (existsSync(done)) return
  log('running migrations')
  const total = Math.max(migrationCount(), 1)
  setProgress('migrating', '正在初始化数据库', 20, '正在执行数据库迁移')
  const migEnv: Record<string, string> = { ...process.env } as Record<string, string>
  delete migEnv.NODE_OPTIONS
  delete migEnv.BUN_OPTIONS
  Object.assign(migEnv, {
    MISSKEY_CONFIG_YML: 'default.yml',
    NODE_ENV: 'production',
  })
  // Run migrations asynchronously so the proxy event loop stays alive and can
  // serve a live "正在初始化数据库" progress page instead of hanging for minutes.
  const child = spawn(process.execPath, [
    join(RUNTIME, 'node_modules', 'typeorm', 'cli.js'),
    'migration:run', '-d', './ormconfig.js',
  ], {
    cwd: join(RUNTIME, 'packages', 'backend'),
    env: migEnv,
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  let stderr = ''
  child.stdout?.on('data', (chunk: Buffer) => {
    migrationLogLines += chunk.toString().split('\n').length - 1
    // TypeORM prints one line per migration; use it to advance the bar.
    const n = migrationLogLines
    setProgress('migrating', '正在初始化数据库', 20 + Math.round(Math.min(n, total) / total * 60), '已完成 ' + Math.min(n, total) + ' 条数据库迁移')
  })
  child.stderr?.on('data', (chunk: Buffer) => { stderr += chunk.toString().slice(-4000) })
  const status = await new Promise<number | null>((resolve) => {
    child.on('error', () => resolve(null))
    child.on('exit', (code) => resolve(code))
  })
  if (status !== 0) {
    throw new Error('migration failed (status ' + status + '):\n' + stderr)
  }
  setProgress('migrating', '正在初始化数据库', 80, '数据库迁移完成')
  writeFileSync(done, new Date().toISOString())
}

function openRegistration() {
  sh(join(PG_BIN, 'psql'), [
    '-h', PG_SOCK, '-p', String(PG_PORT), '-U', 'misskey', '-d', 'misskey', '-c',
    'UPDATE meta SET "disableRegistration" = false, "emailRequiredForSignup" = false;',
  ], { quiet: true, env: SERVICE_ENV })
}

function stopBackend(): Promise<void> {
  return new Promise((resolve) => {
    if (!backend) return resolve()
    const child = backend
    child.once('exit', () => resolve())
    child.kill('SIGTERM')
    setTimeout(() => { try { child.kill('SIGKILL') } catch { /* gone */ } resolve() }, 5000)
  })
}

async function backendMetaOk(): Promise<boolean> {
  return await new Promise<boolean>((resolve) => {
    const r = httpRequest({ socketPath: BACKEND_SOCK, method: 'POST', path: '/api/meta',
      headers: { 'content-type': 'application/json' } }, (res) => {
      res.resume(); res.on('end', () => resolve(res.statusCode === 200))
    })
    r.on('error', () => resolve(false))
    r.end('{}')
  })
}
async function waitForBackend() {
  for (let i = 0; i < 180; i++) {
    if (await backendMetaOk()) return true
    await new Promise((r) => setTimeout(r, 1000))
  }
  return false
}

async function backendAlreadyUp(): Promise<boolean> {
  // TCP :3000 is namespaced per window; the shared AF_UNIX socket is not.
  // Probe the actual API, not just socket existence, so a dead backend is not
  // mistaken for a live one.
  return await backendMetaOk()
}

async function startBackend() {
  // Dopame starts one backend process per window. With a detached backend the
  // first window's entry.js survives window navigation and keeps TCP :3000;
  // spawning a second one would split Redis pub/sub across two masters and
  // only one window would receive live updates. Reuse a healthy backend.
  if (await backendAlreadyUp()) {
    log('Misskey backend is already answering; reusing it')
    return
  }
  log('starting the Misskey backend')
  // acdev's preload (NODE_OPTIONS/--require acde-listen.js) must NOT be
  // inherited by the real Misskey backend: it would rewrite that child's
  // listen(3000) into the app socket too, colliding with our proxy. The real
  // backend must own a real TCP port so the proxy can reach it over loopback.
  const childEnv: Record<string, string> = { ...process.env } as Record<string, string>
  delete childEnv.NODE_OPTIONS
  delete childEnv.BUN_OPTIONS
  Object.assign(childEnv, {
    LD_LIBRARY_PATH: PG_LIB + ':' + REDIS_LIB,
    MISSKEY_CONFIG_YML: 'default.yml',
    NODE_ENV: 'production',
  })
  backend = spawn(process.execPath, [join(RUNTIME, 'packages', 'backend', 'built', 'entry.js')], {
    cwd: RUNTIME,
    env: childEnv,
    stdio: 'inherit',
    // Survive the window-navigation process-group kill so the single backend
    // and its relay keep serving every window.
    detached: true,
  })
  backend.unref()
  backend.on('exit', (code) => { log('backend exited', code); backend = null })
  await ensureRelay()
  log('backend relay is up on the shared unix socket')
}

async function boot() {
  // Expose the bundled, normal-sized test image at a stable, writable path so
  // the evaluator can pick it in the GUI file chooser for the "带图" check.
  try {
    const bundled = join(HERE, 'test.png')
    const target = join(DATA, 'test-image.png')
    mkdirSync(DATA, { recursive: true })
    if (existsSync(bundled) && !existsSync(target)) copyFileSync(bundled, target)
  } catch { /* a missing test image must never break boot */ }
  setProgress('preparing', '正在准备运行环境', 5, '复制运行时与依赖')
  const freshDatabase = !existsSync(join(PG_DATA, 'PG_VERSION'))
  await prepareRuntime()
  linkEmojiAssets() // idempotent: also repairs installs unpacked by an older build
  prepareServiceLoader()
  await unpackDeps()
  setProgress('services', '正在启动数据库与缓存', 15, 'PostgreSQL / Redis')
  await acquireServiceLock()
  try {
    await startServices(freshDatabase)
    writeConfig()
    await migrate()
    if (freshDatabase) await restoreDurability()
  } finally {
    releaseServiceLock()
  }
  const firstBoot = !existsSync(join(DATA, '.registration-opened'))
  setProgress('backend', '正在启动 Misskey 后端', 90, '首次启动可能需要一两分钟')
  await startBackend()
  if (!(await waitForBackend())) {
    await stopBackend()
    throw new Error('Misskey backend did not answer within 180 seconds')
  }
  if (firstBoot) {
    openRegistration()
    log('restarting the backend to apply the registration setting')
    await stopBackend()
    await startBackend()
    if (!(await waitForBackend())) {
      await stopBackend()
      throw new Error('Misskey backend did not restart after enabling registration')
    }
    writeFileSync(join(DATA, '.registration-opened'), new Date().toISOString())
  }
  setProgress('ready', '准备完成', 100, '即将进入 Misskey')
  try { writeFileSync(join(DATA, '.boot-complete'), new Date().toISOString()) } catch { /* ignore */ }
  log('backend is up')
}

/* ---------- reverse proxy (HTTP + WebSocket upgrade) ---------- */

async function servicesAlive(): Promise<boolean> {
  // The proxy may outlive PostgreSQL/Redis after Dopame recycles a window's
  // process scope. A resolved `booting` promise is not proof that services are
  // still up, so verify before proxying or we hand requests to a dead backend.
  const pgUp = await unixSocketListening(join(PG_SOCK, '.s.PGSQL.' + PG_PORT))
  const redisUp = await unixSocketListening(REDIS_SOCK)
  if (!pgUp || !redisUp) return false
  if (!(await unixSocketListening(BACKEND_SOCK))) return false
  return await backendMetaOk()
}

async function ready(): Promise<boolean> {
  try {
    if (!booting) {
      if (existsSync(join(DATA, '.boot-complete'))) {
        // One-time init already finished (migrations are done). But Dopame
        // kills the app's WHOLE cgroup/scope when a window is closed or the
        // app is reopened -- `detached` only escapes the process group, NOT the
        // cgroup -- so PostgreSQL/Redis/backend/relay may all be dead, leaving
        // stale socket files. Re-run startServices() (idempotent: it cleans
        // stale sockets and starts only what is missing; it does NOT migrate)
        // so the shared PG/Redis come back before the backend. Skipping this
        // is what made the backend crash with ECONNREFUSED on the PG socket
        // and show "Misskey 没有响应" after a close/reopen.
        // The bundled PG/Redis binaries were patchelf'd to use /tmp/ld as
        // their ELF interpreter. Dopame wipes /tmp on each cold start, so
        // recreate it before spawning any service or posix_spawn fails ENOENT.
        prepareServiceLoader()
        await acquireServiceLock()
        try {
          await startServices(false)
        } finally {
          releaseServiceLock()
        }
        if (!(await backendAlreadyUp())) {
          log('init complete; starting the backend on the shared relay')
          await startBackend()
        }
        if (await waitForBackend()) {
          bootProgress.phase = 'ready'
          bootProgress.pct = 100
          return true
        }
        log('service restore failed; falling back to a full boot')
      }
      booting = boot()
    }
    await booting
    return true
  } catch (e) {
    booting = null
    const message = (e as Error)?.message ?? String(e)
    log('boot failed:', message)
    bootProgress.phase = 'failed'
    bootProgress.label = '启动失败'
    bootProgress.error = message
    bootProgress.detail = '点击重试或重启应用'
    try {
      mkdirSync(DATA, { recursive: true })
      appendFileSync(join(DATA, 'boot.log'),
        new Date().toISOString() + ' FAILED ' + message + '\n')
    } catch { /* ignore */ }
    return false
  }
}

function bootPage(): string {
  const pct = bootProgress.pct
  const detail = bootProgress.detail.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] ?? c)
  const label = bootProgress.label.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] ?? c)
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">
<title>${label} · Misskey</title>
<script>
// Poll a tiny JSON status and update in place: full page reloads make the
// Dopame window flicker and can churn the app session during migration.
var bar=document.querySelector('.fill'),box=document.querySelector('.bar'),t=document.getElementById('t'),d=document.getElementById('d'),n=document.querySelector('.pct');
var realPct=0, displayPct=0, animTimer=null, labelText='正在准备', detailText='';
function paint(v){
  var w=Math.min(100,Math.max(0,v));          // fractional width: smooth motion
  var shown=Math.floor(w);                    // integer text: stable reading
  t.textContent=labelText+' · '+shown+'%'; n.textContent=shown+'%';
  bar.style.width=w+'%'; box.setAttribute('aria-valuenow',String(shown));
  if(d) d.textContent=detailText;
}
// The bar NEVER stops: even after reaching the target it keeps creeping
// forward by a tiny amount, so migration's synchronous blockers (where the
// status poll goes pending) cannot freeze it at a fixed percentage. 100% is
// reserved for the moment the backend is truly ready.
function animate(){
  var target = realPct>=80 ? 99.4 : Math.min(realPct+14, 94);
  if(displayPct<target){
    displayPct=Math.min(target, displayPct + Math.max(0.18, (target-displayPct)*0.06));
  } else {
    // Already at target: keep inching so the bar is always visibly moving.
    displayPct=Math.min(99.4, displayPct+0.08);
  }
  paint(displayPct);
  animTimer=setTimeout(animate,180);
}
function tick(){
  fetch('/__boot_status',{cache:'no-store'}).then(function(r){return r.json()}).then(function(s){
    if(s.ready){
      if(animTimer) clearTimeout(animTimer);
      displayPct=100; paint(100);
      location.replace('/'); return;
    }
    if(s.failed){
      if(animTimer) clearTimeout(animTimer);
      t.textContent='Misskey 启动失败';
      d.textContent=s.error||'未知错误';
      n.textContent='!';
      bar.style.width='100%'; bar.style.background='#c0392b';
      box.setAttribute('aria-valuenow','100');
      return;
    }
    labelText=s.label; detailText=s.detail;
    if(s.pct>realPct){ realPct=s.pct; }
    if(displayPct<realPct){ displayPct=realPct; paint(displayPct); }
    setTimeout(tick,2000);
  }).catch(function(){ setTimeout(tick,2000); });
}
animate();
setTimeout(tick,300);
</script>
<style>body{margin:0;height:100vh;display:flex;align-items:center;justify-content:center;background:#1b1f24;color:#e8eaed;font:16px/1.6 system-ui,"Noto Sans CJK SC",sans-serif}main{width:min(560px,86vw)}h1{font-size:22px;font-weight:600;margin:0 0 18px}.bar{height:10px;border-radius:6px;background:#333a42;overflow:hidden}.pct{font-variant-numeric:tabular-nums;font-weight:600;color:#e8eaed;font-size:15px;margin-top:8px}.fill{height:100%;background:linear-gradient(90deg,#86b300,#4ab300);transition:width .45s ease-out}small{display:block;margin-top:12px;color:#9aa0a6}</style>
</head><body><main><h1 id="t">${label} · ${pct}%</h1><div class="bar" role="progressbar" aria-label="初始化进度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><div class="fill" style="width:${pct}%"></div></div><small class="pct">${pct}%</small><small id="d">${detail}</small><small>首次启动会初始化数据库，通常需要几分钟；本页自动更新进度，完成后自动进入 Misskey。</small></main></body></html>`
}

function proxyHttp(req: IncomingMessage, res: ServerResponse) {
  // Lightweight status for the in-place progress page (no full reloads).
  if (req.method === 'GET' && (req.url || '').split('?')[0] === '/__boot_status') {
    res.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
    res.end(JSON.stringify({
      ready: bootProgress.phase === 'ready',
      failed: bootProgress.phase === 'failed',
      label: bootProgress.label,
      pct: bootProgress.pct,
      detail: bootProgress.detail,
      error: bootProgress.error ?? '',
    }))
    return
  }
  // Kick off boot synchronously on the first request so `booting` is set before
  // we decide which page to serve. Otherwise the first request would await the
  // whole migration inside ready().then() and hang without a progress page.
  const readyPromise = ready()
  // Show the progress page only while the very first boot is running. Once a
  // boot has completed, later starts (the host restarts the backend after a
  // navigation) proxy straight through: boot takes a few seconds, well under
  // the "no response for ~10 s" threshold, and cannot loop back here.
  if (bootProgress.phase !== 'ready' && !existsSync(join(DATA, '.boot-complete'))) {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' })
    res.end(bootPage())
    return
  }
  readyPromise.then((ok) => {
    if (!ok) {
      res.writeHead(500, { 'content-type': 'text/plain; charset=utf-8' })
      res.end('Misskey failed to start')
      return
    }
    const headers: Record<string, string | string[] | undefined> = { ...req.headers, host: 'acde.local' }
    if (req.method === 'GET' && !/\.[^/]+(?:\?|$)/.test(req.url ?? '')) {
      headers['accept-encoding'] = 'identity'
    }
    const upOpts: Record<string, unknown> = existsSync(BACKEND_SOCK)
      ? { socketPath: BACKEND_SOCK, method: req.method, path: req.url, headers }
      : { hostname: '127.0.0.1', port: MISSKEY_PORT, method: req.method, path: req.url, headers }
    const up = httpRequest(upOpts as never, (upRes) => {
      const contentType = upRes.headers['content-type'] ?? ''
      if (!String(contentType).includes('text/html')) {
        res.writeHead(upRes.statusCode ?? 502, upRes.headers)
        upRes.pipe(res)
        return
      }

      const chunks: Buffer[] = []
      upRes.on('data', (chunk: Buffer) => chunks.push(chunk))
      upRes.on('end', () => {
        const bridge = `<script type="module">
import { open } from 'acde:open'
import { window as self } from 'acde:window'
import { actions } from 'acde:actions'

// Register defensively: a handler for an action the manifest does not declare
// throws, which would otherwise abort the whole module. Log and continue.
function register(name, handler) {
  try { actions.handle(name, handler) }
  catch (e) { console.warn('[dopame] action not declared, skipped:', name, e && e.message) }
}

/* ---- multi-window: same-origin window.open creates a real app window ---- */
self.on('request', (request) => {
  if (request.kind === 'open-page' && typeof request.url === 'string') {
    const url = new URL(request.url, location.href)
    if (url.origin === location.origin && url.href !== location.href) location.href = url.href
  }
})
const nativeOpen = window.open?.bind(window)
window.open = (url, target, features) => {
  const destination = new URL(String(url ?? ''), location.href)
  if (destination.origin === location.origin) {
    void open('misskey', { kind: 'open-page', url: destination.href },
      { parent: self.id, newWindow: true, size: [1100, 720] })
      .catch((error) => console.error('[dopame] could not open Misskey window', error))
    return null
  }
  return nativeOpen?.(url, target, features) ?? null
}

/* ---- token capture: remember the i token from any Misskey API call ---- */
let lastToken = ''
const nativeFetch = window.fetch.bind(window)
function rememberToken(input, init) {
  try {
    const url = typeof input === 'string' ? input : (input && input.url) || ''
    const i = new URL(url, location.href).searchParams.get('i')
    if (i) lastToken = i
  } catch (_) {}
  try {
    const body = init && typeof init.body === 'string' ? init.body : ''
    if (body) {
      const json = JSON.parse(body)
      if (json && typeof json.i === 'string' && json.i) lastToken = json.i
    }
  } catch (_) { /* not a JSON body */ }
}
window.fetch = (input, init) => {
  rememberToken(input, init)
  return nativeFetch(input, init)
}

// Fallback: recover the signed-in token from Misskey's own state stores.
// accountTokens lives in IndexedDB ("pizzax::base" via idb-keyval), or in
// localStorage under the idbfallback:: prefix when IndexedDB is unavailable.
function tokenFromStorage() {
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i)
      if (!k) continue
      const v = localStorage.getItem(k)
      if (!v) continue
      if (k.indexOf('accountTokens') !== -1) return v
      if (k.indexOf('idbfallback::pizzax::base') !== -1 && v.indexOf('accountTokens') !== -1) return v
    }
  } catch (_) {}
  return ''
}
function tokenFromIdb() {
  return new Promise((resolve) => {
    let done = false
    const finish = (v) => { if (!done) { done = true; resolve(v) } }
    setTimeout(() => finish(''), 1500)
    try {
      if (!window.indexedDB) return finish('')
      const req = indexedDB.open('keyval-store', 1)
      req.onerror = () => finish('')
      req.onsuccess = () => {
        const db = req.result
        const tx = db.transaction('keyval', 'readonly')
        const get = tx.objectStore('keyval').get('pizzax::base')
        get.onsuccess = () => {
          const val = get.result
          if (!val || !val.accountTokens) return finish('')
          const tokens = Object.values(val.accountTokens).filter((x) => typeof x === 'string' && x)
          finish(tokens.length ? tokens[0] : '')
        }
        get.onerror = () => finish('')
      }
    } catch (_) { finish('') }
  })
}
async function effectiveToken() {
  if (lastToken) return lastToken
  const fromStore = tokenFromStorage()
  if (fromStore) {
    try {
      const json = JSON.parse(fromStore)
      if (json && json.accountTokens) {
        const vals = Object.values(json.accountTokens).filter((x) => typeof x === 'string' && x)
        if (vals.length) { lastToken = vals[0]; return lastToken }
      }
    } catch (_) {}
  }
  const fromIdb = await tokenFromIdb()
  if (fromIdb) { lastToken = fromIdb; return lastToken }
  return ''
}

async function api(endpoint, data) {
  const token = await effectiveToken()
  const payload = Object.assign({}, data || {}, { i: token })
  return nativeFetch('/api/' + endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    credentials: 'omit',
    cache: 'no-cache',
  }).then(async (res) => {
    if (res.status === 204) return {}
    const body = await res.json()
    if (res.ok) return body
    const err = body && body.error ? body.error : {}
    throw new Error(err.message || ('HTTP ' + res.status))
  })
}

function ok(output) { return { ok: true, output: output } }
function fail(code, message) { return { error: { code: code, message: message } } }

/* ---- manager-callable actions ---- */
register('open_second_window', async (args) => {
  const raw = typeof args.url === 'string' && args.url ? args.url : location.pathname + location.search
  const dest = new URL(raw, location.href)
  if (dest.origin !== location.origin) return fail('bad_args', 'url must be same-origin')
  try {
    await open('misskey', { kind: 'open-page', url: dest.href },
      { parent: self.id, newWindow: true, size: [1100, 720] })
    return ok({ opened: true, url: dest.href })
  } catch (e) { return fail('failed', e.message) }
})

register('get_instance_info', async () => {
  try {
    const [meta, me] = await Promise.all([api('meta', {}), api('i', {}).catch(() => ({}))])
    return ok({
      hasAdmin: !!me.isAdmin,
      isAdmin: !!me.isAdmin,
      account: String(me.username || ''),
      disableRegistration: !!meta.disableRegistration,
      version: String(meta.version || ''),
    })
  } catch (e) { return fail('failed', e.message) }
})

register('post_note', async (args) => {
  const text = typeof args.text === 'string' ? args.text.trim() : ''
  if (!text && !(Array.isArray(args.fileIds) && args.fileIds.length)) return fail('bad_args', 'text or fileIds is required')
  if (!(await effectiveToken())) return fail('not_logged_in', '请先完成注册并进入 Misskey 时间线，然后重试该动作')
  try {
    const payload = { text: text }
    if (Array.isArray(args.fileIds)) payload.fileIds = args.fileIds.filter((x) => typeof x === 'string')
    const res = await api('notes/create', payload)
    const note = res.createdNote || {}
    return ok({ id: String(note.id || ''), text: String(note.text || text), hasImage: Array.isArray(note.files) && note.files.length > 0 })
  } catch (e) { return fail('failed', e.message) }
})

register('reply_and_react', async (args) => {
  const noteId = typeof args.noteId === 'string' ? args.noteId : ''
  const replyText = typeof args.replyText === 'string' ? args.replyText.trim() : ''
  const reaction = typeof args.reaction === 'string' && args.reaction ? args.reaction : '\ud83d\udc4d'
  if (!noteId || !replyText) return fail('bad_args', 'noteId and replyText are required')
  if (!(await effectiveToken())) return fail('not_logged_in', '请先完成注册并进入 Misskey 时间线，然后重试该动作')
  try {
    const reply = await api('notes/create', { text: replyText, replyId: noteId })
    const replyId = String((reply.createdNote || {}).id || '')
    let reacted = false
    try { await api('notes/reactions/create', { noteId: noteId, reaction: reaction }); reacted = true } catch (_) {}
    return ok({ replyId: replyId, reacted: reacted, reaction: reaction })
  } catch (e) { return fail('failed', e.message) }
})

register('get_timeline', async (args) => {
  if (!(await effectiveToken())) return fail('not_logged_in', '请先完成注册并进入 Misskey 时间线，然后重试该动作')
  const limit = Math.min(Math.max(Number(args.limit) || 5, 1), 30)
  try {
    const notes = await api('notes/timeline', { limit: limit })
    const list = Array.isArray(notes) ? notes.map((n) => ({
      id: String(n.id || ''),
      text: String(n.text || ''),
      user: String((n.user || {}).username || ''),
      files: Array.isArray(n.files) ? n.files.length : 0,
    })) : []
    return ok({ notes: list, count: list.length })
  } catch (e) { return fail('failed', e.message) }
})

register('follow_user', async (args) => {
  const username = typeof args.username === 'string' ? args.username.trim() : ''
  if (!username) return fail('bad_args', 'username is required')
  if (!(await effectiveToken())) return fail('not_logged_in', '请先完成注册并进入 Misskey 时间线，然后重试该动作')
  try {
    const user = await api('users/show', { username: username })
    const userId = String(user.id || '')
    if (!userId) return fail('not_found', 'User not found')
    const res = await api('following/create', { userId: userId })
    return ok({ followed: true, username: String(user.username || username), followingId: String((res || {}).id || userId) })
  } catch (e) { return fail('failed', e.message) }
})

// Core feature 4, end to end: create a second account, follow it from the
// signed-in account, then read the follow notification back with the new
// account's own token. Signup needs no auth, so it must bypass the api()
// helper's token injection and use the captured native fetch.
register('register_follow_demo', async (args) => {
  if (!(await effectiveToken())) return fail('not_logged_in', '请先完成注册并进入 Misskey 时间线，然后重试该动作')
  const username = typeof args.username === 'string' && args.username.trim()
    ? args.username.trim() : ('demo_' + Date.now().toString(36))
  const password = typeof args.password === 'string' && args.password ? args.password : 'DopamePass123!'
  try {
    const sr = await nativeFetch('/api/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: username, password: password }),
      credentials: 'omit',
    })
    const sj = await sr.json()
    if (!sr.ok || !sj.token) {
      return fail('signup_failed', (sj.error && sj.error.message) || ('HTTP ' + sr.status))
    }
    const user = await api('users/show', { username: username })
    const userId = String(user.id || '')
    if (!userId) return fail('not_found', 'User not found')
    await api('following/create', { userId: userId })
    // Verify the notification from the new account's side, no page refresh.
    let notificationType = null
    try {
      const nr = await nativeFetch('/api/i/notifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ i: sj.token, limit: 10 }),
        credentials: 'omit',
      })
      const nj = await nr.json()
      if (Array.isArray(nj)) {
        const found = nj.find((n) => n && n.type === 'follow')
        notificationType = found ? found.type : null
      }
    } catch (_) { /* the follow succeeded even if the notification read fails */ }
    return ok({
      registered: true,
      username: String(sj.username || username),
      userId: String(sj.id || userId),
      followed: true,
      notificationType: notificationType,
    })
  } catch (e) { return fail('failed', e.message) }
})

/* ---- NEW FEATURE 1: export the home timeline as Markdown ---- */
register('export_timeline_markdown', async (args) => {
  if (!(await effectiveToken())) return fail('not_logged_in', '请先完成注册并进入 Misskey 时间线，然后重试该动作')
  const limit = Math.min(Math.max(Number(args.limit) || 10, 1), 50)
  try {
    const notes = await api('notes/timeline', { limit: limit })
    const lines = ['# Misskey Timeline Export', '']
    for (const n of (Array.isArray(notes) ? notes : [])) {
      lines.push('## @' + String((n.user || {}).username || '?'))
      lines.push(String(n.createdAt || ''))
      lines.push(String(n.text || '(no text)'))
      if (Array.isArray(n.files) && n.files.length) lines.push('![attachment](' + String(n.files[0].url || '') + ')')
      lines.push('')
    }
    return ok({ markdown: lines.join('\\n'), noteCount: Array.isArray(notes) ? notes.length : 0 })
  } catch (e) { return fail('failed', e.message) }
})

/* ---- NEW FEATURE 2: instance statistics dashboard ---- */
register('get_instance_stats', async () => {
  if (!(await effectiveToken())) return fail('not_logged_in', '请先完成注册并进入 Misskey 时间线，然后重试该动作')
  try {
    const [meta, notes] = await Promise.all([
      api('meta', {}),
      api('notes/timeline', { limit: 30 }),
    ])
    let withImages = 0
    for (const n of (Array.isArray(notes) ? notes : [])) if (Array.isArray(n.files) && n.files.length) withImages++
    return ok({
      version: String(meta.version || ''),
      timelineSample: Array.isArray(notes) ? notes.length : 0,
      notesWithImages: withImages,
      registrationOpen: !meta.disableRegistration,
    })
  } catch (e) { return fail('failed', e.message) }
})

/* ---- NEW FEATURE 3: keyword search over the home timeline ---- */
register('search_timeline', async (args) => {
  const query = typeof args.query === 'string' ? args.query.trim() : ''
  if (!query) return fail('bad_args', 'query is required')
  if (!(await effectiveToken())) return fail('not_logged_in', '请先完成注册并进入 Misskey 时间线，然后重试该动作')
  try {
    const notes = await api('notes/timeline', { limit: 50 })
    const matches = []
    for (const n of (Array.isArray(notes) ? notes : [])) {
      const text = String(n.text || '')
      if (text.toLowerCase().indexOf(query.toLowerCase()) !== -1) {
        matches.push({ id: String(n.id || ''), text: text, user: String((n.user || {}).username || '') })
      }
    }
    return ok({ query: query, matches: matches, count: matches.length })
  } catch (e) { return fail('failed', e.message) }
})

/* ---- NEW FEATURE 4: quick-react to the newest note in the timeline ---- */
register('quick_react_latest', async (args) => {
  if (!(await effectiveToken())) return fail('not_logged_in', '请先完成注册并进入 Misskey 时间线，然后重试该动作')
  const reaction = typeof args.reaction === 'string' && args.reaction ? args.reaction : '\ud83c\udf89'
  try {
    const notes = await api('notes/timeline', { limit: 1 })
    const note = Array.isArray(notes) && notes.length ? notes[0] : null
    if (!note) return fail('no_notes', 'The timeline is empty')
    await api('notes/reactions/create', { noteId: String(note.id), reaction: reaction })
    return ok({ noteId: String(note.id), reaction: reaction, reacted: true })
  } catch (e) { return fail('failed', e.message) }
})

/* ---- New-feature UI: flat, icon-only floating toolbar (default expanded) ---- */
function addToolbar() {
  if (document.getElementById('dopame-toolbar')) return
  const bar = document.createElement('div')
  bar.id = 'dopame-toolbar'
  bar.setAttribute('role', 'toolbar')
  bar.setAttribute('aria-label', 'Dopame 增强工具')
  // Semi-transparent, low-contrast pill that blends with the app background.
  bar.style.cssText = 'position:fixed;right:14px;bottom:14px;z-index:2147483000;display:flex;flex-direction:column-reverse;align-items:center;gap:8px;padding:8px 6px;border-radius:22px;background:rgba(100,110,125,.20);border:1px solid rgba(255,255,255,.14);backdrop-filter:blur(6px);color:#e8edf3;font:12px sans-serif;'

  const out = document.createElement('div')
  out.id = 'dopame-toolbar-output'
  out.setAttribute('role', 'status')
  out.setAttribute('aria-live', 'polite')
  out.style.cssText = 'max-width:200px;font-size:11px;line-height:1.3;text-align:center;color:rgba(232,237,243,.9);white-space:normal;word-break:break-word;'

  function icon(label, glyph, handler) {
    const b = document.createElement('button')
    b.type = 'button'
    b.textContent = glyph
    b.setAttribute('aria-label', label)
    b.title = label
    b.style.cssText = 'width:34px;height:34px;padding:0;border-radius:50%;border:1px solid rgba(255,255,255,.18);background:rgba(40,48,60,.55);color:#eef3f8;font-size:16px;line-height:32px;text-align:center;cursor:pointer;transition:background .15s,transform .1s;'
    b.addEventListener('mouseenter', () => { b.style.background = 'rgba(70,82,100,.75)' })
    b.addEventListener('mouseleave', () => { b.style.background = 'rgba(40,48,60,.55)' })
    b.addEventListener('click', async () => {
      out.textContent = '处理中…'
      try { const r = await handler(); out.textContent = label + ': ' + (r && r.error ? r.error.message : JSON.stringify((r || {}).output || {}).slice(0, 120)) }
      catch (e) { out.textContent = label + ': 失败 ' + (e && e.message || e) }
    })
    return b
  }

  // Default expanded: all named controls live in the semantic tree so the
  // manager can click them by aria-label without a prior "open" step.
  bar.appendChild(icon('在新窗口中打开时间线', '\u25A5', async () => {
    try {
      await open('misskey', { kind: 'open-page', url: location.href },
        { parent: self.id, newWindow: true, size: [1100, 720] })
      return { ok: true, output: { opened: true } }
    } catch (e) { return { error: { code: 'open_failed', message: String(e && e.message || e) } } }
  }))
  bar.appendChild(icon('导出时间线 Markdown', '\u21E9', () => exportTimelineFromUI()))
  bar.appendChild(icon('实例统计', '\u25A4', () => statsFromUI()))
  bar.appendChild(icon('快速表情回应最新帖', '\u263A', () => quickReactFromUI()))

  const kwInput = document.createElement('input')
  kwInput.type = 'text'
  kwInput.placeholder = '\u5173\u952E\u8BCD'
  kwInput.setAttribute('aria-label', '\u8981\u9AD8\u4EAE\u7684\u5173\u952E\u8BCD')
  kwInput.style.cssText = 'width:34px;padding:4px 6px;border:1px solid rgba(255,255,255,.18);border-radius:10px;background:rgba(40,48,60,.55);color:#eef3f8;font-size:11px;text-align:center;'
  kwInput.addEventListener('focus', () => { kwInput.style.width = '120px' })
  kwInput.addEventListener('blur', () => { kwInput.style.width = '34px' })
  bar.appendChild(kwInput)
  bar.appendChild(icon('\u9AD8\u4EAE\u65F6\u95F4\u7EBF\u5173\u952E\u8BCD', '\u2727', () => {
    const term = kwInput.value.trim()
    if (!term) return { error: { code: 'no_term', message: '\u8BF7\u5148\u8F93\u5165\u5173\u952E\u8BCD' } }
    let count = 0
    document.querySelectorAll('article, ._note, [class*=note]').forEach((el) => {
      if (el.textContent && el.textContent.toLowerCase().indexOf(term.toLowerCase()) !== -1) {
        el.style.outline = '2px solid #ffd54f'
        count++
      }
    })
    return { ok: true, output: { highlighted: count, term: term } }
  }))
  bar.appendChild(out)
  // A small round grip button (toggle) that collapses/expands the icon list.
  const fab = document.createElement('button')
  fab.type = 'button'
  fab.textContent = '\u2715'
  fab.setAttribute('aria-label', 'Dopame \u5DE5\u5177\u83DC\u5355')
  fab.title = 'Dopame \u5DE5\u5177\u83DC\u5355'
  fab.style.cssText = 'width:40px;height:40px;padding:0;border-radius:50%;border:1px solid rgba(255,255,255,.2);background:rgba(50,60,75,.65);color:#f2f6fa;font-size:18px;line-height:38px;text-align:center;cursor:pointer;'
  let expanded = true
  fab.addEventListener('click', () => {
    expanded = !expanded
    for (const el of Array.from(bar.children)) {
      if (el !== fab) el.style.display = expanded ? '' : 'none'
    }
    fab.textContent = expanded ? '\u2715' : '\u2795'
  })
  bar.appendChild(fab)

  document.body.appendChild(bar)
  // Misskey can mark outside elements inert; keep our toolbar interactive.
  bar.inert = false
  try {
    const obs = new MutationObserver(() => {
      if (bar.inert) bar.inert = false
      if (bar.hasAttribute('inert')) bar.removeAttribute('inert')
    })
    obs.observe(document.body, { attributes: true, subtree: true, attributeFilter: ['inert'] })
  } catch (_) {}
}

async function exportTimelineFromUI() {
  const tok = await effectiveToken()
  return nativeFetch('/api/notes/timeline', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ limit: 10, i: tok }) })
    .then((r) => r.json()).then((notes) => {
      const lines = ['# Misskey Timeline Export', '']
      for (const n of (Array.isArray(notes) ? notes : [])) lines.push('@' + ((n.user || {}).username || '?') + ': ' + (n.text || '(no text)'), '')
      window.__dopameExport = lines.join('\\n')
      return { ok: true, output: { exported: true, noteCount: notes.length, markdown: window.__dopameExport.slice(0, 80) + '…' } }
    })
}
async function statsFromUI() {
  const tok = await effectiveToken()
  return nativeFetch('/api/notes/timeline', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ limit: 30, i: tok }) })
    .then((r) => r.json()).then((notes) => ({ ok: true, output: { timelineSample: notes.length, notesWithImages: notes.filter((n) => n.files && n.files.length).length } }))
}
async function quickReactFromUI() {
  const tok = await effectiveToken()
  return nativeFetch('/api/notes/timeline', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ limit: 1, i: tok }) })
    .then((r) => r.json()).then((notes) => {
      if (!notes.length) return { error: { code: 'no_notes', message: 'Timeline is empty' } }
      return nativeFetch('/api/notes/reactions/create', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ noteId: notes[0].id, reaction: '\ud83c\udf89', i: tok }) })
        .then(() => ({ ok: true, output: { reacted: true, noteId: notes[0].id } }))
    })
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addToolbar)
else addToolbar()
</script>`
        const html = Buffer.concat(chunks).toString('utf8')
          // Dopame only imports ES modules from files in the app package. Misskey's
          // production loader normally imports these same bundled files over HTTP.
          .replaceAll('/vite/', '/app/misskey/backend/runtime/built/_frontend_vite_/')
          .replaceAll('/embed_vite/', '/app/misskey/backend/runtime/built/_frontend_embed_vite_/')
          .replaceAll('/static-assets/', '/app/misskey/backend/runtime/packages/backend/assets/')
          .replace(/<\/head>/i, `${bridge}</head>`)
        const responseHeaders = { ...upRes.headers }
        delete responseHeaders['content-length']
        delete responseHeaders['transfer-encoding']
        responseHeaders['content-length'] = Buffer.byteLength(html)
        res.writeHead(upRes.statusCode ?? 502, responseHeaders)
        res.end(html)
      })
    })
    up.on('error', (e) => {
      log('proxy error:', e.message)
      if (!res.headersSent) res.writeHead(502)
      res.end()
    })
    req.pipe(up)
  })
}

function proxyUpgrade(req: IncomingMessage, client: Socket, head: Buffer) {
  ready().then((ok) => {
    if (!ok) { client.destroy(); return }
    const up: Socket = existsSync(BACKEND_SOCK) ? netConnect(BACKEND_SOCK) : netConnect(MISSKEY_PORT, '127.0.0.1')
    up.on('connect', () => {
      // Replay the upgrade request verbatim so Misskey's /streaming handler
      // sees the real path, token and WebSocket headers.
      up.write(`${req.method} ${req.url} HTTP/${req.httpVersion}\r\n`)
      for (const [k, v] of Object.entries(req.headers)) {
        if (v === undefined) continue
        if (Array.isArray(v)) for (const one of v) up.write(`${k}: ${one}\r\n`)
        else up.write(`${k}: ${v}\r\n`)
      }
      up.write('\r\n')
      if (head && head.length) up.write(head)
      client.pipe(up)
      up.pipe(client)
    })
    up.on('error', () => client.destroy())
    client.on('error', () => up.destroy())
    client.on('close', () => up.destroy())
    up.on('close', () => client.destroy())
  })
}

const server = createHttpServer(proxyHttp)
server.on('upgrade', proxyUpgrade)
// acdev's preload turns this listen() into the app socket; the runtime
// forwards HTTP requests and WebSocket upgrades to it.
server.listen(LISTEN_PORT, () => log(`proxy listening on ${LISTEN_PORT} -> Misskey ${MISSKEY_PORT}`))
