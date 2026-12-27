#!/bin/sh
# Runs every browser check against a running site, in parallel parts. sh tests/run.sh http://localhost:4321/
cd "$(dirname "$0")/.." || exit 1
out=$(mktemp -d)
for part in "light 1/2" "light 2/2" "dark 1/2" "dark 2/2" "narrow"; do node tests/smoke-pages.mjs "$1" $part > "$out/pages-$(echo "$part" | tr ' /' '--')" 2>&1 & done
for part in forms focus header parts; do node tests/smoke.mjs "$1" "$part" > "$out/$part" 2>&1 & done
node --test "tests/unit/*.test.mjs" > "$out/unit" 2>&1 &
node tests/links.mjs > "$out/links" 2>&1 &
wait
grep -hE 'pages checked|links checked|^ℹ (pass|fail)' "$out"/*
echo "behaviour checks ok: $(cat "$out/focus" "$out/header" "$out/parts" | grep -c ' ok')"
if grep -hE -A3 'FAIL|Error:|^✖|^ℹ fail [1-9]' "$out"/*; then exit 1; fi
