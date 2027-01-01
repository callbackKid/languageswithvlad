# English dialogue redesign: pilot

## Editorial standard

- A scene starts with a setting, a practical communicative goal, and a clear reason to talk. No filler turns to force vocabulary into a conversation.
- Pre-A1 (A0): short exchanges, formulaic expressions, visual/context support, and a restricted vocabulary. A1: natural follow-ups, time, preferences, and simple negotiation. A2: problems, alternatives, clarification and outcomes.
- Vocabulary cards and grammar examples remain independent from the dialogue count. Recycle prior words and use a small number of taught chunks.
- Keep titles and spoken English in the learned language; localize setting, role-play prompts, explanations and every transcript line in all seven supported languages.
- A gap needs one clear answer given the context. Ordering must have a defensible sequence. Use meaningful distractors rather than arbitrary incorrect grammar.
- Role-play tests whether learners can achieve a goal with novel details, not whether they remember a script. Teacher or self-assessment is appropriate for open responses.

## First isolated implementation

Introductions: first class, reception, leaving class, saying good night.
Free time: shared hobby, choosing an evening activity, talking about a photo, weekly hobbies.
Four full model dialogues per lesson, original vocabulary retained; natural-reply recognition added using the existing choice engine. Existing gap/order engines draw different scenes. Localized setting and transfer task accompany each model. The existing mastery rule, URLs and other lessons are unchanged.

## Next phases

1. Test these two pilots with actual learners and get editorial feedback.
2. Review the other 12 live lessons, rewrite or merge artificial scenes, preserve vocabulary and prior learning.
3. Add audio-first comprehension and transcription, progressively remove the visible word bank, and add authored branching replies. Use a listening mode that hides answers and handles unavailable speech voices.
4. Add information-gap role cards, independent speaking and shadowing with teacher/self-assessment. Keep automated scores separate from an unverified speaking rating.
5. Track grammar, vocabulary, comprehension and communication separately before revising mastery rules. Extend to the remaining 16 A1–A2 roadmap lessons without breaking routes or student progress.

No AI calls required for the pilot; no new dependencies.

## Pilot verification

- Manual headless checks of both lessons and their neighbouring English and French lesson at 390 px and 1280 px, light and dark: contexts and role-play prompts render, answer choices respond, no page overflow or uncaught browser errors.
- The seven-language text audit reports no findings. Axe reports the existing shared header sync-status contrast issue on both pilots and the unchanged Be and have lesson; no dialogue-specific findings.
- No new automated test files: the existing suite runs through the repository verification command.
