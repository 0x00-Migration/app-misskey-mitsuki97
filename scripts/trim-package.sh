#!/bin/sh
# Remove files from the built .acde package that the app never reads at runtime.
# Run after `acdev build`; operates only on .acde/, never on tracked vendor/.
set -eu
ROOT=$(cd "$(dirname "$0")/.." && pwd)
PG="$ROOT/.acde/backend/vendor/services/pg"
removed=0
for target in "$PG/lib/bitcode" "$PG/share/man"; do
  if [ -d "$target" ]; then
    rm -rf "$target"
    echo "trimmed $target"
    removed=$((removed + 1))
  fi
done
echo "trim-package: removed $target(s)"
