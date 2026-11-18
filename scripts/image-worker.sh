#!/bin/bash
# Sequential image worker with exponential backoff for rate limits (429)
set -u
TASKS_FILE="$1"
while IFS='|' read -r out size prompt; do
  [ -z "$out" ] && continue
  if [ -s "$out" ]; then echo "SKIP $out"; continue; fi
  for i in 1 2 3 4 5 6; do
    timeout 240 z-ai image -p "$prompt" -o "$out" -s "$size" && [ -s "$out" ] && { echo "OK $out"; break; }
    wait=$((20 * i))
    echo "RETRY($i) $out — sleeping ${wait}s"; sleep $wait
    if [ "$i" = "6" ]; then echo "FAIL $out"; fi
  done
done < "$TASKS_FILE"
echo "ALL DONE"
