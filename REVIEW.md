# Code review checklist

Self-review and PR checklist tailored to this project (React + TypeScript + Vite + FSD in `src/`, Vercel serverless functions in `api/`). Run `yarn verify` for the automated checks. Use this checklist for the parts that need judgment.

## Code & architecture

- [ ] Keep each commit/PR focused on one logical change; read every changed file top to bottom and remove dead code, redundant comments on self-explanatory code, and stale comments (prefer explicit names; comment only non-evident **why**, invariants, edge cases, or workarounds).
- [ ] Follow the Single Responsibility Principle (SRP) and FSD layer boundaries (`shared` ← `entities` ← `features` ← `widgets` ← `pages` ← `app`): keep pages as thin orchestrators (`≤ 180` non-blank lines), pure logic in `lib/` or `model/`, and split multi-view or oversized UI files into focused subcomponents and hooks.
- [ ] Check for short or renamed copies of domain logic, helpers, and repeated UI patterns (such as form submit buttons, fields, cards, or state boilerplate). Extract a dedicated reusable UI component at the appropriate FSD layer (for example `SubmitButton` or `FormField` in `src/shared/ui/controls/`) instead of duplicating markup across screens. `yarn check:duplicates` flags matching blocks of 150 or more tokens.
- [ ] Check that type guards cover the fields the code uses. ESLint rejects unsafe narrowing assertions and `as never` and fails on warnings (`--max-warnings=0`). Check for double assertions or suppressions that hide a type mismatch.
- [ ] Load secondary pages and heavy widgets lazily with `React.lazy()` + `<Suspense fallback={<PageLoading ... />}>` and error handling so the entry bundle stays within `yarn perf:budget`.
- [ ] Use React 19 APIs where they simplify the code: `ref` as a regular prop (no `forwardRef`), `useTransition` / `useActionState` for async actions and pending state, `SubmitButton` (`useFormStatus`) for `<form action>` submit buttons, `useDeferredValue` for heavy filtering, and `useOptimistic` when immediate local feedback fits.
- [ ] Wrap fallible operations (`fetch`, `JSON.parse`, dynamic `import()`, token signing, storage/media APIs) in `try/catch` with visible error + retry states; guard async effects against stale responses and unmount after **every** `await` (`alive` flag, `AbortController`, or request counter), reset loading/disabled states in `try/finally` or `catch`, and clean up timers, listeners, object URLs, and speech playback on unmount, navigation, or inline exercise close.
- [ ] Check security and privacy: validate and `encodeURIComponent`-encode IDs inside exported server helpers, cap upstream response sizes before buffering, set `Cache-Control: no-store` before early returns on private endpoints, block untrusted canvas `iframe`/`embeddable`/`magicframe` elements and unsandboxed SVG embeddables, reject unsafe URL schemes (like `javascript:` or plain `http:` on call links), avoid `dangerouslySetInnerHTML`, add `rel="noopener noreferrer"` on `target="_blank"` links (and clear `opened.opener = null` on `window.open` popups), and never log secrets or student content.
- [ ] Keep exact versions in `package.json` (no `^` or `~`) and justify any new dependency over built-in platform APIs.

## Storage, languages & AI requests

- [ ] Read cached data through `loadChecked` / `normalizeX` / `asFields` (with a migration on read or key version bump when shapes change), verify every `normalizeX` is **idempotent** on its own output, and handle storage write failures (quota or private mode) gracefully.
- [ ] Check language identity: words, verbs, React `key`s (`wordIdentity`/`verbIdentity`), caches, and aggregate stats do not collide across languages (French, German, Spanish, Portuguese, Italian, English) or leak unstudied languages.
- [ ] Check natural-language regexes: use Unicode letter boundaries (`(?<!\p{L})…(?!\p{L})`) and property escapes (`\p{L}`, `\p{M}`, `\p{Script=…}`) with the `u` flag instead of ASCII `\b`/`\B` or hardcoded letter/diacritic ranges (`[А-Яа-яЁё]`, `[\u0300-\u036f]`), and cover all supported study languages (`fr`, `en`, `de`, `es`, `pt`, `it`). Keep ASCII character classes only for technical formats (IDs, URLs, slugs, base64, tags).
- [ ] Check that `yarn check:api-security` covers new handler patterns. POST handlers must return on failed `await checkPost`, and all handlers must catch errors with `fail(response, error)`. Review the rate limit bucket, private data in GET responses and whether rejected requests can reach an upstream service.
- [ ] Require `useTeacher()` in the UI and `await checkTeacher` on the server for every teacher-only action. Validate inputs with `text()` / `asLanguage` / `asLevels` and named limits. Keep prompts in `api/_lib/prompts.ts`.
- [ ] Avoid unnecessary paid AI requests: cache results where expected, guard against duplicate submits, and verify return visits do not re-fetch.

## Forms, UI & accessibility

- [ ] Test bad inputs and states: empty string, spaces only, very long text, emojis, special characters, untranslated words, empty (`0`-item) rounds, loading (`WaitingFact`), and failed requests ("Try again" / rate-limit `429` messages); disable submit while a request is in flight.
- [ ] Check audio & exercise safeguards: gate audio-only exercises (including `Listen` and `Dictation`) on `useVoiceAvailability()` / `hasReadyVoice()` (not bare `canSpeak`), pass a neutral `label` to `<Speak>` when the answer is hidden, and ensure `forSpeech` strips slash alternatives with or without spaces.
- [ ] Check changed screens and neighbours at phone (`390 px`) and desktop (`1280 px`) widths in both light and dark themes (no sideways scroll, no clipped/overflowing controls, explicit `aspect-ratio`/dimensions on preview `<img>` elements to avoid CLS).
- [ ] Keep styles in component `.module.css` files using theme variables (`var(--…)`), never hardcoded colours; respect `prefers-reduced-motion` in both CSS and JS `scrollIntoView`.
- [ ] Verify accessibility: `<main>` and `<h1>` on every screen, `<Spinner />` (never raw `<span className="spinner" />` without `aria-hidden="true"`), `role="status"` on appearing feedback/loading states, visible label or `aria-label` on inputs, `aria-label` + `data-tooltip` (never `title`) on icon buttons, `role="group"` + `aria-label` on toggle groups, `aria-pressed` on toggleable tiles, accurately scoped `lang` on learned-language text, AI-generated explanations/hints (`lang={translationOf(language)}`), interpolated answers (`<b lang={language}>`), and UI labels, plus global `keydown` shortcuts ignoring focused controls.
- [ ] Require `lucide-react` icons (`size` + `aria-hidden="true"`) inside `IconButton`, `Button`, links, badges, and disclosure controls — reject raw Unicode/emoji glyphs (`×`, `✕`, `★`, `☆`, `🔊`, `⚙️`, `▾`, `⏱`, `☀️`, `🌙`, `📅`, `🐞`, `💡`, `💬`) in both JSX and `i18n/` action strings, hand-drawn inline `<svg>` icons, and ad-hoc overrides like `className="btn ghost dismiss"` (use `<IconButton variant="ghost">`).
- [ ] Use `—` for empty values and `Intl` with the active UI locale for dates and numbers.

## Translations & docs

- [ ] Add every new user-facing string to all 7 interface languages (`en`, `ru`, `fr`, `de`, `es`, `pt`, `it`) via `useTranslation()`, delete keys that are no longer referenced, and run `yarn check:texts`.
- [ ] Add a News entry in `src/pages/news/model/news.ts` (and bump `LATEST_NEWS_DATE` in `src/entities/news/model/seen.ts`) for student-visible changes.
- [ ] Update `README.md` (including the Pages table), `public/robots.txt`, `TESTING.md`, or local `DEVEL/` notes when features, routes, commands, or open tasks change.

## Final verification

- [ ] Run `yarn verify` for lint, formatting, types, FSD, Knip, API security, duplicate code and unit tests. Record missing coverage for new logic or bug fixes in `TESTING.md`.
- [ ] Run `yarn build` and `yarn perf:budget` when touching startup code, routes, or dependencies.
- [ ] Check the change in the running app (and run `check-a11y` for UI changes).

## Lesson and release regressions

- [ ] Change only the translation language, then only the interface language. Inspect explanation requests, cache reuse, `lang` attributes and practice prompts.
- [ ] Check spoken slash-separated phrases, subject alternatives and optional agreement endings.
- [ ] Delay or fail health, disable AI and change documents. Confirm local reading works and no automatic analysis starts before authorization and capability checks succeed.
- [ ] Check empty, partial, borderline and perfect scores for mixed and single-level tests. Try abbreviated homework tenses and verb instructions in each supported language.
- [ ] Match options with straight and curly apostrophes and mixed case. Verify exact answers win and missing ones fall back safely.
- [ ] Run axe on loading, failed imports and render errors. Use the keyboard to open and dismiss word lookup, confirm focus returns, and select a phrase with the mouse.
- [ ] Check pinned CI executables, both dependency audits and tools affected by dependency overrides.
- [ ] Run startup and lazy bundle budgets. Check board previews on a narrow screen and record real-device timings for heavy pages when hardware is available.
- [ ] Inspect built sharing tags and sitemap URLs alongside public routes, robots rules and the README.
