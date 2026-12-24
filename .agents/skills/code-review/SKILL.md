---
name: code-review
description: Review a diff (staged, unstaged, or outgoing commits) in languageswithvlad against CODE_STYLE.md, REVIEW.md, FSD layer rules, multi-language support, storage compatibility, and UI/a11y regressions. Use when asked to review changes, check a diff, or before committing (for a full-app pass use /audit-app).
---

A focused review of the current diff that ends in a ranked list of findings. It **reviews and reports; it fixes nothing** unless the owner asks (or when invoked inside `commit-and-push` for clear blocking issues).

## 1. Collect the diff

```bash
git status --short --branch
git diff --staged --stat
git diff --stat
```

- Review staged changes when anything is staged; otherwise review unstaged changes and untracked files in scope.
- When commits are ahead of `@{upstream}`, include `git diff @{upstream}..HEAD`.
- Read every changed file around the hunk (not just the diff lines) so you see the surrounding component, state, or API handler.

## 2. Run mechanical checks

```bash
yarn -s verify
npx tsx .agents/skills/audit-app/check-texts.ts
```

Any failure here is a blocking finding. `yarn verify` includes the following checks, which also run before commits and in CI.

- ESLint rejects `as never` and fails on warnings (`--max-warnings=0`). Check that each remaining assertion follows a runtime guard.
- `yarn check:api-security` checks the shared POST guard and the structure of each handler, including the GET and teacher checks. Review new actions and any changes to the checker together.
- `yarn check:duplicates` reports both locations of blocks matching for at least 150 tokens. Also look for short or renamed copies and reuse existing helpers where the FSD layers allow it.

## 3. Check against `REVIEW.md` and `CODE_STYLE.md`

Walk through every changed area:

- **Correctness & regressions:** edge cases (0/1/2 items, empty strings, spaces, long input, emojis), grading accuracy, multi-language identity (`wordIdentity` / `verbIdentity` instead of raw spelling), and cross-document isolation.
- **React & async safety:** prefer React 19 APIs where they simplify the code (`ref` as a prop instead of `forwardRef`, `useTransition` / `useActionState` for async actions and pending state, `useDeferredValue` for heavy filtering, `useOptimistic` where appropriate); no side effects in render or state updaters, async effects guarded with `alive` / `AbortController` / request counter, busy states reset in `try/finally`, timers/listeners/object URLs/speech cleaned up on unmount.
- **Storage compatibility:** cached values read through `loadChecked` / `normalizeX` / `asFields`, older browser entries handled on read (never silently break existing students' `localStorage`).
- **Paid AI requests:** no duplicate requests on return visits or double submits; all prompts in `api/_lib/prompts.ts`; answers validated via `normalizeX`; `WaitingFact` + error "Try again" shown.
- **Server (`api/`):** POST handlers return on failed `await checkPost` before reading the body. Check rate limit buckets, GET response privacy, `await checkTeacher` for teacher tools and input validation with named limits. Ensure rejected requests make no upstream calls, handlers catch errors with `fail(response, error)`, and `snake_case` error codes map to `ERROR_TEXTS`.
- **UI, styles & a11y:** CSS variables only (both themes), `prefers-reduced-motion`, phone (`390 px`) and desktop (`1280 px`) fit with no sideways scroll, `lucide-react` icons (`size` + `aria-hidden="true"`) in buttons/controls (no raw Unicode/emoji glyphs like `×`, `✕`, `★`, `🔊`, `⚙️`, no hand-drawn inline `<svg>` icons, and `<IconButton variant="ghost">` instead of `btn ghost dismiss`), `aria-label` + `data-tooltip` (never `title`) on icon buttons, `role="group"` on toggle groups, `lang` on learned-language words and translations.
- **Texts & docs:** all 7 interface languages updated, News entry + `LATEST_NEWS_DATE` when student-visible, `README.md` / `TESTING.md` updated when needed, unrelated changes split into separate commits.

## 4. Report

Group findings into **Blocking** (bugs, security, broken checks, data loss), **Important** (UX, a11y, missing edge cases), and **Minor** (style, naming, docs). For each finding: `file:line`, what happens, and the concise fix. If there are no blocking issues, say so plainly in one line.
