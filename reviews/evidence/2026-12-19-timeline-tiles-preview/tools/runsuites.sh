#!/bin/bash
# runsuites.sh LABEL ROOT MODE : the released Timeline suites against ROOT served on 8899 (MODE full|plain), logs to OUT/LABEL-*.log
LABEL=$1; ROOT=$2; MODE=$3; OUT=${OUTDIR:-/home/claude/tlprev/suites}; mkdir -p $OUT
cd /home/claude/tlprev && (env -u HTTPS_PROXY -u https_proxy -u HTTP_PROXY -u http_proxy node srv-mode.cjs $ROOT 8899 $MODE > /dev/null 2>&1 &) ; sleep 1
cd $ROOT
for s in timeline-ui.test.cjs timeline-axis.test.cjs timeline-travel-ui.test.cjs timeline-changes-ui.test.cjs timeline-mixed-assets.test.cjs timeline-story-ui.test.mjs timeline-finds-ui.test.mjs timeline-story-build.test.mjs timeline-finds-build.test.mjs timeline-changes-build.test.mjs timeline-catalogue-hub.test.mjs; do
  env -u HTTPS_PROXY -u https_proxy -u HTTP_PROXY -u http_proxy NODE_PATH=/opt/npm-tools/node_modules timeout 400 node --no-warnings phase1/$s > $OUT/$LABEL-$s.log 2>&1; echo "$LABEL $s exit=$? :: $(grep -E 'passed|PASS|FAIL' $OUT/$LABEL-$s.log | tail -1 | cut -c1-120)"
done
pkill -f "srv-mode.cjs $ROOT 8899" ; sleep 1
