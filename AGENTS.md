# Cahier de français

A study app for language lessons: the teacher writes lessons, the app turns each one into vocabulary, verb tables and exercises for the student. React + TypeScript + Vite in `src/`, Vercel serverless functions in `api/` (Codex calls, Google Docs, Notion, Telegram, Zoom). [README.md](README.md) describes every feature and the project structure; read the relevant part before changing a feature.

## Rules

The code rules are in CODE_STYLE.md and are binding; follow them from the first line you write, not only when the hook complains:

@CODE_STYLE.md

## Commands

- `yarn verify` — lint, CSS lint, format check, typecheck, FSD layer rules (`yarn fsd`), dead code (`yarn knip`), interface texts and unused translation keys (`yarn check:texts`), API guards (`yarn check:api-security`), duplicate code (`yarn check:duplicates`), and unit tests (`yarn test`) for everything. Run it before saying a change is done.
- `yarn typecheck` — app, API and TypeScript tools together. `tsc -p .` alone misses `api/` and `tsconfig.tools.json`.
- `yarn lint:fix`, `yarn format` — fix what can be fixed automatically.
- `yarn start` — UI with the API functions (needs `.env.local`); `yarn dev` — UI only.

## Efficient collaboration

- Keep progress updates brief and useful.
- Group related changes into a coherent task when the requested scope allows it, so verification is not repeated after every small edit.
- During implementation, run focused checks for the affected area when they help catch a specific risk. Run `yarn verify` once after the completed batch, before reporting completion. If fixes follow that run, repeat the relevant checks and `yarn verify` on the final state.
- Keep the final reply to no more than five lines: the result, verification status, and the next recommended step. Give more detail when the owner asks for it or a material risk or blocker needs explanation.

## Planning and tests

- Use Brainstorming and TDD for large, not-yet-realized features. They are not required for small, well-scoped refactors or routine changes to existing features.
- Follow the testing ownership rule below: explain and guide the owner through writing tests; don't write tests unless asked.

## Working here

- **Check UI changes in the running app**, not just with the typecheck: the changed page and its neighbours, light and dark theme, 390 px wide.
- **Stored data is in students' browsers.** When changing the shape of a cached value, handle older entries on read (see `readAnalysis` / `readConjugation` in `src/entities/lesson/model/bank.ts`) or bump the key version (`an2:` → `an3:`); ask before bumping a key that forces re-paying Codex.
- **Prompts** live only in `api/_lib/prompts.ts`; whatever Codex returns goes through a `normalizeX` function in the `model/normalize.ts` of the slice it belongs to (`src/entities/lesson/model/normalize.ts`, `src/pages/text/model/normalize.ts`…).
- **Texts**: every new interface text in all seven languages in `src/shared/i18n/messages/`, or in the slice's `i18n/` segment when only that slice uses it; write the English, then hand the other six to the `translator` subagent. A change students will notice gets an entry in `src/pages/news/model/news.ts` (text only, no pictures; an entry about the teacher's tools gets `audience: 'teacher'`); a finished TODO item is removed from the local task notes in `DEVEL/`.
- **Teacher's tools** (only Make homework so far) are shown only with the teacher code (`useTeacher()` in `src/shared/config/teacher.ts`), and the server checks it too (`checkTeacher` in `api/_lib/http.ts`). A new one does both.
- **Help and tooltips**: a new page passes `guide` to `PageHead` (its Tutorial card, `src/shared/config/guides.ts`); an icon or icon button has `data-tooltip`, never `title`.
- **Tests and the backend**: the owner writes tests themselves to learn (Vitest, and a separate Express/Postgres repo). Explain, guide and review; don't write tests unless asked. What runs now and the test plan: `TESTING.md`; keep it true when a check or a step changes.
- **Direction**: lessons will move from the Google Doc / Notion into the app itself. Don't deepen the document-based flow when designing new features.
- **Git**: when a task changes the repository and all required checks and tests pass, use the `commit-and-push` skill to commit the task changes and push to the current branch's upstream, unless the owner directs otherwise. Report the result and propose the next step. Never `--no-verify`. Never read, print or commit `.env.local` or keys.
- **Code review**: follow the project checklist in [REVIEW.md](REVIEW.md).
- Talk to the owner in the language they write in (often Russian); code, comments and docs are in English.

## Session hygiene

Keep AI sessions short to avoid context rot (stale file views, diluted attention, and higher token cost):

- **One task, one session:** start a fresh session (or `/clear`) when switching to an unrelated task. What needs to persist lives in `AGENTS.md`, `CODE_STYLE.md`, `DEVEL/`, and git commits.
- **Write it down before clearing:** save lasting decisions to `DEVEL/` notes or a clear commit message before starting fresh.
- **Use `/compact` mid-feature** when a single task gets long, specifying which decisions to keep.
- **Plan large features first** so the plan survives across sessions.
