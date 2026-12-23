cd /home/claude/mother-earth
export NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules; unset HTTPS_PROXY HTTP_PROXY https_proxy http_proxy
python3 -m http.server 8899 --bind 127.0.0.1 >/dev/null 2>&1 & S=$!; sleep 1
O=/tmp/me-carried/controls.log; : > $O
go(){ s=$1; b=$2; echo "### $s BREAK=$b" >> $O; BREAK=$b node --no-warnings phase1/$s.test.cjs >> $O 2>&1; echo "exit $?" >> $O; }
for b in no-gate down-as-sample keep-description sources-undefined sources-nan sources-word-search; do go quakes-ships-status-ui $b; done
for b in drop-line showing-without-records no-redraw keep-cells missing-field-is-failure failed-at-run no-degraded degraded-without-records cells-without-records count-without-records positions-copy-without-records old-page-mixed-assets old-page-throws; do go osmc-reliability-ui $b; done
for b in bare-start hub-row-on-failure zero-on-failure silent-failure no-soil-row down-as-withheld; do go place-ui $b; done
for r in 2 3; do for s in quakes-ships-status-ui osmc-reliability-ui place-ui; do go $s ""; done; done
kill $S
git worktree add -q --detach /home/claude/me-a22 b31b86b7244fa605b5d697ca9da1d25e448818d6
A=/tmp/me-carried/a22-by-release.log; : > $A
for c in b31b86b7 5f84b953 233523aa 2d2280ea; do git -C /home/claude/me-a22 checkout -q --detach $c; echo "### $c" >> $A; (cd /home/claude/me-a22; ONLY=A22 node --no-warnings phase1/animals-viewer.test.cjs) >> $A 2>&1; done
git -C /home/claude/me-a22 checkout -q --detach b31b86b7; sed -i '1s/^/<!-- stray edit -->/' /home/claude/me-a22/tides.html; echo "### b31b86b7 + stray tides.html edit (control)" >> $A; (cd /home/claude/me-a22; ONLY=A22 node --no-warnings phase1/animals-viewer.test.cjs) >> $A 2>&1
git worktree remove --force /home/claude/me-a22
echo DONE >> $O
