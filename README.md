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

Install only this app on a clean Dopame OS and open it in a browser. All four
checks are done in the UI — no API calls, console commands or external tools
are needed.

1. **First account becomes admin.** On the signup page, register the first
   username (for example `alice`) and log in. Open Settings → Account; the
   account shows the administrator role. In Misskey the first registered
   account is the instance owner, so this happens automatically.

2. **Post with an image, reply, react.** On the home page, use the note box:
   attach a PNG and publish the note — the image appears in the post on the
   timeline. Click the reply button on that note and publish a reply; then
   click a reaction (👍, ❤️ or 🎉). The reaction count increases and a
   notification appears in the notification panel.

3. **Two windows update live.** Open the app in **two browser windows**, both
   logged in and showing the home timeline. In window A publish a note. Within
   a few seconds it appears in window B **without any refresh or reload**. The
   update is pushed over Misskey's real WebSocket streaming channel
   (`/streaming`, home timeline) — there is no polling.

4. **Follow and notifications.** Register a second account in a private
   browser window. From the first account open the second account's profile
   and click Follow. Switch to the second account: its notification panel shows
   a new follow notification without a reload. Replies and reactions produce
   reply and reaction notifications the same way.
## Manager AI

Not declared. This app uses `entry: "/"` with the real Misskey frontend
(server-rendered); `acde:actions` handlers would have to be registered from
inside that frontend, which this migration does not modify. The optional
"manager can call" bonus is not claimed; no action declarations or handlers
are present, and none are described here.

## AI tools

Built with DeepSeek Harness using the acdev skill.
