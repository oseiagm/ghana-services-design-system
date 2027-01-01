#!/bin/sh
# The same checks in Firefox or Safari's engine (webkit), in nine waves because these are slower.
#   pnpm exec playwright install firefox webkit      (once)
#   sh tests/other-browsers.sh http://localhost:4321/ firefox 1      (one wave)
#   sh tests/other-browsers.sh http://localhost:4321/ webkit         (all nine)
cd "$(dirname "$0")/.." || exit 1
if [ -z "$3" ]; then all=0; for wave in 1 2 3 4 5 6 7 8 9; do sh "tests/other-browsers.sh" "$1" "$2" $wave || all=1; done; exit $all; fi
export BROWSER=$2; url=$1; out=$(mktemp -d); bad=0; n=0
# A page check in Firefox takes about three seconds, and each part has about 200 to 400 pages.
run() { n=$((n+1)); case $1 in smoke-pages) most=1500;; *) most=150;; esac; ( timeout $most node "tests/$1.mjs" "$url" $2 > "$out/$n" 2>&1; echo "$2: ended with $?" >> "$out/$n" ) & }
case $3 in
  1) for part in forms focus header menu parts; do run smoke $part; done ;;
  2) for share in 1/4 2/4 3/4 4/4; do run smoke-pages "narrow $share"; done ;;
  3) for share in 1/6 2/6 3/6; do run smoke-pages "alone $share"; done ;;
  4) for share in 1/8 2/8 3/8 4/8; do run smoke-pages "light $share"; done ;;
  5) for share in 1/8 2/8 3/8 4/8; do run smoke-pages "dark $share"; done ;;
  6) for share in 4/6 5/6 6/6; do run smoke-pages "alone $share"; done ;;
  7) for part in parts cases example; do run react $part; done ;;
  8) for share in 5/8 6/8 7/8 8/8; do run smoke-pages "light $share"; done ;;
  9) for share in 5/8 6/8 7/8 8/8; do run smoke-pages "dark $share"; done ;;
  *) echo "Say which wave, from 1 to 9"; exit 1 ;;
esac
wait
echo "$BROWSER wave $3: $(cat "$out"/* | grep -c ' ok') behaviour checks ok"; grep -h 'checked' "$out"/*
[ "$(cat "$out"/* | grep -c 'ended with 0$')" -eq $n ] || bad=1
if grep -hE -A6 'FAIL|Error:|ended with [1-9]' "$out"/*; then bad=1; fi
exit $bad
