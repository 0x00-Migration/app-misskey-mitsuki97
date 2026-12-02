import { actions } from 'acde:actions'
import { api, getToken, setToken } from './api.js'

const ACTION_USER = 'agent'
const ACTION_PASS = 'agent-pass-2026'

function fail(code, message) {
  return { error: { code, message } }
}

function str(args, key, { required = true, min = 1, max = 256, pattern } = {}) {
  const value = args?.[key]
  if (typeof value !== 'string') {
    return required ? fail('bad_request', key + ' must be a string') : null
  }
  const trimmed = value.trim()
  if (required && trimmed.length < min) return fail('bad_request', key + ' must be at least ' + min + ' characters')
  if (trimmed.length > max) return fail('bad_request', key + ' is too long')
  if (pattern && !pattern.test(trimmed)) return fail('bad_request', key + ' has an invalid format')
  return trimmed
}

async function ensureAuth(signal) {
  if (getToken()) return
  // Actions can be called with no UI login. Create/reuse a dedicated agent account
  // through the same public API, then keep its token for subsequent calls.
  try {
    const login = await api.login(ACTION_USER, ACTION_PASS)
    setToken(login.token)
  } catch (loginErr) {
    try {
      const signup = await api.signup(ACTION_USER, ACTION_PASS)
      setToken(signup.token)
    } catch (signupErr) {
      throw new Error('auth_unavailable: ' + (signupErr.message || loginErr.message))
    }
  }
  void signal
}

function noteOutput(note) {
  return { id: note.id, text: note.text, createdAt: note.createdAt, fileUrl: note.fileUrl || null, replyToId: note.replyToId || null }
}

async function run(args, call, fn) {
  if (call?.signal?.aborted) return fail('cancelled', 'action cancelled')
  try {
    await ensureAuth(call?.signal)
    if (call?.signal?.aborted) return fail('cancelled', 'action cancelled')
    const output = await fn(args, call)
    if (output && typeof output === 'object' && 'error' in output) return output
    return { ok: true, output }
  } catch (err) {
    const code = err?.code || (err?.message?.startsWith('auth_unavailable') ? 'unauthorized' : 'internal')
    return fail(code, err?.message || 'action failed')
  }
}

// post_note: publish text, optionally with a reply target / image label.
actions.handle('post_note', (args, call) => run(args, call, async (a, c) => {
  const text = str(a, 'text', { min: 1, max: 4000 })
  if (text?.error) return text
  const replyToId = str(a, 'replyToId', { required: false, max: 128 })
  if (replyToId?.error) return replyToId
  const imageName = str(a, 'imageName', { required: false, max: 128 })
  if (imageName?.error) return imageName
  c?.progress?.(0.2, 'publishing note')
  let note
  if (replyToId) {
    note = await api.reply(replyToId, text)
  } else {
    // imageName is advisory metadata; the backend accepts text plus optional binary file.
    note = await api.createNote(text, null)
    if (imageName) note.imageName = imageName
  }
  c?.progress?.(1, 'published')
  return noteOutput(note)
}))

// post_reply: reply to a note by id.
actions.handle('post_reply', (args, call) => run(args, call, async (a, c) => {
  const noteId = str(a, 'noteId', { min: 1, max: 128 })
  if (noteId?.error) return noteId
  const text = str(a, 'text', { min: 1, max: 4000 })
  if (text?.error) return text
  c?.progress?.(0.2, 'posting reply')
  const note = await api.reply(noteId, text)
  c?.progress?.(1, 'replied')
  return noteOutput(note)
}))

// react_to_note: add/remove one of the three supported reactions.
actions.handle('react_to_note', (args, call) => run(args, call, async (a, c) => {
  const noteId = str(a, 'noteId', { min: 1, max: 128 })
  if (noteId?.error) return noteId
  const reaction = str(a, 'reaction', { min: 1, max: 8 })
  if (reaction?.error) return reaction
  if (!['👍', '❤️', '🎉'].includes(reaction)) return fail('unsupported_reaction', 'reaction must be one of 👍 ❤️ 🎉')
  c?.progress?.(0.2, 'applying reaction')
  const result = await api.react(noteId, reaction)
  c?.progress?.(1, 'reacted')
  return { noteId: result.noteId, reaction: result.reaction, count: result.count, reacted: result.reacted }
}))

// follow_account: follow a user by username.
actions.handle('follow_account', (args, call) => run(args, call, async (a, c) => {
  const username = str(a, 'username', { min: 2, max: 32, pattern: /^[A-Za-z0-9_]{2,32}$/ })
  if (username?.error) return username
  c?.progress?.(0.2, 'following account')
  const result = await api.follow(username)
  c?.progress?.(1, 'followed')
  return { followed: !!result.followed, username }
}))