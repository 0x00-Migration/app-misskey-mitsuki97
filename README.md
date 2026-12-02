# Misskey for Dopame OS

A compact, self-contained Misskey-style social app that runs on the Dopame OS runtime (acdev 1.2.3). It keeps the familiar timeline / notes / reactions / follow / notifications experience while fitting entirely inside an app backend — no external services, no network federation, no CDN.

## Upstream

- Upstream project: [misskey-dev/misskey](https://github.com/misskey-dev/misskey)
- Upstream tag: **2026.11.1**
- Upstream license: **AGPL-3.0** (see [LICENSE](./LICENSE))

This repository is **a compatibility subset implementation for the Dopame runtime, not a line-by-line port of the upstream source**. The UI and API were reimplemented from scratch in TypeScript/JavaScript against the Misskey-style endpoints the app exposes. The upstream project and tag are credited as the inspiration and compatibility target; no upstream source files are copied here.

## Changes

The upstream architecture was reduced to what can run inside a single Dopame app backend:

- **PostgreSQL / Redis → local JSON persistence.** All accounts, tokens, notes, follows, notifications, events and uploads live in `ACDE_APP_DATA/state.json` and `ACDE_APP_DATA/uploads/`. Writes are atomic (tmp + rename); a corrupt state file is backed up and the app starts from an empty state. Passwords are hashed with scrypt (N=16384, r=8, p=1) and tokens are stored only as SHA-256 digests — never in plaintext.
- **re2 → JavaScript regular expressions.** Username and input validation use native JS `RegExp` (e.g. `^[A-Za-z0-9_]{2,32}$`) because the native re2 engine is not available in the runtime.
- **cluster workers → single process.** The backend is one `export default { fetch }` module; there is no job queue, worker pool or horizontal scaling.
- **federation is out of scope.** ActivityPub / WebFederation remote instances are not implemented. The app is local-only; every `/api/...` request is same-origin and served by the bundled backend.

## Services

- **Single backend:** `server.ts` (auto-discovered by acdev; no `backend` override in `acde.config.jsonc`). It handles only `/api/**` and returns 404 for everything else.
- **No external services:** there is no database, cache, message bus or object store to install or start.
- **Data directory:** `ACDE_APP_DATA` (also the backend's working directory). Persistent state is `state.json`; uploaded images are written to `uploads/` and served back at `/api/files/<id>`.
- **Socket:** the runtime reaches the backend through an acdev-managed socket — the backend opens **no TCP port**. Pages call it with plain same-origin `fetch('/api/...')`.
- **Real-time sync:** each window polls `GET /api/events?since=<seq>` every 2 seconds; the event sequence is strictly increasing so two windows stay in sync.

See [docs/api.md](./docs/api.md) for the full endpoint and envelope reference.

## Checking the core features

Run the app with `acdev dev` (or `acdev dev --headless` on a machine without a display), then open two windows ("multiple" is enabled) and verify:

1. **First account becomes admin.** Sign up the very first username; the account is marked administrator (a crown badge appears next to the name, and `/api/meta` reports `adminExists: true`). Logging in with the same credentials returns a session token.
2. **Post with an image, reply and react.** In a window, type a note, attach a PNG with the image picker and press Post — the note shows an image served from `/api/files/<id>`. Reply to that note from another account, then apply 👍 / ❤️ / 🎉; clicking the same reaction again removes it and the count updates.
3. **Two windows stay in sync in real time.** Log in as two users in two windows. A note posted in window A appears in window B within about 2 seconds (event polling), without reloading.
4. **Follow and notifications.** Follow another user from window A; reply to or react on A's note from window B. Switch to the Notifications view in window A — the follow, reply and reaction notifications are listed and can be marked as read.

For non-interactive verification, the four manager actions can be invoked directly, e.g. `acdev action misskey post_note '{"text":"hi"}'`.

## Manager AI

Four actions are declared in `acde.config.jsonc` and implemented in `src/actions.js`:

| Action | Purpose |
| --- | --- |
| `post_note` | Publish a note (text, optional image label / reply target) |
| `post_reply` | Reply to a note by id |
| `react_to_note` | Add or remove 👍 / ❤️ / 🎉 on a note |
| `follow_account` | Follow a user by username |

All actions validate their untrusted arguments, call the local backend with the caller's abort signal, and return the standard `{ ok: true, output }` / `{ error: { code, message } }` envelope.

## AI tools

Built with **DeepSeek Harness** using the **acdev skill** for SDK/CI setup, backend/frontend/action implementation, and end-to-end validation.
