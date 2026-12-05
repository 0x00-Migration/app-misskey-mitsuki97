# Patches

All changes to the upstream Misskey source live here as reviewable patches. The
`upstream/` git submodule is pinned to the unmodified upstream release tag
`2026.11.1` (`f14aeee`); nothing in `upstream/` is edited in place.

## Applying

```sh
# from the repository root, after `git submodule update --init`
sh patches/apply.sh
```

## Patch index

| Patch | Why |
| --- | --- |
| `0001-re2-to-js-*.patch` (4 files) | `re2` is a V8-API native extension that the Dopame runtime cannot load. Each import is replaced with a plain-JS `RegExp` (`const RE2 = RegExp`), which the code uses only via `new RE2(pattern, flags).test(text)`. The migration shipped in `runtime/` mirrors the patched upstream migration so TypeORM's CLI does not load the native module while scanning migrations. |
| `0002-cluster-to-spawn-*.patch` (3 files) | Node's `cluster.fork()` re-executes the entry file implicitly. Dopame runs one bundled file, so the master now spawns that **same bundle in worker mode**: `spawn(process.execPath, [process.argv[1], 'worker'], { stdio: [..., 'ipc'] })`. `entry.ts` detects `process.argv[2] === 'worker'` instead of `cluster.isPrimary/isWorker`; `worker.ts` reports `ready` over the IPC channel. This is "同一个打包文件换模式运行", not clustering being disabled. |

## Native-module and service handling (not source patches)

The following adaptations are packaging/runtime concerns rather than edits to
upstream source, and are shipped in the app adapter (`src/` / `server.ts`) and
`vendor/`:

- PostgreSQL 16 and Redis 7 Linux x86_64 binaries ship in `vendor/services/`,
  initialised into the app data folder and reached over AF_UNIX / loopback.
- `postgres`/`initdb` have their compile-time sharedir rewritten from
  `/usr/share/postgresql/16` to a writable path; the bundled `share/` directory
  is linked there at startup.
- The compiled bundle in `runtime/packages/backend/built/` carries the same
  cluster-to-spawn change as the TS patches (minified JS cannot be rebuilt from
  source in the app: `entry: "/"` does not run build scripts). The prebuilt
  endpoint and logger bundles also import native `re2`, independently of the
  patched source files; run `bun scripts/patch-runtime-re2.mjs` after replacing
  the bundled runtime. The adapter does **not** set `MK_DISABLE_CLUSTERING`, so
  the master really spawns worker processes of the same bundled file. Verified
  in Linux: `disableClustering: false`, `Starting 1 worker...`, `Start worker
  process... pid: N`, with all core functions working.
- federation (ActivityPub / remote instances) is out of scope and disabled.
