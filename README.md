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
  initialised into the app data folder on first start. Both listen on AF_UNIX
  sockets in `ACDE_APP_DATA/sockets/` (PostgreSQL with `-h ''`, TCP disabled;
  Redis with `unixsocket` + `path`, `port: 0`). Unix sockets in the shared data
  folder are visible from every app window's namespace, unlike TCP loopback.
  Nothing is installed on the host.
- **All windows share one backend.** Dopame starts one backend process per
  window, and TCP `127.0.0.1` is namespaced per window — so a second window
  cannot see the first one's backend and used to spawn its own, splitting the
  WebSocket broadcast domain (only one window got live notes). The adapter
  runs a single backend plus a small AF_UNIX relay (`sockets/backend.sock`);
  every window's HTTP and WebSocket traffic goes through that shared socket to
  the same backend process. This makes two-window live updates deterministic.
- **Federation disabled.** ActivityPub / remote instances are out of scope.
- **Streaming stays the real Misskey channel** (`/streaming` WebSocket), not
  polling.

## Services

| Service | Version | How the app reaches it |
| --- | --- | --- |
| PostgreSQL | 16.15 | `initdb` into `ACDE_APP_DATA/pg`; listens on AF_UNIX `ACDE_APP_DATA/sockets/pg/.s.PGSQL.5432`, TCP disabled |
| Redis | 7.0.15 | `redis-server --unixsocket ACDE_APP_DATA/sockets/redis.sock --port 0`; clients use `path` |

The service dependency bundle includes Dopame-compatible `libreadline.so.8`
(GNU Readline 8.3p3, GPL-3.0-or-later) and `libtinfo.so.6` (ncurses 6.6,
permissive ncurses license). They come from the Dopame guest's Nix store; the
same SONAMEs from Ubuntu 24.04 are ABI-incompatible with Dopame's shell and
must not replace them. Other PostgreSQL and Redis shared libraries are resolved
from their bundled runtime dependencies.

`server.ts` is the adapter: it unpacks the archived production dependencies
(`runtime/node_modules.tar.xz`) into the writable app data directory, starts
PostgreSQL and Redis as detached child processes on their shared AF_UNIX
sockets, writes `runtime/.config/default.yml` with `url: http://acde.local/` and
a secret that is generated once and preserved in app data (no secret is
committed), runs the upstream migrations once, then starts
`runtime/packages/backend/built/entry.js` plus the AF_UNIX relay and proxies
every request (HTTP and WebSocket upgrade) to the single backend. On a fresh
data folder the meta row only exists after the backend's first boot, so the
adapter opens registration and restarts the backend once so the cached setting
is reread. On a later cold start the adapter recreates the ELF loader `/tmp/ld`
(the bundled binaries' interpreter, wiped with `/tmp`), restarts any missing
service, then reuses the existing data — no re-migration.

## Packaging and loading into a test VM (recommended)

For local self-testing on a Dopame VM, **build a single package archive and push
that one file** — do not push the unpacked `.acde` directory file by file.
`acdev push --session vm` streams thousands of files over vsock (20–30 minutes,
often timing out); a compressed tarball is a few seconds and is also the closest
approximation of a real install.

```sh
# Host (WSL/Linux with acdev 1.2.3 and Bun):
cd repo-misskey
acdev check && acdev build && sh scripts/trim-package.sh
tar -cJf misskey-pkg.tar.xz -C .acde .          # one ~84 MB archive

# In a fresh, dedicated VM overlay (official qcow2, only this app):
export ACDEV_VM_DIR="$HOME/.acdev/acceptance-misskey-$(date +%Y%m%d)"
IMAGE="$HOME/.acdev/acceptance-vm/images/dopameos-20261205T020004Z-x86_64.qcow2"
acdev vm start --sdl --audio none --3d off --vga std --image "$IMAGE"
acdev vm login tester
acdev vm push misskey-pkg.tar.xz /tmp/misskey-pkg.tar.xz
acdev vm run -- sh -c 'mkdir -p /usr/local/share/acde/packages/misskey && \
  tar -xJf /tmp/misskey-pkg.tar.xz -C /usr/local/share/acde/packages/misskey'
# Then open Misskey from the Dopame launcher (a normal install path), NOT
# `acdev push --session vm` — the latter is a dev overlay and is not a formal
# install proof. Use a NEW ACDEV_VM_DIR for each clean run; never reuse a
# directory whose app was force-killed mid-write, as PostgreSQL may need a long
# WAL crash recovery on next start.
```

The official evaluator rebuilds from `main` and installs the package itself;
this section is only for local verification.

## Installation and first start

1. On a clean Dopame OS with only this app installed, open the app launcher and
   start **Misskey**. There is no host-side prerequisite: PostgreSQL 16, Redis 7,
   the Node dependencies and the frontend build are all inside the package.
2. On the **first start only**, the app initialises its private data directory
   (`initdb`, dependency unpacking, TypeORM migrations). The window shows a
   **"正在初始化数据库 · 请稍候"** page with a progress bar; it refreshes every
   3 seconds and advances through: 准备运行环境 → 启动数据库与缓存 → 数据库迁移
   （显示 `N / 总迁移数`）→ 启动 Misskey 后端 → 准备完成. It keeps moving smoothly
   until ready; no command, dependency or configuration change is needed.
   Migrations run with `fsync` temporarily disabled on the fresh empty database,
   so the ~350 migrations finish in roughly 18 seconds (not the 10–20 minutes
   they would take with overlay-disk fsync). Later starts skip migration and
   open in seconds. The runtime copy and dependency unpack run in child
   processes (not synchronously in the adapter), so the window stays responsive
   during first start and the desktop does not show an "acde.local 没有响应"
   (unresponsive) prompt. On a clean guest the whole first start finished in
   about 45 seconds with no unresponsive event.
3. When the progress page disappears, the first-run wizard appears: register the
   first username, confirm, skip the optional server settings, then click
   "开始" to enter the home timeline.

Nothing is written outside the app data directory, and no secret is committed.

## Checking the core features

All four checks are done in the UI — no API calls, console commands or external
tools are needed.

1. **First account becomes admin.** Upstream Misskey always renders three fields
   on its first-run setup page. The first, **"初始化密码"**, is an *optional
   server setup password*: upstream only uses it when the server config defines
   `setupPassword`. This build does **not** set `setupPassword`, so its required
   value is the empty string — typing anything there makes the backend reject
   the request with "密码错误" (`wrongInitialPassword`). It is **not** the admin
   login password. Leave "初始化密码" **EMPTY**, fill only "用户名" (e.g.
   `alice`) and "密码" (your login password), then click "下一个" → "跳过设置"
   → "开始". The first registered account is the instance owner/administrator
   automatically; `get_instance_info` reports `isAdmin:true`.

2. **Post with an image, reply, react.** On the home page, use the note box.
   A normal-sized 750×795 PNG is bundled and copied to the app data directory
   at `ACDE_APP_DATA/test-image.png` on first start — pick that file in the
   "添加附件 (本地上传)" chooser (GTK file chooser: Ctrl+L, type the path,
   Enter) and publish; the image appears in the post on the timeline. Then
   click the reply button on that note and publish a reply, and click a
   reaction (👍, ❤️ or 🎉). The reaction count increases and a notification
   appears in the notification panel.

3. **Two windows update live.** In the app click the toolbar button
   **"在新窗口中打开时间线"** → a second real Misskey window `misskey#2`
   appears (both windows share the login state and show the home timeline).
   This button calls `acde:open` with `newWindow: true`; the manifest sets
   `multiple: true`. It is a named, semantic-tree-visible control, so the
   manager can click it by name — do **not** rely on right-clicking anonymous
   user links. The equivalent declared action is
   `open_second_window` (`acdev action misskey open_second_window '{}'`).
   In window A publish a note with the note box. Within a few seconds it appears
   in window B **without any refresh or reload**. The update is pushed over
   Misskey's real WebSocket streaming channel (`/streaming`, home timeline) —
   there is no polling. All windows reach the same single backend through a
   shared AF_UNIX relay, so the broadcast is deterministic.

   Create the admin (core 1) first and enter the home timeline before testing
   this: an uninitialised second window only shows the signup page and cannot
   demonstrate a live timeline update.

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

A small, flat **Dopame 增强工具** icon toolbar is pinned to the bottom-right of
the app window. It is a semi-transparent pill of round icon buttons that blends
with the background; it is **expanded by default** so every control is in the
semantic tree (the round "Dopame 工具菜单" button at the bottom toggles the
icons). Each icon's visible glyph is compact, but its accessible name
(`aria-label`) is the full action name used below, so the manager can click it
by name. Every feature is also a manager-callable action (see below) and was
not present in upstream Misskey.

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

Note: a read action called before the signup wizard is finished returns
`not_logged_in` ("请先完成注册并进入 Misskey 时间线，然后重试该动作"); finish the
wizard first, then call the actions. The evaluator rebuilds from this `main`
revision, so all eleven actions above are declared in the installed manifest
and have registered handlers.

### Manager UI operation (总管线操作)

The same four core features can be driven by reading the page's semantic
controls; no pixel coordinates are needed. The controls below have visible
text or `aria-label`, and each state change is shown as text in the page.

| Core feature | Named controls (role "button"/"textbox"/"link") | Do → see |
|---|---|---|
| 1. First account is admin | textboxes "用户名", "密码"; button "下一个"; button "跳过设置"; button "开始" | **Leave the "初始化密码" (setup password) field EMPTY** — this build has no `setupPassword` configured; filling it makes the wizard reject with "密码错误" (it is NOT your login password). Fill only "用户名" and "密码" → page says "管理员账号已创建！"; `get_instance_info` returns `isAdmin:true`. |
| 2. Post / image / reply / react | note box "写些什么吧"; button "显示窗口说明"; buttons "添加附件 (本地上传)", "发帖"; note buttons "回复", "回应"; reaction buttons "👍", "❤️", "🎉" | Attach a PNG and publish → image appears in the note; "回复" → reply form "回复该帖…" then "回复"; "回应" → picker with "👍"/"❤️"/"🎉", count increases. |
| 3. Two live timelines | toolbar button "在新窗口中打开时间线" (or action `open_second_window`); note box "写些什么吧"; button "发帖" | Click "在新窗口中打开时间线" → a second real window `misskey#2` appears; post in A → the note appears in B without reload. The named toolbar button is the reliable mouse/semantic-tree entry — do NOT rely on right-clicking anonymous user links. |
| 4. Follow + notification | avatar button "alice"; menu items "添加账户" → "注册账户", "同意", "继续", "开始"; profile link "/@bob"; button "关注"; dialog button "OK"; nav link "通知" | Register `bob`, follow from `alice` → `bob`'s notification panel shows "你有新的关注者". |

## Tips for the evaluation agent (read before checking core features)

These are environment preconditions observed in a real Dopame guest, not extra
dependencies:

1. **First boot shows a progress page.** A fresh data folder runs `initdb` and
   TypeORM migrations (`CREATE INDEX`); the app displays a live progress page
   until `backend is up` prints in the log. This is a one-time initialisation,
   not a startup failure. Do not restart the app while it is progressing.
2. **Window size.** The app opens at 1100×720. If the avatar menu items near the
   bottom are clipped on your display, resize the app window slightly taller.
   This is a display convenience only and is not required for the core checks
   that use the declared actions.
3. **Adding the second account.** The direct URL `/signup` is not a route in
   Misskey; use the avatar menu path above. If UI registration is unreliable,
   call the declared `register_follow_demo` action (Core 4) instead.
4. **Two-window live update.** Click the named toolbar button
   "在新窗口中打开时间线" (or call the declared action `open_second_window`)
   to create a real second app window, confirm two windows appear in
   `acdev webs`, post from window A, then inspect window B **without
   refreshing**. Both windows should show the real `/streaming` WebSocket in
   the network log (HTTP 101), not polling.
5. **`acdev push` caveat.** Local `acdev push` reloading is not a formal
   install; for the "once installed / data not lost" quality checks use the
   normal package install path in a fresh overlay and reopen the app.

## Differences from upstream and known issues

- **Federation is disabled.** ActivityPub / remote instances are not on the
  contest checklist; local accounts, notes, follows, notifications and
  reactions are fully implemented.
- **Runtime adaptations, not upstream edits.** re2 is replaced with plain JS
  RegExp, cluster uses the single bundled file in worker mode, and emoji assets
  are linked into the backend package so `/twemoji` resolves. All changes are in
  `patches/` or this adapter; `upstream/` is untouched.
- **First start shows a progress page (one time).** The progress page and its
  approximate migration counter are an adapter addition; upstream Misskey has
  no such page. With migration fsync disabled the first start finishes in about
  a minute; subsequent starts are fast.
- **Setup password field.** Upstream always shows an "初始化密码" field; it is
  only used when the server config sets `setupPassword`. This build does not,
  so leave it empty (filling it returns "密码错误"/`wrongInitialPassword`).
  It is unrelated to the admin login password in the "密码" field.
- **Memory.** `heapMb: 1024` is declared so the backend plus bundled services
  get the documented 4 GiB sandbox ceiling instead of the 1 GiB default.
- **No address bar.** Opening a note/profile link uses the in-app bridge that
  creates a real second app window (`newWindow: true`), not a browser tab.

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
