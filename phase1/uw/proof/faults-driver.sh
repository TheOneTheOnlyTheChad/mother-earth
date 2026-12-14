#!/bin/bash
# Stage 2.a fault-run driver (GPT proof review R1): a normal run must PASS (exit 0); each fault run must FAIL (exit 1) on
# exactly its NAMED rows — a fault run that fails for another reason, or passes, counts as a broken control.
# Usage (repo root, proof server at $BASE):  bash phase1/uw/proof/faults-driver.sh OUTDIR
set -u; O=$1; mkdir -p "$O"; bad=0; export NODE_PATH=${NODE_PATH:-/opt/npm-tools/node_modules}
run() { # label, expected exit, expected failed-id regex (whole list, exact), command (writes JSON to $O/$label.json)
  local label=$1 code=$2 want=$3; shift 3; "$@" "$O/$label.json" > "$O/$label.log" 2>&1; rc=$?
  got=$(python3 -c "import json,sys;d=json.load(open('$O/$label.json'));f=d.get('failed') or sorted({c['n'] for r in d.get('runs',[]) for c in r['checks'] if not c['ok']});print(','.join(f))" 2>/dev/null)
  if [ $rc -eq $code ] && echo "$got" | grep -Eqx "$want"; then echo "PASS  $label (exit $rc; failed=[$got])"; else echo "FAIL  $label (exit $rc, wanted $code; failed=[$got], wanted /$want/)"; bad=$((bad+1)); fi; }
run preserve-none 0 "" env FAULT=none node phase1/uw/proof/preserve2a.cjs
run preserve-hidden-caveat 1 "ST-158" env FAULT=hidden-caveat node phase1/uw/proof/preserve2a.cjs
run preserve-disabled-control 1 "PC-S27,PC-S27/act" env FAULT=disabled-control node phase1/uw/proof/preserve2a.cjs
run preserve-wrong-action 1 "PC-S27/act" env FAULT=wrong-action node phase1/uw/proof/preserve2a.cjs
run sheet-none 0 "" env FAULT=none node phase1/uw/proof/sheet2a.cjs
# non-modal: not top-layer (so Close/heading placement also fails), Tab escapes, background live, Escape inert, and the run cannot finish choosing
run sheet-non-modal 1 "Close ≥44×44 and fully visible; heading fully visible,Escape closes; focus returns to the chooser button,Tab / Shift\+Tab never reach the page behind,background inert: a control behind cannot take focus or a click,run completed,sheet open as a modal dialog, focus inside on the current subject" env FAULT=non-modal node phase1/uw/proof/sheet2a.cjs
run sheet-no-focus-return 1 "Escape closes; focus returns to the chooser button,choosing an item activates it, closes the sheet, focus to its heading" env FAULT=no-focus-return node phase1/uw/proof/sheet2a.cjs
run sri-browser 0 "" node phase1/uw/proof/sri-browser.cjs
echo "faults-driver: $([ $bad -eq 0 ] && echo 'all runs behaved as expected' || echo "$bad run(s) did not")"; exit $bad
