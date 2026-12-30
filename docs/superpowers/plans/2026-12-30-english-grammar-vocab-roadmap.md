# English Grammar & Vocabulary A0 → A2 Guided Course — Implementation Plan

> **For agentic workers:** Implement phase-by-phase (each phase is independently shippable and verifiable). Only register slugs in `src/shared/config/routes.ts` for lessons shipped in that phase.

**Goal:** Upgrade `/everyday-english` into a winding 6-stage CEFR A0 → A2 English Grammar & Vocabulary learning path (30 interleaved lessons, shared serpentine roadmap & mastery store, rich rule/contrast sections, and 6 zero-AI exercises).

**Architecture:** Extract the serpentine roadmap UI and defensive mastery progress store into a shared FSD widget (`src/widgets/course-roadmap/`) used by both `/phonetics` and `/everyday-english`; organize English lessons into ordered interleaved stages (`src/pages/everyday-french/model/english/stages.ts`); extend `EverydayLesson` with optional grammar rules, contrast pairs, and 3 new zero-AI grammar/vocab exercises; lazy-load every lesson via `import()`.

**Spec:** `docs/superpowers/specs/2026-12-30-english-grammar-vocab-roadmap-design.md`

## Global Constraints

- Follow `CODE_STYLE.md` and `REVIEW.md`: whole-word names, strict TypeScript (`noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`), no `any` / `!` / `as never`, `Button` / `IconButton` from `@/shared/ui/controls`, `lucide-react` icons only, `data-tooltip` (never `title`), CSS variables only, page component `≤ 180` lines, other components `≤ 330` lines.
- All user-facing texts in all 7 interface languages (`en, ru, fr, de, es, pt, it`) via the `translator` subagent; verify with `yarn check:texts`.
- Keep all 9 existing `/everyday-english/<slug>` URLs working identically; add new slugs to `ENGLISH_TOPICS` in `src/shared/config/routes.ts` only when those lessons ship.
- Tests are owned by the owner: record manual/unit/E2E verification items in `TESTING.md` without adding unsolicited test files.
- End every phase with: `yarn verify`, `yarn check:texts`, `yarn build`, `yarn perf:budget`, browser + axe-core checks in light & dark themes at 390 px and 1280 px, README + News updates, and a clean commit.

---

### Phase 1 + 2 (Combined Initial Launch): Shared Roadmap Infrastructure, Grammar Exercise Engines & Stages 0–2 (14 Live Lessons, A0 → A1)

**Goal:** Ship the full serpentine English roadmap on `/everyday-english`, integrate the 9 existing A0 lessons as Stages 0–1 with mastery tracking, add the rich lesson sections (`grammarRules`, `contrasts`) and 3 new zero-AI exercises (**Choose the right form**, **Build the sentence**, **Spot & fix the mistake**), and ship all 5 Stage 2 (`A1 — Daily life & Present Simple`) lessons.

**Files:**

- Create: `src/widgets/course-roadmap/` (`index.ts`, `model/progress.ts`, `ui/SerpentineRoadmap.tsx`, `ui/RoadmapHero.tsx`, `ui/RoadmapStageOverview.tsx`, `ui/SerpentineRoadmap.module.css`)
- Refactor: `src/pages/phonetics/model/progress.ts`, `src/pages/phonetics/ui/PhoneticsRoadmap.tsx` (adopt shared store & roadmap; remove unused `StageOverview.tsx` and `PhoneticsRoadmap.module.css`)
- Modify: `src/widgets/word-list/ui/Match.tsx` (add optional `onComplete` callback for mastery tracking)
- Modify: `src/pages/everyday-french/model/types.ts` (add optional `grammarRules`, `contrasts`, `choiceExercise`, `sentenceExercise`, `spotFixExercise`)
- Create: `src/pages/everyday-french/model/english/progress.ts`, `src/pages/everyday-french/model/english/stages.ts`
- Create: `src/pages/everyday-french/model/english/presentSimple.ts`, `dailyRoutine.ts`, `frequencyAdverbs.ts`, `freeTime.ts`, `presentSimpleQuestions.ts`
- Create: `src/pages/everyday-french/ui/EnglishRoadmap.tsx`, `EnglishGrammarSections.tsx`, `EnglishChoiceExercise.tsx`, `SentenceBuilderExercise.tsx`, `SpotFixExercise.tsx`, `ExerciseOutcome.tsx`, `EnglishGrammar.module.css`
- Modify: `src/pages/everyday-french/ui/EverydayFrench.tsx`, `EverydayLessonView.tsx`, `DialogueGapExercise.tsx`, `OrderDialogueExercise.tsx`, `EverydayFrench.module.css`
- Modify: `src/pages/everyday-french/model/lessons.ts`, `src/pages/everyday-french/model/english/cards.ts`, `src/pages/everyday-french/i18n/everydayFrench.ts`
- Modify: `src/shared/config/routes.ts`, `.agents/skills/check-a11y/all-pages.steps`, `README.md`, `TESTING.md`, `src/pages/news/model/news.ts`, `src/entities/news/model/seen.ts`

**Steps:**

- [ ] **Step 1:** Extract `courseProgress.ts` and `SerpentineRoadmap.tsx` (+ `RoadmapStageOverview.tsx` + CSS) and migrate `PhoneticsRoadmap` & `phonetics/model/progress.ts` with zero regressions.
- [ ] **Step 2:** Extend `EverydayLesson` types, wire `onComplete` into `Match`, `DialogueGapExercise`, and `OrderDialogueExercise`, and build `EnglishRoadmap`, `EnglishGrammarSections`, `ExerciseOutcome`, `EnglishChoiceExercise`, `SentenceBuilderExercise`, and `SpotFixExercise`.
- [ ] **Step 3:** Author Stage 2 (`A1 — Daily life & Present Simple`): `present-simple`, `daily-routine`, `frequency-adverbs`, `free-time`, and `present-simple-questions` with lazy loading and full 7-language copy via `translator`.
- [ ] **Step 4:** Register the 5 new slugs in `routes.ts`, update `all-pages.steps`, `README.md`, `TESTING.md`, and `news.ts`.
- [ ] **Step 5:** Run `yarn verify`, `yarn check:texts`, `yarn build`, `yarn perf:budget`, and verify `/everyday-english`, `/phonetics`, and new lessons + exercises in headless Chrome (390 px & 1280 px, light & dark, axe-core 0 violations).

---

### Phase 3: Stage 3 — Home, Town & Food (`A1` · 5 New Lessons)

**Goal:** Ship 5 interleaved A1 lessons covering `There is / There are`, `Around the home and town`, `A, an and the`, `Food, drink and ordering`, and `Some, any, much and many`.

**Files:**

- Create: `src/pages/everyday-french/model/english/thereIsAre.ts`, `homeAndTown.ts`, `articlesAThe.ts`, `foodAndCafe.ts`, `countableSomeAny.ts`
- Modify: `src/shared/config/routes.ts`, `src/pages/everyday-french/model/english/cards.ts`, `stages.ts`, `model/lessons.ts`, `all-pages.steps`, `README.md`, `TESTING.md`, `news.ts`

---

### Phase 4: Stage 4 — Right Now, Abilities & Shopping (`A1–A2` · 5 New Lessons)

**Goal:** Ship 5 interleaved A1–A2 lessons covering `Can, can’t and polite requests`, `Clothes and the weather`, `Present Continuous: right now`, `Present Simple vs Continuous`, and `Shopping, sizes and prices`.

**Files:**

- Create: `src/pages/everyday-french/model/english/canAndRequests.ts`, `clothesAndWeather.ts`, `presentContinuous.ts`, `simpleVsContinuous.ts`, `shoppingAndMoney.ts`
- Modify: `src/shared/config/routes.ts`, `src/pages/everyday-french/model/english/cards.ts`, `stages.ts`, `model/lessons.ts`, `all-pages.steps`, `README.md`, `TESTING.md`, `news.ts`

---

### Phase 5: Stage 5 — Past, Future & Comparisons (`A2` · 6 New Lessons)

**Goal:** Complete the A0 → A2 English path with 6 final lessons: `Past Simple: was, were and -ed`, `Travel, hotels and holidays`, `Irregular verbs and Did you…?`, `Bigger, better, the best`, `Going to and will for the future`, and `Have you ever…? (Present Perfect)`.

**Files:**

- Create: `src/pages/everyday-french/model/english/pastSimpleRegular.ts`, `travelAndHolidays.ts`, `pastSimpleIrregular.ts`, `comparatives.ts`, `futurePlans.ts`, `experiencesPresentPerfect.ts`
- Modify: `src/shared/config/routes.ts`, `src/pages/everyday-french/model/english/cards.ts`, `stages.ts`, `model/lessons.ts`, `all-pages.steps`, `README.md`, `TESTING.md`, `news.ts`
