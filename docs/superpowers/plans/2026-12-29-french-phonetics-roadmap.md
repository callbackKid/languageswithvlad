# French Phonetics Zero-to-A1/A2 Guided Course — Implementation Plan

> **For agentic workers:** Implement phase-by-phase (each phase is independently shippable and verifiable). Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Evolve `/phonetics` from 15 standalone cards with 3 quizzes into a guided, FLE-aligned 7-stage zero-to-A1/A2 French phonetics course (32 lessons, 12 zero-AI exercise mechanics, integrated beginner vocabulary & grammar recycling, mastery progress, spaced sound review, and optional local self-recording).

**Architecture:** Refactor `src/pages/phonetics/` to lazy-load individual lesson payloads (`model/loader.ts`) from lightweight stage metadata (`model/stages.ts`), add a defensive `localStorage` mastery & spaced-review store (`model/progress.ts` via `useSyncExternalStore`), introduce a Guided / Full-page lesson experience, and roll out the new exercise runners and 17 new FLE-aligned lessons in six shippable phases.

**Tech Stack:** React 19 + TypeScript + Vite, FSD checked by Steiger, CSS Modules (`var(--…)` only), `lucide-react` icons, Web Speech / WaveNet (`/api/speech`), optional local `MediaRecorder` (no AI calls, no new npm dependencies).

**Spec:** `docs/superpowers/specs/2026-12-29-french-phonetics-roadmap-design.md`

## Global Constraints

- `CODE_STYLE.md` and `REVIEW.md` are binding: whole-word names, strict TypeScript (`noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`), no `any` / `!` / `as never`, `Button` / `IconButton` from `@/shared/ui/controls`, `lucide-react` icons only, `data-tooltip` (never `title`), CSS variables only, page component `≤ 180` non-blank lines, other components `≤ 330` lines.
- FSD boundaries: keep all phonetics logic/UI inside `src/pages/phonetics/` until a second page needs it; import from `@/shared/*`, `@/entities/*`, `@/features/sound-markup` via their public APIs.
- All new user-facing texts in all 7 languages (`en, ru, fr, de, es, pt, it`) via `translator` subagent; verify with `yarn check:texts`.
- Every existing `/phonetics/<slug>` URL keeps working identically; add new slugs to `PHONETICS_SLUGS` in `src/shared/config/routes.ts` only in the phase that ships those lessons.
- Tests are owned by the owner: do not add test files unless asked; record manual/unit/E2E verification items in `TESTING.md`.
- Every phase ends with: `yarn verify`, `yarn check:texts`, `yarn build`, `yarn perf:budget`, browser verification in light & dark theme at 390 px and 1280 px (`run-languageswithvlad` + `a11y`), README + News entry, and a clean commit.

## Review Focus

1. **Bundle budget:** Lazy-loaded lessons keep the `/phonetics` entry chunk small and `yarn perf:budget` well under its limits after every phase.
2. **No-voice & no-mic environments:** Audio-only exercises hide or gracefully fall back when `useVoiceAvailability()('fr')` is false; _Shadowing_ hides cleanly when `MediaRecorder` is absent and cleans up mic streams + object URLs on unmount.
3. **Corrupt / quota-full storage:** `asPhoneticsProgress` handles malformed JSON, missing fields, and `QuotaExceededError` without crashing or losing valid progress.
4. **Decodability & phonetic accuracy:** Every new lesson's words, IPA, sound colours, and quiz answers match strictly (zero uncoloured fallbacks, zero accidental nasal/digraph traps in Stage 1–2 starter word lists, zero homophone distractors).
5. **Cross-language consistency:** Rules, hints, and word meanings follow `useTranslationLanguage()('fr')`, UI controls follow the interface language, and `lang` attributes never bleed between French text and UI labels.

---

### Phase 1: Roadmap Shell, Lazy Lesson Loader & Mastery Store (Foundation)

**Goal:** Turn `/phonetics` into the 7-stage guided roadmap with soft unlocks, lazy lesson loading, a **"Next step"** card, mastery stars, **"Words you can now read"** counter, and cross-links to existing Vocabulary & Verbs pages — using the 15 existing lessons first.

**Files:**

- Create: `src/pages/phonetics/model/stages.ts` (7 stages with titles, CEFR tags, can-do goals, cross-links, lightweight lesson card metadata, and `wordCount`)
- Create: `src/pages/phonetics/model/loader.ts` (dynamic `import()` loader + cache for lesson modules)
- Create: `src/pages/phonetics/model/progress.ts` (`usePhoneticsProgress`, `recordExerciseResult`, `setPhoneticsViewMode`, `setShowMeanings`, `asPhoneticsProgress`, `wordsUnlockedCount`)
- Create: `src/pages/phonetics/ui/PhoneticsRoadmap.tsx` + `PhoneticsRoadmap.module.css`
- Move/Split: inline lessons from `src/pages/phonetics/model/frenchPhonetics.ts` into `src/pages/phonetics/model/lessons/` (`ou.ts`, `au.ts`, `u.ts`, `oi.ts`, `silentFinal.ts`, plus moving existing `alphabet.ts`, `soundA.ts`, `eiAi.ts`, `euEau.ts`, `shortWords.ts`, `finalE.ts`, `sZ.ts`, `letterG.ts`, `letterC.ts`, `silentH.ts`)
- Modify: `src/pages/phonetics/ui/PhoneticsPage.tsx` (thin orchestrator with async lesson loading, `<PageLoading>` / retry state, and `PhoneticsRoadmap`)
- Modify: `src/pages/phonetics/ui/PhoneticsDetail.tsx`, `src/pages/phonetics/ui/PhoneticsQuizExercise.tsx` (report completion + score + missed item IDs to `progress.ts`)
- Modify: `src/pages/phonetics/i18n/phonetics.ts` (7-language roadmap, stage, progress & mastery strings via `translator`)

**Steps:**

- [ ] **Step 1:** Split the 15 existing lessons into `model/lessons/*.ts`, add `model/stages.ts` and `model/loader.ts`, and verify every existing `/phonetics/<slug>` loads lazily with error + retry UI.
- [ ] **Step 2:** Implement `model/progress.ts` (`load`/`save` through `@/shared/lib/storage`, `useSyncExternalStore`, defensive `asPhoneticsProgress`, mastery threshold `≥ 80%` across ≥ 2 exercises or full check, cumulative decodable word count).
- [ ] **Step 3:** Build `PhoneticsRoadmap.tsx` with the top Hero Strip ("Next step" CTA, mastered count, "Words you can now read" counter), 7 stage sections with progress bars, soft-unlock status badges (`New` / `In progress` / `Mastered ★`), and clickable cross-links to matching `/everyday-french` and `/verbs` topics.
- [ ] **Step 4:** Wire `PhoneticsQuizExercise` completion callback into `recordExerciseResult`, translate all new strings into 7 languages, update `README.md`, `TESTING.md`, and `news.ts`.
- [ ] **Step 5:** Verify with `yarn verify`, `yarn check:texts`, `yarn build`, `yarn perf:budget`, and headless Chrome at 390 px / 1280 px (light & dark, axe-core 0 violations).

---

### Phase 2: Guided Bite-Sized Lesson Flow & Word Meanings on Cards

**Goal:** Give beginners an approachable 5-step guided flow inside every lesson (`Hear & Feel` → `Read Simple Words` → `Don't Confuse` → `Quick Practice` → `Real French Moment`) with 7-language word meanings right on example cards, while keeping a one-tap **`Guided` | `Full page`** toggle for teachers.

**Files:**

- Modify: `src/pages/phonetics/model/types.ts` (optional `meaning?: Record<UiLanguage, string>` and `group?: string` on `PhoneticsExample`; optional `colourSpellings` on `PhoneticsLesson`)
- Modify: `src/pages/phonetics/model/soundColours.ts` (support optional per-lesson `colourSpellings` overlay)
- Create: `src/pages/phonetics/ui/LessonStepHear.tsx`
- Create: `src/pages/phonetics/ui/LessonStepWords.tsx` (word-group headings, `Show meanings` toggle, tap-to-reveal per card, SoundMarkupBar)
- Create: `src/pages/phonetics/ui/LessonFlowBar.tsx` (`Guided | Full page` toggle + 5-step indicator)
- Modify: `src/pages/phonetics/ui/PhoneticsDetail.tsx`, `src/pages/phonetics/ui/Phonetics.module.css`
- Modify: `src/pages/phonetics/model/lessons/soundA.ts` (add 7-language meanings and 3 beginner groups: _2–3 letters_, _Everyday nouns_, _2–3 syllables_ as the reference template)
- Modify: `src/pages/phonetics/i18n/phonetics.ts` (7-language stepper and meaning-toggle labels)

**Steps:**

- [ ] **Step 1:** Extend `PhoneticsExample` with optional `meaning` and `group`, and support per-lesson `colourSpellings` in `soundColours.ts`.
- [ ] **Step 2:** Build `LessonFlowBar`, `LessonStepHear`, and `LessonStepWords` (using `Segmented` / `Checkbox` / `Button` from `@/shared/ui/controls`, clean `lang` scoping on French words vs translated meanings).
- [ ] **Step 3:** Wire `Guided` (default) and `Full page` modes in `PhoneticsDetail.tsx`, persisting choice in `progress.ts`, with a **"Next lesson →"** CTA on Step 5 and completion milestone banner on first mastery.
- [ ] **Step 4:** Enrich `soundA.ts` (and core Stage 1 existing lessons) with meanings and word groups; translate all new UI strings via `translator`.
- [ ] **Step 5:** Verify in browser (both Guided and Full page, 390 px & 1280 px, light & dark, axe-core) and run `yarn verify` + `yarn perf:budget`.

---

### Phase 3: New Beginner Exercise Engine (6 Core Interactive Mechanics)

**Goal:** Expand phonetics practice beyond 3 quiz types by shipping 6 modular, zero-AI exercise components that power the entire 7-stage syllabus.

**Files:**

- Modify: `src/pages/phonetics/model/types.ts` (typed schemas for `BinaryAudioQuestion`, `SilentTapQuestion`, `SortWordsQuestion`, `TileDictationQuestion`, `LiaisonSlotQuestion`)
- Create: `src/pages/phonetics/ui/SameDifferentExercise.tsx` (handles **Same or Different**, **Sound Radar**, **Intonation Arrow**, and **Hear the Grammar** via one clean binary/choice audio engine!)
- Create: `src/pages/phonetics/ui/SilentLetterExercise.tsx` (tactile tap-to-strike-out silent letters with keyboard support, graded diff, and audio reveal)
- Create: `src/pages/phonetics/ui/SoundSorterExercise.tsx` (2–3 sound buckets, tap word → tap bucket + keyboard shortcuts, instant feedback & audio)
- Create: `src/pages/phonetics/ui/TileDictationExercise.tsx` (hear word → tap grapheme tiles to assemble spelling, undo/clear, graded reveal)
- Create: `src/pages/phonetics/ui/LiaisonBuilderExercise.tsx` (clickable word boundaries: link `‿` vs separate `|`, audio reveal)
- Create: `src/pages/phonetics/ui/ShadowingCard.tsx` (optional local `MediaRecorder` record & **Model → Mine** comparison on sentences/dialogues; zero uploads, clean track/URL disposal)
- Modify: `src/pages/phonetics/ui/PhoneticsDetail.tsx` (render whichever exercise types a lesson declares, gating audio-only types on `useVoiceAvailability()('fr')`)
- Modify: `src/pages/phonetics/i18n/phonetics.ts` (7-language instructions, labels, and mic-denied status notes)

**Steps:**

- [ ] **Step 1:** Define exercise data types in `model/types.ts` and keep each component focused (`≤ 250` lines) with shared `ExerciseHead` and `role="status"` feedback.
- [ ] **Step 2:** Build `SameDifferentExercise` (covering Mechanics #1, #2, #4, #10), `SilentLetterExercise` (#7), `SoundSorterExercise` (#8), `TileDictationExercise` (#9), and `LiaisonBuilderExercise` (#11) — ensuring every one reports score & missed items to `progress.ts` and stops playback on next/close/unmount.
- [ ] **Step 3:** Build `ShadowingCard` (#12) with strict capability detection, mic permission error handling, `stopSpeaking()` coordination, and cleanup of `MediaStream` tracks and `URL.createObjectURL`.
- [ ] **Step 4:** Attach starter exercises to existing lessons (`a`: Same/Different + Tile Dictation; `u`/`ou`: Sound Sorter; `silent-final-letters`: Silent Letter Tap + Hear the Grammar; `de-des`: Hear the Grammar; `h-muet`: Liaison Builder) so every mechanic is live and testable immediately.
- [ ] **Step 5:** Translate all new UI texts via `translator`, update `TESTING.md` & `news.ts`, and verify every new exercise in headless Chrome (390 px & 1280 px, light & dark, axe-core + `yarn verify`).

---

### Phase 4: Stages 0, 1 & 2 Complete Zero-to-Identity Curriculum (6 New Lessons + 3 Checkpoints)

**Goal:** Make the first three stages (**Zero Knowledge → Self-Introduction**) 100% complete, strictly decodable, rich in simple useful vocabulary, and linked to `être`, `avoir`, and _Se présenter_.

**Files:**

- Create: `src/pages/phonetics/model/lessons/rhythmIntonation.ts` (Stage 0: `rhythm-intonation` — flat rhythm, final stress, `↘` vs `↗` question intonation)
- Create: `src/pages/phonetics/model/lessons/soundIY.ts` (Stage 1: `i-y` — 30+ simple `[i]` words with meanings)
- Create: `src/pages/phonetics/model/lessons/soundO.ts` (Stage 1: `o` — 30+ simple `[o]` / `[ɔ]` words with meanings)
- Create: `src/pages/phonetics/model/lessons/eAccents.ts` (Stage 2: `e-accents` — `é [e]` vs `è / ê [ɛ]` with A0–A1 words)
- Create: `src/pages/phonetics/model/lessons/uiOui.ts` (Stage 2: `ui-oui` — `je suis, huit, nuit, fruit` vs `oui, Louis`)
- Create: `src/pages/phonetics/model/lessons/elision.ts` (Stage 2: `elision` — `j’ai, j’habite, l’ami, l’école, c’est`)
- Create: `src/pages/phonetics/model/checkpoints/stage0to2.ts` (3 decodable mini-dialogues + stage review rounds)
- Create: `src/pages/phonetics/ui/StageCheckpointView.tsx`
- Modify: `src/pages/phonetics/model/stages.ts`, `model/loader.ts`, `model/pronunciation.ts`, `src/shared/config/routes.ts`

**Steps:**

- [ ] **Step 1:** Author the 6 lazy-loaded lessons with 7-language rules, meanings, sound colours, audio recordings, and curated exercises (using `translator` subagent for all non-English copy).
- [ ] **Step 2:** Refresh existing Stage 1–2 lessons (`ou`, `u`, `silent-final-letters`, `ei-ai`, `oi`) so their word cards include 7-language meanings and replace non-beginner examples where helpful without breaking existing quiz clarity.
- [ ] **Step 3:** Build `StageCheckpointView.tsx` and the 3 decodable Stage 0–2 mini-dialogues (_Premier bonjour_, _Un café et une salade_, _Bonjour, je m’appelle Léa_) with audio, Sound Colours, optional translation, and mixed stage review.
- [ ] **Step 4:** Register the 6 new lesson slugs + `stage-0..stage-2` checkpoint slugs in `routes.ts` and `all-pages.steps`; update `README.md`, `TESTING.md`, and `news.ts`.
- [ ] **Step 5:** Run full validation script (every word coloured, every answer has meaning, every sound choice has recording), `yarn verify`, `yarn check:texts`, `yarn perf:budget`, and browser + axe-core checks.

---

### Phase 5: Stages 3 & 4 — Nasal Vowels, Plural Articles & First Verbs (6 New Lessons + 2 Checkpoints)

**Goal:** Fill the biggest French phonetics gap (**nasal vowels** + **nasal↔oral gender grammar**) and connect Stage 4 directly to regular `-er` verbs, silent `-ent`, and everyday routine vocabulary.

**Files:**

- Create: `src/pages/phonetics/model/lessons/soundOn.ts` (Stage 3: `on` — `[ɔ̃]`)
- Create: `src/pages/phonetics/model/lessons/soundAnEn.ts` (Stage 3: `an-en` — `[ɑ̃]`)
- Create: `src/pages/phonetics/model/lessons/soundInUn.ts` (Stage 3: `in-un` — `[ɛ̃]`)
- Create: `src/pages/phonetics/model/lessons/nasalVsOral.ts` (Stage 3: `nasal-vs-oral` — `un/une`, `bon/bonne`, `italien/italienne`, _Hear the Grammar_ gender drill)
- Create: `src/pages/phonetics/model/lessons/eCaduc.ts` (Stage 4: `e-caduc` — `[ə]` vs dropped `e`)
- Create: `src/pages/phonetics/model/lessons/silentEnt.ts` (Stage 4: `silent-ent` — `il parle = ils parlent` vs `-ment` / `ils finissent`, _Silent Letter Tap_ + _Hear the Grammar_)
- Create: `src/pages/phonetics/model/checkpoints/stage3to4.ts` (_Dans ma maison_, _Une journée à Paris_)
- Modify: `src/pages/phonetics/model/stages.ts`, `model/loader.ts`, `model/pronunciation.ts`, `src/shared/config/routes.ts`

**Steps:**

- [ ] **Step 1:** Author the 6 lazy-loaded lessons + missing `SOUND_RECORDINGS` (`[ɔ̃]`, etc.) with 7-language rules, word meanings, sound colours, and grammar-by-ear drills (`translator` subagent).
- [ ] **Step 2:** Add meanings & upgraded exercises to existing Stage 3–4 lessons (`de-des`, `au`, `eu-eau`, `ez-e-er`).
- [ ] **Step 3:** Add Stage 3 and Stage 4 decodable checkpoint stories and register all new slugs in `routes.ts` and `all-pages.steps`.
- [ ] **Step 4:** Update `README.md`, `TESTING.md`, and `news.ts`; verify data integrity, `yarn verify`, `yarn check:texts`, `yarn perf:budget`, and browser + axe-core checks.

---

### Phase 6: Stages 5 & 6 + Spaced Sound-Pair Review (5 New Lessons + 2 Checkpoints + Retention Loop)

**Goal:** Complete the consonant & connected-speech stages (`ch/j`, `r`, `gn/ill/ph`, `liaison`, `enchaînement & spoken French`), ship the final two stage checkpoints, and activate the **Quick Sound Review** spaced-repetition warm-up on `/phonetics`.

**Files:**

- Create: `src/pages/phonetics/model/lessons/chJ.ts` (Stage 5: `ch-j` — `[ʃ]` vs `[ʒ]`)
- Create: `src/pages/phonetics/model/lessons/rFrench.ts` (Stage 5: `r-french` — `[ʁ]` in all positions)
- Create: `src/pages/phonetics/model/lessons/gnIllPh.ts` (Stage 5: `gn-ill-ph` — `[ɲ]`, `[j]`, `[f]`)
- Create: `src/pages/phonetics/model/lessons/liaison.ts` (Stage 6: `liaison` — mandatory `[z]`, `[n]`, `[t]` & forbidden links + _Liaison Builder_)
- Create: `src/pages/phonetics/model/lessons/enchainementSpoken.ts` (Stage 6: `enchainement-spoken` — carry-over + natural-speed listening awareness)
- Create: `src/pages/phonetics/model/checkpoints/stage5to6.ts` (_Au marché et à la gare_, _Week-end à Lyon_)
- Create: `src/pages/phonetics/model/spacedReview.ts` (1, 3, 7, 14, 30 day local-calendar scheduler + 6–8 item mixed warm-up builder)
- Create: `src/pages/phonetics/ui/QuickSoundReview.tsx`
- Modify: `src/pages/phonetics/ui/PhoneticsRoadmap.tsx`, `src/pages/phonetics/model/stages.ts`, `model/loader.ts`, `src/shared/config/routes.ts`

**Steps:**

- [ ] **Step 1:** Author the 5 lazy-loaded lessons + Stage 5–6 checkpoint stories with 7-language copy (`translator` subagent) and add meanings to existing Stage 5–6 lessons (`s-z`, `c`, `g`, `h-muet`).
- [ ] **Step 2:** Implement `model/spacedReview.ts` (reusing `@/shared/lib/dates` local calendar day helpers so midnight/DST behave like `entities/word/model/review.ts`) and `QuickSoundReview.tsx`, surfaced on the `/phonetics` Hero Strip whenever items are due.
- [ ] **Step 3:** Tag the 5 existing `READINGS` passages by recommended stage so beginners know when they are ready to read each passage aloud.
- [ ] **Step 4:** Register all remaining slugs in `routes.ts` and `all-pages.steps`; update `README.md`, `TESTING.md`, `tutorial.ts`, and `news.ts`.
- [ ] **Step 5:** Final full-project verification: `yarn verify`, `yarn check:texts`, `yarn build`, `yarn perf:budget`, and browser + axe-core sweep across `/phonetics`, roadmap, checkpoints, quick review, and sample lessons in light & dark themes at 390 px and 1280 px.
