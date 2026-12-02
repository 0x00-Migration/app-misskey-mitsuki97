import { randomBytes, scrypt as nodeScrypt, timingSafeEqual, createHash } from 'node:crypto'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

type User = { id: string; username: string; passwordHash: string; isAdmin: boolean; createdAt: string }
type Upload = { id: string; name: string; type: string; path: string; createdAt: string }
type Note = {
  id: string
  userId: string
  username: string
  text: string
  createdAt: string
  fileUrl?: string
  replyToId?: string
  reactions: Record<string, number>
}
type Notification = {
  id: string
  userId: string
  type: 'reply' | 'reaction' | 'follow'
  fromUsername: string
  noteId?: string
  createdAt: string
  read: boolean
}
type AppEvent = { seq: number; type: string; payload: Record<string, unknown>; createdAt: string }
type State = {
  version: number
  seq: number
  users: User[]
  tokens: Record<string, { userId: string; createdAt: string }>
  notes: Note[]
  follows: Array<{ followerId: string; followeeId: string; createdAt: string }>
  notifications: Notification[]
  events: AppEvent[]
  uploads: Upload[]
}

const VERSION = 1
const MAX_BODY = 6 * 1024 * 1024
const REACTIONS = new Set(['👍', '❤️', '🎉'])
const USERNAME = /^[A-Za-z0-9_]{2,32}$/
let statePromise: Promise<State> | undefined
let writeChain: Promise<void> = Promise.resolve()

function dataDir(): string {
  return process.env.ACDE_APP_DATA || '.'
}

function emptyState(): State {
  return { version: VERSION, seq: 0, users: [], tokens: {}, notes: [], follows: [], notifications: [], events: [], uploads: [] }
}

function newId(prefix: string): string {
  return prefix + '_' + Date.now().toString(36) + '_' + randomBytes(8).toString('hex')
}

function scrypt(password: string, salt: Buffer): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    nodeScrypt(password, salt, 64, { N: 16384, r: 8, p: 1 }, (err, key) => err ? reject(err) : resolve(key))
  })
}

async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16)
  const hash = await scrypt(password, salt)
  return ['scrypt', 16384, 8, 1, salt.toString('hex'), hash.toString('hex')].join('$')
}

async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const parts = stored.split('$')
  if (parts.length !== 6 || parts[0] !== 'scrypt') return false
  const n = Number(parts[1]), r = Number(parts[2]), p = Number(parts[3])
  if (n !== 16384 || r !== 8 || p !== 1) return false
  const salt = Buffer.from(parts[4], 'hex')
  const expected = Buffer.from(parts[5], 'hex')
  const actual = await new Promise<Buffer>((resolve, reject) => {
    nodeScrypt(password, salt, expected.length, { N: n, r, p }, (err, key) => err ? reject(err) : resolve(key))
  })
  return expected.length === actual.length && timingSafeEqual(expected, actual)
}

function tokenHash(token: string): string {
  return createHash('sha256').update(token).digest('hex')
}

async function loadState(): Promise<State> {
  if (statePromise) return statePromise
  statePromise = (async () => {
    await mkdir(join(dataDir(), 'uploads'), { recursive: true })
    try {
      const raw = await readFile(join(dataDir(), 'state.json'), 'utf8')
      const parsed = JSON.parse(raw) as State
      if (!parsed || parsed.version !== VERSION || !Array.isArray(parsed.users) || !Array.isArray(parsed.notes)) throw new Error('bad state')
      parsed.tokens ||= {}
      parsed.follows ||= []
      parsed.notifications ||= []
      parsed.events ||= []
      parsed.uploads ||= []
      parsed.seq = Number(parsed.seq) || 0
      return parsed
    } catch (err) {
      try {
        await rename(join(dataDir(), 'state.json'), join(dataDir(), 'state.json.bad-' + Date.now()))
      } catch {}
      const fresh = emptyState()
      await persist(fresh)
      return fresh
    }
  })()
  return statePromise
}

async function persist(next: State): Promise<void> {
  const tmp = join(dataDir(), 'state.json.tmp-' + process.pid)
  await writeFile(tmp, JSON.stringify(next, null, 2), 'utf8')
  await rename(tmp, join(dataDir(), 'state.json'))
}

async function mutate<T>(fn: (state: State) => T | Promise<T>): Promise<T> {
  const state = await loadState()
  const result = await fn(state)
  const run = writeChain.then(() => persist(state))
  writeChain = run.catch(() => {})
  await run
  return result
}

class ApiError extends Error {
  constructor(public status: number, public code: string, message: string) {
    super(message)
  }
}

function ok(data: unknown, status = 200): Response {
  return Response.json({ ok: true, data }, {
    status,
    headers: { 'cache-control': 'no-store' },
  })
}

function fail(error: unknown): Response {
  const e = error instanceof ApiError
    ? error
    : new ApiError(500, 'internal', error instanceof Error ? error.message : 'internal error')
  return Response.json({ ok: false, error: { code: e.code, message: e.message } }, {
    status: e.status,
    headers: { 'cache-control': 'no-store' },
  })
}

function bodyLimitCheck(bytes: number): void {
  if (bytes > MAX_BODY) throw new ApiError(413, 'payload_too_large', 'payload exceeds 6 MiB')
}

async function readJson(request: Request): Promise<Record<string, unknown>> {
  const buf = await request.arrayBuffer()
  bodyLimitCheck(buf.byteLength)
  if (!buf.byteLength) return {}
  try {
    const value = JSON.parse(new TextDecoder().decode(buf))
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('object required')
    return value as Record<string, unknown>
  } catch {
    throw new ApiError(400, 'bad_request', 'invalid JSON body')
  }
}

type ParsedUpload = { name: string; type: string; data: Buffer }
type Multipart = { fields: Record<string, string>; file?: ParsedUpload }

async function parseMultipart(request: Request): Promise<Multipart> {
  const contentType = request.headers.get('content-type') || ''
  if (!contentType.toLowerCase().includes('multipart/form-data')) throw new ApiError(400, 'bad_request', 'multipart/form-data required')
  const form = await request.formData()
  const fields: Record<string, string> = {}
  let file: ParsedUpload | undefined
  for (const [key, value] of form.entries()) {
    if (typeof value === 'string') {
      fields[key] = value
      continue
    }
    const bytes = new Uint8Array(await value.arrayBuffer())
    bodyLimitCheck(bytes.byteLength)
    file = {
      name: value.name || key,
      type: value.type || 'application/octet-stream',
      data: Buffer.from(bytes),
    }
  }
  return { fields, file }
}

function str(value: unknown, field: string): string {
  if (typeof value !== 'string' || !value.trim()) throw new ApiError(400, 'bad_request', field + ' is required')
  return value.trim()
}

function authUser(state: State, request: Request): User {
  const header = request.headers.get('authorization') || ''
  const match = /^Bearer\s+(.+)$/i.exec(header)
  if (!match) throw new ApiError(401, 'unauthorized', 'bearer token required')
  const entry = state.tokens[tokenHash(match[1])]
  if (!entry) throw new ApiError(401, 'unauthorized', 'invalid token')
  const user = state.users.find(u => u.id === entry.userId)
  if (!user) throw new ApiError(401, 'unauthorized', 'invalid token')
  return user
}

function publicUser(user: User) {
  return { id: user.id, username: user.username, isAdmin: user.isAdmin }
}

function noteView(state: State, note: Note) {
  const reactions: Record<string, number> = {}
  for (const [key, value] of Object.entries(note.reactions || {})) {
    if (!key.startsWith('by:')) reactions[key] = Number(value)
  }
  return { ...note, reactions }
}

function emit(state: State, type: string, payload: Record<string, unknown>): AppEvent {
  const event: AppEvent = { seq: ++state.seq, type, payload, createdAt: new Date().toISOString() }
  state.events.push(event)
  if (state.events.length > 1000) state.events.splice(0, state.events.length - 1000)
  return event
}

function notify(state: State, userId: string, notification: Omit<Notification, 'id' | 'userId' | 'createdAt' | 'read'>): void {
  const item: Notification = {
    id: newId('ntf'),
    userId,
    ...notification,
    createdAt: new Date().toISOString(),
    read: false,
  } as Notification
  state.notifications.push(item)
  emit(state, 'notification.created', { userId, notificationId: item.id, type: item.type, fromUsername: item.fromUsername, noteId: item.noteId })
}

async function saveUpload(state: State, upload: ParsedUpload): Promise<string> {
  const id = newId('file')
  const ext = upload.name.includes('.') ? '.' + upload.name.split('.').pop()!.replace(/[^A-Za-z0-9]/g, '') : ''
  const filename = id + ext
  await writeFile(join(dataDir(), 'uploads', filename), upload.data)
  state.uploads.push({ id, name: upload.name, type: upload.type, path: 'uploads/' + filename, createdAt: new Date().toISOString() })
  return '/api/files/' + id
}

async function handle(request: Request): Promise<Response> {
  const url = new URL(request.url)
  const path = url.pathname
  if (!path.startsWith('/api/')) throw new ApiError(404, 'not_found', 'not found')
  const method = request.method

  if (path === '/api/meta' && method === 'GET') {
    const state = await loadState()
    return ok({ name: 'Misskey', version: VERSION, adminExists: state.users.some(u => u.isAdmin), userCount: state.users.length })
  }

  if (path === '/api/signup' && method === 'POST') {
    const body = await readJson(request)
    const username = str(body.username, 'username')
    const password = str(body.password, 'password')
    if (!USERNAME.test(username)) throw new ApiError(400, 'bad_request', 'username must be 2-32 letters, digits or underscore')
    if (password.length < 6) throw new ApiError(400, 'bad_request', 'password must be at least 6 characters')
    return await mutate(async state => {
      if (state.users.some(u => u.username.toLowerCase() === username.toLowerCase())) throw new ApiError(409, 'username_taken', 'username already taken')
      const user: User = {
        id: newId('user'), username,
        passwordHash: await hashPassword(password),
        isAdmin: state.users.length === 0,
        createdAt: new Date().toISOString(),
      }
      state.users.push(user)
      const token = randomBytes(24).toString('base64url')
      state.tokens[tokenHash(token)] = { userId: user.id, createdAt: user.createdAt }
      emit(state, 'user.signup', { userId: user.id, username: user.username, isAdmin: user.isAdmin })
      return ok({ token, user: publicUser(user) }, 201)
    })
  }

  if (path === '/api/login' && method === 'POST') {
    const body = await readJson(request)
    const username = str(body.username, 'username')
    const password = str(body.password, 'password')
    const state = await loadState()
    const user = state.users.find(u => u.username.toLowerCase() === username.toLowerCase())
    if (!user || !(await verifyPassword(password, user.passwordHash))) throw new ApiError(401, 'invalid_credentials', 'invalid username or password')
    return await mutate(next => {
      const token = randomBytes(24).toString('base64url')
      next.tokens[tokenHash(token)] = { userId: user.id, createdAt: new Date().toISOString() }
      return ok({ token, user: publicUser(user) })
    })
  }

  if (path === '/api/me' && method === 'GET') {
    const state = await loadState()
    return ok({ user: publicUser(authUser(state, request)) })
  }

  if (path === '/api/notes/create' && method === 'POST') {
    const state = await loadState()
    const user = authUser(state, request)
    const contentType = request.headers.get('content-type') || ''
    let text: string
    let upload: ParsedUpload | undefined
    if (contentType.includes('multipart/form-data')) {
      const parsed = await parseMultipart(request)
      text = str(parsed.fields.text, 'text')
      upload = parsed.file
    } else {
      const body = await readJson(request)
      text = str(body.text, 'text')
      if (body.file && typeof body.file === 'object') {
        const f = body.file as Record<string, unknown>
        const name = str(f.name, 'file.name')
        const type = typeof f.type === 'string' && f.type ? f.type : 'application/octet-stream'
        const data = str(f.data, 'file.data')
        upload = { name, type, data: Buffer.from(data.replace(/^data:[^,]+,/, ''), 'base64') }
        bodyLimitCheck(upload.data.byteLength)
      }
    }
    return await mutate(next => {
      const note: Note = {
        id: newId('note'), userId: user.id, username: user.username, text,
        createdAt: new Date().toISOString(), reactions: {},
      }
      return (upload ? saveUpload(next, upload) : Promise.resolve(undefined)).then(fileUrl => {
        if (fileUrl) note.fileUrl = fileUrl
        next.notes.unshift(note)
        emit(next, 'note.created', { noteId: note.id, userId: user.id, username: user.username, text: note.text })
        return ok(noteView(next, note), 201)
      })
    })
  }

  if (path === '/api/notes/reply' && method === 'POST') {
    const body = await readJson(request)
    const noteId = str(body.noteId, 'noteId')
    const text = str(body.text, 'text')
    return await mutate(next => {
      const user = authUser(next, request)
      const parent = next.notes.find(n => n.id === noteId)
      if (!parent) throw new ApiError(404, 'not_found', 'note not found')
      const note: Note = {
        id: newId('note'), userId: user.id, username: user.username, text,
        createdAt: new Date().toISOString(), replyToId: noteId, reactions: {},
      }
      next.notes.unshift(note)
      emit(next, 'note.replied', { noteId: note.id, replyToId: noteId, userId: user.id, username: user.username, text })
      if (parent.userId !== user.id) notify(next, parent.userId, { type: 'reply', fromUsername: user.username, noteId: note.id })
      return ok(noteView(next, note), 201)
    })
  }

  if (path === '/api/notes/reactions/create' && method === 'POST') {
    const body = await readJson(request)
    const noteId = str(body.noteId, 'noteId')
    const reaction = str(body.reaction, 'reaction')
    if (!REACTIONS.has(reaction)) throw new ApiError(400, 'unsupported_reaction', 'reaction must be one of 👍 ❤️ 🎉')
    return await mutate(next => {
      const user = authUser(next, request)
      const note = next.notes.find(n => n.id === noteId)
      if (!note) throw new ApiError(404, 'not_found', 'note not found')
      note.reactions ||= {}
      const key = 'by:' + user.id + ':' + reaction
      const reacted = !note.reactions[key]
      if (reacted) {
        note.reactions[key] = 1
        note.reactions[reaction] = (Number(note.reactions[reaction]) || 0) + 1
      } else {
        delete note.reactions[key]
        note.reactions[reaction] = Math.max(0, (Number(note.reactions[reaction]) || 1) - 1)
        if (note.reactions[reaction] === 0) delete note.reactions[reaction]
      }
      const count = Number(note.reactions[reaction]) || 0
      emit(next, 'reaction.created', { noteId, reaction, count, reacted, userId: user.id, username: user.username })
      if (reacted && note.userId !== user.id) notify(next, note.userId, { type: 'reaction', fromUsername: user.username, noteId })
      return ok({ noteId, reaction, count, reacted })
    })
  }

  if (path === '/api/notes/timeline' && method === 'GET') {
    const state = await loadState()
    authUser(state, request)
    return ok({ notes: state.notes.map(n => noteView(state, n)) })
  }

  if (path === '/api/follow' && method === 'POST') {
    const body = await readJson(request)
    const username = str(body.username, 'username')
    return await mutate(next => {
      const user = authUser(next, request)
      const target = next.users.find(u => u.username.toLowerCase() === username.toLowerCase())
      if (!target) throw new ApiError(404, 'not_found', 'user not found')
      if (target.id === user.id || next.follows.some(f => f.followerId === user.id && f.followeeId === target.id)) {
        throw new ApiError(409, 'bad_request', 'already following or self-follow')
      }
      next.follows.push({ followerId: user.id, followeeId: target.id, createdAt: new Date().toISOString() })
      emit(next, 'follow.created', { followerId: user.id, followeeId: target.id, fromUsername: user.username, username: target.username })
      notify(next, target.id, { type: 'follow', fromUsername: user.username })
      return ok({ followed: true })
    })
  }

  if (path === '/api/notifications' && method === 'GET') {
    const state = await loadState()
    const user = authUser(state, request)
    return ok({ notifications: state.notifications.filter(n => n.userId === user.id).map(({ id, type, fromUsername, noteId, createdAt, read }) => ({ id, type, fromUsername, noteId, createdAt, read })) })
  }

  if (path === '/api/notifications/read' && method === 'POST') {
    return await mutate(next => {
      const user = authUser(next, request)
      for (const n of next.notifications) if (n.userId === user.id) n.read = true
      return ok({ read: true })
    })
  }

  if (path === '/api/events' && method === 'GET') {
    const state = await loadState()
    authUser(state, request)
    const since = Number(url.searchParams.get('since') || 0)
    if (!Number.isInteger(since) || since < 0) throw new ApiError(400, 'bad_request', 'invalid since')
    const events = state.events.filter(e => e.seq > since).map(({ seq, type, payload }) => ({ seq, type, payload }))
    const next = events.length ? events[events.length - 1].seq : since
    return ok({ since, next, events })
  }

  const fileMatch = /^\/api\/files\/([A-Za-z0-9_-]+)$/.exec(path)
  if (fileMatch && method === 'GET') {
    const state = await loadState()
    const upload = state.uploads.find(u => u.id === fileMatch[1])
    if (!upload) throw new ApiError(404, 'not_found', 'file not found')
    const bytes = await readFile(join(dataDir(), upload.path))
    return new Response(bytes, {
      headers: {
        'content-type': upload.type,
        'content-length': String(bytes.byteLength),
        'cache-control': 'no-store',
      },
    })
  }

  throw new ApiError(404, 'not_found', 'not found')
}

export default {
  async fetch(request: Request): Promise<Response> {
    try {
      return await handle(request)
    } catch (error) {
      return fail(error)
    }
  },
}