#!/bin/bash
# Before the agent uses a tool: hard stops for the rules in AGENTS.md that must never be broken.
# Secrets in .env files stay unread, the pre-commit hook can't be skipped, generated files aren't edited by hand.
# Antigravity sends {toolCall: {name, args}} on stdin; printing nothing leaves the decision to the usual permissions.
input=$(cat)
tool=$(jq -r '.toolCall.name // empty' <<<"$input")
command=$(jq -r '.toolCall.args.CommandLine // empty' <<<"$input")
path=$(jq -r '.toolCall.args | (.Path // .AbsolutePath // .TargetFile // .FilePath // empty)' <<<"$input")

deny() {
  jq -n --arg reason "$1" '{decision: "deny", reason: $reason}'
  exit 0
}

# .env, .env.local, .env.production… but not .env.example, which holds no secrets
is_env_file() { grep -qE '(^|/)\.env(\.[A-Za-z]+)*$' <<<"$1" && ! grep -qE '\.example$' <<<"$1"; }

if [ -n "$command" ]; then
  if grep -qE '\bgit\b.*--no-verify|HUSKY=0' <<<"$command"; then
    deny "Skipping the pre-commit hook is not allowed (AGENTS.md). Fix what the hook reports and commit again."
  fi
  if grep -qE '(^|[^A-Za-z0-9_.])\.env(\.[A-Za-z]+)*([^A-Za-z0-9_.]|$)' <<<"$command" && ! grep -qE '\.env\.example' <<<"$command"; then
    deny "Commands that touch .env files are blocked: they hold API keys. Ask the owner to check the value instead."
  fi
  exit 0
fi

[ -n "$path" ] || exit 0
case "$tool" in
  *read* | *view*)
    is_env_file "$path" && deny "Reading $path is blocked: it holds API keys. Ask the owner to check the value instead."
    ;;
  *)
    is_env_file "$path" && deny "Writing $path is blocked: it holds API keys. Ask the owner to change it."
    case "$path" in
      */yarn.lock) deny "yarn.lock is generated: change package.json and run yarn install instead." ;;
      */dist/* | */node_modules/*) deny "$path is generated: change the source and rebuild instead." ;;
    esac
    ;;
esac
exit 0
