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
  linkEmojiAssets() // idempotent: also repairs installs unpacked by an older build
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
window.fetch = (input, init) => {
  try {
    const body = init && typeof init.body === 'string' ? init.body : ''
    if (body) {
      const json = JSON.parse(body)
      if (json && typeof json.i === 'string' && json.i) lastToken = json.i
    }
  } catch (_) { /* not a JSON body */ }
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
  if (!(await effectiveToken())) return fail('not_logged_in', 'No account is signed in')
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
  if (!(await effectiveToken())) return fail('not_logged_in', 'No account is signed in')
  try {
    const reply = await api('notes/create', { text: replyText, replyId: noteId })
    const replyId = String((reply.createdNote || {}).id || '')
    let reacted = false
    try { await api('notes/reactions/create', { noteId: noteId, reaction: reaction }); reacted = true } catch (_) {}
    return ok({ replyId: replyId, reacted: reacted, reaction: reaction })
  } catch (e) { return fail('failed', e.message) }
})

register('get_timeline', async (args) => {
  if (!(await effectiveToken())) return fail('not_logged_in', 'No account is signed in')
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
  if (!(await effectiveToken())) return fail('not_logged_in', 'No account is signed in')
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
  if (!(await effectiveToken())) return fail('not_logged_in', 'No account is signed in')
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
  if (!(await effectiveToken())) return fail('not_logged_in', 'No account is signed in')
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
  if (!(await effectiveToken())) return fail('not_logged_in', 'No account is signed in')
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
  if (!(await effectiveToken())) return fail('not_logged_in', 'No account is signed in')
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
  if (!(await effectiveToken())) return fail('not_logged_in', 'No account is signed in')
  const reaction = typeof args.reaction === 'string' && args.reaction ? args.reaction : '\ud83c\udf89'
  try {
    const notes = await api('notes/timeline', { limit: 1 })
    const note = Array.isArray(notes) && notes.length ? notes[0] : null
    if (!note) return fail('no_notes', 'The timeline is empty')
    await api('notes/reactions/create', { noteId: String(note.id), reaction: reaction })
    return ok({ noteId: String(note.id), reaction: reaction, reacted: true })
  } catch (e) { return fail('failed', e.message) }
})

/* ---- New-feature UI: a named toolbar for the manager and the user ---- */
function addToolbar() {
  if (document.getElementById('dopame-toolbar')) return
  const bar = document.createElement('div')
  bar.id = 'dopame-toolbar'
  bar.setAttribute('role', 'toolbar')
  bar.setAttribute('aria-label', 'Dopame 增强工具')
  bar.style.cssText = 'position:fixed;right:12px;bottom:12px;z-index:2147483000;display:flex;flex-direction:column;gap:6px;padding:8px;background:rgba(24,28,36,.92);border:1px solid #586; border-radius:10px;color:#fff;font:13px sans-serif;max-width:260px;'
  const title = document.createElement('div')
  title.textContent = 'Dopame 增强工具'
  title.style.cssText = 'font-weight:bold;margin-bottom:2px;'
  bar.appendChild(title)
  const out = document.createElement('div')
  out.id = 'dopame-toolbar-output'
  out.setAttribute('role', 'status')
  out.setAttribute('aria-live', 'polite')
  out.style.cssText = 'font-size:11px;max-height:90px;overflow:auto;white-space:pre-wrap;'
  function button(label, handler) {
    const b = document.createElement('button')
    b.type = 'button'
    b.textContent = label
    b.setAttribute('aria-label', label)
    b.style.cssText = 'text-align:left;padding:5px 8px;border:1px solid #789;border-radius:6px;background:#2b3440;color:#fff;cursor:pointer;'
    b.addEventListener('click', async () => {
      out.textContent = '处理中…'
      try { const r = await handler(); out.textContent = label + ': ' + (r && r.error ? r.error.message : JSON.stringify((r || {}).output || {}).slice(0, 300)) }
      catch (e) { out.textContent = label + ': 失败 ' + e.message }
    })
    bar.appendChild(b)
  }
  button('导出时间线 Markdown', () => exportTimelineFromUI())
  button('实例统计', () => statsFromUI())
  button('快速表情回应最新帖', () => quickReactFromUI())
  const kwRow = document.createElement('div')
  kwRow.style.cssText = 'display:flex;gap:4px;'
  const kwInput = document.createElement('input')
  kwInput.type = 'text'
  kwInput.placeholder = '输入要高亮的关键词'
  kwInput.setAttribute('aria-label', '要高亮的关键词')
  kwInput.style.cssText = 'flex:1;min-width:0;padding:4px;border:1px solid #789;border-radius:6px;'
  const kwBtn = document.createElement('button')
  kwBtn.type = 'button'
  kwBtn.textContent = '高亮'
  kwBtn.setAttribute('aria-label', '高亮时间线关键词')
  kwBtn.style.cssText = 'padding:4px 8px;border:1px solid #789;border-radius:6px;background:#2b3440;color:#fff;cursor:pointer;'
  kwBtn.addEventListener('click', () => {
    const term = kwInput.value.trim()
    if (!term) { out.textContent = '请先输入关键词'; return }
    let count = 0
    document.querySelectorAll('article, ._note, [class*=note]').forEach((el) => {
      if (el.textContent && el.textContent.toLowerCase().indexOf(term.toLowerCase()) !== -1) {
        el.style.outline = '2px solid #ffd54f'
        count++
      }
    })
    out.textContent = '高亮了 ' + count + ' 条包含「' + term + '」的帖子'
  })
  kwRow.appendChild(kwInput)
  kwRow.appendChild(kwBtn)
  bar.appendChild(kwRow)
  bar.appendChild(out)
  document.body.appendChild(bar)
  // Misskey's focus/overlay management can mark outside elements inert; keep
  // our toolbar interactive with a small observer.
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
