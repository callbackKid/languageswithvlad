# Code review checklist

Self-review and PR checklist tailored to this project (React + TypeScript + Vite + FSD in `src/`, Vercel serverless functions in `api/`). Automated rules (`eslint`, `stylelint`, `prettier`, `tsc`, `steiger`) are covered by `yarn verify`; this checklist covers what linters cannot judge.

## Code & architecture

- [ ] Read every changed file top to bottom; remove dead code and stale comments.
- [ ] Respect FSD layer boundaries (`shared` ← `entities` ← `features` ← `widgets` ← `pages` ← `app`) and keep pure logic in `lib/` or `model/`, not inside UI components.
- [ ] Avoid duplicating domain logic or helpers; reuse `src/shared/lib` and `src/shared/ui/controls`.
- [ ] Load secondary pages and heavy widgets lazily with `React.lazy()` + `<Suspense fallback={<PageLoading ... />}>` and error handling so the entry bundle stays within `yarn perf:budget`.
- [ ] Guard async effects against stale responses and unmount (`alive` flag, `AbortController`, or request counter); reset loading/disabled states in `try/finally` or `catch`.
- [ ] Escape user-supplied data placed into URLs with `encodeURIComponent`.

## Storage, languages & AI requests

- [ ] Never rename or break fields already stored in `localStorage` (`fr`, `ru`, `tr`, `p`, `f`, `inf`…); read cached data through `loadChecked` / `normalizeX` / `asFields` with a migration on read when shapes evolve.
- [ ] Check language identity: words, verbs, and caches do not collide across languages (French, German, Spanish, Portuguese, Italian, English) or across documents.
- [ ] Keep all prompts in `api/_lib/prompts.ts`; validate every server input with `text()` / `asLanguage` / `asLevels` and named limits; check `checkTeacher` on both client and server for teacher-only tools.
- [ ] Avoid unnecessary paid AI requests: cache results where expected, guard against duplicate submits, and verify return visits do not re-fetch.

## Forms, UI & accessibility

- [ ] Test bad inputs: empty string, spaces only, very long text, emojis, and special characters; disable submit while a request is in flight.
- [ ] Check changed screens and neighbours at phone (`390 px`) and desktop (`1280 px`) widths in both light and dark themes (no sideways scroll, no clipped/overflowing controls).
- [ ] Keep styles in component `.module.css` files using theme variables (`var(--…)`), never hardcoded colours; respect `prefers-reduced-motion`.
- [ ] Verify accessibility: visible label or `aria-label` on inputs, `aria-label` + `data-tooltip` (never `title`) on icon buttons, `role="group"` + `aria-label` on toggle groups, `lang` on learned-language text and translations, keyboard navigation works.
- [ ] Use `—` for empty values and `Intl` with the active UI locale for dates and numbers.

## Translations & docs

- [ ] Add every new user-facing string to all 7 interface languages (`en`, `ru`, `fr`, `de`, `es`, `pt`, `it`) via `useTranslation()` and run `npx tsx .agents/skills/audit-app/check-texts.ts`.
- [ ] Add a News entry in `src/pages/news/model/news.ts` (and bump `LATEST_NEWS_DATE` in `src/entities/news/model/seen.ts`) for student-visible changes.
- [ ] Update `README.md`, `TESTING.md`, or `DEVEL/TODO.md` when features, commands, or open tasks change.

## Final verification

- [ ] Run `yarn verify` (`eslint`, `stylelint`, `prettier --check`, `typecheck`, `fsd`) and `yarn test`.
- [ ] Run `yarn build` and `yarn perf:budget` when touching startup code, routes, or dependencies.
- [ ] Check the change in the running app (and run `check-a11y` for UI changes).
