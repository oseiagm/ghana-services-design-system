#!/bin/sh
# Runs every check against a running site, in parallel parts. sh tests/run.sh http://localhost:4321/
# Fails if any part fails, crashes or does not finish.
cd "$(dirname "$0")/.." || exit 1
out=$(mktemp -d)
part() { name=$1; shift; "$@" > "$out/$name" 2>&1; code=$?; [ $code -eq 0 ] || echo "FAIL $name stopped with code $code" >> "$out/$name"; echo done >> "$out/$name.end"; }
for p in "light 1/2" "light 2/2" "dark 1/2" "dark 2/2" "narrow"; do part "pages-$(echo "$p" | tr ' /' '--')" node tests/smoke-pages.mjs "$1" $p & done
for p in forms focus header parts; do part "$p" node tests/smoke.mjs "$1" "$p" & done
part unit node --test "tests/unit/*.test.mjs" &
part links node tests/links.mjs &
wait
ended=$(ls "$out"/*.end | wc -l)
grep -hE 'pages checked|links checked|^ℹ (pass|fail)' "$out"/*
echo "behaviour checks ok: $(cat "$out/focus" "$out/header" "$out/parts" | grep -c ' ok')"
[ "$ended" -eq 11 ] || { echo "FAIL only $ended of 11 parts finished"; exit 1; }
if grep -hE -A8 'FAIL|Error:|^✖|^ℹ fail [1-9]' "$out"/*; then exit 1; fi
