import './actions.js'
import { locale, t, translate } from './i18n.js'
import { api, getToken, setToken } from './api.js'

translate()

const $ = id => document.getElementById(id)
const REACTIONS = ['👍', '❤️', '🎉']

const state = {
  me: null,
  notes: [],
  notifications: [],
  users: [],
  since: 0,
  timer: null,
  view: 'timeline',
  authMode: 'login',
}

function el(tag, props = {}, children = []) {
  const node = document.createElement(tag)
  for (const [key, value] of Object.entries(props)) {
    if (key === 'class') node.className = value
    else if (key === 'text') node.textContent = value
    else if (key === 'on') for (const [event, fn] of Object.entries(value)) node.addEventListener(event, fn)
    else if (key === 'dataset') Object.assign(node.dataset, value)
    else if (value !== null && value !== undefined && value !== false) node.setAttribute(key, value === true ? '' : value)
  }
  for (const child of children) if (child) node.append(child)
  return node
}

function toast(message, kind = '') {
  const item = el('div', { class: 'toast-item' + (kind ? ' ' + kind : ''), text: message })
  $('toast').append(item)
  setTimeout(() => item.remove(), 3200)
}

function errorMessage(err) {
  if (err.code === 'unauthorized' || err.code === 'invalid_credentials') return t('loginFailed')
  if (err.code === 'username_taken') return t('signupFailed')
  if (err.code === 'network_error') return t('networkError')
  return err.message || t('networkError')
}

// In-page dialog replaces confirm()/prompt().
function dialog({ title, body, input = false, okLabel, danger = false }) {
  return new Promise(resolve => {
    const overlay = $('dialog')
    $('dialog-title').textContent = title
    $('dialog-body').textContent = body || ''
    const wrap = $('dialog-input-wrap')
    wrap.hidden = !input
    const inputEl = $('dialog-input')
    inputEl.value = ''
    $('dialog-ok').textContent = okLabel || t('ok')
    $('dialog-ok').className = 'btn' + (danger ? ' btn-danger' : '')
    overlay.classList.add('open')
    const finish = value => {
      overlay.classList.remove('open')
      $('dialog-ok').removeEventListener('click', accept)
      $('dialog-cancel').removeEventListener('click', cancel)
      resolve(value)
    }
    const accept = () => finish(input ? inputEl.value.trim() : true)
    const cancel = () => finish(null)
    $('dialog-ok').addEventListener('click', accept)
    $('dialog-cancel').addEventListener('click', cancel)
    if (input) setTimeout(() => inputEl.focus(), 0)
  })
}

function fmtTime(iso) {
  try { return new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(iso)) }
  catch { return iso }
}

function avatar(name) {
  return el('div', { class: 'avatar', text: (name || '?').slice(0, 1) })
}

function noteCard(note) {
  const isMine = state.me && note.userId === state.me.id
  const replyCtx = note.replyToId
    ? el('div', { class: 'reply-ctx', text: '↳ ' + t('reply') + ' ' + note.replyToId.slice(0, 12) })
    : null
  const image = note.fileUrl
    ? el('img', { class: 'note-image', src: note.fileUrl, alt: t('attachImage') })
    : null
  const actions = el('div', { class: 'note-actions' })
  actions.append(el('button', {
    class: 'chip', text: '💬 ' + t('reply'),
    on: { click: () => onReply(note) },
  }))
  for (const emoji of REACTIONS) {
    const count = Number(note.reactions?.[emoji]) || 0
    actions.append(el('button', {
      class: 'chip' + (count > 0 ? ' on' : ''),
      text: emoji + (count ? ' ' + count : ''),
      title: emoji,
      on: { click: () => onReact(note, emoji) },
    }))
  }
  const followBtn = !isMine
    ? el('button', {
        class: 'chip follow', text: t('follow'),
        on: { click: () => onFollow(note.username) },
      })
    : null
  if (followBtn) actions.append(followBtn)

  return el('article', { class: 'note', dataset: { noteId: note.id } }, [
    avatar(note.username),
    el('div', {}, [
      el('div', { class: 'note-head' }, [
        el('span', { class: 'name', text: note.username }),
        el('span', { class: 'handle', text: '@' + note.username }),
        el('span', { class: 'time', text: fmtTime(note.createdAt) }),
      ]),
      replyCtx,
      el('div', { class: 'note-text', text: note.text }),
      image,
      actions,
    ]),
  ])
}

function renderTimeline() {
  const list = $('timeline-list')
  list.replaceChildren()
  if (!state.notes.length) {
    list.append(el('div', { class: 'empty', text: t('emptyTimeline') }))
    return
  }
  for (const note of state.notes) list.append(noteCard(note))
}

function renderNotifications() {
  const list = $('notifications-list')
  list.replaceChildren()
  if (!state.notifications.length) {
    list.append(el('div', { class: 'empty', text: t('emptyNotifications') }))
    return
  }
  for (const n of state.notifications) {
    const icon = n.type === 'reply' ? '💬' : n.type === 'reaction' ? '👍' : '➕'
    list.append(el('div', { class: 'notification' + (n.read ? '' : ' unread') }, [
      el('div', { class: 'notif-icon', text: icon }),
      el('div', {}, [
        el('div', { text: n.fromUsername + ' · ' + n.type }),
        el('div', { class: 'time', text: fmtTime(n.createdAt) }),
      ]),
    ]))
  }
}

function renderUsers() {
  const list = $('users-list')
  list.replaceChildren()
  const others = state.users.filter(u => u.id !== state.me?.id)
  if (!others.length) {
    list.append(el('div', { class: 'empty', text: t('emptyUsers') }))
    return
  }
  for (const u of others) {
    list.append(el('div', { class: 'user-row' }, [
      avatar(u.username),
      el('span', { class: 'name', text: u.username }),
      el('button', { class: 'chip follow', text: t('follow'), on: { click: () => onFollow(u.username) } }),
    ]))
  }
}

function switchView(name) {
  state.view = name
  for (const button of document.querySelectorAll('.nav-item')) button.classList.toggle('active', button.dataset.view === name)
  for (const view of ['timeline', 'notifications', 'users']) $('view-' + view).hidden = view !== name
}

async function refreshAll() {
  const [timeline, notifications, me] = await Promise.all([
    api.timeline(), api.notifications(), api.me(),
  ])
  state.notes = timeline.notes || []
  state.notifications = notifications.notifications || []
  state.me = me.user
  renderTimeline()
  renderNotifications()
  renderUsers()
  $('me-name').textContent = state.me.username + (state.me.isAdmin ? ' 👑' : '')
}

async function onReply(note) {
  const text = await dialog({ title: t('reply'), body: note.username + ': ' + note.text, input: true, okLabel: t('reply') })
  if (!text) return
  try {
    await api.reply(note.id, text)
    toast(t('replied'))
    await refreshAll()
  } catch (err) { toast(errorMessage(err), 'error') }
}

async function onReact(note, emoji) {
  try {
    await api.react(note.id, emoji)
    toast(t('reacted'))
    await refreshAll()
  } catch (err) { toast(errorMessage(err), 'error') }
}

async function onFollow(username) {
  try {
    await api.follow(username)
    toast(t('followed', { name: username }))
    await refreshAll()
  } catch (err) {
    toast(err.code === 'bad_request' ? t('unfollowedInfo') : errorMessage(err), 'error')
  }
}

async function pollEvents() {
  if (!getToken()) return
  try {
    const result = await api.events(state.since)
    state.since = result.next
    if (result.events.length) await refreshAll()
  } catch (err) {
    if (err.code === 'unauthorized') return
    // transient: keep polling
  }
}

function startSession() {
  $('auth').style.display = 'none'
  $('shell').style.display = 'grid'
  state.since = 0
  refreshAll().then(() => pollEvents()).catch(err => toast(errorMessage(err), 'error'))
  if (state.timer) clearInterval(state.timer)
  state.timer = setInterval(pollEvents, 2000)
}

function endSession(reason) {
  if (state.timer) clearInterval(state.timer)
  state.timer = null
  setToken('')
  state.me = null
  $('shell').style.display = 'none'
  $('auth').style.display = 'grid'
  if (reason) toast(reason, 'error')
}

function setAuthMode(mode) {
  state.authMode = mode
  $('tab-login').classList.toggle('active', mode === 'login')
  $('tab-signup').classList.toggle('active', mode === 'signup')
  $('auth-submit').textContent = t(mode)
}

async function onAuthSubmit(event) {
  event.preventDefault()
  const username = $('auth-username').value.trim()
  const password = $('auth-password').value
  $('auth-error').textContent = ''
  if (!username || !password) { $('auth-error').textContent = t('requiredFields'); return }
  $('auth-submit').disabled = true
  try {
    const data = state.authMode === 'login'
      ? await api.login(username, password)
      : await api.signup(username, password)
    setToken(data.token)
    if (state.authMode === 'signup' && data.user.isAdmin) toast('👑 Admin')
    startSession()
  } catch (err) {
    $('auth-error').textContent = errorMessage(err)
  } finally {
    $('auth-submit').disabled = false
  }
}

function applyTheme(theme) {
  document.documentElement.style.colorScheme = theme
  document.documentElement.dataset.theme = theme
}

// Events wiring
$('tab-login').addEventListener('click', () => setAuthMode('login'))
$('tab-signup').addEventListener('click', () => setAuthMode('signup'))
$('auth-form').addEventListener('submit', onAuthSubmit)
$('logout').addEventListener('click', () => endSession())
$('theme').addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
  applyTheme(next)
})
window.addEventListener('misskey:auth-expired', () => endSession(t('sessionExpired')))

document.querySelectorAll('.nav-item').forEach(button => {
  button.addEventListener('click', () => switchView(button.dataset.view))
})

$('composer-file').addEventListener('change', () => {
  $('file-name').textContent = $('composer-file').files[0]?.name || ''
})

$('post').addEventListener('click', async () => {
  const text = $('composer-text').value.trim()
  const file = $('composer-file').files[0]
  if (!text && !file) return
  $('post').disabled = true
  try {
    await api.createNote(text || ' ', file)
    $('composer-text').value = ''
    $('composer-file').value = ''
    $('file-name').textContent = ''
    toast(t('posted'))
    await refreshAll()
  } catch (err) { toast(errorMessage(err), 'error') }
  finally { $('post').disabled = false }
})

// i18n static placeholders
for (const node of document.querySelectorAll('[data-i18n-ph]')) {
  node.placeholder = t(node.dataset.i18nPh)
}
setAuthMode('login')

if (getToken()) {
  api.me()
    .then(data => { state.me = data.user; startSession() })
    .catch(() => endSession())
}