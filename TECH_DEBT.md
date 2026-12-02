# Tech debt and architecture backlog

A shared, agent-neutral engineering backlog for the current Google Docs workflow and the frontend code that will carry forward when lessons move to the separate backend. Remove items as they are fixed.

## Open bugs and data integrity

- [ ] **Separate language and document identities.** Spanish and Italian `la casa` share a streak, and removing a word in one document can remove it in another document with the same lesson date and number. Verb table selection already uses language-aware keys; word progress and document-scoped removal keys remain open. Keep existing stored fields and migrate on read. [Word progress](src/entities/word/model/progress.ts) · [Lesson removals](src/entities/lesson/model/removed.ts)
- [ ] **Check the writing revision before marking it done or including a correction.** A pending check can tick completion for a draft edited while the request was in flight, and a report can include an older correction while omitting the current draft. Match the result to the submitted revision. [Writing check](src/features/writing-task/ui/WritingTask.tsx) · [Report contents](src/features/send-to-teacher/model/report.ts)
- [ ] **Tell students when their work fails to save.** The storage helper ignores quota and blocked-storage errors, while Notes still shows “Saved on this device.” Return a save outcome for student-authored data and display it accurately. [Storage](src/shared/lib/storage.ts) · [Notes](src/widgets/lesson-view/ui/Notes.tsx)
- [ ] **Handle invalid lesson links explicitly.** An extra path segment is ignored, and an unknown lesson ID can silently open the newest lesson. Distinguish a valid lesson URL from a missing lesson and keep the destination clear. [Route parsing](src/shared/config/routes.ts) · [Lesson selection](src/app/App.tsx)

## Cost, performance, and reliability

- [ ] **Make analysis refresh one-shot.** After clicking **Read the lesson again**, switching tabs and returning can trigger a second forced request. A student report appended to the document also changes the lesson body hash. Clear the forced refresh after use, derive the hash from teaching content, and include the effective translation target in the cache identity when it falls back to the interface language. [Lesson view](src/widgets/lesson-view/ui/LessonView.tsx) · [Lesson hash](src/entities/lesson/lib/document.ts) · [Analysis cache](src/entities/lesson/model/bank.ts) · [Translation fallback](src/shared/config/translation.ts)
- [ ] **Check the Google Docs revision before inserting.** Writes use a numeric insertion index from an earlier read; if the document changes meanwhile, content can land under the wrong lesson. Require the read revision and recompute the position on conflict. [Google Docs insertion](api/_lib/google.ts)
- [ ] **Handle live-board delivery and reconnects.** Pictures are size-checked individually and sent together, so an oversized batch can fail silently; saved scenes drop deletion markers, allowing older peers to restore cleared strokes. Batch by encoded size, track delivery results, and retain deletion metadata. [Board canvas](src/pages/call/ui/BoardCanvas.tsx)
- [ ] **Set deadlines and measure costs at the AI boundary.** Track latency, timeouts, cache hits, token use, and duplicate requests without logging student content; coalesce identical in-flight analysis requests if repeat calls occur. [AI client](api/_lib/claude.ts)

## Maintenance and tooling

- [ ] **Align Vitest's Vite resolution.** Pin `"**/vite": "5.3.4"` in `package.json` `resolutions` so Vitest runs on the same Vite version as the app (see [AI_errors.md](AI_errors.md)).
- [ ] **Review tooling dependencies.** Audit dev/tooling advisories rooted at `vercel`, `@vercel/node`, Vite, and Vitest.
- [ ] **Repair `.codex/hooks/` paths.** Resolve the checkout root dynamically instead of hardcoding an absolute path, and align payload parsing with current hook schemas.
- [ ] **Rewrite [REVIEW.md](REVIEW.md) for this stack.** Replace checklist items from the previous stack (MUI, CRUD tables, `.po` files, `yarn ci:check`) with checks for storage compatibility, language identity, stale async results, accessibility, and request cost.
- [ ] **Extend the standard accessibility sweep.** Include Phonetics and its practice round in [all-pages.steps](.agents/skills/check-a11y/all-pages.steps).

## Frontend design criteria (SOLID / KISS / DRY / GRASP)

Apply these when touching bulky components:

- **Single Responsibility:** keep separating request state, selection, and drill rendering in large slices (`VerbsTab`, `WordsTab`) when touching those features.
- **Open/Closed & Interface Segregation:** extend shared UI (`PageHead`, `InlineConfirm`, `CallCard`) through small props/slots; pass extracted rows/filters only the data and callbacks they use.
- **Liskov Substitution:** any replacement for `CallCard` must preserve mounted state while collapsed so calls and boards keep running.
- **Dependency Inversion:** keep loaders injected (`RoundLoader`) so UI stays decoupled from API details and easy to test.
- **Low Coupling:** keep feature styles co-located in `.module.css` files and avoid cross-slice global CSS overrides.
- **Information Expert:** keep word, verb, and homework identity keys defined once in their domain models.
