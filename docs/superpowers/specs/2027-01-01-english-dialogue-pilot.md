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

## Phase 2: all live lessons

The remaining 12 topics now use four situated model exchanges each (four turns for A0, six for A1), with a context, a transfer task and transcript translations in all seven languages. Each gets two additional contextual reply questions. The two pilot lessons stay unchanged. Vocabulary cards, examples, images, grammar rules, contrasts, phrases and prior independent exercises are retained. The builders share scene conversion and continue to split gap and ordering scenes. No route, student progress key or mastery rule changes. Audio-first listening, branching and assessment changes remain later phases.

Phase 2 verification: compared the original and revised lesson records to confirm all 124 vocabulary cards in the remaining 12 lessons and all original independent grammar, phrase and exercise data are intact. Reviewed all 48 new dialogues (224 turns) and 24 new reply questions. Full verification, production build and localization audit pass. Headless browser checks cover all 14 English lessons and the French café lesson at 390 and 1280 px, light and dark, with both gap and ordering rounds completed for each rewritten lesson and choice feedback exercised. No new automated test files were added.

## Phase 3: listening and authored dialogue practice

- Every live English lesson includes two listening comprehension questions linked to its model scenes, plus one typed dictation from another scene. The options/text input are revealed only after actual audio completion. The transcript appears only after a response or an explicit unscored reading skip, with optional translations. No speech voice means the listening card is disabled; the model transcript remains readable. Failed/interrupted audio never unlocks graded answers.
- Every lesson has an authored conversation with two valid opening replies leading to distinct follow-up nodes and endings. An inappropriate reply receives an in-context clarification and a retry; it is not an AI judge or speaking proficiency score. The goal and UI instructions are localized in all seven languages. The replies are the language being learned.
- All model dialogues have whole-dialogue audio and transcript/translation controls when speech is available. Existing exercises and the mastery rule remain unchanged; listening scores are practice-only and skipped tasks are excluded. No new dependencies, routes or AI generation.

Phase 3 verification: all 14 live lessons completed both comprehension questions and dictation with simulated successful browser speech, both authored branch paths and repair choices, and transcript/translation reveal. Representative A0/A1 lessons also passed 390/1280 px and both themes; a French neighbour retained existing content. Missing/late voices, failed and stopped audio, and all-skipped scores were checked. The existing shared header contrast finding remains; axe found no additional issues in the new screens. Production build, startup budget, localization audit and full verification passed. Real browser voices and server audio were not auditioned by the headless checks.
