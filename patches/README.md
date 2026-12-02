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
| `0001-re2-to-js-*.patch` (4 files) | `re2` is a V8-API native extension that the Dopame runtime cannot load. Each import is replaced with a plain-JS `RegExp` (`const RE2 = RegExp`), which the code uses only via `new RE2(pattern, flags).test(text)`. |

## Native-module and service handling (not source patches)

The following adaptations are packaging/runtime concerns rather than edits to
upstream source, and are shipped in the app adapter (`src/` / `server.ts`) and
`vendor/`:

- PostgreSQL 16 and Redis 7 Linux x86_64 binaries ship in `vendor/services/`,
  initialised into the app data folder and reached over AF_UNIX / loopback.
- `postgres`/`initdb` have their compile-time sharedir rewritten from
  `/usr/share/postgresql/16` to a writable path; the bundled `share/` directory
  is linked there at startup.
- cluster workers run from the same built entry in a single process via
  `MK_DISABLE_CLUSTERING=true` (Misskey's own switch).
- federation (ActivityPub / remote instances) is out of scope and disabled.
