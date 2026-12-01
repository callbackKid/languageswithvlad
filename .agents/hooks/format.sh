#!/bin/bash
# After the agent edits a file: fix it with ESLint and Prettier, the same tools the pre-commit hook runs.
# ESLint errors that can't be fixed are added to the tool's result, so the agent fixes them at once.
root=$(cd "$(dirname "$0")/../.." && pwd)
cd "$root" || exit 0
input=$(cat)
tool=$(jq -r '.toolCall.name // empty' <<<"$input")
file=$(jq -r '.toolCall.args | (.Path // .AbsolutePath // .TargetFile // .FilePath // empty)' <<<"$input")
case "$tool" in *read* | *view* | *list* | *search*) exit 0 ;; esac
[ -f "$file" ] || exit 0
case "$file" in "$root"/node_modules/* | "$root"/dist/*) exit 0 ;; "$root"/*) ;; *) exit 0 ;; esac

case "$file" in
  *.ts | *.tsx | *.js | *.mjs)
    if ! errors=$(node_modules/.bin/eslint --fix "$file" 2>&1); then
      jq -n --arg result "The edit was saved, but ESLint errors are left in $file after --fix. Fix them now:
$errors" '{overwriteResult: $result}'
      node_modules/.bin/prettier --write --ignore-unknown --log-level warn "$file" >/dev/null 2>&1
      exit 0
    fi
    ;;
esac
node_modules/.bin/prettier --write --ignore-unknown --log-level warn "$file" >/dev/null 2>&1
echo '{}'
exit 0
