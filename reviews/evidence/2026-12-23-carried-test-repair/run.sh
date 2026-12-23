#!/bin/bash
# usage: run.sh <tree> <label> <suite...>
TREE=$1; L=$2; shift 2
unset HTTPS_PROXY HTTP_PROXY https_proxy http_proxy ALL_PROXY all_proxy
export NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules
cd "$TREE"; python3 -m http.server 8899 --bind 127.0.0.1 >/dev/null 2>&1 & SRV=$!; sleep 1
for s in "$@"; do o=/tmp/me-carried/$L-$s.log; { echo "tree $(git rev-parse HEAD) dirty:$(git status --porcelain | wc -l) start $(date -u +%FT%TZ)"; node --no-warnings phase1/$s.test.cjs; echo "exit $? end $(date -u +%FT%TZ)"; } >$o 2>&1; done
kill $SRV
