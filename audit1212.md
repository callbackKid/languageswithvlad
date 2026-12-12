# Audit Report — 2026-12-12

## 1. Full App Audit (`/audit-app`)

**Baseline:** `yarn verify` (`eslint`, `stylelint`, `prettier --check`, `tsc`, `steiger`, `knip`, `vitest`) passed with 0 errors; `check-texts.ts` reported 0 findings across all 7 languages; all 4 browser tours (mobile 390 px light/dark, desktop 1280 px light/dark, DE/RU, bad-input) passed with 0 console errors and 0 sideways scroll; speech playback locales and return-visit API caching (Grammar, Phonetics) verified.

### Bugs students hit

- **Word progress collides across languages for identically spelled words** — `src/entities/word/model/progress.ts:122-123`, `src/entities/word/model/progress.ts:232-260` _(reading)_. `recordWord` and `setHard` key `progress.words` by `wordKey(word.fr)` without language, so in a multi-language document words spelled the same (`casa` ES/IT, `partir` FR/ES/PT) overwrite each other's translation, language, streak, and `hard` flag. **Fix:** read/write by `wordIdentity` with a fallback to legacy `wordKey` entries on read.

### Bugs in rarer paths

- **A note line starting with a next-lesson label without a date cancels an earlier valid date** — `src/entities/lesson/lib/nextLesson.ts:113-124` _(confirmed by probe)_. `parseNextLesson('Le cours prochain: 15.05.2026 18h\nNext lesson: about travel')` returns `'unconfirmed'` because the last matching label line always overrides earlier dates. **Fix:** only return `'unconfirmed'` when no valid date exists or when the trailing line matches an explicit unconfirmed phrase (`à confirmer`, `TBD`, etc.).
- **Impossible lesson date keeps the un-clamped string in `lesson.key`** — `src/entities/lesson/lib/document.ts:48-85` _(confirmed by probe)_. `31.02.2026 1 Leçon` clamps `lesson.date` to `28.02.2026`, but `lesson.key` remains `'2026-02-31_1'`. **Fix:** build `key` from the clamped date if keys are ever parsed back as dates.

### UX and design

- **Phone Homework action buttons stretch wide with left-aligned labels** — `src/pages/home/ui/HomeworkCard.tsx`, `src/shared/ui/HomeworkList.css` _(confirmed in `home-light.png` / `home-dark.png`)_. At 390 px, `Conjugate`, `Practise the words`, and `Write` render as wide boxes below each task with left-aligned text. **Fix:** center button text or keep them intrinsic-width.
- **Lesson tab strip clips without a scroll cue on phone and orphans `Original` on desktop** — `src/widgets/lesson-view/ui/LessonView.tsx`, `src/shared/ui/controls/Tabs.css` _(confirmed in `de-lesson-words-light.png` / `desk-lessons-column-light.png`)_. At 390 px in German, `Aussprache` clips mid-word (`Aussprac`) with no fade cue for the 4 tabs off-screen; at 1280 px, 7 tabs fit on row 1 and `Original` wraps alone onto row 2. **Fix:** add a subtle right-edge scroll fade on mobile and tighter tab gap/padding on desktop so all 8 fit on one row.

### Code rules and docs

- **Single-use dependency `lucide-react`** — `package.json:30` _(confirmed)_. Used only in `src/shared/ui/InlineConfirm.tsx` while other icons use `src/app/ButtonIcon.tsx` or Unicode glyphs. Decide whether to standardize on `lucide-react` or remove it (`CODE_STYLE.md`).
- **Duplicated helper `comparable`** — `src/widgets/word-list/model/normalize.ts` and `src/entities/lesson/lib/document.ts` _(confirmed)_. Extract to `src/shared/lib`.
- **Skipped `REVIEW.md` items:** none (`REVIEW.md` is already tailored to this project's stack).

---

## 2. Accessibility Audit (`/check-a11y`)

- **axe-core automated sweep (`all-pages.steps`):** **0 violations** across all 22 pages and lesson tabs in both **light** and **dark** themes at 390 px (44 checks, 0 console errors, 0 sideways scroll).
- **Code review checks:**
  - `role="group"` without `aria-label`: **0 findings**.
  - `title=` on non-`<iframe>` elements: **0 findings**.
  - Notes: `/document` (Google Docs embed) and `/call` (Zoom/Jitsi/Excalidraw third-party frames) are excluded from `all-pages.steps` by design.

---

## 3. Security Review (`/security-review`)

- **Critical:** None.
- **High:** None (`yarn audit --groups dependencies --level moderate` reported **0 vulnerabilities** in production runtime dependencies).
- **Medium:**
  - **CSP is in Report-Only mode and allows `'unsafe-inline'` scripts** — `vercel.json:15-16`. `Content-Security-Policy-Report-Only` does not block injected scripts/frames (and has no reporting endpoint), and `script-src` includes `'unsafe-inline'`. **Mitigation:** verify zero CSP violations in production (including Zoom, Jitsi, and Excalidraw), remove `'unsafe-inline'` from `script-src` if not needed, and switch to enforcing `Content-Security-Policy`.
  - **Failed teacher-code guesses on `POST /api/analyze` (`action: 'make-homework'`) bypass the tight `teacher-guess` rate limit** — `api/_lib/http.ts:131-137`, `api/analyze.ts:130`. `api/health.ts` caps failed teacher-code guesses at 5 per 10 min, whereas `checkTeacher` in `api/analyze.ts` only inherits the 40/10 min `ai` bucket once a caller has the class access code. **Mitigation:** rate-limit failed guesses inside `checkTeacher` using the `teacher-guess` bucket.
  - **Dev-only dependency advisories (`yarn audit`)** — `package.json`, `yarn.lock`. `yarn audit --level moderate` reports 351 advisories (5 Critical, 204 High, 120 Moderate, 22 Low), **all in `devDependencies`** (`vite`, `esbuild`, `vercel`, `@vercel/node`), with **0 in runtime `dependencies`**. **Mitigation:** upgrade `vite`, `vercel`, and `@vercel/node` when convenient.
- **Low & structural limits:**
  - **All `api/*.ts` endpoints** enforce method checks, `checkAccess` (`timingSafeEqual`), `checkRateLimit`, strict ID regexes + `encodeURIComponent`, named input limits, and `fail(response, error)` without leaking stack traces or upstream bodies.
  - **Client sinks:** 0 occurrences of `dangerouslySetInnerHTML`, `innerHTML`, `outerHTML`, `eval(`, `new Function`, or `javascript:` URLs; all `target="_blank"` links include `rel="noopener noreferrer"`; `CallBar` links are regex-restricted to `https?://meet.google.com/...` and `https?://*.zoom.us/...`.
  - **Structural limits (not code bugs):** in-memory rate limits (`api/_lib/http.ts:70`) are per serverless instance and reset on cold starts; class/teacher codes are shared static secrets sent via headers.
