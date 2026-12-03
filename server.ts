/**
 * Misskey on Dopame OS — runtime adapter.
 *
 * Boots the PostgreSQL 16 and Redis 7 shipped in vendor/services, unpacks the
 * archived production dependencies, applies the upstream migrations once, then
 * starts the real Misskey backend and proxies every request to it.
 */
import { spawn, spawnSync, type ChildProcess } from 'node:child_process'
import { existsSync, mkdirSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { randomBytes } from 'node:crypto'
import { createServer } from 'node:net'

function pickPort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const s = createServer()
    s.once('error', reject)
    s.listen(0, '127.0.0.1', () => {
      const a = s.address()
      s.close(() => (a && typeof a === 'object' ? resolve(a.port) : reject(new Error('no free port'))))
    })
  })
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
// PostgreSQL is reached only over its unix socket (no TCP), so a fixed port is
// enough; Redis and Misskey need loopback TCP ports picked at start-up.
const PG_PORT = 5432
const MISSKEY_PORT = 3000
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

  // The PostgreSQL binaries carry a compile-time sharedir of /var/tmp/mks/16.
  // Point it at the bundled share directory; recreate it every boot so a stale
  // link from a previous install cannot break initdb.
  try {
    mkdirSync('/var/tmp/mks', { recursive: true })
    try { unlinkSync('/var/tmp/mks/16') } catch (e) { if ((e as NodeJS.ErrnoException).code !== 'ENOENT') throw e }
    symlinkSync(PG_SHARE, '/var/tmp/mks/16')
    if (!existsSync(join('/var/tmp/mks/16', 'timezonesets'))) {
      log('warning: bundled share directory looks incomplete')
    }
  } catch (e) { log('could not link the PostgreSQL share directory:', (e as Error).message) }

  if (!existsSync(join(PG_DATA, 'PG_VERSION'))) {
    log('initialising PostgreSQL')
    sh(join(PG_BIN, 'initdb'), ['-L', PG_SHARE, '-D', PG_DATA, '-A', 'trust', '--no-locale', '-E', 'UTF8'], { quiet: true })
  }
  log('starting PostgreSQL')
  // listen on the app's unix socket only: no TCP port, so several instances can
  // run side by side and nothing is reachable from outside the app.
  sh(join(PG_BIN, 'pg_ctl'), ['-D', PG_DATA, '-o', '-k ' + PG_SOCK + " -h '' -p " + PG_PORT, '-l', join(DATA, 'pg.log'), 'start'], { quiet: true })

  const owner = process.env.USER ?? 'dopame'
  sh(join(PG_BIN, 'psql'), ['-h', PG_SOCK, '-p', String(PG_PORT), '-U', owner, '-d', 'postgres', '-c', 'CREATE USER misskey SUPERUSER;'], { quiet: true })
  sh(join(PG_BIN, 'createdb'), ['-h', PG_SOCK, '-p', String(PG_PORT), '-U', owner, '-O', 'misskey', 'misskey'], { quiet: true })

  log('starting Redis')
  REDIS_PORT = await pickPort()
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
  const r = spawnSync(process.execPath, [
    join(RUNTIME, 'node_modules', 'typeorm', 'cli.js'),
    'migration:run', '-d', './ormconfig.js',
  ], {
    cwd: join(RUNTIME, 'packages', 'backend'),
    env: { ...process.env, ...ENV, MISSKEY_CONFIG_YML: 'default.yml', NODE_ENV: 'production' },
    encoding: 'utf8',
  })
  if (r.status !== 0 || r.error) {
    // Never mark migrations as done when they failed: a half-migrated schema
    // would make core features fail in confusing ways later on. Fail loudly.
    throw new Error('migration failed (status ' + r.status + '):\n' + (r.stdout ?? '').slice(-2000) + '\n' + (r.stderr ?? '').slice(-2000) + '\n' + (r.error?.message ?? ''))
  }
  writeFileSync(done, new Date().toISOString())
}

function openRegistration() {
  // The meta row created by the migrations keeps registration closed. This app
  // is a self-contained local instance, so the first account must be able to
  // sign up; run this every boot because the row is recreated with the schema.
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
    setTimeout(() => { try { child.kill('SIGKILL') } catch { /* already gone */ } resolve() }, 5000)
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
  backend = spawn(process.execPath, [join(RUNTIME, 'packages', 'backend', 'built', 'entry.js')], {
    cwd: RUNTIME,
    env: {
      ...process.env,
      ...ENV,
      MISSKEY_CONFIG_YML: 'default.yml',
      NODE_ENV: 'production',
      // Clustering stays on: the patched upstream starts workers as
      // `<same bundle> worker` via spawn instead of node:cluster.fork().
    },
    stdio: 'inherit',
  })
  backend.on('exit', (code) => { log('backend exited', code); backend = null })
}

async function boot() {
  unpackDeps()
  await startServices()
  writeConfig()
  migrate()

  // On a fresh data directory the meta row does not exist until the backend has
  // booted once, and the running backend caches meta in memory. So: boot it,
  // wait until it answers, open registration in the database, then restart it
  // so the cached meta is reread.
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

export default {
  async fetch(request: Request): Promise<Response> {
    try {
      if (!booting) booting = boot()
      await booting
    } catch (e) {
      // A failed boot (e.g. migrations did not complete) must be visible rather
      // than leaving the window hanging with no explanation.
      const message = (e as Error)?.message ?? String(e)
      log('boot failed:', message)
      return new Response('Misskey failed to start: ' + message, { status: 500, headers: { 'content-type': 'text/plain; charset=utf-8' } })
    }
    const url = new URL(request.url)
    const headers = new Headers(request.headers)
    headers.set('host', 'acde.local')
    const body = request.method === 'GET' || request.method === 'HEAD' ? undefined : request.body
    const res = await fetch('http://127.0.0.1:' + MISSKEY_PORT + url.pathname + url.search, {
      method: request.method,
      headers,
      body,
      // @ts-expect-error duplex is required for streaming request bodies
      duplex: 'half',
      redirect: 'manual',
    })
    return new Response(res.body, { status: res.status, headers: res.headers })
  },
}
