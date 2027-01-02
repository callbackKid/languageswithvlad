# Testing

What checks the code today, how to run each check, and the plan for real tests, in the order to add them. The owner writes the tests themselves, to learn; the agent explains, guides and reviews. A step that is done moves from **Plan** up to **What runs now**.

## Contents

- [What runs now](#what-runs-now)
- [Plan](#plan)
  - [1. Set up Vitest](#1-set-up-vitest)
  - [2. Unit tests for pure functions](#2-unit-tests-for-pure-functions)
  - [3. Component and hook tests](#3-component-and-hook-tests)
  - [4. End-to-end tests with Playwright](#4-end-to-end-tests-with-playwright)
  - [5. CI on GitHub Actions](#5-ci-on-github-actions)
- [Potential future additions](#potential-future-additions)

## What runs now

Run `yarn test` for the Vitest suite and `yarn -s test:watch` while working on it. The suite starts with a grading unit test and runs as part of `yarn verify` and the pre-commit hook. Run `yarn perf:budget` to check the production startup gzip budgets for JavaScript, the largest language catalog, and CSS. The same command checks Zoom and the largest other lazy chunk separately.

### Static checks

| Check                                               | What it finds                                                                                                                                                                                                                                                       | Command                                     |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| TypeScript (three projects)                         | Type errors in the app, API and tools, including missing translations, explicit `undefined` on optional fields, missing `override` and unused labels                                                                                                                | `yarn typecheck`                            |
| ESLint (`eslint.config.js`)                         | Unsafe assertions, `any`, non-null `!`, unsafe promises, dynamic code evaluation, non-exhaustive switches, Unicode-aware regexes, raw emoji/icon glyphs in JSX, a11y, hooks, imports, statement padding, type exports, storage and naming. Warnings fail the check. | `yarn lint`, fixes: `yarn lint:fix`         |
| Stylelint (`.stylelintrc.json`)                     | CSS and CSS Modules syntax, invalid values, duplicate selectors, redundant shorthands, hardcoded hex, named, RGB and HSL colours, `!important`                                                                                                                      | `yarn lint:css`, fixes: `yarn lint:css:fix` |
| Prettier (`.prettierrc.js`)                         | Formatting                                                                                                                                                                                                                                                          | `yarn format:check`, fixes: `yarn format`   |
| Steiger (`steiger.config.js`)                       | The Feature-Sliced Design layer rules: which layer and slice may import which                                                                                                                                                                                       | `yarn fsd`                                  |
| Knip (`knip.json`)                                  | Unused files, exports, types, and dependencies across `src/`, `api/`, and `build-tools/`                                                                                                                                                                            | `yarn knip`                                 |
| Interface texts (`check-texts.ts`)                  | Missing or unused translation keys (slice-scoped and shared), placeholder/tag mismatches, missing plural forms, bad quotes/spaces, untranslated copy, and News ordering across all 7 languages                                                                      | `yarn check:texts`                          |
| API guards (`build-tools/check-api-security.mjs`)   | Missing method, access, rate limit, teacher and error guards in the project’s API handler patterns                                                                                                                                                                  | `yarn check:api-security`                   |
| Duplicate code (`build-tools/check-duplicates.mjs`) | Repeated blocks of at least 150 consecutive tokens within or across files under `src/` and `api/`                                                                                                                                                                   | `yarn check:duplicates`                     |
| Unit tests (Vitest)                                 | Pure-logic unit tests (`*.test.ts` beside the code they test)                                                                                                                                                                                                       | `yarn test`, watch: `yarn test:watch`       |
| All of the above                                    |                                                                                                                                                                                                                                                                     | `yarn verify`                               |

The app and API have separate TypeScript projects. `tsconfig.tools.json` extends the app settings for `vite.config.ts`, TypeScript files in `build-tools/` and scripts in `.agents/skills/`. All three use strict checks, including `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes` and `noImplicitOverride`. ESLint uses the same projects for type-aware rules.

The API check parses the default export of each endpoint. New endpoints follow the POST pattern by default. The first statement in the `try` block must return on a failed `await checkPost`. The shared helper must combine `onlyPost`, `checkAccess` and `checkRateLimit`. The two GET handlers have explicit rules. Document reads require access and rate limiting. Health checks limit failed class and teacher code guesses. The check also covers the shared AI bucket, the homework teacher guard, Jitsi moderator checks and `catch` returning `fail(response, error)`. Review changes to these patterns alongside the checker. Runtime checks are tracked under [API checks to add](#api-checks-to-add).

The duplicate check compares parsed tokens in application and server code. It ignores comments and formatting, retains identifiers and literals, and prints both locations for each match. Review shorter helpers and renamed copies by hand.

### When they run without being asked

- **Before every commit**, the hook in `.husky/pre-commit` (installed by `yarn install`): ESLint, Stylelint with fixes, and Prettier on the staged files (`lint-staged` in `package.json`), then `yarn typecheck`, `yarn fsd`, `yarn knip`, `yarn check:texts`, `yarn check:api-security`, `yarn check:duplicates` and `yarn test` for the whole project. A commit that fails is refused. Never skip it with `--no-verify`.
- **On save in VS Code** (`.vscode/settings.json`): Prettier formats the file and ESLint fixes what it can.
- **In Antigravity and Codex sessions** (shared scripts in `.agents/hooks/`): ESLint, Stylelint and Prettier after every edit the agent makes (`format.sh`), `yarn typecheck` (`typecheck.sh`) and `yarn check:texts` (`check-texts.sh`) at the end of every turn.

### Checks in a real browser

Two agent skills drive the app in headless Google Chrome. CI runs the accessibility sweep against the production preview. Both use `.agents/skills/run-languageswithvlad/driver.mjs` (Playwright) locally against `yarn dev`, with every `/api/*` call answered by a test lesson from `fixtures.mjs`, so no keys, no document and no Codex calls are needed.

- **`run-languageswithvlad`**: runs steps (`nav`, `click`, `fill`, `shot`…) at 390 px in light and then dark theme, takes screenshots and reports console errors and sideways scroll. Ask the agent to “check it in the browser”, or see `.agents/skills/run-languageswithvlad/SKILL.md` for running the driver by hand.
- **`check-a11y`**: runs axe-core (WCAG 2.1 A and AA) on every page and lesson tab (`.agents/skills/check-a11y/all-pages.steps`), in both themes. Ask the agent to “check accessibility”, or see its `SKILL.md`.

One-time setup for both, outside the repo so the project gets no new dependency:

```bash
npm install --prefix ~/.cache/languageswithvlad-playwright --no-save --silent playwright-core@1.48.2 axe-core@4.10.2
```

## Plan

In this order. Steps 1 and 2 come first; CI (step 5) can start as soon as there is one test, and the later steps join it as they arrive.

### 1. Set up Vitest

Vitest reuses `vite.config.ts`, so the `@/` alias and the TypeScript setup work in tests without extra configuration.

- [x] Add `vitest` as an exact dev dependency compatible with Vite 5.
- [x] Add `yarn test` for a single run and `yarn test:watch` for watch mode.
- [x] Put `grade.test.ts` next to `grade.ts` and import test functions from `vitest`.
- [ ] Functions that read `localStorage` (`loadText`, `readListView`…) need a browser-like environment: add `jsdom` or `happy-dom` and put `// @vitest-environment jsdom` at the top of just those test files.
- [x] Check that `yarn verify` still passes with test files in `src/` (ESLint, the typecheck and Steiger all see them).
- [x] Add `yarn test` to `yarn verify` and to `.husky/pre-commit`, so a broken test stops a commit.
- [x] Update `README.md` (the commands table) and `CODE_STYLE.md` (where tests live and what they are called).

### 2. Unit tests for pure functions

Logic without UI, as `CODE_STYLE.md` asks for it, in the `lib/` and `model/` segments. Most useful first: the first group has already had bugs, the second protects data saved in students' browsers.

**Answers and parsing** (bugs were already found here):

- [ ] `grade` / `variants` (`src/shared/lib/grade.ts`): “je t'aime” with a full stop, `(e)s` endings, accents, “nous nous réveillons”.
- [ ] `parseNextLesson` (`src/entities/lesson/lib/nextLesson.ts`): date formats, the city, “à confirmer”, a date in the past; `31.02.2026 18:00` → 28 February, not 3 March; `32.02` → “not confirmed”; 3-segment IANA zone `America/Argentina/Buenos_Aires` → `'Buenos Aires'`.
- [ ] `withPerson` (`src/entities/verb/model/normalize.ts`); `localParse`, `splitLessons` (`src/entities/lesson/lib/document.ts`).
- [ ] `negate` (`src/entities/verb/lib/negation.ts`): reflexives, elision, aspirated `h`, `y`/`en`, imperatives with clitics (`lève-toi`, `va-t’en`, `habille-toi`), and accented verb stems (`répète`).
- [ ] `readItem` (`src/entities/homework/model/homework.ts`): “5 предложений в passé composé” → `writing`, the same as “5 phrases au passé composé”; “слова урока 3” → `words`.
- [ ] `homeworkItems` (`src/entities/homework/model/homework.ts`): `Devoirs: a; b` → `a`, `b`; `Les devoirs :` with a numbered list under it; `Les devoirs` / `LES DEVOIRS` alone as a heading over `1. …` lines → the items; the heading over plain text, or “Les devoirs sont faciles” → nothing; a 📝 report line → nothing.
- [ ] `sameTask` / `isTaskDone` / `homeworkLeft` (`src/entities/homework/model/homework.ts`): “Mots de la leçon 1.” = “mots de la leçon 1”; `’` = `'`; “1. mots de la leçon 4” and “Devoirs : mots de la leçon 4” = “mots de la leçon 4” (Codex's copy keeps the list mark or the label); different tasks stay different; no `Devoirs:` block → `null`; 3 tasks, 1 ticked under Codex's wording → `{ left: 2, total: 3 }`.
- [ ] `homeworkTasks` (`src/widgets/lesson-view/model/homeworkTasks.ts`): with a `Devoirs:` block → the teacher's items in order, each with the `meaning` of Codex's task that is `sameTask` with it, `''` when none is; Codex split a task in two → that task has no meaning; no block → Codex's list unchanged; no block and no Codex list → `null`.
- [ ] `forSpeech` (`src/shared/lib/speech.ts`): `il/elle/on`, spaced subject lists across FR/DE/ES/IT/PT/EN (`él / ella / usted habla`, `nosotros / nosotras hablamos`, `ele / ela / você fala`, `eles / elas / vocês falam`), phrase splits (`bonjour / salut`), and `allé(e)s`.
- [ ] `annotateFrenchSounds` (`src/features/sound-markup/lib/frenchSounds.ts`): multi-letter sounds (`ou`, `au`/`eau`, `eu`/`œu`, `oi`, `oin`, `ai`/`ei`, `an`/`en`, `on`, `in`/`ain`/`ein`), nasal vs non-nasal vowels (`semaine`, `bonne`, `cinéma`), silent 3rd-plural `-ent` vs pronounced `-ment`/`vent`, silent `h`/`qu`/`gu`/final letters, `l’est` vs `il est`.
- [ ] `parsePath` (`src/shared/config/routes.ts`): `/lessons/…`, an unknown address.
- [ ] `findCall` (`src/entities/lesson/lib/call.ts`), `notionIdFrom` / `sourceUrl` (`src/entities/lesson/lib/source.ts`), `splitTranscription` / `withTranscription` (`src/entities/word/lib/transcription.ts`).
- [ ] `sentenceAround`, `cleanSelection`, `learnedLanguage`, `cardKey`, `asLookUp` (`src/features/look-up-word/model/wordActions.ts`).
- [ ] `buildReport` (`src/features/send-to-teacher/model/report.ts`): excludes verb forms from unstudied languages and sorts misses descending; `homeworkBlock` (`src/widgets/lesson-view/model/makeHomework.ts`).
- [ ] `messageFor` (`src/shared/api/index.ts`): `401` with `notion_token` returns the Notion token error without dispatching `cahier:need-code`; `401` with `access_code` or no code dispatches `cahier:need-code`.

**Stored data and what Codex returns** (a mistake here breaks saved progress or the cache):

- [ ] `readAnalysis` / `readConjugation` (`src/entities/lesson/model/bank.ts`): an old cached value is still read correctly after the migration on read.
- [ ] `normalizePhonetics` (`src/entities/lesson/model/normalize.ts`): Codex's answer and its saved copy are read the same; an answer without a `phonetics` list → an error; a transcription without `[ ]` or `/ /`.
- [ ] `normalizeExercise` (`src/features/make-exercise/model/normalize.ts`): a choice whose answer is not among the options becomes a gap; without `say` / `heard` (an old saved exercise) → `''` / `false`.
- [ ] `normalizeWordGroups` (`src/widgets/word-list/model/normalize.ts`): no word lands in a group → an empty result (the words go to “Other”), not an error; an answer without `groups` → an error; `L'école` in the answer finds the `l’école` that was sent.
- [ ] `normalizeWritingCheck` / `normalizeWriting` (`src/entities/homework/model/normalize.ts`), `normalizeGaps` (`src/features/gap-fill/model/normalize.ts`: deduplicates apostrophe/case variants like `"l'eau"` / `"l’eau"`).
- [ ] `photoItem` / `normalizePhotoItems` / `normalizeWordCard` (`src/entities/word/model/normalize.ts`), `normalizePhoto` / `normalizePhotoTranslation` / `mergePhotoItems` (`src/pages/photo/model/normalize.ts`).
- [ ] `normalizeReaderText` / `normalizeTranslation` / `normalizeStudy` (`src/pages/text/model/normalize.ts`), `normalizeDiscussion` (`src/widgets/discussion/model/normalize.ts`).
- [ ] `asSharedElements`, `asSharedFiles`, `batchBoardFiles`, `asSavedBoard` (`src/entities/board/model/boardPayload.ts`).
- [ ] `loadText` (`src/shared/lib/storage.ts`): a number or an object in storage → `null`.
- [ ] Check that `asFields` rejects missing or mistyped fields and drops extra ones. Confirm that old progress with an unknown tense survives a save and stays out of practice rounds.
- [ ] `readListView`, `readListOpen` (`src/pages/lessons/model/listLayout.ts`), `readListenPause` (`src/widgets/word-list/model/listen.ts`): a foreign value (`"sideways"`, `7`, `null`) → the default.
- [ ] `defaultTranslateTo`, `isDark`, `isStudied`, `updateSettings` (`src/shared/config/settings.ts`); `withoutRemoved`, `removedCount`, `removeWord` / `restore` (`src/entities/lesson/model/removed.ts`).
- [ ] `translator` pluralization and placeholders (`src/shared/i18n/core.tsx`); `loadInterfaceCatalog` validation and fetch errors (`src/shared/i18n/catalogs.ts`).

**Server input** (`api/_lib/http.ts`):

- [ ] `text(value, maxLength)`: a string that is too long, a number, `null`, `undefined`.
- [ ] `asLevel` / `asLevels`: an unknown level, the wrong type, a missing language.

**Building exercises and rounds:**

- [ ] Open Vocabulary with English only, French only and both selected. On `/everyday-english`, check the winding serpentine roadmap (Stages 0–2, 14 lessons), Grammar/Vocabulary badges, **Next step** card, stage overview, lazy loading of each `/everyday-english/<slug>` lesson, and mastery persistence (`english-roadmap-progress`) after passing two exercises at ≥80% (plus safe fallback on corrupted storage). Open each Stage 2 A1 lesson (`present-simple`, `daily-routine`, `frequency-adverbs`, `free-time`, `present-simple-questions`), check **Grammar and usage rules**, **Don’t confuse** pairs, card flips across translation languages, and all six exercises (**Choose the right answer**, **Build the sentence**, **Fix the mistake**, **Complete the dialogue**, **Put the dialogue in order**, **Match the translation**).
- [ ] English exercise content review: solve every choice without consulting the key; reject only ungrammatical or contextually incompatible alternatives. Verify frequency-adverb sentence building accepts both `We sometimes cook on Fridays.` and `Sometimes we cook on Fridays.`, confirm English dialogue-order tiles identify A/B and show the scenario, verify gap prompts display the scenario, and accept both `Can we have dinner at eight?` and `Can we have dinner at 8?` in the daily-routine dictation. Confirm a wrong time or sentence still fails.
- [ ] English dialogue practice: verify two comprehension tasks and one dictation in every live lesson, neutral playback controls, no visible or accessible answer/transcript before a completed listen, correct/incorrect answer feedback and translation reveal, replay, stop, reading-only skips (excluded from score), all-skipped summary, and no mastery change. Test missing voice, failed or interrupted playback, hidden tab, close and rapid replay. Test both authored conversation branches, repair replies and restart, with and without speech. Check non-pilot French topics remain unchanged and French pilot exercises request French voices. These flows and dictionary punctuation normalization are manual coverage for now; owner may add Vitest and Playwright coverage.

- [ ] Check that English lessons keep Lesson 1 at ~17 core English words with coherent dialogues and add at most 15–25 new words per lesson while recycling previous lessons. Check two-column grouped Useful words in `introductions` (Hello / Goodbye), `beHave` (6 Verb to be + 6 Verb to have including `you have` and `they have`) and `questions` (Yes / No questions / Question words), narrower card widths, the right-hand **Lesson notes** card (`LessonNotesCard` shared with Lesson space — stays mounted and editable during exercises as well as lesson reading, time stamps, Clear confirmation, collapsible, saved per lesson across reloads, sticky on desktop and stacked cleanly on narrow screens), both matching groups (including retries with 12 items in `beHave` and `feelings`), disjoint two-dialogue sets for **Put the dialogue in order** vs **Complete the dialogue** (zero repeated dialogues between the two exercises), picking any dialogue from the numbered selector, redoing a dialogue after mistakes, translated feedback, and the position of the red ball in each room picture.

- [ ] `toCrosswordLetters`, `toAnswer`, `generateCrossword` (`src/pages/games/lib/crossword.ts`): article stripping, `œ`/`æ`/`ß`, length bounds, every word crosses another, no side-by-side touching, cell numbering.
- [ ] `overlaps` / `distractors` (`src/entities/lesson/model/quiz.ts`).
- [ ] `wordsForGroupExercise` / `canMakeGroupExercise` (`src/features/make-exercise/model/groupWords.ts`): 2 French + 2 German words → not allowed; 3 + 2 → the three French ones; more than 30 words → 30; words without a translation.
- [ ] `groupWords` (`src/widgets/word-list/model/wordGroups.ts`).
- [ ] `warmUpRound`, `prepareRound`, `previousLesson` (`src/entities/lesson/model/warmUp.ts`): identically spelled words in two different languages (e.g. French and Spanish `partir`) both appear.
- [ ] `verbGroup` / `sortVerbs` (`src/entities/verb/lib/verbGroups.ts`), `futurProche` (`src/entities/verb/lib/futurProche.ts`), `tensesForLevel` (`src/entities/verb/lib/tenses.ts`).

**Progress and time:**

- [ ] `recordWord` → `isLearned` after `LEARNED_STREAK` right answers in a row, and a wrong answer in between; `dailyStats`, `topMistakes` (`src/entities/word/model/progress.ts`). Use Vitest's fake timers (`vi.useFakeTimers`, `vi.setSystemTime`) for the dates.
- [ ] `daysBetween`, `dayKey`, `startOfDay` (`src/shared/lib/dates.ts`): across midnight and a daylight-saving change.
- [ ] `requestOnce` (`src/shared/lib/once.ts`): two calls with the same key before the answer → one request; after an answer or an error → a new request.
- [ ] `extractPages` (`src/shared/lib/pdf.ts`): a page range, more than 20 pages, a file that is too large.

**Interface texts** (enforced automatically by `yarn check:texts` in `yarn verify`, `.husky/pre-commit`, CI, and agent Stop hooks):

- [x] Placeholder parity (`{n}`, `{word}`…), non-empty values, and no unused keys across all seven interface languages.

### 3. Component and hook tests

Vitest with React Testing Library (`@testing-library/react`, `@testing-library/user-event`) and `jsdom`: render one component or hook, act like a student, check what they would see.

- [ ] An exercise (`WordQuiz`, `GapFill`, `WritingTask`): type an answer, press Check, see “right” or “wrong” and the correct answer.
- [ ] Open “Practise my mistakes” and check that the quiz title is the only `h1`. In a lesson, the quiz title stays an `h2` under the lesson title.
- [ ] A component that asks Codex: shows `WaitingFact` while it waits, and an error with “Try again” when the request fails (mock `fetch`).
- [ ] A ✕ button that asks in place (`InlineConfirm`): the question appears under the row, “no” leaves the item, “yes” removes it.
- [ ] Interactive practice widgets: `CrosswordWidget` (typing, arrow navigation, check), `Flashcards`, `Match`, `LookUpWord` selection popup.
- [ ] Gating and resilience: `CodeGate`, teacher-only controls (`useTeacher`), `ErrorBoundary` fallback.
- [ ] Custom hooks: `useTabs`, `useDocumentSync`, `useVerbConjugations`, `useWordGroups`.

### 4. End-to-end tests with Playwright

- In Phonetics (`/phonetics`), verify the seven-stage roadmap (33 lessons, including Stage 6 silent letters, elision & liaisons: `/phonetics/e-final-muet`, `/phonetics/silent-final-letters`, `/phonetics/elision`, `/phonetics/e-instable`, `/phonetics/h-muet`, `/phonetics/liaisons`) displays the **Next step** card, stage progress bars, cross-links to Vocabulary and Verbs, and lazy-loads each `/phonetics/<slug>` lesson cleanly; passing two exercises (≥80%) marks a lesson mastered, increments **Lessons mastered** and **Words you can read**, advances **Next step**, and persists across reloads (while corrupted `phonetics-progress` values fall back safely).
- In Phonetics “L’alphabet français” (`/phonetics/alphabet`), verify all 26 letters A–Z play their French letter names individually and via “Listen to the whole alphabet” (normal and slow), the 6 vowels (`A, E, I, O, U, Y`) are highlighted, tricky pairs (`G/J`, `E/I`, `U/V`, `V/W`) play cleanly, and all three exercises (Listen and choose, Find the odd one out, Identify the pronunciation) grade and explain each letter accurately.
- In Phonetics “A — [a]” (`/phonetics/a`), verify all 40 simple words highlight every `a` (both plain and with Colour-code sounds on), play audio cleanly, compare minimal pairs, and grade all three exercises with meanings revealed on correct answers.
- In Phonetics Stage 5 nasal vowel lessons (`/phonetics/on`, `/phonetics/an-en`, `/phonetics/on-an`, `/phonetics/in-un`, `/phonetics/nasal-compare`, `/phonetics/oral-vs-nasal`, `/phonetics/nasal-vs-oral`) and the vowel / comparative lessons (`/phonetics/i`, `/phonetics/ou-u`, `/phonetics/i-y-u`, `/phonetics/e-open-close`, `/phonetics/eu`, `/phonetics/o-open-close`, `/phonetics/e-eu-o`, `/phonetics/e-instable`), verify every example and minimal pair colours cleanly with **Colour-code sounds** on, audio plays cleanly, and all three exercises reveal translated meanings on correct answers.
- In Phonetics and Vocabulary, toggle sound colours and check the colour legend, consistent per-sound colours (`ou`, `au`/`eau`, `eu`/`œu`, `oi`, `oin`, `ai`/`ei`, `an`/`en`, `on`, `in`/`ain`/`ein`) and crossed-out silent letters across Phonetics examples, pairs, sentences, Read aloud together passages and Vocabulary words, phrases and dialogues. Check persistence on reload, unchanged quiz prompts and plain text when switched off.
- Check French Phonetics and Vocabulary with different interface and translation languages. Verify the language of the rules and hints, meanings after correct answers only, and reset on the next question. Include a dialogue with multiple gaps on one line.
- In Phonetics “Identify the pronunciation”, verify hidden shuffled audio choices (`Sound 1`…`Sound 4`) when a French voice is available: tapping plays and selects without submitting, Check grades and reveals each sound while keeping recordings replayable, and no-voice browsers fall back to IPA-only options without spelling hints.
- Compare normal and slow playback of « goût » and « peau / peu » on a device with French voices, with and without server speech. Check that slow replay leaves the saved speed unchanged.

- Cover optional browser error reporting in a production build. With no DSN, expect no SDK request. With a dummy DSN, intercept the envelope locally and check that only built asset positions and fixed categories describe the error. Include a private message and a document URL to check redaction. Blocking the SDK must leave retry controls usable.

The whole app in a real browser. `driver.mjs` and `fixtures.mjs` already do most of the work (a test lesson, mocked `/api/*`); turn the main flows into `@playwright/test` tests that pass or fail.

- [ ] Open a lesson, go through its tabs, do one exercise.
- [ ] Open the board in Lesson space in both development and production builds. Check that Excalidraw registers its keyboard reset on `pagehide`, leaves `unload` unused and removes the listener when you navigate to Settings.
- [ ] Onboarding, `CodeGate`, and teacher-mode toggle.
- [ ] Core pages beyond lessons: Crossword in Games, Photo modes (words, notes, translate), Reader (`pages/text`), and Practice / Mistakes / My Words / Stats persistence across reload.
- [ ] Switch the theme and the interface language.
- [ ] API error and retry flow: mocked 500 or network failure shows an error state and recovers on “Try again” without unhandled errors.
- [ ] Keyboard-only navigation: Tab order, Escape closing popups and confirmations, focus return.
- [ ] At 390 px: no page scrolls sideways.
- [ ] axe-core in the same tests (`@axe-core/playwright`): no `critical` or `serious` violations on any page, in both themes.

### API checks to add

- [ ] Mock malformed health, call token and document responses. Confirm that an invalid document never replaces the last successful read.
- [ ] Check malformed Google and Notion reads.
- [ ] With and without an access code, check missing, null, foreign and same-origin JSON POSTs. Confirm rejected requests make no upstream calls.
- [ ] Try malformed Base64, mismatched image signatures, oversized uploads, a valid screenshot and a valid PDF.
- [ ] Against a disposable Redis database, share a bucket across two handlers. Check simultaneous hits, expiry, independent visitors, code guesses and the 503 response during an outage.

### 5. CI on GitHub Actions

`.github/workflows/ci.yml` runs on every push to `main` and every pull request and runs the same `yarn verify` checks, including zero ESLint warnings, API guards and duplicate detection. CI also checks interface texts and startup and secondary bundle budgets.

- [x] `.github/workflows/ci.yml`: on `push` to `main` and pull requests, Node and `yarn install --frozen-lockfile`, then `yarn verify` (including `yarn check:texts`), and `yarn perf:budget --write`.
- [x] Node 22 comes from `.nvmrc`. CI requires a clean production `yarn audit`, reports development advisories separately and fails on an incomplete audit. Knip ignores the Yarn built-in `audit` as a standalone binary. Dependabot checks npm and GitHub Actions weekly.
- [x] Pull requests list manual review candidates with `check-rules.sh`. CI builds the app and runs the fixture-based Chrome and axe-core sweep at 390 px in both themes.
- [ ] Later in the same workflow: the Playwright tests (install Chrome with `npx playwright install --with-deps chromium`).
- [x] No secrets are needed: the tests use fixtures, never the real API.

## Potential future additions

Ideas to revisit once steps 1–5 are in place; none are required up front.

**Worth considering next:**

- **Feature / page integration tests** (Vitest + React Testing Library + mocked `fetch`/MSW): render a whole page or feature with real `localStorage` and stores to test how multiple components work together — faster than Playwright and richer than single-component tests.
- **Contract tests (`api/` ↔ `normalize*` ↔ fixtures):** verify that JSON shapes returned by `api/` handlers and `fixtures.mjs` pass through the frontend `normalize*` functions without dropping fields, so mocks never drift from the real backend.
- **Storage migration / backward-compatibility tests:** feed snapshots of legacy `localStorage` payloads (older `an2:` entries, `settings`, `progress`, saved exercises) into readers to guarantee updates never break or wipe students' saved data.
- **Property-based / fuzz tests** (`fast-check` in Vitest): run hundreds of generated or malformed inputs against `generateCrossword`, `grade`, `parseNextLesson`, `homeworkItems`, and `normalize*` to catch edge cases automatically.
- **Component-level accessibility tests** (`vitest-axe`): run `axe-core` inside fast component tests in addition to full-page Playwright checks.

**Later / optional:**

- [ ] **Try TestRail for test management.** Create manual cases for lesson loading, answer grading and saved progress using the sample lesson. Run them, record the results and review the report. Decide whether to import Playwright results from GitHub Actions.
- **Visual regression snapshots:** Playwright `toHaveScreenshot()` at 390 px and desktop in light and dark themes to catch CSS and layout regressions automatically.
- **Coverage reporting:** `@vitest/coverage-v8` to spot untested branches in `lib/` and `model/` (without enforcing a rigid percentage gate).
- **Lighthouse CI / Core Web Vitals:** extend `yarn perf:budget` with runtime checks (LCP, CLS, PWA installability) on the built app in CI.
- **Cross-browser E2E:** add WebKit (and optionally Firefox) to Playwright to catch iOS Safari quirks (speech synthesis, `localStorage`, viewport behavior).
- **Mutation testing** (e.g. Stryker): only worth considering once a large unit test suite already exists.

### Additional regression cases for the owner

- [ ] Speech should read `le garçon / la fille` as `le garçon`, `il/elle/on se lève` as `il se lève`, and `allé(e)s` as `allés`.
- [ ] Check `Проспрягать parler — présent` and `Conjuguer aimer — PC` open the correct drill. Match `l'eau` against `L’eau` and verify a genuinely missing choice still becomes a gap.
- [ ] In each A2-only test, try no answers, all wrong, just below 73% and at least 73%. Expect a recommendation to take A1 below the threshold and A2 above it. Check the copied report too.
- [ ] In a lesson with English menus and Russian translations, inspect both phonetics requests for `explainIn: ru`. Reopen the tab, reload and switch only the interface language to confirm compatible results are reused.
- [ ] Delay health and return `ai: false`. Check for zero automatic analysis requests. Check keyboard word lookup, Escape, phrase selection and axe on a failed standalone level-test download.

- [ ] In `src/entities/word/model/review.ts`, check the 1, 3, 7, 14, 30, 30 day sequence. Try an early correct answer and a mistake at the longest interval. Check local midnight, a daylight saving transition and a legacy word with only a last answer time.
- [ ] In `src/pages/home/model/dailyReview.ts`, fill a round with overdue, new and extra words. Check the oldest reviews take priority, missing translations are skipped and the same spelling in different languages has separate dates. Switch documents and confirm the current quiz and count change together.

- [ ] French Lexique pilot: check the same responsive numbered roadmap for the 18 French topics under five categories, the separate DELF B1 tab, search (including accents and no results), A1/A2 filtering for drinks, groceries, restaurant, primeur and cuisine, audio-first transcript and translations, listening/dictation completion and failed/canceled/missing audio, both valid conversation branches and retry feedback, role-play prompts and examples. Verify English and non-pilot French lessons remain unchanged. Practice never changes English mastery.

- [ ] DELF B1: French-only availability and direct URL/reload; navigation to French and English; all three CO audio files load with actual durations, pause/resume and seek; questions visible before audio plays; all three reading exercises and partial/unanswered/complete scores out of 25, correction after submitting, retry; writing draft reload and 160-word target; oral interview, selectable role-play and monologue, timers and teacher/self-evaluation without automatic certification.

- [ ] French roadmap order: weather is #4 in category 2, pharmacy #9 and delivery #10 in category 3, drinks #13, restaurant #14, primeur #15 and cuisine #16 in category 4. Confirm all three new lessons load via direct URL, matching, ordering, gap dialogues, audio-first listening and branching conversation. Search and category filtering preserve original stop numbers.

- [ ] DELF B1 reading exercise 1: four criteria per advertisement share one row on wide screens; two per row on narrow screens. Check long French labels wrap, Oui/Non controls stay under each question, and correction continues to score all sixteen criteria independently without horizontal overflow.
