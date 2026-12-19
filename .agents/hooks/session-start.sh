#!/bin/bash
# At the start of a session: a short briefing injected into the agent's context, so it starts knowing
# where the work stands.
source "$(dirname "$0")/common.sh"
# how many lines of uncommitted changes to show before cutting off
MAX_CHANGED_FILES=25

briefing() {
  echo "## Project state at session start"
  echo
  echo "Branch: $(git branch --show-current 2>/dev/null)"
  echo
  echo "Last commits:"
  git log --oneline -5 2>/dev/null | sed 's/^/  /'
  echo
  changes=$(git status --short 2>/dev/null)
  if [ -n "$changes" ]; then
    echo "Uncommitted changes ($(wc -l <<<"$changes" | tr -d ' ') files):"
    head -n "$MAX_CHANGED_FILES" <<<"$changes" | sed 's/^/  /'
  else
    echo "No uncommitted changes."
  fi
  if [ -f DEVEL/todo-backend.md ]; then
    echo
    echo "Open tasks in DEVEL/todo-backend.md (headings only; read the file for details):"
    grep -E '^#{2,4} ' DEVEL/todo-backend.md | sed 's/^/  /'
  fi
}

if [ "$agent" = codex ]; then
  briefing
else
  jq -n --arg text "$(briefing)" '{injectSteps: [{systemMessage: {systemMessage: $text}}]}'
fi
exit 0
