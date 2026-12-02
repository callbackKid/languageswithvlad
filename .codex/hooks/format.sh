#!/bin/bash
# After an edit: fix the file with ESLint, Stylelint and Prettier, the same tools the pre-commit hook runs.
# Unfixable lint errors are returned via exit 2 so the agent fixes them at once.
root=$(cd "$(dirname "$0")/../.." && pwd)
cd "$root" || exit 0
input=$(cat)
file=$(jq -r '.tool_input.file_path // .tool_input.path // empty' <<<"$input")
[ -n "$file" ] || exit 0
case "$file" in /*) ;; *) file="$root/$file" ;; esac
[ -f "$file" ] || exit 0
case "$file" in "$root"/node_modules/* | "$root"/dist/*) exit 0 ;; "$root"/*) ;; *) exit 0 ;; esac

case "$file" in
  *.ts | *.tsx | *.js | *.mjs)
    if ! errors=$(node_modules/.bin/eslint --fix "$file" 2>&1); then
      echo "ESLint errors left in $file after --fix:" >&2
      echo "$errors" >&2
      exit 2
    fi
    ;;
  *.css)
    if ! errors=$(node_modules/.bin/stylelint --fix "$file" 2>&1); then
      echo "Stylelint errors left in $file after --fix:" >&2
      echo "$errors" >&2
      exit 2
    fi
    ;;
esac
node_modules/.bin/prettier --write --ignore-unknown --log-level warn "$file" >&2 || true
exit 0
