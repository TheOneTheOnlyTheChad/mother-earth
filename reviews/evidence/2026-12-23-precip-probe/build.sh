#!/bin/sh
# Bundle the reviewed probe unchanged; optional args fill in the window. Run in a folder with esbuild 0.28.2 and jsfive 0.4.2 installed: build.sh REPO OUT [FROM UNTIL]
set -e; NODE_PATH="$PWD/node_modules" npx esbuild "$1/phase1/precip/unattended/probe/probe.mjs" --bundle --format=esm --log-level=error --outfile="$2"
if [ -n "$3" ]; then sed -i "s|FROM: null, UNTIL: null|FROM: \"$3\", UNTIL: \"$4\"|" "$2"; fi
grep -o 'FROM: [^,]*, UNTIL: [^ ]*' "$2"; sha256sum "$2"; wc -c < "$2"
