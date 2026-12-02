#!/bin/sh
# Apply all patches to the pinned upstream submodule.
set -e
ROOT=$(cd "$(dirname "$0")/.." && pwd)
cd "$ROOT"
for p in patches/*.patch; do
  echo "applying $p"
  git -C upstream apply "$ROOT/$p"
done
