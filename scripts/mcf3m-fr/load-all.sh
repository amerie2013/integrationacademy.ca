#!/usr/bin/env bash
# Loads the whole French MCF3M (MCF3M-FR). Run from the repo root: bash scripts/mcf3m-fr/load-all.sh [chapters]
# Every publisher updates in place, so rerunning after a network error is safe.
set -euo pipefail
CHS=("$@"); [ ${#CHS[@]} -eq 0 ] && CHS=(1 2 3 4 5 6 7 8)
D=scripts/mcf3m-fr
node $D/create-course.mjs --apply
for n in "${CHS[@]}"; do
  echo "================ chapter $n"
  node $D/lessons-publish.mjs $n --all --apply
  node $D/ws/build.mjs --ch=$n --apply
  node $D/bank/publish.mjs --ch=$n --apply
  node $D/asg/publish.mjs --ch=$n --apply
  node $D/written.mjs --ch=$n --apply
done
node $D/positions.mjs --apply
node $D/description.mjs --apply
node $D/verify-live.mjs
