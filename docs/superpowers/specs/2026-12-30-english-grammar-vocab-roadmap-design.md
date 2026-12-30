# English Grammar & Vocabulary Zero-to-A2 Guided Course — Design Spec & Roadmap

Date: 2026-12-30.

## Intent

Students learning English currently open **Vocabulary** (`/everyday-english`) and see a flat grid of 9 standalone A0 cards (`be-and-have`, `questions`, `possessive-adjectives`, `in-on-under`, `feelings`, `adjectives-and-colours`, `introductions`, `countries`, `classroom`) with no progression order, no mastery tracking, and no A1–A2 grammar or vocabulary lessons beyond A0.

Meanwhile, French students now have a winding serpentine learning path on `/phonetics` with a **Next step** card, stage-coloured stops, mastery progress, cumulative unlocked counters, stage overviews, and lazy-loaded zero-AI lessons.

This design upgrades `/everyday-english` into a **step-by-step CEFR A0 → A2 English Grammar & Vocabulary learning path** across **6 interleaved stages (30 lessons total: 9 existing A0 slugs preserved + 21 new A1–A2 lessons)**, keeping zero AI calls, full 7-language explanations and translations, lazy loading per lesson, and shared serpentine roadmap + progress infrastructure with `/phonetics`.

## Goals

- **Complete A0 → A2 interleaved grammar & vocabulary syllabus** across **6 ordered stages (30 lessons total)** aligned with standard CEFR beginner-to-elementary courses (_English File_, _Cambridge Empower_, _Essential Grammar in Use_).
- **Interleaved Grammar + Vocabulary spiral:** each stage mixes dedicated **Grammar** stops and **Vocabulary** stops (clearly badged on the serpentine road) that immediately recycle the same core words, phrases, and sentence structures.
- **Zero broken routes or duplicated content:** the 9 existing `/everyday-english/<slug>` A0 topics become **Stages 0 and 1** of the roadmap in pedagogical order, retaining their exact URLs, illustrations, audio, and 10-task drills while gaining mastery tracking.
- **Rich zero-AI grammar + vocabulary lessons:** clear **Grammar & Usage Rules** cards, **Don’t confuse** contrast pairs (common mistakes and key pairs like `do/does`, `a/the`, `Present Simple vs Continuous`), flippable word cards, spoken phrases, dialogues, and **up to 6 built-in zero-AI exercises**:
  1. **Choose the right form** (multiple-choice grammar & collocation drill with 7-language explanations and audio)
  2. **Build the sentence** (tap shuffled word tiles into natural English word order — great for questions, auxiliaries, and adverb placement)
  3. **Spot & fix the mistake** (find the error or choose the natural fix, with explanation and corrected audio)
  4. **Complete the dialogue** _(existing)_
  5. **Put the dialogue in order** _(existing)_
  6. **Match the translation / Match the pictures** _(existing)_
- **Shared architecture (zero duplication):** extract the winding serpentine roadmap (`src/widgets/course-roadmap/ui/SerpentineRoadmap.tsx` + `RoadmapStageOverview.tsx`) and the defensive `localStorage` mastery progress store (`src/widgets/course-roadmap/model/progress.ts`) so both `/phonetics` and `/everyday-english` use the same tested primitives.
- **Zero paid AI calls, fast bundle:** every lesson loads lazily on demand (`import()`) so `/everyday-english` stays well inside `yarn perf:budget`.

## Non-goals

- Replacing French `/everyday-french` topic cards or `/phonetics` (French keeps its existing Vocabulary cards and gains the shared `SerpentineRoadmap` UI without visual or URL regressions).
- Hard-locking lessons behind mandatory tests (teachers and returning students can open any lesson freely from the road).
- Adding AI-generated grading or paid server calls to the built-in English path.

## Anti-goals

- Breaking any of the 9 existing `/everyday-english/<slug>` URLs or losing picture-matching cards in `room`, `feelings`, or `adjectives`.
- Registering unbuilt lesson slugs in `routes.ts` or showing dead "Coming soon" stops on the winding road.
- Duplicating serpentine roadmap or progress-store code across `pages/phonetics` and `pages/everyday-french`.

## Decisions made with the owner

1. **Placement:** Upgrade `/everyday-english` directly into the winding roadmap, making the 9 existing English A0 lessons Stages 0–1 and adding new A1–A2 stages above them.
2. **CEFR range:** **A0 → A2** (~6 stages, 30 lessons total), shipped in clean, independently playable phases.
3. **Organization:** **Interleaved stages** mixing dedicated Grammar and Vocabulary stops (each badged as `Grammar` or `Vocabulary`) that recycle the same structures and words.
4. **Lesson format & exercises:** Rich grammar + vocabulary lessons with rule cards, contrast pairs, word cards, dialogues, and zero-AI exercises (**Choose the right form**, **Build the sentence**, **Spot & fix the mistake**, **Complete the dialogue**, **Put the dialogue in order**, **Match**).

---

## 1. The 6-Stage A0 → A2 English Curriculum Roadmap (30 Lessons)

Every stage pairs high-frequency communicative **Vocabulary** with the exact **Grammar** structures needed to use those words in real speech.

### Stage 0 — First steps (`A0` · 4 lessons, existing)

- **Can-do goal:** Greet people, introduce yourself, say where you are from, and use `be` and `have` in the present.
- **Focus:** `am / is / are`, `have / has`, yes/no & `wh-` questions, greetings, countries.
- **Stops:**
  1. `introductions` _(Vocabulary · existing)_ — **Hello and goodbye** (`/everyday-english/introductions`)
  2. `beHave` _(Grammar · existing)_ — **Be and have in the present** (`/everyday-english/be-and-have`)
  3. `countries` _(Vocabulary · existing)_ — **Countries and nationalities** (`/everyday-english/countries`)
  4. `questions` _(Grammar · existing)_ — **Asking questions** (`/everyday-english/questions`)

### Stage 1 — People, feelings & things around you (`A0` · 5 lessons, existing)

- **Can-do goal:** Describe people, feelings, colours and everyday objects, and say who owns what and where things are.
- **Focus:** Possessive adjectives (`my–their`), `in / on / under`, feelings, adjectives & classroom objects.
- **Stops:** 5. `possessives` _(Grammar · existing)_ — **Possessive adjectives** (`/everyday-english/possessive-adjectives`) 6. `classroom` _(Vocabulary · existing)_ — **In the classroom** (`/everyday-english/classroom`) 7. `adjectives` _(Vocabulary · existing)_ — **Adjectives and colours** (`/everyday-english/adjectives-and-colours`) 8. `room` _(Grammar · existing)_ — **In, on and under** (`/everyday-english/in-on-under`) 9. `feelings` _(Vocabulary · existing)_ — **How do you feel?** (`/everyday-english/feelings`)

### Stage 2 — Daily life & Present Simple (`A1` · 5 lessons, Phase 2)

- **Can-do goal:** Talk about your daily routine, tell the time, say how often you do things, and ask about habits and free time.
- **Focus:** Present Simple (`-s`, `don’t / doesn’t`, `Do / Does`), adverbs of frequency, routine & free-time collocations (`play / go / do`).
- **Stops:** 10. `present-simple` _(Grammar · new)_ — **Present Simple: I work, she works** (`/everyday-english/present-simple`) 11. `daily-routine` _(Vocabulary · new)_ — **Daily routine and telling time** (`/everyday-english/daily-routine`) 12. `frequency-adverbs` _(Grammar · new)_ — **Always, sometimes, never** (`/everyday-english/frequency-adverbs`) 13. `free-time` _(Vocabulary · new)_ — **Free time and hobbies** (`/everyday-english/free-time`) 14. `present-simple-questions` _(Grammar · new)_ — **Do you…? Does she…?** (`/everyday-english/present-simple-questions`)

### Stage 3 — Home, town & food (`A1` · 5 lessons, Phase 3)

- **Can-do goal:** Describe rooms and places in town, use `a / an / the` accurately, and order food or buy groceries naturally.
- **Focus:** `There is / There are`, `a / an / the`, countable vs uncountable nouns, `some / any / much / many`.
- **Stops:** 15. `there-is-are` _(Grammar · new)_ — **There is and there are** 16. `home-and-town` _(Vocabulary · new)_ — **Around the home and town** 17. `articles-a-the` _(Grammar · new)_ — **A, an and the** 18. `food-and-cafe` _(Vocabulary · new)_ — **Food, drink and ordering** 19. `countable-some-any` _(Grammar · new)_ — **Some, any, much and many**

### Stage 4 — Right now, abilities & shopping (`A1–A2` · 5 lessons, Phase 4)

- **Can-do goal:** Talk about abilities and polite requests, describe what is happening now vs usually, talk about weather and clothes, and go shopping.
- **Focus:** `can / can’t`, Present Continuous (`am/is/are + -ing`), Present Simple vs Continuous, clothes, weather, sizes & prices.
- **Stops:** 20. `can-and-requests` _(Grammar · new)_ — **Can, can’t and polite requests** 21. `clothes-and-weather` _(Vocabulary · new)_ — **Clothes and the weather** 22. `present-continuous` _(Grammar · new)_ — **Present Continuous: right now** 23. `simple-vs-continuous` _(Grammar · new)_ — **Present Simple vs Continuous** 24. `shopping-and-money` _(Vocabulary · new)_ — **Shopping, sizes and prices**

### Stage 5 — Past, future & comparisons (`A2` · 6 lessons, Phase 5)

- **Can-do goal:** Tell stories about yesterday and holidays, compare options, talk about future plans, and ask about life experiences.
- **Focus:** Past Simple (`was / were`, `-ed`, irregulars, `did`), comparatives & superlatives, `going to` & `will`, Present Perfect (`Have you ever…?`).
- **Stops:** 25. `past-simple-regular` _(Grammar · new)_ — **Past Simple: was, were and -ed** 26. `travel-and-holidays` _(Vocabulary · new)_ — **Travel, hotels and holidays** 27. `past-simple-irregular` _(Grammar · new)_ — **Irregular verbs and Did you…?** 28. `comparatives` _(Grammar · new)_ — **Bigger, better, the best** 29. `future-plans` _(Grammar · new)_ — **Going to and will for the future** 30. `experiences-present-perfect` _(Grammar · new)_ — **Have you ever…? (Present Perfect)**

---

## 2. Rich Lesson Structure & Zero-AI Exercise Engines

Every new English lesson extends `EverydayLesson` with optional, backwards-compatible fields so existing French and English A0 lessons continue working seamlessly:

- **`grammarRules` (`GrammarRuleCard[]`):** concise pattern title (e.g. `he / she / it + verb-s`), 7-language explanation (`LessonText`), and 2–4 spoken examples with `<Speak language="en" />`.
- **`contrasts` (`ContrastPair[]`):** side-by-side pairs highlighting common traps (`He works` vs `✗ He work`, `I always drink coffee` vs `✗ I drink always coffee`, `Do you like…?` vs `Does she like…?`) with audio on valid forms and a 7-language note.
- **`words`, `phrases`, `dialogues`, `gapDialogues`:** flippable word cards with 7-language meanings/translations, grouped spoken phrases, and realistic short dialogues.
- **Up to 6 Zero-AI Exercises (passing any 2 at ≥80% masters the lesson):**
  1. **Choose the right form** (`EnglishChoiceExercise.tsx`): prompt with gap or question + 3–4 choices, instant 7-language explanation and audio on reveal.
  2. **Build the sentence** (`SentenceBuilderExercise.tsx`): translated prompt + shuffled English word tiles; tap or use keyboard to place, reorder, or remove tiles; check grades exact sentence order (case/punctuation normalized) with spoken audio and 7-language note.
  3. **Spot & fix the mistake** (`SpotFixExercise.tsx`): shows a realistic learner mistake (e.g. `She don’t like coffee.`) + 3 correction options, or 3 sentences where one contains a mistake; grades with highlighted correction, 7-language rule reminder, and audio.
  4. **Complete the dialogue** (`DialogueGapExercise.tsx` — existing, wired to mastery completion).
  5. **Put the dialogue in order** (`OrderDialogueExercise.tsx` — existing, wired to mastery completion).
  6. **Match the translation / pictures** (`Match.tsx` — existing, wired to optional `onComplete` mastery callback).

---

## 3. Shared FSD Architecture

- **`src/widgets/course-roadmap/`**: reusable FSD widget combining `createCourseProgressStore(storageKey)` (`model/progress.ts`) with `SerpentineRoadmap`, `RoadmapHero`, and `RoadmapStageOverview` (`ui/`). Used by both `src/pages/phonetics` (`'phonetics-progress'`) and `src/pages/everyday-french` (`'english-roadmap-progress'`).
- **`src/pages/everyday-french/`**:
  - `model/english/stages.ts` — ordered stages, Grammar/Vocabulary badges, 7-language goals & focus strings, word counts, next-step lookup.
  - `model/english/progress.ts` — `createCourseProgressStore('english-roadmap-progress')`.
  - `model/english/*.ts` — lazy-loaded lesson modules (one file per lesson via dynamic `import()` in `model/lessons.ts`).
  - `ui/EnglishRoadmap.tsx` — maps English stages & progress to `SerpentineRoadmap`.
  - `ui/EnglishGrammarSections.tsx` — renders `grammarRules` and `contrasts`.
  - `ui/EnglishChoiceExercise.tsx`, `ui/SentenceBuilderExercise.tsx`, `ui/SpotFixExercise.tsx`, `ui/ExerciseOutcome.tsx` — zero-AI grammar & vocabulary drills with mastery celebration and **Next lesson** button.

## 4. Accessibility, Multi-Language & Release Safeguards

- **All 7 languages (`en, ru, fr, de, es, pt, it`):** every UI label, stage title/goal/focus, grammar rule, contrast tip, exercise hint, and explanation translated via the `translator` subagent and verified with `yarn check:texts`.
- **Correct `lang` scoping:** English sentences/tiles carry `lang="en"`; explanations and translations carry `lang={translationLanguage}`; UI chrome stays in the interface language.
- **Keyboard & touch parity:** tile placement/removal/reordering in `SentenceBuilderExercise`, choices in `EnglishChoiceExercise` / `SpotFixExercise`, and roadmap links all work via keyboard without drag-only barriers.
- **Bundle budget:** lazy loading every English lesson module keeps startup and secondary chunks well within `yarn perf:budget`.
- **390 px & 1280 px, Light & Dark:** zero sideways scroll, CSS variables only (`var(--…)`), `prefers-reduced-motion` respected, zero axe-core WCAG 2.1 A/AA violations.
