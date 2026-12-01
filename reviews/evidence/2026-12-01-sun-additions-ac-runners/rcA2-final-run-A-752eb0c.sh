cd /home/claude/mother-earth; export NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules
[ -z "$(git status --porcelain --untracked-files=no)" ] || { echo "DIRTY TREE: refusing to run"; exit 1; }
R=/tmp/rcA2; rm -rf $R; mkdir -p $R/abrk $R/brk; echo "HEAD $(git rev-parse HEAD)" > $R/summary.txt
s=$(date -u +%T); timeout 1500 node --no-warnings phase1/animals-tab-ui.test.cjs > $R/animals-tab-ui.log 2>&1; echo "animals-tab-ui exit=$? $s-$(date -u +%T): $(tail -1 $R/animals-tab-ui.log)" >> $R/summary.txt
for b in tp-sun-help-edited tp-sun-key-old tp-sources-proof-claim tp-sources-date-claim sr-sun-tag-gone; do s=$(date -u +%T); BREAK=$b timeout 1500 node --no-warnings phase1/animals-tab-ui.test.cjs > $R/abrk/$b.log 2>&1; echo "break $b exit=$? $s-$(date -u +%T): $(tail -1 $R/abrk/$b.log)" >> $R/summary.txt; done
for t in parker-data-ui sun-reference-ui skycraft-ui sun-globe; do s=$(date -u +%T); timeout 1200 node --no-warnings phase1/$t.test.cjs > $R/$t.log 2>&1; echo "$t exit=$? $s-$(date -u +%T): $(tail -1 $R/$t.log)" >> $R/summary.txt; done
python3 phase1/sunref/test_builders.py /tmp/sunin "/mnt/user-data/uploads/Documents--Mother Earth/_source-data/sun-parker-b/PSP_COHO1HR_MERGED_MAG_PLASMA_20241220_20241230_hapi.csv" > $R/test_builders.log 2>&1; echo "builders: $(tail -1 $R/test_builders.log)" >> $R/summary.txt
node phase1/moonsci/served_manifest.mjs --check >> $R/summary.txt 2>&1
timeout 1200 bash phase1/sunref/run_breaks.sh http://127.0.0.1:8899 $R/brk parker | tail -1 >> $R/summary.txt
echo "DONE $(date -u +%T)" >> $R/summary.txt
