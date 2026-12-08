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
import { chmodSync, copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, readlinkSync, renameSync, rmSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs'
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

const SOCK_DIR = join(DATA, 'sockets')
const PG_DATA = join(DATA, 'pg')
const REDIS_DATA = join(DATA, 'redis')
const PG_SOCK = join(SOCK_DIR, 'pg')
const PG_PORT = 5432
const MISSKEY_PORT = 3000
// acdev preload turns this listen() into the app socket; window traffic lands here.
const LISTEN_PORT = Number(process.env.PORT ?? 3000)
let REDIS_PORT = 0

let backend: ChildProcess | null = null
let postgres: ChildProcess | null = null
let redis: ChildProcess | null = null
let booting: Promise<void> | null = null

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
  for (let i = 0; i < 120; i++) {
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

function prepareRuntime() {
  const marker = join(RUNTIME, '.dopame-runtime-version')
  if (existsSync(marker) && readFileSync(marker, 'utf8') === RUNTIME_VERSION) return

  mkdirSync(DATA, { recursive: true })
  const staging = join(DATA, '.runtime-staging')
  rmSync(staging, { recursive: true, force: true })
  log('copying bundled runtime into writable app data')
  cpSync(BUNDLED_RUNTIME, staging, { recursive: true })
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

function unpackDeps() {
  const marker = join(RUNTIME, '.deps-ok')
  if (existsSync(marker)) return
  log('unpacking production dependencies')
  sh('tar', ['-xJf', join(RUNTIME, 'node_modules.tar.xz'), '-C', RUNTIME])
  writeFileSync(marker, new Date().toISOString())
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

async function startServices() {
  mkdirSync(PG_DATA, { recursive: true })
  mkdirSync(REDIS_DATA, { recursive: true })
  mkdirSync(PG_SOCK, { recursive: true })
  try {
    mkdirSync('/var/tmp/mks', { recursive: true })
    try { unlinkSync('/var/tmp/mks/16') } catch (e) { if ((e as NodeJS.ErrnoException).code !== 'ENOENT') throw e }
    symlinkSync(PG_SHARE, '/var/tmp/mks/16')
    if (!existsSync(join('/var/tmp/mks/16', 'timezonesets'))) log('warning: bundled share directory looks incomplete')
  } catch (e) { log('could not link the PostgreSQL share directory:', (e as Error).message) }

  if (!existsSync(join(PG_DATA, 'PG_VERSION'))) {
    log('initialising PostgreSQL')
    sh(join(PG_BIN, 'initdb'), ['-L', PG_SHARE, '-D', PG_DATA, '-A', 'trust', '--no-locale', '-E', 'UTF8'], { quiet: true, env: SERVICE_ENV })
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
      postgres = spawn(join(PG_BIN, 'postgres'), [
        '-D', PG_DATA, '-k', PG_SOCK, '-h', '', '-p', String(PG_PORT),
      ], {
        env: { ...process.env, ...SERVICE_ENV },
        stdio: ['ignore', 'ignore', 'pipe'],
      })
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

  REDIS_PORT = redisPort()
  if (await portListening(REDIS_PORT)) {
    log('Redis is already running')
  } else {
    log('starting Redis')
    redis = spawn(REDIS_BIN, [
      '--port', String(REDIS_PORT), '--bind', '127.0.0.1', '--dir', REDIS_DATA,
    ], {
      env: { ...process.env, ...SERVICE_ENV },
      stdio: 'ignore',
    })
    redis.on('exit', (code) => { log('Redis exited', code); redis = null })
    for (let i = 0; i < 60 && !(await portListening(REDIS_PORT)); i++) {
      await new Promise((resolve) => setTimeout(resolve, 250))
    }
    if (!(await portListening(REDIS_PORT))) throw new Error('Redis did not open its port')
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
    '  host: 127.0.0.1',
    '  port: ' + REDIS_PORT,
    '  family: 4',
    '  password: null',
    '  db: 0',
    'id: aid',
    'secret: ' + secret,
  ].join('\n')
  writeFileSync(configPath, yml + '\n')
}

function migrate() {
  const done = join(DATA, '.migrated')
  if (existsSync(done)) return
  log('running migrations')
  const migEnv: Record<string, string> = { ...process.env } as Record<string, string>
  delete migEnv.NODE_OPTIONS
  delete migEnv.BUN_OPTIONS
  Object.assign(migEnv, {
    MISSKEY_CONFIG_YML: 'default.yml',
    NODE_ENV: 'production',
  })
  const r = spawnSync(process.execPath, [
    join(RUNTIME, 'node_modules', 'typeorm', 'cli.js'),
    'migration:run', '-d', './ormconfig.js',
  ], {
    cwd: join(RUNTIME, 'packages', 'backend'),
    env: migEnv,
    encoding: 'utf8',
  })
  if (r.status !== 0 || r.error) {
    throw new Error('migration failed (status ' + r.status + '):\n' + (r.stdout ?? '').slice(-2000) + '\n' + (r.stderr ?? '').slice(-2000) + '\n' + (r.error?.message ?? ''))
  }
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

async function waitForBackend() {
  for (let i = 0; i < 180; i++) {
    const ok = await fetch('http://127.0.0.1:' + MISSKEY_PORT + '/api/meta', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: '{}',
    }).then((r) => r.ok).catch(() => false)
    if (ok) return true
    await new Promise((r) => setTimeout(r, 1000))
  }
  return false
}

function startBackend() {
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
  })
  backend.on('exit', (code) => { log('backend exited', code); backend = null })
}

async function boot() {
  prepareRuntime()
  prepareServiceLoader()
  unpackDeps()
  await startServices()
  writeConfig()
  migrate()
  const firstBoot = !existsSync(join(DATA, '.registration-opened'))
  startBackend()
  if (!(await waitForBackend())) {
    await stopBackend()
    throw new Error('Misskey backend did not answer within 180 seconds')
  }
  if (firstBoot) {
    openRegistration()
    log('restarting the backend to apply the registration setting')
    await stopBackend()
    startBackend()
    if (!(await waitForBackend())) {
      await stopBackend()
      throw new Error('Misskey backend did not restart after enabling registration')
    }
    writeFileSync(join(DATA, '.registration-opened'), new Date().toISOString())
  }
  log('backend is up')
}

/* ---------- reverse proxy (HTTP + WebSocket upgrade) ---------- */

async function ready(): Promise<boolean> {
  try {
    if (!booting) booting = boot()
    await booting
    return true
  } catch (e) {
    booting = null
    log('boot failed:', (e as Error)?.message ?? String(e))
    return false
  }
}

function proxyHttp(req: IncomingMessage, res: ServerResponse) {
  ready().then((ok) => {
    if (!ok) {
      res.writeHead(500, { 'content-type': 'text/plain; charset=utf-8' })
      res.end('Misskey failed to start')
      return
    }
    const headers: Record<string, string | string[] | undefined> = { ...req.headers, host: 'acde.local' }
    if (req.method === 'GET' && !/\.[^/]+(?:\?|$)/.test(req.url ?? '')) {
      headers['accept-encoding'] = 'identity'
    }
    const up = httpRequest({
      hostname: '127.0.0.1',
      port: MISSKEY_PORT,
      method: req.method,
      path: req.url,
      headers,
    }, (upRes) => {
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
    // A same-origin window.open must create a NEW app window, not navigate the
    // current one. acde:open only honours that with newWindow: true in the
    // third (OpenWindowOptions) argument; the manifest's multiple:true and
    // requests:["open-page"] alone are not enough.
    void open('misskey', { kind: 'open-page', url: destination.href },
      { parent: self.id, newWindow: true, size: [1100, 720] })
      .catch((error) => console.error('[dopame] could not open Misskey window', error))
    return null
  }
  return nativeOpen?.(url, target, features) ?? null
}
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
    const up: Socket = netConnect(MISSKEY_PORT, '127.0.0.1')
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
