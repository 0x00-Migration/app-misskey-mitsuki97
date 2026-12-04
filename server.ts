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
import { existsSync, mkdirSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs'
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
const RUNTIME = join(HERE, 'runtime')
const ROOT = join(HERE, '..')
// acdev copies both runtime/ and vendor/services into backend/, next to server.js
const SERVICES = join(HERE, 'vendor', 'services')
const PG_BIN = join(SERVICES, 'pg', 'bin')
const PG_LIB = join(SERVICES, 'pg', 'lib')
const PG_SHARE = join(SERVICES, 'pg', 'share')
const REDIS_BIN = join(SERVICES, 'redis', 'redis-server')
const REDIS_LIB = join(SERVICES, 'redis')

const DATA = process.env.ACDE_APP_DATA ?? join(ROOT, 'data')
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
let booting: Promise<void> | null = null

function log(...a: unknown[]) { console.log('[misskey]', ...a) }

const ENV = { LD_LIBRARY_PATH: PG_LIB + ':' + REDIS_LIB }

function sh(cmd: string, args: string[], opts: { quiet?: boolean; cwd?: string } = {}) {
  const r = spawnSync(cmd, args, {
    cwd: opts.cwd,
    env: { ...process.env, ...ENV },
    encoding: 'utf8',
    stdio: opts.quiet ? 'pipe' : 'inherit',
  })
  if (r.status !== 0 && !opts.quiet) {
    throw new Error(cmd + ' ' + args.join(' ') + ' -> ' + r.status + '\n' + (r.stderr ?? ''))
  }
  return r
}

function unpackDeps() {
  const marker = join(RUNTIME, '.deps-ok')
  if (existsSync(marker)) return
  log('unpacking production dependencies')
  sh('tar', ['-xJf', join(RUNTIME, 'node_modules.tar.xz'), '-C', RUNTIME])
  writeFileSync(marker, new Date().toISOString())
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
    sh(join(PG_BIN, 'initdb'), ['-L', PG_SHARE, '-D', PG_DATA, '-A', 'trust', '--no-locale', '-E', 'UTF8'], { quiet: true })
  }
  log('starting PostgreSQL')
  sh(join(PG_BIN, 'pg_ctl'), ['-D', PG_DATA, '-o', '-k ' + PG_SOCK + " -h '' -p " + PG_PORT, '-l', join(DATA, 'pg.log'), 'start'], { quiet: true })

  const owner = process.env.USER ?? 'dopame'
  sh(join(PG_BIN, 'psql'), ['-h', PG_SOCK, '-p', String(PG_PORT), '-U', owner, '-d', 'postgres', '-c', 'CREATE USER misskey SUPERUSER;'], { quiet: true })
  sh(join(PG_BIN, 'createdb'), ['-h', PG_SOCK, '-p', String(PG_PORT), '-U', owner, '-O', 'misskey', 'misskey'], { quiet: true })

  log('starting Redis')
  REDIS_PORT = redisPort()
  sh(REDIS_BIN, ['--port', String(REDIS_PORT), '--bind', '127.0.0.1', '--daemonize', 'yes', '--dir', REDIS_DATA], { quiet: true })
}

function writeConfig() {
  const cfgDir = join(RUNTIME, '.config')
  mkdirSync(cfgDir, { recursive: true })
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
    'secret: ' + randomBytes(32).toString('hex'),
  ].join('\n')
  writeFileSync(join(cfgDir, 'default.yml'), yml + '\n')
}

function migrate() {
  const done = join(DATA, '.migrated')
  if (existsSync(done)) return
  log('running migrations')
  const migEnv: Record<string, string> = { ...process.env } as Record<string, string>
  delete migEnv.NODE_OPTIONS
  delete migEnv.BUN_OPTIONS
  Object.assign(migEnv, ENV, {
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
  ], { quiet: true })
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
  Object.assign(childEnv, ENV, {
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
  unpackDeps()
  await startServices()
  writeConfig()
  migrate()
  const firstBoot = !existsSync(join(DATA, '.registration-opened'))
  startBackend()
  if (!(await waitForBackend())) { log('backend did not answer in time'); return }
  if (firstBoot) {
    openRegistration()
    log('restarting the backend to apply the registration setting')
    await stopBackend()
    startBackend()
    if (!(await waitForBackend())) { log('backend did not come back'); return }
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
    const up = httpRequest({
      hostname: '127.0.0.1',
      port: MISSKEY_PORT,
      method: req.method,
      path: req.url,
      headers,
    }, (upRes) => {
      res.writeHead(upRes.statusCode ?? 502, upRes.headers)
      upRes.pipe(res)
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