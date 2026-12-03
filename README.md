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

`server.ts` is the adapter: it unpacks the archived production dependencies
(`runtime/node_modules.tar.xz`), starts both services, writes
`runtime/.config/default.yml` with `url: http://acde.local/` and a freshly
generated secret (no secret is committed), runs the upstream migrations once,
then starts `runtime/packages/backend/built/entry.js` and proxies every request
to it. On a fresh data folder the meta row only exists after the backend's first
boot, so the adapter opens registration and restarts the backend once so the
cached setting is reread.

## Checking the core features

Install only this app on a clean Dopame OS and open it:

1. **First account becomes admin.** Register the first username on the signup
   page. The account is returned with `isAdmin: true`, and `meta.rootUserId`
   equals that user's id.
2. **Post with an image, reply and react.** Upload a PNG to the drive, create a
   note with that `fileIds` entry — the note renders the image from `/files/...`.
   Reply to the note and add a 👍 / ❤️ / 🎉 reaction; the note's `reactions`
   counter increases and the author receives a notification.
3. **Two windows update live.** Both windows subscribe to the home timeline over
   the `/streaming` WebSocket (`homeTimeline` channel). A note posted in one
   appears in the other without a reload, pushed by the server rather than
   polled.
4. **Follow and notifications.** Follow another account, and that account's
   notification list gains a `follow` entry; a reply and a reaction produce
   `reply` and `reaction` entries the same way.

## Manager AI

Not declared. This app uses `entry: "/"` with the real Misskey frontend
(server-rendered); `acde:actions` handlers would have to be registered from
inside that frontend, which this migration does not modify. The optional
"manager can call" bonus is not claimed; no action declarations or handlers
are present, and none are described here.

## AI tools

Built with DeepSeek Harness using the acdev skill.
