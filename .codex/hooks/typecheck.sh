#!/bin/bash
# When the agent is about to finish a turn: typecheck the app and api/. On errors, the agent is sent
# back to fix them instead of stopping. Runs only when TypeScript files have uncommitted changes.
root=$(cd "$(dirname "$0")/../.." && pwd)
cd "$root" || exit 0
input=$(cat)
# a second stop after being sent back once: let it end, so a stuck error can't loop forever
[ "$(jq -r '.stop_hook_active // false' <<<"$input")" = "true" ] && exit 0
git status --porcelain | grep -qE '\.(ts|tsx)$' || exit 0

if ! errors=$(yarn -s typecheck 2>&1); then
  jq -n --arg reason "yarn typecheck failed. Fix these errors before finishing:
$errors" '{decision: "block", reason: $reason}'
fi
exit 0
