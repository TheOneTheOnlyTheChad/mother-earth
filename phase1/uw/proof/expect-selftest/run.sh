#!/usr/bin/env bash
# Expected-mode self-test (GPT Stage 2.c review R2): named negative and positive controls for expect-mode.cjs rev 2.
# Usage: run.sh  (needs NODE_PATH with playwright). Prints one line per control and exits non-zero if any control is wrong.
cd "$(dirname "$0")"; PRE="$(cd .. && pwd)/expect-mode.cjs"; PORT=${PORT:-8911}
python3 server.py $PORT & SV=$!; trap "kill $SV" EXIT; sleep 1; export BASE=http://127.0.0.1:$PORT; bad=0
c() { local name=$1 mode=$2 want=$3; shift 3; local extra="$*"; out=$(env $extra UW_EXPECT=$mode SCEN=$name NODE_OPTIONS="--require $PRE" node scenario.cjs 2>&1); got=$?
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
# rev 3: the Earth page on both routes, per-page hosts, required target pages, forcing a suite-served body
c earth-root-good proof 0
c earth-index-good proof 0
c earth-both-routes-good proof 0 UW_EXPECT_PAGES=earth
c earth-root-hostless proof 3
c earth-index-hostless proof 3
c earth-mixed-root-good-index-hostless proof 3
c earth-mixed-index-good-root-broken proof 3
c earth-quick-close-slowhost proof 3
c earth-wrong-host proof 3
c earth-and-moon-good proof 0 UW_EXPECT_PAGES=earth,moon
c moon-only proof 3 UW_EXPECT_PAGES=earth
c earth-released-plain-both released 0 UW_EXPECT_PAGES=earth
c earth-released-host-on-root released 3
c force-suite-fulfil proof 0 UW_FORCE_PROOF=1
c suite-fulfil-unforced proof 3
exit $bad
