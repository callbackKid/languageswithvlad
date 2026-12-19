# Shared by Antigravity and Codex. The Codex entry points are symlinks.
root=$(cd "$(dirname "$0")/../.." && pwd)
cd "$root" || exit 1
case "$0" in
  */.codex/hooks/* | .codex/hooks/*) agent=codex ;;
  *) agent=antigravity ;;
esac

read_tool() {
  input=$(cat)
  tool=$(jq -r '.tool_name // .toolCall.name // empty' <<<"$input")
  file=$(jq -r '(.tool_input // .toolCall.args) | objects |
    .file_path // .path // .notebook_path // .Path // .AbsolutePath // .TargetFile // .FilePath // empty' <<<"$input")
}

read_stop() {
  input=$(cat)
  jq -e '(.stop_hook_active // .continuationActive // false) or
    ((.terminationReason // "NO_TOOL_CALL") != "NO_TOOL_CALL")' <<<"$input" >/dev/null && exit 0
  decision=continue
  [ "$agent" = codex ] && decision=block
}
