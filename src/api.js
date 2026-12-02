const TOKEN_KEY = 'misskey.token'

export function getToken() {
  return localStorage.getItem(TOKEN_KEY) || ''
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token)
  else localStorage.removeItem(TOKEN_KEY)
}

function authHeaders() {
  const token = getToken()
  return token ? { authorization: 'Bearer ' + token } : {}
}

async function request(path, options = {}) {
  const { method = 'GET', json, form, auth = true } = options
  const headers = { ...(auth ? authHeaders() : {}) }
  let body
  if (form) {
    body = form
  } else if (json !== undefined) {
    headers['content-type'] = 'application/json'
    body = JSON.stringify(json)
  }
  let response
  try {
    response = await fetch(path, { method, headers, body })
  } catch (cause) {
    const error = new Error('network_error')
    error.code = 'network_error'
    error.cause = cause
    throw error
  }
  let payload
  try {
    payload = await response.json()
  } catch {
    const error = new Error('bad_response')
    error.code = 'bad_response'
    error.status = response.status
    throw error
  }
  if (!response.ok || payload.ok === false) {
    const info = payload.error || {}
    const error = new Error(info.message || ('HTTP ' + response.status))
    error.code = info.code || 'http_error'
    error.status = response.status
    if (response.status === 401 && error.code === 'unauthorized') {
      setToken('')
      window.dispatchEvent(new CustomEvent('misskey:auth-expired'))
    }
    throw error
  }
  return payload.data
}

export const api = {
  meta: () => request('/api/meta', { auth: false }),
  signup: (username, password) => request('/api/signup', { method: 'POST', json: { username, password }, auth: false }),
  login: (username, password) => request('/api/login', { method: 'POST', json: { username, password }, auth: false }),
  me: () => request('/api/me'),
  createNote: (text, file) => {
    if (file) {
      const form = new FormData()
      form.append('text', text)
      form.append('file', file, file.name || 'image.png')
      return request('/api/notes/create', { method: 'POST', form })
    }
    return request('/api/notes/create', { method: 'POST', json: { text } })
  },
  reply: (noteId, text) => request('/api/notes/reply', { method: 'POST', json: { noteId, text } }),
  react: (noteId, reaction) => request('/api/notes/reactions/create', { method: 'POST', json: { noteId, reaction } }),
  timeline: () => request('/api/notes/timeline'),
  follow: (username) => request('/api/follow', { method: 'POST', json: { username } }),
  notifications: () => request('/api/notifications'),
  markRead: () => request('/api/notifications/read', { method: 'POST', json: {} }),
  events: (since) => request('/api/events?since=' + encodeURIComponent(since)),
}
