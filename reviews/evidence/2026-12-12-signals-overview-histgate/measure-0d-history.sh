#!/bin/bash
# measure overview 0d at a commit, as the suite does: export, remove iono with that commit's own build_iono.py --keep-overview, minus bdcea3b signals.html
R=/home/claude/mother-earth; c=$1; T=$(mktemp -d); O=$(mktemp -d)/out
git -C $R archive $c | tar -x -C $T
base=$(git -C $R show bdcea3b:signals.html | wc -c)
if [ -f $T/signals-iono.js ]; then
  python3 -I $T/phase1/signals/build_iono.py disable --keep-overview --tree $T --payload $T/phase1/signals/iono/gr13l --out $O >/dev/null 2>&1 || { echo "$c disable-failed"; exit; }
  h=$(wc -c < $O/signals.html); mode=iono-removed
else h=$(wc -c < $T/signals.html); mode=no-iono; fi
echo "$(git -C $R rev-parse --short=8 $c) growth=$((h-base)) ($mode) whole=$(( $(wc -c < $T/signals.html) - base ))"
find $T $(dirname $O) -delete
