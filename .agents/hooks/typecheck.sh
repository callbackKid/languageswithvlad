#!/bin/bash
# When the agent is about to finish a turn: typecheck the app and api/. On errors, the agent is sent
# back to fix them instead of stopping. Runs only when TypeScript files have uncommitted changes.
source "$(dirname "$0")/common.sh"
read_stop

git status --porcelain | grep -qE '\.(ts|tsx)$' || exit 0

if ! errors=$(yarn -s typecheck 2>&1); then
  jq -n --arg decision "$decision" --arg reason "yarn typecheck failed. Fix these errors before finishing:
$errors" '{decision: $decision, reason: $reason}'
fi
exit 0
