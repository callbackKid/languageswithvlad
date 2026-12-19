#!/bin/bash
source "$(dirname "$0")/common.sh"
read_tool

deny() {
  if [ "$agent" = codex ]; then
    jq -n --arg reason "$1" \
      '{hookSpecificOutput: {hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: $reason}}'
  else
    jq -n --arg reason "$1" '{decision: "deny", reason: $reason}'
  fi
  exit 0
}

command=$(jq -r '(.tool_input // .toolCall.args) | objects | .command // .cmd // .CommandLine // empty' <<<"$input")
if [ -n "$command" ]; then
  # Allow options before a subcommand and a remote before push flags.
  git_command='(^|[^[:alnum:]_.-])git[[:space:]]+([^;&|]*[[:space:]])?'
  arguments='[[:space:]]+([^;&|]*[[:space:]])?'
  force='(--force(-with-lease|-if-includes)?|--mirror|-[[:alpha:]]*f[[:alpha:]]*)([=[:space:];&|]|$)'
  normalized=$(tr -d "\042\047" <<<"$command")
  if grep -Eq "${git_command}[^;&|]*--no-verify|HUSKY=0" <<<"$normalized"; then
    deny "Run the pre-commit checks and fix any failures."
  fi
  if grep -Eq "${git_command}push${arguments}($force|[+])" <<<"$normalized"; then
    deny "Force pushes can overwrite remote history. Use a regular git push."
  fi
  if grep -Eq "${git_command}reset${arguments}--hard([[:space:];&|]|$)" <<<"$normalized"; then
    deny "A hard reset can discard local changes."
  fi
fi

# Check each patch target, including renames. Patch text can legitimately document these paths.
if [ "$tool" = apply_patch ]; then
  targets=$(jq -r '.tool_input | if type == "string" then . else .patch // .input // empty end' <<<"$input" |
    sed -nE 's/^\*\*\* (Add File|Update File|Delete File|Move to): //p')
  file=$(printf '%s\n%s' "$file" "$targets")
fi
if printf '%s\n%s' "$command" "$file" | jq -eRs 'test("(^|[^a-zA-Z0-9_.-])(\\.vercel(/|[^a-zA-Z0-9_.-]|$)|\\.env(?!\\.example($|[^a-zA-Z0-9_.-]))($|[^a-zA-Z0-9_-]))"; "i")' >/dev/null; then
  deny "Environment files and Vercel metadata are private."
fi

case "$tool" in Read | *read* | *view* | *list* | *search*) exit 0 ;; esac
if grep -Eq '(^|/)(yarn\.lock$|dist/|node_modules/)' <<<"$file"; then
  deny "Change source files and regenerate the lockfile or build output."
fi
exit 0
