---
name: global-audit
description: Exhaustive full-project audit of languageswithvlad checking all possible flaws in one pass — build, bundle budget, performance/optimization, SEO/shareability, lint/types/FSD/dead-code, exercise and storage logic probes, 7-language interface texts, security (api/, headers, client sinks, dependencies), accessibility (axe-core + a11y code review), UI/UX in light and dark themes at phone and desktop widths, speech playback, paid-API caching, and CODE_STYLE.md / REVIEW.md compliance. Use when asked to run a global audit, full check for all flaws, or pre-release health check.
---

An exhaustive, read-only pass over the entire project that combines `audit-app`, `check-a11y`, `security-review`, and build/performance checks into a single ranked report. It **finds and reports; it fixes nothing** unless the owner asks afterwards (it may write the report to a markdown file if the owner asks for one). All paths are relative to the repo root.

Run the phases in order — fast mechanical checks first, then logic probes, security, code rules, and finally live browser + accessibility sweeps — recording `file:line`, reproduction steps, and whether each finding was **confirmed** (tool, probe, axe, screenshot) or **from reading**.

## Phase 1. Baseline, build & bundle health

```bash
yarn -s verify                                    # lint, CSS lint, prettier, tsc (src + api), steiger (FSD), knip, vitest
yarn -s build && yarn -s perf:budget              # production bundle build and startup budget check
npx tsx .agents/skills/audit-app/check-texts.ts   # all 7 interface languages + News entries
```

Check dependency hygiene (`CODE_STYLE.md`: every dependency needs a reason, exact pinned versions with no `^`/`~`) and bundle/CI/test parity:

```bash
for dep in $(node -p "Object.keys(require('./package.json').dependencies).join(' ')"); do
  echo "$dep: $(grep -rlE "from '$dep|import\('$dep" src api | wc -l)"
done
```

- Flag unused or single-use runtime dependencies (note `zoom-react` / `zoom-react-dom` are wired via `build-tools/zoomRuntime.ts`).
- Verify heavy libraries (`@excalidraw/excalidraw`, `@zoom/meetingsdk`, `pdf-lib`) stay out of the entry bundle chunk (`dist/assets/`).
- Check `public/manifest.webmanifest` icon files and `index.html` meta tags exist and match.
- Check that `.github/workflows/ci.yml`, `.husky/pre-commit`, and `TESTING.md` stay aligned with `yarn verify`, `check-texts.ts`, and `perf:budget`, and note high-risk pure logic still missing unit tests.

## Phase 2. Exercise, language & storage logic (probe, don't just read)

Follow **Step 2 of `audit-app`** (`.agents/skills/audit-app/SKILL.md`): write a temporary `.mts` probe in the conversation scratch directory (never inside the repo; tests belong to the owner) that stubs `virtual:interface-catalogs` and `*.css` via `node:module` `registerHooks`, and exercises:

1. `grade` across every person label in `api/_lib/prompts.ts` (FR, DE, ES, IT, PT), elision (`j'aime`), ligatures/ß (`oe`/`ss`), and participle agreement (`allé(e)s`).
2. `negate` on reflexive, elision, aspirated `h`, `y`/`en`, `impératif` (`-toi`, `-moi`, `va-t’en`), and compound tenses.
3. `readItem` & `homeworkItems` across all 6 languages + Russian labels, short tense names, and `homeworkBlock` round-trips.
4. `parseNextLesson` across all label languages, cities/timezones, 2-digit years, no time, `18h`, and trailing non-date mentions.
5. `splitLessons` & `localParse` across heading words, impossible dates (`31.02.2026`), and non-French lessons without Claude.
6. `wordsForGroupExercise` / `canMakeGroupExercise` agreement across multi-language mixes, ties, >30 words, and missing translations.
7. `normalizeWordGroups`, `normalizePhonetics`, `normalizeExercise` idempotency, missing fields, mismatched options, and apostrophe/case differences.
8. Storage readers (`readListView`, `readListOpen`, `readListenPause`, `asProgress`, `sanitize` settings) with corrupted/unknown values, **legacy saved shapes** (`an2:`, `conj:`, `progress:`, `extras:`, `phonetics:`), and `QuotaExceededError` / disabled `localStorage` resilience.
9. `forSpeech` and `translationLanguage` (never translating a word into its own language).
10. Multi-language identity collisions (`wordKey` vs `wordIdentity`, `verbKey` vs `verbIdentity`, cache keys) and cross-document isolation (switching documents never leaks state), plus French-only leftovers (`grep -rn "'fr'\|French" src --include='*.ts' --include='*.tsx' | grep -v i18n`).
11. **Level-test bank & scoring integrity** (`src/pages/level-test/`): mechanically verify every test bank for duplicate IDs/prompts, duplicate options within a question, answer missing from options, invalid CEFR levels or theme IDs, missing explanations, and `evaluate` / report generation edge cases (0%, 50%, 100%, incomplete).

## Phase 3. Security audit (`security-review`)

Follow `.agents/skills/security-review/SKILL.md` in full:

1. **Access control & auth (`api/_lib/http.ts`, `api/*.ts`):** method checks (`onlyPost`), `checkAccess` (`timingSafeEqual`), `checkTeacher` on all teacher-only actions, rate limiting (`checkRateLimit` + failed-guess throttling), `api/health.ts` gating private config behind `authorized`, no leaked stack traces/tokens/upstream bodies in `fail()`.
2. **Input validation & SSRF:** strict regexes + `encodeURIComponent` on outbound URLs (Google Docs, Notion, Telegram), named size limits, MIME/count/size caps on image/PDF uploads, untrusted prompt data isolated and client-normalized.
3. **Client & transport security:** inspect `vercel.json` headers (`HSTS`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, enforcing vs report-only `CSP`), grep `src/` and `api/` for unsafe sinks (`dangerouslySetInnerHTML`, `innerHTML`, `outerHTML`, `eval(`, `new Function`, `javascript:`), verify `target="_blank"` has `rel="noopener noreferrer"` and dynamic `href`s only accept safe schemes. Never read or touch `.env*` files.
4. **Dependency vulnerabilities:** run `yarn audit --level moderate` and `yarn audit --groups dependencies --level moderate` to distinguish **runtime** advisories from **dev-only** advisories.

## Phase 4. Code rules, architecture & exercise components

Follow **Step 4 of `audit-app`** (`.agents/skills/audit-app/SKILL.md`):

1. Read `CODE_STYLE.md` and `REVIEW.md` and run `bash .agents/skills/audit-app/check-rules.sh > "$TMPDIR/rules.txt"`.
2. Inspect every candidate in `rules.txt` (naming, `as` casts without proving checks, bare limits, heavy top-level imports, unawaited promises, missing `WaitingFact`, unchecked `load<T>`, logic in components, unnormalized AI answers, `eslint-disable` reasons, CSS variables/breakpoints/reduced-motion/unused classes, duplicated helpers, missing `guide` or README rows).
3. Check React purity, effect safety, and resource leaks: no side effects inside `setState((previous) => …)` updaters; every async `useEffect` guarded against unmount/stale responses (`alive`, `cancelled`, `AbortController`, or request counter); every `URL.createObjectURL` matched with `URL.revokeObjectURL`; timers, event listeners, and `speechSynthesis.cancel()` cleaned up on unmount or navigation.
4. Review key exercise components (`WordQuiz`, `VerbsTab`, `GapFill`, `Match`, `Flashcards`, `Listen`, `ExerciseRound`, `PhoneticsTab`, `QuizGame`, `WarmUp`, `HomeworkCard`, `WritingTask`) for grading accuracy, `lang` attributes, 0/1/2-word edge cases, and audio-question guards.

## Phase 5. Live browser UI/UX & accessibility (`run-languageswithvlad` + `check-a11y`)

Start Vite on an unused port (5173, or 5174 if 5173 is busy — never kill the owner's server):

```bash
./node_modules/.bin/vite --port 5174 --strictPort
```

Run all five browser suites against `BASE_URL=http://localhost:5174`:

1. `tour.steps` — every page & lesson tab, light + dark, 390 px.
2. `tour-desktop.steps` — desktop 1280 px layout, light + dark.
3. `tour-languages.steps` — German & Russian (longest strings), light, 390 px.
4. `bad-input.steps` — empty/spaces, long emoji names, markup in filters, invalid links, odd drill spacing.
5. `check-a11y/all-pages.steps` — axe-core WCAG 2.1 A/AA + best-practices sweep across all pages & lesson tabs in both light and dark themes.

Also run:

- **a11y code review** (`.agents/skills/check-a11y/SKILL.md` §2): `role="group"` without `aria-label`, icon button `aria-label` + `data-tooltip` (never `title`), keyboard/focus flow, `role="status"` / `role="alert"`, `lang` attributes, `prefers-reduced-motion`.
- **Visual screenshot inspection:** read the generated screenshots across light/dark, mobile/desktop, and DE/RU for clipping, awkward wrapping, contrast, unreadable states, touch-target sizing on 390 px, and inconsistent labels.
- **Behavioral & degraded-state checks:** speech playback locales (`speechSynthesis.speak` wrapper), `translateTo` separate from UI language, **return-visit paid API caching** (0 `/api/` calls when revisiting Grammar, Phonetics, etc.), `ai: false` (no Claude) graceful hiding/guidance, `/api/health` failure recovery, cold-start `/level-test` without a connected document, and `ErrorBoundary` / `PageUnavailable` lazy-chunk fallbacks.

Stop only the dev server port you started when finished.

## Phase 6. Optimization, performance & SEO

1. **Bundle & chunk splitting (`dist/assets/`):** beyond `yarn perf:budget` (entry JS + CSS + largest catalog), list the largest lazy chunks and flag oversized bundles (e.g. multiple large question banks bundled together instead of lazy-loaded per test, or accidental static imports of `@excalidraw/excalidraw`, `@zoom/meetingsdk`, `pdf-lib`).
2. **Core Web Vitals & media:** check for CLS risks (images, avatars, board drawings without explicit `width`/`height` or `aspect-ratio`), `loading="lazy"` / `decoding="async"` on non-critical images, and main-thread lag (INP) on word filtering, typing, or crossword generation.
3. **React render & network efficiency:** check `useSyncExternalStore` snapshot stability, `useMemo` on heavy derivations (word bank, statistics) vs unnecessary memoization on trivial work, request deduplication (`inflight`), avoiding request waterfalls, and `Cache-Control` headers in `vercel.json` / `api/` responses.
4. **SEO & shareability (`index.html`, `public/`):**
   - Check `<meta name="description">`, dynamic per-route `document.title`, canonical URL, and `<html lang>` staying synced with the active UI language.
   - Check Open Graph (`og:title`, `og:description`, `og:type`, `og:image`) and Twitter Card tags for shareable public links (such as `/level-test`).
   - Check crawlability: `public/robots.txt`, `sitemap.xml` (for public routes) vs `noindex` on private student document views, plus semantic landmarks (`<main>`, single `<h1>` per page).

## Phase 7. Root-cause analysis & preventive rules

After completing Phases 1–6, analyze **all found issues together** to identify recurring defect classes and systemic gaps (for example: untrusted canvas/embeddable elements, audio-only voice gates, non-idempotent normalizers, unguarded multi-`await` effects, unhandled dynamic `import()` failures, missing landmarks/live regions, CLS on previews, or route-table drift across `robots.txt` / `README.md` / `TESTING.md`).

For each defect class not already prevented by a rule:

1. Draft a concise, concrete preventive rule for `CODE_STYLE.md` and a matching check item for `REVIEW.md` (and note if an automated check in ESLint/Stylelint/`build-tools/` would catch it mechanically).
2. In a read-only audit, include these proposed rules in the report under **Preventive rules for `CODE_STYLE.md` & `REVIEW.md`** so the owner can approve adding them. When the owner asks to apply fixes, update `CODE_STYLE.md` and `REVIEW.md` alongside the fixes so future development does not reintroduce the same flaws.

## Phase 8. Optional translation naturalness review

Do **not** launch the `translator` subagent unasked. Offer it at the end of the report if the owner wants a human-like naturalness review across all 7 languages (`en`, `ru`, `fr`, `de`, `es`, `pt`, `it`).

## Report format

Write in the owner's language. Present a single unified summary with:

1. **Scorecard** (one short block): `yarn verify`, `build` + `perf:budget`, `check-texts`, `axe-core` (light/dark), runtime vs dev `yarn audit`, browser tours (console errors / sideways scroll / return-visit caching), plus optimization & SEO status.
2. **Ranked findings** grouped by severity:
   - **Critical / High** — security flaws, data loss, wrong grading, broken core flows, a11y critical/serious violations.
   - **Medium** — rarer-path bugs, security hardening (CSP, rate-limit gaps), multi-language edge cases, noticeable UX/layout issues.
   - **Low / Code & Docs** — `CODE_STYLE.md` / `REVIEW.md` breaks, duplicated helpers, single-use dependencies, dev-only audit advisories, stale comments/docs, structural limits.
3. For each finding: one-line summary, `[file:line](path#Lline)`, confirmation method (_confirmed by probe / axe / screenshot / audit_ vs _from reading_), reproduction steps, and brief suggested fix.
4. **Preventive rules for `CODE_STYLE.md` & `REVIEW.md`** — concrete rule additions distilled from the root causes of the findings to prevent recurrence in future development.
5. End by asking which findings and preventive rules the owner wants applied (noting that fixes come with suggested test cases for the owner to write) and offering the `translator` review if relevant.
