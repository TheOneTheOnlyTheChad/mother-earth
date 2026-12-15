#!/usr/bin/env bash
# Expected-mode self-test (GPT Stage 2.c review R2): named negative and positive controls for expect-mode.cjs rev 2.
# Usage: run.sh  (needs NODE_PATH with playwright). Prints one line per control and exits non-zero if any control is wrong.
cd "$(dirname "$0")"; PRE="$(cd .. && pwd)/expect-mode.cjs"; PORT=${PORT:-8911}
python3 server.py $PORT & SV=$!; trap "kill $SV" EXIT; sleep 1; export BASE=http://127.0.0.1:$PORT; bad=0
c() { local name=$1 mode=$2 want=$3 extra=$4; out=$(env $extra UW_EXPECT=$mode SCEN=$name NODE_OPTIONS="--require $PRE" node scenario.cjs 2>&1); got=$?
  last=$( (echo "$out" | grep -m1 '^FAIL' || echo "$out" | grep 'UW_EXPECT' | tail -1) | cut -c1-190)
  if [ "$got" = "$want" ]; then r=OK; else r=WRONG; bad=1; fi; echo "$r  $name [$mode${extra:+ $extra}] exit $got (want $want) — $last"; }
c all-good proof 0
c all-hostless proof 3
c mixed-good-hostless proof 3
c mixed-hostless-good proof 3
c mixed-good-broken proof 3
c quick-close-hostless proof 3
c quick-close-slowhost proof 3
c navigate-away-slowhost proof 3
c declared-unloaded-ok proof 0 UW_EXPECT_UNLOADED_OK=1
c released-plain released 0
c released-mixed released 3
c released-quick-close-host released 3
exit $bad
