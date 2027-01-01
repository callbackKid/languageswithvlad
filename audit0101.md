# Global Audit Report — 2027-01-01

Read-only full-project audit against HEAD `4f02513`.

## Scorecard

- **Static & tests (`yarn verify`):** PASS (`eslint` 0 warnings, `stylelint`, `prettier --check`, `tsc` app + `api/` + tools, `steiger` FSD, `knip` 0 issues, `check-api-security` 9 handlers + shared POST guard, `check-duplicates` 461 files, `vitest` 1 file / 2 tests).
- **Build & startup budget (`yarn build` + `yarn perf:budget`):** PASS — `scriptAndCatalog` `149,024 / 176,000 B` gzip, `css` `6,591 / 13,000 B` gzip, `zoom` `1,033,904 / 1,200,000 B` gzip, `secondary` `735,716 / 750,000 B` gzip (Excalidraw `subset-shared`, `14.3 KB` headroom). Heavy libraries (`@excalidraw/excalidraw`, `@zoom/meetingsdk`, `pdf-lib`) and all 6 level-test banks stay out of the entry chunk.
- **Texts & data probes:** `check-texts.ts` **0 findings** across 7 languages + News. Probes passed for `grade` (FR/DE/ES/IT/PT), `negate` (25 cases), `readItem` / `homeworkItems` / `homeworkBlock`, `parseNextLesson`, `splitLessons` / `localParse`, `wordsForGroupExercise` / `canMakeGroupExercise`, all AI normalizers (idempotent), legacy storage migrations (`an2:`, `conj:`), `QuotaExceededError` / disabled storage resilience, `asSavedBoard` sanitization, cross-document isolation, all 6 level-test banks (360 questions), and all static French/English/Phonetics/Verbs courses. One confirmed bug in `forSpeech` (Finding #1).
- **Accessibility (`/check-a11y`):** **0 axe-core violations** across 40+ pages and lesson tabs + English lesson/exercise + cold-start `/level-test` in both light and dark themes. One `lang` attribute gap found in code review (Finding #4).
- **Security (`/security-review`):** **0** Critical/High issues; **0** runtime dependency advisories (`yarn audit --groups dependencies --level moderate`, 288 packages); **41** dev-only advisories (19 Low, 19 Moderate, 3 High); all dependencies exact-pinned; **0** unsafe client sinks.
- **Browser tours & runtime checks:** All 4 tours (`tour` 390 px light/dark, `tour-desktop` 1280 px light/dark, `tour-languages` DE/RU, `bad-input`) passed with **0 console errors** and **0 sideways scroll**. Speech locale selection (`fr-FR`) and return-visit paid-API caching (**0 `/api/` calls** on Grammar/Phonetics revisits) verified.
- **Optimization & SEO:** PASS — `index.html`, `level-test.html`, `manifest.webmanifest` icons, `robots.txt`, `sitemap.xml`, `<html lang>` sync, per-route `document.title`, `noindex` on connected notebooks, and `aspect-ratio` / `width`+`height` CLS guards intact.

---

## Ranked Findings

### Critical / High

- **None.** No security vulnerabilities, data loss, wrong grading, broken core flows, or critical/serious a11y violations.

### Medium

1. **Bug — `forSpeech` drops the verb on Spanish and Portuguese spaced-slash subject lists** — `src/shared/lib/speech.ts:726-734` _(confirmed by probe)_.

   - **Repro:** `forSpeech('él / ella / usted habla')` → `'él'`; `forSpeech('nosotros / nosotras hablamos')` → `'nosotros'`; `forSpeech('ele / ela / você fala')` → `'ele'`; `forSpeech('eles / elas / vocês falam')` → `'eles'`.
   - **Why:** The subject-list regex only lists FR/DE/IT and partial PT pronouns (`il|elle|ils|elles|er|sie|es|lui|lei|ele|ela|on`) and uses ASCII `\b`, so ES/PT pronouns fail to match and the following `.split(/\s+\/\s+/u)[0]` truncates after the first pronoun.
   - **Fix:** Replace `\b` with Unicode letter boundaries `(?<!\p{L})…(?!\p{L})` and include all Spanish and Portuguese subject pronouns (`él`, `usted`, `nosotros`, `nosotras`, `vosotros`, `vosotras`, `ellos`, `ellas`, `ustedes`, `você`, `eles`, `elas`, `vocês`).

2. **Bug / UX — `Listen` read-through button is gated on bare `canSpeak` instead of voice availability** — `src/widgets/word-list/ui/WordExerciseBar.tsx:77-88`, `src/widgets/word-list/model/useWordSelection.ts:46-48` _(confirmed from reading & screenshot `de-lesson-words-light.png`)_.

   - **Repro:** With server TTS off and no browser voice for the words' language, **Dictation** disables cleanly while **Listen** stays enabled (`canSpeak` is always `true` when `Audio` exists) and plays silently through cards.
   - **Fix:** Compute `listenCount` via `useVoiceAvailability()` in `useWordSelection.ts` and disable **Listen** with a tooltip when `listenCount === 0`.

3. **Bug / UX — Inline exercises with `<Speak>` do not call `stopSpeaking()` when closed** — `src/features/make-exercise/ui/ExerciseRound.tsx:48-130`, `src/widgets/word-list/ui/Flashcards.tsx:19-95`, `src/widgets/word-list/ui/BuildPhrase.tsx:41-85`, `src/widgets/word-list/ui/TranslateSentence.tsx:22-50`, `src/pages/verbs/ui/VerbDetail.tsx:31-79` _(from reading)_.

   - **Repro:** Trigger `<Speak>` inside any of these inline exercises and click **Close** (URL does not change, so route-change cleanup does not run); audio keeps playing over the parent view, violating `CODE_STYLE.md`.
   - **Fix:** Add `useEffect(() => () => stopSpeaking(), [])` in `ExerciseRound`, `Flashcards`, `BuildPhrase`, and `TranslateSentence`, and call `stopSpeaking()` in `VerbDetail`'s `closeExercise`.

4. **Accessibility — `GapFill` explanation (`item.why`) omits `lang` attribute (and answer lacks target `lang`)** — `src/features/gap-fill/ui/GapFill.tsx:250-252` _(from reading)_.

   - **Repro:** Set UI language to English and translation language to Russian, then open a gap-fill explanation (`item.why`, written in `translateTo` by `api/gaps.ts:36`): `<p className="hint gap-why">` has no `lang`, so screen readers pronounce it in the UI language.
   - **Fix:** Add `lang={translationOf(language)}` to `<p className="hint gap-why">`, and render `item.answer` on line 250 with `<b lang={language}>` via `rich()`.

5. **Security / Operational limits** — `api/_lib/rateLimit.ts:9`, `api/health.ts:43-50`, `api/_lib/tts.ts:142` _(from reading)_.
   - **Details:** (a) Without `UPSTASH_REDIS_REST_URL` / `KV_REST_API_URL`, `rateLimit.ts` falls back to per-warm-instance memory (`localHits`), which does not share counts across concurrent Vercel serverless instances; (b) `api/health.ts` exposes boolean capability flags (`teacherCode`, `ai`, `feedback`, `zoom`, `speech`) to unauthenticated callers (`jitsi` and `board` are gated behind `authorized`); (c) `api/_lib/tts.ts:142` logs up to 300 chars of raw upstream Google TTS error body text.
   - **Fix:** Configure Upstash/KV in production if strict cross-instance rate limiting is required; optionally trim `tts.ts` logging to status code + parsed error status/code.

### Low / Code, Optimization & Docs

6. **Code style — Raw emoji icons inside UI buttons and controls instead of `lucide-react`** — `src/widgets/lesson-notes/ui/LessonNotesCard.tsx:62` + `src/shared/i18n/messages/call.ts:66` (`⏱ Time`), `src/pages/settings/i18n/settings.ts:30-31,53` (`☀️ Light`, `🌙 Dark`, `Speech speed 🔊`), `src/widgets/next-lesson-badge/ui/NextLessonBadge.tsx:49,107` (`📅`) _(confirmed by screenshot & grep)_.

   - **Fix:** Replace emoji glyphs with `Clock`, `Sun`, `Moon`, `Volume2`, and `Calendar` from `lucide-react` with `aria-hidden="true"`.

7. **Code style & minor cleanup** — _(confirmed by `check-rules.sh` & reading)_.

   - **Boolean naming:** `masteredNow` state in `src/pages/phonetics/ui/PhoneticsDetail.tsx:49` and `src/pages/everyday-french/ui/EverydayLessonView.tsx:50` → `isNewlyMastered`.
   - **Bare numeric limit:** `raw.bestScore <= 100` in `src/widgets/course-roadmap/model/progress.ts:56` → extract `MAX_SCORE_PERCENT = 100` (and clamp in `recordExerciseResult`).
   - **Duplicated helper:** `badgeClassName` duplicated verbatim in `src/widgets/course-roadmap/ui/RoadmapHero.tsx:33` and `src/widgets/course-roadmap/ui/SerpentineRoadmap.tsx:125`.
   - **Apostrophe dedup edge case:** `src/features/gap-fill/model/normalize.ts:17-22` deduplicates `wrongOptions` by raw string instead of `normalizeWordText`, so `"l'eau"` and `"l’eau"` could both appear.
   - **Stale path comment:** `api/analyze.ts:48` still references `src/features/make-homework/model/makeHomework.ts` (moved to `src/widgets/lesson-view/model/makeHomework.ts`).

8. **Build, CI & test coverage notes** — _(confirmed by build, `yarn audit`, and `.github/workflows/ci.yml`)_.
   - **Double Vite build in CI:** `.github/workflows/ci.yml:45-49` runs `yarn perf:budget` (which runs a full programmatic Vite build) immediately followed by `yarn build` (~7 s duplicated work).
   - **Lazy chunk watch list:** Excalidraw `subset-shared` is `14.3 KB` under its `750 KB` gzip cap; `news` (`97.7 KB` gzip) and `tutorial` (`65.8 KB` gzip) bundle all 7 languages together (acceptable while lazy-loaded; split per language only if News grows significantly).
   - **Dev-only advisories:** 41 advisories in dev tooling (`vercel`, `@vercel/node`, `eslint`, `typescript-eslint`); 0 in production runtime dependencies.
   - **Unit test coverage gap:** Only `src/shared/lib/grade.test.ts` (2 tests) exists so far; `TESTING.md` tracks the remaining pure-logic suites (`forSpeech`, `negate`, `homework`, `nextLesson`, `evaluateTest`, normalizers).

---

## Preventive Rules for `CODE_STYLE.md` & `REVIEW.md`

1. **Unicode-aware multi-language regexes:** Never use ASCII `\b` when matching words or pronouns across study languages — use Unicode letter boundaries `(?<!\p{L})…(?!\p{L})` and cover all 6 study languages (`fr`, `en`, `de`, `es`, `pt`, `it`). _(Add to `CODE_STYLE.md` Multi-language rules and `REVIEW.md` Exercise logic.)_
2. **Audio-only voice gating & inline speech cleanup:** Every audio-only trigger (including `Listen` and `Dictation`) must gate on `useVoiceAvailability()` / `hasReadyVoice()`, never bare `canSpeak`. Every inline exercise rendering `<Speak>` must call `stopSpeaking()` on close/unmount. _(Can also be checked mechanically in `.agents/skills/audit-app/check-rules.sh`.)_
3. **No raw emoji in UI buttons or action strings:** Use `lucide-react` icons instead of pictographic emoji (`⏱`, `☀️`, `🌙`, `🔊`, `📅`) inside buttons, segmented controls, and `i18n/` control labels. _(Can be caught automatically in `check-texts.ts` / `check-rules.sh`.)_
4. **Scope `lang` on AI-generated explanations:** Any element rendering server-generated text in `translateTo` or `explainIn` (such as `GapFill` `item.why`) must set `lang={translationOf(language)}` or `lang={explainIn}`. _(Add to `CODE_STYLE.md` Accessibility and `REVIEW.md` Accessibility.)_

---

## Tooling Note: Running Browser Checks Without Repeated Permission Prompts

- **In Antigravity Settings (Project-Level Settings for `languageswithvlad`):** either set **Auto-Execution Policy** to `always-proceed`, or add prefixes to **Command Allowlist / Permission Grants**: `node .agents/skills/run-languageswithvlad/driver.mjs`, `./node_modules/.bin/vite`, `yarn dev`, and `yarn audit`.
- **In the repo (optional follow-up):** add `--url` and `--steps` CLI flags to `.agents/skills/run-languageswithvlad/driver.mjs` so browser/a11y runs avoid inline `BASE_URL=...` env prefixes, `<`/`>` redirections, and `; echo "$?"` chains (which disable prefix auto-approval).
