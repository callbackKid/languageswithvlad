# Tech debt and architecture backlog

A shared, agent-neutral engineering backlog for the current Google Docs workflow and the frontend code that will carry forward when lessons move to the separate backend. Remove items as they are fixed.

## Cost, performance, and reliability

- [ ] **Handle live-board delivery and reconnects.** Pictures are size-checked individually and sent together, so an oversized batch can fail silently; saved scenes drop deletion markers, allowing older peers to restore cleared strokes. Batch by encoded size, track delivery results, and retain deletion metadata. [Board canvas](src/pages/call/ui/BoardCanvas.tsx)
- [ ] **Set deadlines and measure costs at the AI boundary.** Track latency, timeouts, cache hits, token use, and duplicate requests without logging student content; coalesce identical in-flight analysis requests if repeat calls occur. [AI client](api/_lib/claude.ts)

## Maintenance and tooling

- [ ] **Align Vitest's Vite resolution.** Pin `"**/vite": "5.3.4"` in `package.json` `resolutions` so Vitest runs on the same Vite version as the app.
- [ ] **Review tooling dependencies.** Audit dev/tooling advisories rooted at `vercel`, `@vercel/node`, Vite, and Vitest.
- [ ] **Repair `.codex/hooks/` paths.** Resolve the checkout root dynamically instead of hardcoding an absolute path, and align payload parsing with current hook schemas.
- [ ] **Extend the standard accessibility sweep.** Include Phonetics and its practice round in [all-pages.steps](.agents/skills/check-a11y/all-pages.steps).

## Frontend design criteria (SOLID / KISS / DRY / GRASP)

Apply these when touching bulky components:

- **Single Responsibility:** keep separating request state, selection, and drill rendering in large slices (`VerbsTab`, `WordsTab`) when touching those features.
- **Open/Closed & Interface Segregation:** extend shared UI (`PageHead`, `InlineConfirm`, `CallCard`) through small props/slots; pass extracted rows/filters only the data and callbacks they use.
- **Liskov Substitution:** any replacement for `CallCard` must preserve mounted state while collapsed so calls and boards keep running.
- **Dependency Inversion:** keep loaders injected (`RoundLoader`) so UI stays decoupled from API details and easy to test.
- **Low Coupling:** keep feature styles co-located in `.module.css` files and avoid cross-slice global CSS overrides.
- **Information Expert:** keep word, verb, and homework identity keys defined once in their domain models.
