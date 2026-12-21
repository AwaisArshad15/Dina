#!/bin/bash
set -e
cd "$(dirname "$0")/.."
python3 build.py
python3 build.py --debug
for f in src/js/[0-9]*.js; do node --check "$f"; done
[ -d node_modules/jsdom ] || npm install --no-audit --no-fund --silent jsdom
for t in smoke content session; do echo "== $t"; node tests/$t.js; done
