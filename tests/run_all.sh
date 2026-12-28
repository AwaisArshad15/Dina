#!/bin/bash
set -e
cd "$(dirname "$0")/.."
python3 build.py
python3 build.py --debug
for f in src/js/[0-9]*.js; do node --check "$f"; done
[ -d node_modules/jsdom ] || npm install --no-audit --no-fund --silent jsdom
for t in smoke content session parent; do echo "== $t"; node tests/$t.js; done

# Motion layer in a real browser (skipped when Playwright or Chrome is missing)
if python3 -c "import playwright" 2>/dev/null && [ -x /usr/bin/google-chrome ]; then
  python3 tests/motion.py || exit 1
  python3 tests/parent_file.py || exit 1
  python3 tests/zoom.py || exit 1
  python3 tests/ix.py || exit 1
  python3 -W ignore tests/ix3d.py || exit 1
python3 tests/resume.py || exit 1
fi
