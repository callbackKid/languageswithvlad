#!/bin/bash
source "$(dirname "$0")/common.sh"
read_tool
case "$tool" in *read* | *view* | *list* | *search*) exit 0 ;; esac
[ -n "$file" ] || exit 0
case "$file" in /*) ;; *) file="$root/$file" ;; esac
[ -f "$file" ] || exit 0
case "$file" in
  */../* | "$root"/node_modules/* | "$root"/dist/* | "$root"/.vercel/* | */.env*) exit 0 ;;
  "$root"/*) ;;
  *) exit 0 ;;
esac

case "$file" in
  *.ts | *.tsx | *.js | *.mjs) linter=eslint ;;
  *.css) linter=stylelint ;;
  *) linter= ;;
esac
if [ -n "$linter" ] && ! errors=$("node_modules/.bin/$linter" --fix "$file" 2>&1); then
  message="$linter errors left in $file after --fix:
$errors"
  if [ "$agent" = codex ]; then
    echo "$message" >&2
    exit 2
  fi
  jq -n --arg result "$message" '{overwriteResult: $result}'
  exit 0
fi
node_modules/.bin/prettier --write --ignore-unknown --log-level warn "$file" >&2 || true
[ "$agent" = antigravity ] && echo '{}'
exit 0
