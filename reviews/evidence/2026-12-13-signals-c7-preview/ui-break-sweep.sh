cd /home/claude/mother-earth
names=$(node -e "
const s=require('fs').readFileSync('phase1/signals-s2pair-ui.test.cjs','utf8');
const pick=n=>{const i=s.indexOf('const '+n+' = {');const j=s.indexOf('\n};',i);return [...s.slice(i,j).matchAll(/^  '([a-z0-9-]+)':/gm)].map(m=>m[1])};
console.log([...pick('BREAKS'),...pick('HOST_BREAKS'),...pick('HTML_BREAKS')].join(' '))")
: > /tmp/s2/sweep/ui-summary.txt
for n in $names; do
  out=$(BREAK=$n NODE_PATH=/opt/npm-tools/node_modules timeout 300 node phase1/signals-s2pair-ui.test.cjs 2>&1); rc=$?
  echo "$out" > /tmp/s2/sweep/ui-$n.log
  fails=$(echo "$out" | grep '^FAIL' | head -3 | cut -c1-110 | tr '\n' '|')
  summ=$(echo "$out" | grep -E "^BREAK .*: [0-9]+ passed, [0-9]+ failed$" | tail -1); nf=$(echo "$summ" | sed -E "s/.* ([0-9]+) failed/\1/"); if [ $rc -eq 1 ] && [ -n "$summ" ] && [ "$nf" -gt 0 ]; then v="CAUGHT($nf)"; else v="NOT-CAUGHT(rc=$rc)"; fi
  echo "$n $v $fails" >> /tmp/s2/sweep/ui-summary.txt
done
echo DONE >> /tmp/s2/sweep/ui-summary.txt
