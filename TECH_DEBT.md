# Tech debt and architecture backlog

A shared, agent-neutral engineering backlog for the current Google Docs workflow and the frontend code that will carry forward when lessons move to the separate backend. Remove items as they are fixed.

## Cost, performance, and reliability

- [ ] **Handle live-board delivery and reconnects.** Pictures are size-checked individually and sent together, so an oversized batch can fail silently; saved scenes drop deletion markers, allowing older peers to restore cleared strokes. Batch by encoded size, track delivery results, and retain deletion metadata. [Board canvas](src/pages/call/ui/BoardCanvas.tsx)
