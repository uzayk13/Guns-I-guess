#!/bin/zsh
# Build + headless smoke test. Fails if the build fails or the page throws errors.
#   test/check.sh [page] [waitMs] [extra shot.mjs args...]
set -e
cd "$(dirname "$0")/.."
npm run -s build
PAGE=${1:-index.html}; WAIT=${2:-6000}; shift 2 2>/dev/null || true
mkdir -p test/out
LOG=$(node test/shot.mjs "$PAGE" test/out/check.png "$WAIT" "$@")
echo "$LOG"
if echo "$LOG" | grep -qE "PAGEERROR|^error:|EVALERR"; then echo "CHECK FAILED"; exit 1; fi
echo "CHECK OK -> test/out/check.png"
