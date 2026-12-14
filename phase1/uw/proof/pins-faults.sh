#!/bin/bash
# Stage 2.a pin/key negative controls (GPT proof review R2). Each fault is applied to an isolated copy of the tree and must
# produce its NAMED failure (the driver asserts the expected message and exit code; process success alone is not a pass).
# Usage: bash phase1/uw/proof/pins-faults.sh   (from the repo root)   exit 0 only if every control behaves as expected
set -u; ROOT=$(pwd); W=$(mktemp -d); fails=0
fresh() { rm -rf "$W/t"; mkdir -p "$W/t/phase1/uw"; cp "$ROOT"/*.html "$ROOT"/*.js "$ROOT"/*.css "$W/t/" 2>/dev/null; cp "$ROOT"/phase1/uw/*.mjs "$ROOT"/phase1/uw/expected-keys.json "$W/t/phase1/uw/"; cp -r "$ROOT/.git" "$W/t/.git"; }
expect() { # name, expected exit, expected regex, command...
  local name=$1 code=$2 re=$3; shift 3; out=$("$@" 2>&1); rc=$?
  if [ $rc -eq $code ] && echo "$out" | grep -Eq "$re"; then echo "PASS  $name  (exit $rc; matched /$re/)"; else echo "FAIL  $name  (exit $rc; wanted $code and /$re/)"; echo "$out" | sed 's/^/      /'; fails=$((fails+1)); fi; }
CHK() { UW_ROOT="$W/t" node "$W/t/phase1/uw/stamp.mjs" --check; }
fresh; expect "C0 unmodified copy passes" 0 "OK signals-gw.js" CHK
fresh; sed -i "s#;s.integrity='sha384-[^']*';arm(k,t0);document.body.appendChild(s)});\naddEventListener('pagehide',()=>{if(!s||orph)return;g++;drop();b.disabled=false;b.textContent=L;st.textContent='Stopped when you left. Nothing was loaded; open it again to load.'});#&#" "$W/t/signals.html"
python3 - "$W/t/signals.html" <<'P'
import re,sys; p=sys.argv[1]; s=open(p).read(); n=len(re.findall(r"(s\.src='signals-gw\.js\?v=\d+');s\.integrity='[^']*'",s)); s=re.sub(r"(s\.src='signals-gw\.js\?v=\d+');s\.integrity='[^']*'",r"\1",s); open(p,'w').write(s); print('removed',n)
P
expect "R2-a GW loader integrity removed (GPT's fault)" 1 "MISSING signals-gw.js" CHK
fresh; python3 - "$W/t/signals.html" <<'P'
import re,sys; p=sys.argv[1]; s=open(p).read(); s=re.sub(r"(s\.src='signals-gw\.js\?v=\d+';s\.integrity=)'[^']*'",r"\1''",s); open(p,'w').write(s)
P
expect "R2-b GW loader integrity empty" 1 "EMPTY signals-gw.js" CHK
fresh; python3 - "$W/t/signals.html" <<'P'
import re,sys; p=sys.argv[1]; s=open(p).read(); s=re.sub(r"(s\.src='signals-gw\.js\?v=\d+';s\.integrity=)'sha384-[^']*'",r"\1'sha256-abc'",s); open(p,'w').write(s)
P
expect "R2-c GW loader integrity malformed" 1 "MALFORMED signals-gw.js" CHK
fresh; python3 - "$W/t/signals.html" <<'P'
import re,sys; p=sys.argv[1]; s=open(p).read(); s=re.sub(r"(s\.src='signals-gw\.js\?v=\d+';)(s\.integrity='[^']*')",r"\1\2;\2",s); open(p,'w').write(s)
P
expect "R2-d GW loader integrity duplicated" 1 "DUPLICATE signals-gw.js" CHK
fresh; python3 - "$W/t/signals.html" <<'P'
import re,sys; p=sys.argv[1]; s=open(p).read(); s=re.sub(r"(c\.href='uw-host\.css\?v=\d+');c\.integrity='[^']*'",r"\1",s); open(p,'w').write(s)
P
expect "R2-e host stylesheet integrity removed" 1 "MISSING uw-host.css" CHK
fresh; python3 - "$W/t/signals.html" <<'P'
import sys; p=sys.argv[1]; s=open(p).read(); i=s.index("s.src='signals-sound.js?v="); s=s[:i]+"/*dup*/s.src='signals-sound.js?v=202612140901';"+s[i:]; open(p,'w').write(s)
P
expect "R2-f an extra reference to a pinned module" 1 "COUNT signals-sound.js" CHK
fresh; sed -i 's#<script src="signals.js?v=\([0-9]*\)">#<script src="signals.js?v=\1" integrity="sha384-x">#' "$W/t/signals.html"
expect "R2-g integrity on the plain-by-policy reference" 1 "UNEXPECTED signals.js" CHK
fresh; printf ' ' >> "$W/t/signals-gw.js"
expect "R2-h one byte added to signals-gw.js (kept from Stage 2.a)" 1 "DIFFERS signals-gw.js" CHK
fresh; expect "R2-i reuse the current key (kept)" 2 "REFUSED: signals-gw.js\?v=202612141101 has been used before \(working tree\)" env UW_ROOT="$W/t" node "$W/t/phase1/uw/stamp.mjs" --write signals-gw.js 202612141101
fresh; expect "R2-j reuse a historical released key (kept)" 2 "REFUSED: .*git history" env UW_ROOT="$W/t" node "$W/t/phase1/uw/stamp.mjs" --write signals-gw.js 202612050915
fresh; python3 - "$W/t/signals.html" <<'P'
import re,sys; p=sys.argv[1]; s=open(p).read(); s=re.sub(r"(s\.src='signals-gw\.js\?v=\d+');s\.integrity='[^']*'",r"\1",s); open(p,'w').write(s)
P
expect "R2-k --write refuses to stamp a reference whose integrity was removed" 2 "REFUSED: signals-gw.js reference has 0 integrity" env UW_ROOT="$W/t" node "$W/t/phase1/uw/stamp.mjs" --write signals-gw.js 202612149001
fresh; sed -i 's/signals-sound.js?v=202612140901/signals-sound.js?v=202612011600/' "$W/t/signals.html"
expect "R2-l one consumer left on an old key (keys-check, kept)" 1 "MISMATCH signals-sound.js" env UW_ROOT="$W/t" node "$W/t/phase1/uw/keys-check.mjs"
fresh; cp "$ROOT/phase1/uw/diff-confine.mjs" "$ROOT/phase1/uw/approved-files.json" "$ROOT/phase1/uw/approved-diffs.json" "$W/t/phase1/uw/"; expect "C1 approved-diff confinement passes on the unmodified copy" 0 "OK signals-sound.js" env UW_ROOT="$W/t" node "$W/t/phase1/uw/diff-confine.mjs"
fresh; cp "$ROOT/phase1/uw/diff-confine.mjs" "$ROOT/phase1/uw/approved-files.json" "$ROOT/phase1/uw/approved-diffs.json" "$W/t/phase1/uw/"; sed -i 's/Nothing plays until you press Play./Nothing plays until you press Play!/' "$W/t/signals-sound.js"
expect "R1-m an unreviewed edit to the released §4 module (frozen-base purpose)" 1 "DIFFERS signals-sound.js" env UW_ROOT="$W/t" node "$W/t/phase1/uw/diff-confine.mjs"
fresh; cp "$ROOT/phase1/uw/diff-confine.mjs" "$ROOT/phase1/uw/approved-files.json" "$ROOT/phase1/uw/approved-diffs.json" "$W/t/phase1/uw/"; printf '\n// stray\n' >> "$W/t/signals.js"
expect "R1-n an unreviewed edit to signals.js (bridge-only purpose)" 1 "DIFFERS signals.js" env UW_ROOT="$W/t" node "$W/t/phase1/uw/diff-confine.mjs"
fresh; expect "C2 stamping the plain-tag reference keeps the tag intact (round trip)" 0 "OK signals.js \?v=202612149002 plain by policy" bash -c 'UW_ROOT="'"$W"'/t" node "'"$W"'/t/phase1/uw/stamp.mjs" --write signals.js 202612149002 >/dev/null && grep -q "<script src=\"signals.js?v=202612149002\"></script>" "'"$W"'/t/signals.html" && UW_ROOT="'"$W"'/t" node "'"$W"'/t/phase1/uw/stamp.mjs" --check'
fresh; expect "C3 stamping a loader reference keeps the loader intact (round trip)" 0 "OK signals-gw.js \?v=202612149003 SRI" bash -c 'UW_ROOT="'"$W"'/t" node "'"$W"'/t/phase1/uw/stamp.mjs" --write signals-gw.js 202612149003 >/dev/null && grep -q "s.src=.signals-gw.js?v=202612149003.;s.integrity=.sha384-" "'"$W"'/t/signals.html" && UW_ROOT="'"$W"'/t" node "'"$W"'/t/phase1/uw/stamp.mjs" --check'
fresh; cp "$ROOT/phase1/uw/diff-confine.mjs" "$ROOT/phase1/uw/approved-files.json" "$ROOT/phase1/uw/approved-diffs.json" "$W/t/phase1/uw/"
expect "D1 deterministic confinement: v1 ledger reproduced with explicit --abbrev=8 (7/7) and not with 7 (0/7)" 0 "abbrev=8: 7/7.*" env UW_ROOT="$W/t" node "$W/t/phase1/uw/diff-confine.mjs" --legacy
fresh; cp "$ROOT/phase1/uw/diff-confine.mjs" "$ROOT/phase1/uw/approved-files.json" "$W/t/phase1/uw/"; git -C "$W/t" config core.abbrev 12; git -C "$W/t" config diff.algorithm histogram; git -C "$W/t" config diff.renames copies
expect "D2 v2 accepts the same reviewed bytes under hostile local git settings (abbrev 12, histogram, renames)" 0 "OK signals-gw.js: reviewed bytes" env UW_ROOT="$W/t" node "$W/t/phase1/uw/diff-confine.mjs"
fresh; cp "$ROOT/phase1/uw/diff-confine.mjs" "$ROOT/phase1/uw/approved-files.json" "$W/t/phase1/uw/"; printf ' ' >> "$W/t/signals-landsat.js"
expect "D3 v2: one changed byte fails" 1 "DIFFERS signals-landsat.js" env UW_ROOT="$W/t" node "$W/t/phase1/uw/diff-confine.mjs"
fresh; expect "D4 v2 --record refuses without the reviewed candidate id" 2 "REFUSED: --record needs" env UW_ROOT="$W/t" node "$W/t/phase1/uw/diff-confine.mjs" --record
# ---- Stage 2.b Moon page entries (moon.html loader for uw-moon.js / uw-moon.css) ----
fresh; expect "M0 unmodified copy: Moon proof host pinned in moon.html" 0 "OK uw-moon.js \?v=[0-9]+ SRI ×1 in moon.html" CHK
fresh; python3 - "$W/t/moon.html" <<'P'
import re,sys; p=sys.argv[1]; s=open(p).read(); s=re.sub(r"(s\.src='uw-moon\.js\?v=\d+');s\.integrity='[^']*'",r"\1",s); open(p,'w').write(s)
P
expect "M1 Moon host script integrity removed" 1 "MISSING uw-moon.js" CHK
fresh; python3 - "$W/t/moon.html" <<'P'
import re,sys; p=sys.argv[1]; s=open(p).read(); s=re.sub(r"(c\.href='uw-moon\.css\?v=\d+');c\.integrity='[^']*'",r"\1",s); open(p,'w').write(s)
P
expect "M2 Moon host stylesheet integrity removed" 1 "MISSING uw-moon.css" CHK
fresh; printf ' ' >> "$W/t/uw-moon.js"
expect "M3 one byte added to uw-moon.js" 1 "DIFFERS uw-moon.js" CHK
fresh; python3 - "$W/t/moon.html" <<'P'
import sys; p=sys.argv[1]; s=open(p).read(); i=s.index("s.src='uw-moon.js?v="); s=s[:i]+"/*dup*/s.src='uw-moon.js?v=202612142005';"+s[i:]; open(p,'w').write(s)
P
expect "M4 an extra reference to the Moon host" 1 "COUNT uw-moon.js" CHK
fresh; sed -i "s/uw-moon.js?v=[0-9]*/uw-moon.js?v=202612142001/" "$W/t/moon.html"
expect "M5 moon.html left on an earlier Moon host key (keys-check)" 1 "MISMATCH uw-moon.js" env UW_ROOT="$W/t" node "$W/t/phase1/uw/keys-check.mjs"
fresh; CUR=$(grep -o "uw-moon.js?v=[0-9]*" "$ROOT/moon.html" | cut -d= -f2); expect "M6 reuse the current Moon host key" 2 "REFUSED: uw-moon.js\?v=$CUR has been used before \(working tree\)" env UW_ROOT="$W/t" node "$W/t/phase1/uw/stamp.mjs" --write uw-moon.js "$CUR"
# ---- Stage 2.b Moon confinement (full tree copy; no opportunistic index writes into the real worktree) ----
mc() { rm -rf "$W/m"; cp -a "$ROOT" "$W/m"; }; MC() { GIT_OPTIONAL_LOCKS=0 UW_ROOT="$W/m" node "$W/m/phase1/uw/proof/moon-confine.mjs"; }
mc; expect "MC0 Moon confinement passes on the unmodified copy" 0 "moon-confine: all checks passed" MC
mc; printf ' ' >> "$W/m/moonsci.js"; expect "MC1 one byte added to a released Moon module" 1 "FAIL moonsci.js: DIFFERS from released" MC
mc; sed -i 's#</head>#<meta name="x" content="y">\n</head>#' "$W/m/moon.html"; expect "MC2 an edit to moon.html outside the gate block" 1 "FAIL moon.html minus the gate block DIFFERS" MC
mc; python3 - "$W/m/moon.html" <<'P'
import re,sys; p=sys.argv[1]; s=open(p).read(); m=re.search(r"\n<script>/\* Unified Workspace Stage 2\.b internal proof:.*?</script>(?=\n</body>)",s,re.S); s=s[:m.end()]+m.group(0)+s[m.end():]; open(p,'w').write(s)
P
expect "MC3 the proof gate block duplicated" 1 "FAIL moon.html: proof gate block found 2×" MC
mc; printf '\n// stray\n' >> "$W/m/signals.js"; expect "MC4 a file outside the Stage 2.b scope changed" 1 "outside the Stage 2.b scope: 1 — signals.js" MC
rm -rf "$W/m"
# ---- Stage 2.c Animals page entries (animals.html loader for uw-animals.js / uw-animals.css) ----
fresh; expect "A0 unmodified copy: Animals proof host pinned in animals.html" 0 "OK uw-animals.js \?v=[0-9]+ SRI ×1 in animals.html" CHK
fresh; python3 - "$W/t/animals.html" <<'P'
import re,sys; p=sys.argv[1]; s=open(p).read(); s=re.sub(r"(s\.src='uw-animals\.js\?v=\d+');s\.integrity='[^']*'",r"\1",s); open(p,'w').write(s)
P
expect "A1 Animals host script integrity removed" 1 "MISSING uw-animals.js" CHK
fresh; python3 - "$W/t/animals.html" <<'P'
import re,sys; p=sys.argv[1]; s=open(p).read(); s=re.sub(r"(c\.href='uw-animals\.css\?v=\d+');c\.integrity='[^']*'",r"\1",s); open(p,'w').write(s)
P
expect "A2 Animals host stylesheet integrity removed" 1 "MISSING uw-animals.css" CHK
fresh; printf ' ' >> "$W/t/uw-animals.js"
expect "A3 one byte added to uw-animals.js" 1 "DIFFERS uw-animals.js" CHK
fresh; python3 - "$W/t/animals.html" <<'P'
import sys; p=sys.argv[1]; s=open(p).read(); i=s.index("s.src='uw-animals.js?v="); s=s[:i]+"/*dup*/s.src='uw-animals.js?v=202612142231';"+s[i:]; open(p,'w').write(s)
P
expect "A4 an extra reference to the Animals host" 1 "COUNT uw-animals.js" CHK
fresh; sed -i "s/uw-animals.js?v=[0-9]*/uw-animals.js?v=202612142230/" "$W/t/animals.html"
expect "A5 animals.html left on an earlier Animals host key (keys-check)" 1 "MISMATCH uw-animals.js" env UW_ROOT="$W/t" node "$W/t/phase1/uw/keys-check.mjs"
fresh; CUR=$(grep -o "uw-animals.js?v=[0-9]*" "$ROOT/animals.html" | cut -d= -f2); expect "A6 reuse the current Animals host key" 2 "REFUSED: uw-animals.js\?v=$CUR has been used before \(working tree\)" env UW_ROOT="$W/t" node "$W/t/phase1/uw/stamp.mjs" --write uw-animals.js "$CUR"
mc; ACF() { GIT_OPTIONAL_LOCKS=0 UW_ROOT="$W/m" node "$W/m/phase1/uw/proof/animals-confine.mjs"; }
mc; expect "AC0 Animals confinement passes on the unmodified copy" 0 "animals-confine: all checks passed" ACF
mc; printf ' ' >> "$W/m/animals-journey.js"; expect "AC1 one byte added to a released Animals module" 1 "FAIL animals-journey.js: DIFFERS from released" ACF
mc; sed -i 's#</head>#<meta name="x" content="y">\n</head>#' "$W/m/animals.html"; expect "AC2 an edit to animals.html outside the gate block" 1 "FAIL animals.html minus the gate block DIFFERS" ACF
mc; printf '\n// stray\n' >> "$W/m/signals.js"; expect "AC3 a file outside the Stage 2.c scope changed" 1 "outside the Stage 2.c scope: 1 — signals.js" ACF
rm -rf "$W/m"
rm -rf "$W"; echo "pins-faults: $([ $fails -eq 0 ] && echo 'all controls behaved as expected' || echo "$fails control(s) did not")"; exit $fails
