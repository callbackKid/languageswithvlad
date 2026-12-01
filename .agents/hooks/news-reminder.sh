#!/bin/bash
# When the agent is about to finish a turn: if pages or styles changed but src/pages/news/model/news.ts didn't,
# remind it once that students may need a News entry (CODE_STYLE.md, "Before a commit").
# Each changed file is mentioned only once per conversation, so the reminder doesn't repeat every turn.
cd "$(dirname "$0")/../.." || exit 0
input=$(cat)
[ "$(jq -r '.continuationActive // false' <<<"$input")" = "true" ] && exit 0
[ "$(jq -r '.terminationReason // "NO_TOOL_CALL"' <<<"$input")" = "NO_TOOL_CALL" ] || exit 0
session=$(jq -r '.conversationId // "unknown"' <<<"$input")

news='src/pages/news/model/news.ts'
changed=$(git status --porcelain 2>/dev/null | cut -c4-)
grep -qxF "$news" <<<"$changed" && exit 0
visible=$(grep -E '^(src/shared/ui/|src/(entities|features|widgets|pages)/[^/]+/ui/|src/(entities|features|widgets|pages)/[^/]+/i18n/|src/app/|src/shared/i18n/messages/)' <<<"$changed")
[ -z "$visible" ] && exit 0

seen_file="${TMPDIR:-/tmp}/agent-news-reminder-$session"
touch "$seen_file"
new=$(grep -vxF -f "$seen_file" <<<"$visible")
[ -z "$new" ] && exit 0
echo "$new" >>"$seen_file"

jq -n --arg reason "These files students can see changed, but $news did not:
$new
If the change is something students will notice, add an entry for today to $news (all seven interface languages). If it isn't (a refactor, an invisible fix), say so in one line and finish." \
  '{decision: "continue", reason: $reason}'
exit 0
