#!/bin/bash
# Named-break runner for the Sun reference and Parker suites (Sun preview rev 2, GPT R4).
# For each break: run the suite with BREAK=<name>; require (1) the break applied (the suite exits with
# "break did not apply" otherwise), (2) a non-zero exit, and (3) the intended assertion among the FAIL lines.
# Usage: [ONLY="break ..."] phase1/sunref/run_breaks.sh <base-url> <out-dir> [reference|parker|all]
# Run from the repository root of a frozen tree; the suites read their page files from that tree.
set -u
BASE="${1:-http://127.0.0.1:8899}"; OUT="${2:-/tmp/sun-breaks}"; WHICH="${3:-all}"
mkdir -p "$OUT"; : > "$OUT/summary.tsv"
run() {  # suite break expected-substring
  if [ -n "${ONLY:-}" ] && [[ " $ONLY " != *" $2 "* ]]; then return; fi   # ONLY="a b": run just these breaks
  local suite="$1" brk="$2" want="$3" log="$OUT/$1--$2.log"
  local t0; t0=$(date -u +%H:%M:%S)
  BREAK="$brk" timeout 1800 node "phase1/$suite.test.cjs" "$BASE" > "$log" 2>&1; local ex=$?
  local applied=yes; grep -q "break did not apply" "$log" && applied=NO
  local hit=no; grep -F "FAIL" "$log" | grep -qF -- "$want" && hit=yes
  local verdict=CAUGHT; { [ $ex -eq 0 ] || [ $applied = NO ] || [ $hit = no ]; } && verdict=NOT-CAUGHT
  printf '%s\t%s\t%s\texit=%s\tapplied=%s\tintended=%s\t%s\t%s–%s\t%s\n' "$verdict" "$suite" "$brk" "$ex" "$applied" "$hit" "$(tail -1 "$log" | cut -c1-80)" "$t0" "$(date -u +%H:%M:%S)" "$want" >> "$OUT/summary.tsv"
}
if [ "$WHICH" != parker ]; then
  S=sun-reference-ui
  run $S no-shader        'C north pole region, default distance: every rendered pixel on an unsampled texel'
  run $S linear-mask      'every rendered pixel on an unsampled texel is the plain colour'
  run $S no-rewrite       'C the composite handed to the globe'
  run $S mirror           'D centre at Carrington'
  run $S lng-offset       'A readout names the source under the centre'
  run $S no-gen           'E1 …and nothing of it is left'
  run $S no-abort         'E1 …and nothing of it is left'
  run $S no-deadline      'E3 a mask that takes 17 s'
  run $S hidden-no-expiry 'F the three-hour limit passes while Reference is shown'
  run $S recent-paints    'F in Reference mode a recent picture is held'
  run $S reset-default    'A Reset: back to Reference'
  run $S no-contain       'H1 …both prepared textures freed exactly once'
  run $S old-texfrom      'H3 recent texture fails while being configured'
  run $S no-inner-abort   'H4 SunRef.prepare called with no signal'
  run $S no-sibling-abort 'H4 picture fails, mask pending: the sibling request is cancelled'
  run $S no-bitmap-close  'bitmaps closed'
  run $S r1a-late-words   'H3 (R1a) straight after the failed switch, before any tick'
fi
if [ "$WHICH" != reference ]; then
  P=parker-data-ui
  run $P round-bin    'B all 721 stops'
  run $P bridge       'no line crosses the gap or the partial hour'
  run $P zero-fill    'each series reads its own value and status from the file'
  run $P on-current   '… and even at that time no measurement is attached to it'
  run $P no-clip      'B both ends'
  run $P no-integrity 'E data file corrupt (one byte changed)'
  run $P no-halo       'B (R5) at every stop'
  run $P label-out     'B (R5) at every stop'
  run $P long-ring-arc 'B all 721 stops'
  run $P q-as-p        'G 22 Dec 12:00 reads the q wording'
  run $P q-joined      'G temperature chart: two lines, one dashed q hour'
  run $P no-temp-note  'G temperature chart carries its note'
  run $P cursor-property 'B the chart cursor covers the selected hour'
fi
echo "caught $(grep -c '^CAUGHT' "$OUT/summary.tsv") of $(wc -l < "$OUT/summary.tsv")"
