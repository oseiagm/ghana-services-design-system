#!/bin/sh
# Runs every check against a running site, in parallel parts. sh tests/run.sh http://localhost:4321/
# Add 1, 2, 3 or 4 at the end to run only that wave.
# Fails if any part fails, crashes or does not finish.
cd "$(dirname "$0")/.." || exit 1
out=$(mktemp -d)
part() { name=$1; began=$(date +%s); shift; timeout 100 "$@" > "$out/$name" 2>&1; code=$?; echo "$name $(($(date +%s)-began))s" >> "$out/times"; [ $code -eq 0 ] || echo "FAIL $name stopped with code $code" >> "$out/$name"; echo done >> "$out/$name.end"; }
# Four waves, so that many browsers at once do not starve each other.
want=0
wave() { [ -z "$only" ] || [ "$only" = "$1" ]; }
only=$2
if wave 1; then want=$((want+8))
for p in forms focus header parts; do part "$p" node tests/smoke.mjs "$1" "$p" & done
part unit node --test "tests/unit/*.test.mjs" &
part links node tests/links.mjs &
part pages-narrow node tests/smoke-pages.mjs "$1" narrow &
part pages-alone-1 node tests/smoke-pages.mjs "$1" alone 1/2 &
wait
fi
if wave 2; then want=$((want+4))
for p in "light 1/4" "light 2/4" "light 3/4" "light 4/4"; do part "pages-$(echo "$p" | tr ' /' '--')" node tests/smoke-pages.mjs "$1" $p & done
wait
fi
if wave 4; then want=$((want+4))
for p in "dark 1/4" "dark 2/4" "dark 3/4" "dark 4/4"; do part "pages-$(echo "$p" | tr ' /' '--')" node tests/smoke-pages.mjs "$1" $p & done
wait
fi
if wave 3; then want=$((want+5))
part pages-alone-2 node tests/smoke-pages.mjs "$1" alone 2/2 &
for p in parts cases example; do part "react-$p" node tests/react.mjs "$1" "$p" & done
part security node tests/security.mjs "$1" &
wait
fi
echo "seconds: $(tr '\n' ' ' < "$out/times")"
ended=$(ls "$out"/*.end | wc -l)
grep -hE 'pages checked|links checked|^ℹ (pass|fail)' "$out"/*
echo "behaviour checks ok: $(cat "$out"/focus "$out"/header "$out"/parts "$out"/react-* "$out"/security 2>/dev/null | grep -c ' ok')"
[ "$ended" -eq "$want" ] || { echo "FAIL only $ended of $want parts finished"; exit 1; }
if grep -hE -A8 'FAIL|Error:|^✖|^ℹ fail [1-9]' "$out"/*; then exit 1; fi
