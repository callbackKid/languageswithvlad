# Tech debt and architecture backlog

A shared, agent-neutral engineering backlog for the current Google Docs workflow and the frontend code that will carry forward when lessons move to the separate backend. Remove items as they are fixed.

## Cost, performance, and reliability

- [ ] **Handle live-board delivery and reconnects.** Pictures are size-checked individually and sent together, so an oversized batch can fail silently; saved scenes drop deletion markers, allowing older peers to restore cleared strokes. Batch by encoded size, track delivery results, and retain deletion metadata. [Board canvas](src/pages/call/ui/BoardCanvas.tsx)

## Frontend design criteria (SOLID / KISS / DRY / GRASP)

Apply these when touching bulky components:

- **Single Responsibility:** keep separating request state, selection, and drill rendering in large slices (`VerbsTab`, `WordsTab`) when touching those features.
- **Open/Closed & Interface Segregation:** extend shared UI (`PageHead`, `InlineConfirm`, `CallCard`) through small props/slots; pass extracted rows/filters only the data and callbacks they use.
- **Liskov Substitution:** any replacement for `CallCard` must preserve mounted state while collapsed so calls and boards keep running.
- **Dependency Inversion:** keep loaders injected (`RoundLoader`) so UI stays decoupled from API details and easy to test.
- **Low Coupling:** keep feature styles co-located in `.module.css` files and avoid cross-slice global CSS overrides.
- **Information Expert:** keep word, verb, and homework identity keys defined once in their domain models.
