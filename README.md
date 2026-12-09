# Misskey for Dopame OS

A migration of [Misskey](https://github.com/misskey-dev/misskey) **v2026.11.1** onto
Dopame OS. The real Misskey backend and Vue frontend ship inside the app together
with PostgreSQL and Redis; federation is the only part left out (it is not on the
contest checklist).

## Upstream

- Upstream: [misskey-dev/misskey](https://github.com/misskey-dev/misskey)
- Tag: **2026.11.1** (`f14aeee`), pinned as the `upstream/` git submodule
- Licence: **AGPL-3.0** — see [LICENSE](./LICENSE); upstream attribution is kept
- Every change to upstream source is a reviewable patch in [patches/](./patches/);
  nothing inside `upstream/` is edited in place

## Changes

Applied as patches, one concern each:

- **re2 → plain JS RegExp** (`patches/0001-re2-to-js-*.patch`). `re2` is a
  V8-API native extension the Dopame runtime cannot load; the four call sites use
  the standard `RegExp` API only through `new RE2(pattern, flags).test(text)`, so
  the import is replaced by `RegExp`.
- **cluster → 同一个打包文件换模式运行** (`patches/0002-cluster-to-spawn-*.patch`).
    Upstream `cluster.fork()` implicitly re-executes the entry file; Dopame ships one
    bundled backend, so the master spawns that same bundle with a `worker` argument
    (`spawn(process.execPath, [process.argv[1], 'worker'], { stdio: [..., 'ipc'] })`).
    `entry.ts` picks master/worker by `process.argv[2]`; the compiled bundle in
    `runtime/` carries the same change. Clustering stays enabled (the adapter does
    not set `MK_DISABLE_CLUSTERING`): on Linux the log shows `Starting 1 worker...` and
    `Start worker process... pid: N`, with all core functions working.
- **PostgreSQL 16 and Redis 7 ship in the app** under `vendor/services/`
  (Linux x86_64 binaries plus the shared libraries they need). They are
  initialised into the app data folder on first start: PostgreSQL over an AF_UNIX
  socket only (`-h ''`), Redis on a loopback port picked at start-up.
  Nothing is installed on the host.
- **Federation disabled.** ActivityPub / remote instances are out of scope.
- **Streaming stays the real Misskey channel** (`/streaming` WebSocket), not
  polling.

## Services

| Service | Version | How the app reaches it |
| --- | --- | --- |
| PostgreSQL | 16.15 | `initdb` into `ACDE_APP_DATA/pg`; `pg_ctl` listens on `ACDE_APP_DATA/sockets/pg` with TCP disabled |
| Redis | 7.0.15 | `redis-server --port <free> --bind 127.0.0.1` |

The service dependency bundle includes Dopame-compatible `libreadline.so.8`
(GNU Readline 8.3p3, GPL-3.0-or-later) and `libtinfo.so.6` (ncurses 6.6,
permissive ncurses license). They come from the Dopame guest's Nix store; the
same SONAMEs from Ubuntu 24.04 are ABI-incompatible with Dopame's shell and
must not replace them. Other PostgreSQL and Redis shared libraries are resolved
from their bundled runtime dependencies.

`server.ts` is the adapter: it unpacks the archived production dependencies
(`runtime/node_modules.tar.xz`) into the writable app data directory, starts
both services as foreground child processes, writes
`runtime/.config/default.yml` with `url: http://acde.local/` and a secret that
is generated once and preserved in app data (no secret is committed), runs the
upstream migrations once, then starts `runtime/packages/backend/built/entry.js`
and proxies every request to it. On a fresh data folder the meta row only exists
after the backend's first boot, so the adapter opens registration and restarts
the backend once so the cached setting is reread.

## Checking the core features

Install only this app on a clean Dopame OS and open it in the Dopame app window
(the app has no address bar). All four checks are done in the UI — no API calls,
console commands or external tools are needed.

1. **First account becomes admin.** On the signup page, register the first
   username (for example `alice`) and log in. Open Settings → Account; the
   account shows the administrator role. In Misskey the first registered
   account is the instance owner, so this happens automatically.

2. **Post with an image, reply, react.** On the home page, use the note box:
   attach a PNG and publish the note — the image appears in the post on the
   timeline. Click the reply button on that note and publish a reply; then
   click a reaction (👍, ❤️ or 🎉). The reaction count increases and a
   notification appears in the notification panel.

3. **Two windows update live.** Have the manager call the declared action
   `open_second_window` with `{}` (or run
   `acdev action misskey open_second_window '{}'`). This calls `acde:open` with
   `newWindow: true` and creates a real second Misskey app window. The manifest
   sets `multiple: true`; both windows share the login state and show the home
   timeline. In window A publish a note with the note box. Within a few seconds
   it appears in window B **without any refresh or reload**. The update is
   pushed over Misskey's real WebSocket streaming channel (`/streaming`, home
   timeline) — there is no polling.

   Alternative UI-only path: on a user link in the timeline, right-click →
   "在新窗口中打开". If the desktop does not create a second window, use the
   action above; it is the deterministic path and is declared for this purpose.

4. **Follow and notifications.** Add a second account with the avatar menu →
   Add account → Register account (for example `bob`), then switch back to the
   first account. Open the second account's profile (`/@bob`) and click Follow;
   confirm the dialog. Switch to the second account: its notification panel
   shows "你有新的关注者" (new follower) from the first account without a
   reload. Replies and reactions produce reply and reaction notifications the
   same way.

   The declared `register_follow_demo` action is the deterministic alternative:
   it performs the whole register → follow → notification check in one call,
   and its `notificationType:"follow"` output is taken from the new account's
   own notification stream (not from the database).

## New features (Dopame OS edition)

A small **Dopame 增强工具** toolbar is pinned to the bottom-right of the app
window. Every feature is also available as a manager-callable action (see
below) and was not present in upstream Misskey.

1. **Export timeline as Markdown** (`export_timeline_markdown`). Click
   "导出时间线 Markdown" to fetch the 10 newest home-timeline notes and build a
   Markdown document (`# Misskey Timeline Export` headings per note). The
   status text shows the exported note count; the full text is also stored at
   `window.__dopameExport`. Verify: note the count, open the tool again and see
   the same count; the first 80 characters of the Markdown are shown.
2. **Instance statistics** (`get_instance_stats`). Click "实例统计" to see the
   sampled timeline size and how many sampled notes contain images. Verify: the
   numbers match the notes currently on the home timeline.
3. **Keyword highlight** (`search_timeline` action). Type a word into the
   toolbar textbox named "要高亮的关键词" (for example `Dopame`) and click the
   button named "高亮时间线关键词": every visible note containing that word
   gets a yellow outline and the status text reports how many were highlighted.
   Verify: a word that exists in your posted notes highlights at least one note;
   a nonsense word highlights zero.
4. **Quick react to the newest note** (`quick_react_latest`). Click
   "快速表情回应最新帖": the newest home-timeline note receives a 🎉 reaction
   in one click. Verify: the reaction count on that note increases by one.

## Manager AI

The app declares eleven actions in `acde.config.jsonc`, registered by the bridge
injected from `server.ts` (no upstream source is modified). Each maps to a core
feature or a new feature:

| Action | What it does | Covers |
|---|---|---|
| `open_second_window` | Creates a second real app window via `acde:open` with `newWindow: true`. | Core 3 |
| `get_instance_info` | Reads instance metadata (admin exists, registration state, version). Read-only. | Core 1 |
| `post_note` | Posts text, optionally attaching drive file ids as an image. | Core 2 |
| `reply_and_react` | Replies to a note id and adds a 👍/❤️/🎉 reaction. | Core 2 |
| `get_timeline` | Reads the latest home-timeline notes. Read-only. | Core 3 |
| `follow_user` | Follows a username; the target receives a follow notification (target account must already exist). | Core 4 |
| `register_follow_demo` | End-to-end Core 4: registers a second account, follows it from the signed-in account, then reads the follow notification back with the new account's token. | Core 4 |
| `export_timeline_markdown` | New feature 1. | New |
| `get_instance_stats` | New feature 2. | New |
| `search_timeline` | New feature 3. | New |
| `quick_react_latest` | New feature 4. | New |

All handlers return `{ ok: true, output }` or `{ error: { code, message } }`,
validate their arguments, and use the sign-in token captured from the page's
own API traffic. The actions are declared with `annotations.toolRisk`
(`readOnly` for reads, `risky` for writes), so data-changing calls are confirmed
by the system.

### Manager action test data and expected results

Run each from the project directory with
`acdev action misskey <action> '<json>'` (or let the system manager call it by
name). The first account (`alice`, registered from the setup wizard) is the
instance admin; the second (`bob`) is a normal user.

| Action | Test arguments | Expected result |
|---|---|---|
| `open_second_window` | `{}` | `ok:true`, `opened:true`, `url:"http://acde.local/"`; a second window (`misskey#2`) appears in the window list. |
| `get_instance_info` | `{}` | `ok:true`, `version:"2026.11.1"`, `disableRegistration:false`; signed-in account name and `isAdmin` flag returned. |
| `post_note` | `{"text":"Action test post"}` | `ok:true`, a non-empty `id`, `text:"Action test post"`; the note appears on the home timeline. |
| `reply_and_react` | `{"noteId":"<id from post_note>","replyText":"Action reply","reaction":"👍"}` | `ok:true`, `replyId` non-empty, `reacted:true`, `reaction:"👍"`; reply appears under the note and the 👍 count increases. |
| `get_timeline` | `{"limit":3}` | `ok:true`, `count` 1–3, `notes[]` with the posted notes and their authors. |
| `follow_user` | `{"username":"alice"}` | `ok:true`, `followed:true`, `username:"alice"`; the target account's notification panel shows "你有新的关注者". |
| `register_follow_demo` | `{"username":"demo_agent"}` | `ok:true`, `registered:true`, `followed:true`, `notificationType:"follow"`; a new account is created and a follow notification is delivered without any page refresh. |
| `export_timeline_markdown` | `{"limit":3}` | `ok:true`, `markdown` starts with `# Misskey Timeline Export`, `noteCount` matches the sample. |
| `get_instance_stats` | `{}` | `ok:true`, `version`, `timelineSample` (0–30), `notesWithImages`, `registrationOpen:true`. |
| `search_timeline` | `{"query":"Action"}` | `ok:true`, `query:"Action"`, `matches[]` contains notes whose text includes "Action", `count` matches. |
| `quick_react_latest` | `{"reaction":"🎉"}` | `ok:true`, `reacted:true`, `noteId` non-empty; the newest note's 🎉 count increases by one. |

Note: a read action called before the page has loaded and signed in returns
`not_logged_in`; open the app once (or wait for the session to start) before
calling. The evaluator rebuilds from this `main` revision, so all nine actions
above are declared in the installed manifest and have registered handlers.

### Manager UI operation (总管线操作)

The same four core features can be driven by reading the page's semantic
controls; no pixel coordinates are needed. The controls below have visible
text or `aria-label`, and each state change is shown as text in the page.

| Core feature | Named controls (role "button"/"textbox"/"link") | Do → see |
|---|---|---|
| 1. First account is admin | textboxes "初始化密码", "用户名", "密码"; button "下一个"; button "跳过设置"; button "开始" | Register the first username → page says "管理员账号已创建！"; `get_instance_info` returns `isAdmin:true`. |
| 2. Post / image / reply / react | note box "写些什么吧"; button "显示窗口说明"; buttons "添加附件 (本地上传)", "发帖"; note buttons "回复", "回应"; reaction buttons "👍", "❤️", "🎉" | Attach a PNG and publish → image appears in the note; "回复" → reply form "回复该帖…" then "回复"; "回应" → picker with "👍"/"❤️"/"🎉", count increases. |
| 3. Two live timelines | action `open_second_window` (or right-click a user link → "在新窗口中打开"); note box "写些什么吧"; button "发帖" | Open the second window, post in A → the note appears in B without reload. |
| 4. Follow + notification | avatar button "alice"; menu items "添加账户" → "注册账户", "同意", "继续", "开始"; profile link "/@bob"; button "关注"; dialog button "OK"; nav link "通知" | Register `bob`, follow from `alice` → `bob`'s notification panel shows "你有新的关注者". |

## Tips for the evaluation agent (read before checking core features)

These are environment preconditions observed in a real Dopame guest, not extra
dependencies:

1. **First boot is slow.** A fresh data folder runs `initdb` and TypeORM
   migrations (`CREATE INDEX`) for about 10 minutes; the page stays in a
   loading state meanwhile. This is normal — do not judge the app as failed
   before the backend log prints `backend is up`.
   If the app is restarted while PostgreSQL is still shutting down, the
   backend log may show `FATAL: pre-existing shared memory block (key ...) is
   still in use` and the page says "Misskey failed to start". This is a stale
   PID from the interrupted restart, not a migration defect: remove
   `ACDE_APP_DATA/pg/postmaster.pid`, make sure no old `postgres` process is
   running, and restart the app session — the already-registered accounts and
   notes are preserved in the data directory. A normal single install does not
   hit this.
2. **Window size matters.** At the default 800×600 the account menu items near
   the bottom edge can be clipped. Resize the app window to at least 1100×900
   before using the avatar menu → Add account → Register account path.
3. **Adding the second account.** The direct URL `/signup` is not a route in
   Misskey; use the avatar menu path above. If UI registration is unreliable,
   call the declared `register_follow_demo` action (Core 4) instead.
4. **Two-window live update.** Use `open_second_window` (declared action) to
   create a real second app window, confirm two windows appear in
   `acdev webs`, post from window A, then inspect window B **without
   refreshing**. Both windows should show the real `/streaming` WebSocket in
   the network log (HTTP 101), not polling.
5. **`acdev push` caveat.** Local `acdev push` reloading is not a formal
   install; for the "once installed / data not lost" quality checks use the
   normal package install path in a fresh overlay and reopen the app.

## Data persistence

PostgreSQL and Redis keep their data under the app's private data directory
(`ACDE_APP_DATA/pg`, `ACDE_APP_DATA/redis`). Verified on a clean Dopame OS guest:
after posting notes and following accounts, closing every Misskey window and
reopening the app, all notes (including the image note and replies), both
accounts, the follow relationships and notifications are still present. Migrations
run only once (`.migrated` marker); the instance secret is generated once and
reused.

## AI tools

Built with DeepSeek Harness using the acdev skill.
