cd /home/claude/mother-earth
export SIGNALS_S2_SRC="/mnt/user-data/uploads/Documents--Mother Earth/_source-data/signals-sentinel2-c7"
names=$(python3 -c "import sys;sys.path.insert(0,'phase1/signals');import build_s2pair as B;print(' '.join(B.BREAKS))")
: > /tmp/s2/sweep/b-summary.txt
for n in $names; do
  out=$(BREAK=$n timeout 900 python3 phase1/signals/test_build_s2pair.py 2>&1 | grep -v -i 'deprecat\|ds.read\|new view'); rc=${PIPESTATUS[0]}
  echo "$out" > /tmp/s2/sweep/b-$n.log
  summ=$(echo "$out" | grep -E "^test_build_s2pair: [0-9]+ passed, [0-9]+ failed \(BREAK=$n\)$" | tail -1); nf=$(echo "$summ" | sed -E 's/.* ([0-9]+) failed.*/\1/')
  fails=$(echo "$out" | grep '^FAIL' | head -3 | cut -c1-100 | tr '\n' '|')
  if [ -n "$summ" ] && [ "$nf" -gt 0 ]; then v="CAUGHT($nf)"; else v="NOT-CAUGHT"; fi
  echo "$n $v $fails" >> /tmp/s2/sweep/b-summary.txt
done
echo DONE >> /tmp/s2/sweep/b-summary.txt
