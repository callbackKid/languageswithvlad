#!/bin/bash
# When the agent is about to finish a turn: check all interface texts and News entries for
# missing or unused keys, placeholder/tag mismatches, bad quotes, and untranslated text.
# Runs whenever TypeScript files have uncommitted changes, since code edits can orphan a key.
source "$(dirname "$0")/common.sh"
read_stop

git status --porcelain | grep -qE '\.(ts|tsx)$' || exit 0

if ! errors=$(node_modules/.bin/tsx .agents/skills/audit-app/check-texts.ts 2>&1); then
  jq -n --arg decision "$decision" --arg reason "yarn check:texts failed. Fix these translation findings before finishing:
$errors" '{decision: $decision, reason: $reason}'
fi
exit 0
