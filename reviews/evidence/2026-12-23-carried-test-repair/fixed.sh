cd /home/claude/mother-earth
export NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules; unset HTTPS_PROXY HTTP_PROXY https_proxy http_proxy
python3 -m http.server 8899 --bind 127.0.0.1 >/dev/null 2>&1 & S=$!; sleep 1
for s in quakes-ships-status-ui osmc-reliability-ui; do { echo "after, plain server, start $(date -u +%FT%TZ)"; node --no-warnings phase1/$s.test.cjs; echo "exit $?"; } > /tmp/me-carried/after-$s.log 2>&1; done
{ echo "after, plain server, start $(date -u +%FT%TZ)"; VERBOSE=1 node --no-warnings phase1/place-ui.test.cjs; echo "exit $?"; } > /tmp/me-carried/after-place-ui-plain.log 2>&1
kill $S; sleep 1; python3 phase1/serve-core-on.py >/dev/null 2>&1 & S=$!; sleep 1
{ echo "after, serve-core-on.py, start $(date -u +%FT%TZ)"; node --no-warnings phase1/place-ui.test.cjs; echo "exit $?"; } > /tmp/me-carried/after-place-ui-coreon.log 2>&1; kill $S
