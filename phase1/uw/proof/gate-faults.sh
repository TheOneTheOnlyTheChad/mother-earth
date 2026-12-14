#!/bin/bash
# Stage 2.a gate disposition — fault controls for the adapted gates (GPT recheck review: "a gate adaptation must fail when an
# unreviewed module edit or protected asset edit is inserted"). Each fault is applied to a fresh full copy of this tree (with .git),
# served on its own port; the suite must FAIL and its failure list must contain the named row(s).
# Usage (repo root): bash phase1/uw/proof/gate-faults.sh OUTDIR    exit 0 only if every fault is caught by its named row
set -u; ROOT=$(pwd); O=$1; mkdir -p "$O"; W=$(mktemp -d); PORT=8897; bad=0
export NODE_PATH=${NODE_PATH:-/opt/npm-tools/node_modules:/home/claude/spike/node_modules}
fresh() { rm -rf "$W/t"; cp -a "$ROOT" "$W/t"; }
serve() { (cd "$W/t" && exec python3 -m http.server $PORT --bind 127.0.0.1 >/dev/null 2>&1) & SRV=$!; sleep 1; }
stop() { kill $SRV 2>/dev/null; wait $SRV 2>/dev/null; }
run() { # label, suite, required failed-row regex (each must appear), forbidden extra? no; command to apply the fault (in $W/t)
  local label=$1 suite=$2 want=$3 apply=$4; fresh; (cd "$W/t" && eval "$apply") > "$O/$label.apply.log" 2>&1
  serve; (cd "$W/t" && timeout 900 node phase1/signals-$suite.test.cjs http://127.0.0.1:$PORT) > "$O/$label.log" 2>&1; rc=$?; stop
  fails=$(grep -o '^FAIL [^ ]*' "$O/$label.log" | cut -d' ' -f2 | sort -u | paste -sd,)
  if [ $rc -ne 0 ] && echo ",$fails," | grep -Eq ",($want),"; then echo "PASS  $label: suite exit $rc, failed [$fails] includes /$want/"; else echo "FAIL  $label: suite exit $rc, failed [$fails], wanted /$want/"; bad=$((bad+1)); fi; }
# G1 an unreviewed edit to the §4 module, properly restamped with a fresh key (so only the reviewed-bytes guard can object)
run G1-unreviewed-sound-module soundscape-ui "0i-b" "sed -i 's/Nothing plays until you press Play\./Nothing plays until you press Play!/' signals-sound.js && node phase1/uw/stamp.mjs --write signals-sound.js 202612149101"
# G2 a protected §4 asset edited (one byte appended to SOURCE); module untouched
run G2-protected-sound-asset soundscape-ui "0i-a" "f=\$(ls assets/signals/sound/ | grep -i source | head -1); printf ' ' >> \"assets/signals/sound/\$f\"; echo edited \$f"
# G3 an unreviewed edit to signals.js outside the reviewed patch (a statement added), key restamped
run G3-unreviewed-signals-js-outside swelldir-ui "0i" "printf '\n// unreviewed\n' >> signals.js && node phase1/uw/stamp.mjs --write signals.js 202612149102"
# G4 a reviewed Unified Workspace fragment altered inside the patch (message text), key restamped
run G4-altered-uw-fragment swelldir-ui "0i" "sed -i \"s/'Released. Nothing is shown; you can load it again.'/'Released. Nothing shown.'/\" signals.js && node phase1/uw/stamp.mjs --write signals.js 202612149103"
# G5 GW module over its new current limit (33,000 B): 300 B comment appended, restamped
run G5-gw-over-current-limit gw-ui "1h" "printf '\n/*%0300d*/\n' 0 >> signals-gw.js && node phase1/uw/stamp.mjs --write signals-gw.js 202612149104"
# G6 S2-pair module over 16,500 B
run G6-s2pair-over-current-limit s2pair-ui "0d" "printf '\n/*%0600d*/\n' 0 >> signals-s2pair.js && node phase1/uw/stamp.mjs --write signals-s2pair.js 202612149105"
# G7 soundscape module over 16,000 B
run G7-soundscape-over-current-limit soundscape-ui "0e" "printf '\n/*%0700d*/\n' 0 >> signals-soundscape.js && node phase1/uw/stamp.mjs --write signals-soundscape.js 202612149106"
# G8 signals.js integration delta over 3,000 B (a 300 B comment inside the IIFE end), restamped
run G8-signals-js-delta-over-limit swelldir-ui "0f" "printf '\n/*%0300d*/\n' 0 >> signals.js && node phase1/uw/stamp.mjs --write signals.js 202612149107"
rm -rf "$W"; echo "gate-faults: $([ $bad -eq 0 ] && echo 'every fault caught by its named row' || echo "$bad not caught as named")"; exit $bad
