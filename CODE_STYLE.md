# Code style

The rules for all code in this repository. Rules marked 🤖 are checked by tools and can't be committed broken; the rest are checked by reading the diff before a commit.

## How the rules are enforced

| When               | What runs                                                                                                                                                                                              |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| On save in VS Code | Prettier formats the file, ESLint fixes what it can (`.vscode/settings.json`).                                                                                                                         |
| Before each commit | The hook in `.husky/pre-commit`: ESLint and Stylelint with fixes and Prettier on the staged files, then typecheck, Steiger, Knip, `yarn check:texts`, API guards, duplicate detection and `yarn test`. |
| Any time           | `yarn verify` runs ESLint, Stylelint, the format check, the typecheck, Steiger, Knip, `yarn check:texts`, API guards, duplicate detection and `yarn test` for the whole project.                       |

ESLint warnings fail the staged check and `yarn lint` (`--max-warnings=0`). A commit that breaks a 🤖 rule is refused; fix the problem and commit again. `yarn lint:fix` and `yarn format` fix everything fixable at once. Don't skip the hook with `--no-verify`.

The hook is installed by `yarn install` (the `prepare` script). The checkable rules live in `eslint.config.js`, `.stylelintrc.json`, `.prettierrc.js`, `steiger.config.js`, `knip.json`, `build-tools/check-*.mjs`, `tsconfig.json`, `api/tsconfig.json` and `tsconfig.tools.json`. When a rule here changes, update the corresponding check.

## Formatting 🤖

Prettier decides: 100 columns, single quotes, semicolons, trailing commas where ES5 allows, parentheses around arrow parameters. Never format by hand against it.

ESLint (`build-tools/statementPadding.mjs`) also enforces blank lines between React hook calls and other statements, before and after block-like statements (`if`, `for`, `while`, `switch`, `try`, block-bodied functions), and before `return` when preceded by another statement.

## Naming

- **Whole words** for every variable, parameter, function and type: `word`, `lesson`, `index`, `event`, `previous`, not `w`, `l`, `i`, `e`, `prev`. Short real words are fine: `id`, `key`, `url`, `row`. 🤖 for one-letter names.
- **Two exceptions**: `t` is the translation function; `a` and `b` are the two sides of a pair.
- **No abbreviations in function and type names**: `normalizeConjugation`, `FormQuestion`, `ExerciseHead`, not `normConj`, `FormQ`, `ExHead`.
- `camelCase` for variables and functions, `PascalCase` for components and types, `UPPER_SNAKE_CASE` for module-level constants (`MAX_PDF_PAGES`).
- Booleans read as a fact: `isStarred`, `hasTime`, `needsCode`, `zoomReady`.
- A function that turns unknown data into a typed value is `normalizeX` (it may throw) or `asX` (it falls back to a default).
- Files: a component file is named after its component (`LessonView.tsx`); logic files are `camelCase.ts`; unit tests live beside the file they test as `<name>.test.ts` (run with Vitest via `yarn test`); one message file per area: in `src/shared/i18n/messages/` when several slices use it, in the `i18n/` segment of the slice when only that slice does (`src/pages/call/i18n/game.ts`).

## TypeScript

- No `var`; use `const` by default and `let` only when reassigned (`no-var`, `prefer-const`) 🤖.
- Prefer arrow functions. Keep function declarations where the code relies on hoisting, overloads, or a function's own `this`.
- `strict`, `noUncheckedIndexedAccess` and `verbatimModuleSyntax` are on 🤖. An array or record lookup may be `undefined`: handle it with a guard, a default (`?? ''`) or destructuring defaults.
- `exactOptionalPropertyTypes` and `noImplicitOverride` are on 🤖. Omit absent fields. Declare `| undefined` only when explicitly passing that value is meaningful, such as forwarding native React props. Mark overrides with `override`.
- No `any` 🤖. ESLint applies `strictTypeChecked` to the app, API and TypeScript tools. Unsafe operations on `any`, deprecated APIs and object literal assertions are errors 🤖. Data from outside (Codex, the document, `localStorage`, request bodies) is `unknown` until a `normalizeX` / `asX` function has checked it.
- No non-null `!` 🤖. Handle the missing case, or narrow with a check.
- No `as never` 🤖. Narrow values at the boundary or correct the receiving type.
- No narrowing with type assertions 🤖. Use a type guard such as `isOneOf(LEVELS, level)`. The raw `load(key)` result is `unknown`.
- Import and re-export types explicitly with `import type { Word }`, `import { type Word, LANGUAGES }` or `export type { Word }` 🤖.
- No `eval`, `Function` constructors or string callbacks in timers 🤖. Promise executors must not return values. Type rejection handler parameters as `unknown` and check them before use 🤖.
- Use `type` aliases instead of interfaces 🤖. Interfaces are allowed only where TypeScript declaration merging is required, such as augmenting browser globals.
- Unions of string literals instead of enums (`type Theme = 'system' | 'light' | 'dark'`) 🤖. When the values are also needed at runtime, derive the type from an `as const` array.
- Exhaustive `switch` statements over union types (`@typescript-eslint/switch-exhaustiveness-check`) 🤖.
- `===` and `!==`; `== null` is allowed for "null or undefined" 🤖.
- Always use `{ … }` braces on `if`, `else`, `for`, and `while` blocks (`curly: ['error', 'all']`) 🤖.
- No nested ternary expressions (`no-nested-ternary`) 🤖 — use `if`/`else`, a lookup map, or a small helper.
- Reuse existing helpers. `yarn check:duplicates` rejects identical blocks of at least 150 consecutive tokens in `src/` and `api/`, ignoring formatting and comments 🤖.
- No unused variables, parameters, imports, files, exports or dependencies 🤖 (ESLint + Knip). Delete dead code instead of commenting it out.
- Numbers with a meaning are named constants with a comment: `const MAX_LESSON_LENGTH = 20_000`.
- **Unicode-aware regexes for human text** 🤖: never use ASCII `\b`/`\B`, hardcoded non-ASCII letter ranges (`[А-Яа-яЁё]`, `[a-zà-ÿ]`), or diacritic ranges (`[\u0300-\u036f]`) in `src/` or `api/`. Use Unicode letter boundaries (`(?<!\p{L})…(?!\p{L})`) and property escapes (`\p{L}`, `\p{M}`, `\p{Script=…}`) with the `u` flag, and cover all supported study languages (`fr`, `en`, `de`, `es`, `pt`, `it`). Keep ASCII classes (`[a-z0-9_-]`, `\w`) only for technical formats (URLs, IDs, slugs, base64, markup tags).

## Imports 🤖

- Sorted automatically (`build-tools/importSort.mjs`): side-effect imports, `node:`, packages, `@/` project aliases, then relative paths. Inside `{ … }`, named imports and re-exports go in three groups: `type` imports, `UPPER_SNAKE_CASE` constants, then functions and other values (alphabetical within each group). Don't reorder by hand.
- `src/` follows [Feature-Sliced Design](https://feature-sliced.design/): layers `app` → `pages` → `widgets` → `features` → `entities` → `shared`. A file imports only from layers below its own, and slices of one layer don't import each other 🤖 (Steiger, `steiger.config.js`, in `yarn verify` and the pre-commit hook). New code goes in the lowest layer that has everything it needs, and into the page that uses it until a second page needs it too.
- Between slices (and between segments of `shared`), import through the `@/` alias; inside one slice or segment, use relative paths. `shared/lib` and `shared/ui` are imported file by file (`@/shared/lib/storage`, `@/shared/ui/PageHead`); `shared/api`, `shared/config` and `shared/i18n` through their `index.ts` (`@/shared/i18n`).
- A slice of `entities`, `features`, `widgets` or `pages` is used from outside only through its `index.ts` (`@/entities/word`, not `@/entities/word/model/progress`); add a name there when another layer needs it. When one entity needs another (a lesson holds words), it imports from that entity's `@x/<its own name>.ts` (`@/entities/word/@x/lesson`), which lists exactly what is lent.
- No `import React`; import what is used: `import { type ReactNode, useState } from 'react'`.
- Heavy libraries are loaded with `import()` where they are needed (pdf-lib, the Zoom SDK, Excalidraw), never at the top of a file that every page loads.

## React

- **Single Responsibility Principle (SRP)**: each component owns one focused job (for example, a button handles rendering and user interaction; `WordFilterBar` handles filter controls; a tab renders one view). Don't combine filter bars, multiple view modes, and page state in one file.
- **Keep pages as thin orchestrators** (like `Mistakes.tsx` and `MyWords.tsx`): extract page/feature state into `model/` hooks, pure layout/domain logic into `lib/`, and distinct UI sections into their own component + `.module.css` files.
- **Component size limits 🤖**: ESLint enforces `max-lines` (excluding blank lines and comments) at **180 lines** for `src/pages/**/*Page.tsx` and **330 lines** for all other `src/**/*.tsx` components; aim for ~200 lines or less when writing new components and avoid large inline `render*` helpers that belong in their own component file.
- Function components, default-exported, one main component per file; a slice's `index.ts` exports it by name (`export { default as WordsTab } from './ui/WordsTab'`). Small helper components used only by it may live in the same file.
- Type every function component with `FC<Props>`, importing `FC` as a type from React. Declare its props type separately above the component; export shared shapes. For components without props, use `FC`.
- List the props a component accepts. Forward props by name and avoid catch-all `...props` spreads.
- **Prefer React 19 APIs where they simplify the code:** accept `ref` as a regular prop (no `forwardRef`), use `useTransition` (including async transitions) or `useActionState` for async actions and pending/error state instead of manual loading flags, `SubmitButton` (`useFormStatus`) for `<form action>` submit buttons, `useDeferredValue` for expensive search/filter updates, and `useOptimistic` for immediate local feedback. Keep plain state where a React 19 hook would add indirection without benefit.
- The rules of hooks and complete dependency lists 🤖. Don't silence `react-hooks/exhaustive-deps`: if an effect must not re-run for some value, read that value when it is needed (a ref, or `translator(messages)` for a text) instead of leaving it out of the list.
- **Rendering and state updaters are pure.** No saving, no `URL.createObjectURL`, no requests inside `setState((previous) => …)` or in the component body: React may run them twice. Do the side effect next to the `setState` call or in an effect.
- An effect that starts something asynchronous guards against a late answer (`let alive = true` … `return () => { alive = false }`), re-checks `alive`/`cancelled` after **every** `await` step, and returns a cleanup function for everything it starts: timers, listeners, object URLs, and speech playback. Dynamic `import()` / lazy data loaders catch failures and show a `<Note tone="err" role="alert">` with retry.
- Global keyboard shortcuts (`window` `keydown` listeners) must ignore events from interactive controls (`button`, `a`, `select`, `input`, `textarea`) so `Space`/`Enter` never hijack focused buttons.
- **Audio & exercise edge cases:** gate audio-only exercises (including `Listen` and `Dictation`) on `useVoiceAvailability()` / `hasReadyVoice()` (never bare `canSpeak`); pass a neutral `label` to `<Speak>` when the spoken answer is hidden (e.g. unflipped flashcards); call `stopSpeaking()` when closing inline exercises; filter untranslated words for translation exercises and render an empty state rather than `0 / 0` when a round has 0 items.
- **Multi-language keys & stats:** key word/verb lists with language-qualified identities (`wordIdentity`, `verbIdentity`) so homographs across languages never collide, and filter aggregate stats consistently by studied languages/tenses.
- Don't store what can be computed from props or other state. `useMemo` only for work that is actually heavy (building the word bank, statistics).
- **Avoid duplicating UI patterns:** when the same control, form pattern, card, or interaction appears in two or more places, extract a dedicated reusable UI component at the lowest FSD layer that needs it (shared controls like `SubmitButton`, `FormField`, and `FileButton` in `src/shared/ui/controls/`; domain UI in `entities/` or `features/`) instead of repeating markup and state wiring across files.
- Put reusable controls such as buttons and selects in `src/shared/ui/controls/`. Import them from the folder's public API at `@/shared/ui/controls`.
- Use `Button` for text actions and `IconButton` for icon-only actions with a localized label. Use `variant="unstyled"` for controls with their own styles, such as tabs, menu items and answer choices. Keep their ARIA attributes and keyboard handlers.
- **Icons in buttons and controls (`lucide-react` only) 🤖:** render icons inside `IconButton`, `Button`, links, badges, and disclosure controls with `lucide-react` components (`size={…}` and `aria-hidden="true"`). Never put raw Unicode icon glyphs or emoji (`×`, `✕`, `★`, `☆`, `🔊`, `⚙️`, `▾`, `⏱`, `☀️`, `🌙`, `📅`, `🐞`, `💡`, `💬`) or hand-drawn inline `<svg>` icons in JSX controls or `i18n/` button labels. For borderless dismiss or clear icon buttons, use `<IconButton variant="ghost">`, never ad-hoc `className="btn ghost dismiss"` overrides.
- `Button` renders a native button with `type="button"` by default. Pass `type="submit"` for form submission.
- A promise that is deliberately not awaited is marked: `void runSync(docId)` (`@typescript-eslint/no-floating-promises`, `no-misused-promises`, `await-thenable`) 🤖.
- External links: `target="_blank" rel="noopener noreferrer"` 🤖. Popups opened with `window.open` require `https:` and clear `opened.opener = null`.
- No `dangerouslySetInnerHTML`, no untrusted canvas `iframe`/`embeddable`/`magicframe` elements or unsandboxed `exportToSvg` embeddables, and no components declared inside render (`react/no-danger`, `react/no-unstable-nested-components`) 🤖.
- Load secondary pages and heavy widgets on demand with `lazy()` and wrap them in `<Suspense fallback={<PageLoading title={…} />}>` (with a `PageUnavailable` fallback when the chunk fails to load), so the startup bundle stays within `yarn perf:budget`.
- A component that asks Codex shows `WaitingFact` while it waits and an error with a "Try again" button when it fails.

## State and storage

- `localStorage` only through `load` / `save` / `remove` in `src/shared/lib/storage.ts` 🤖. Anything read back is checked before use (see `sanitize` in `settings.ts`). Every `normalizeX` function must be **idempotent** on its own output so reading raw API JSON or an already-normalized cached copy works identically.
- Stores shared between pages (`settings.ts`, `entities/word/model/progress.ts`, `shared/i18n/core.tsx`) expose a hook built on `useSyncExternalStore` and plain getters for code outside React. Their snapshot is a new object whenever something changed.
- Logic without UI is plain functions in the `lib/` and `model/` segments of a slice (`src/entities/verb/lib/negation.ts`), so it can be tested without a browser. Components call it; they don't contain parsing, grading or date arithmetic.

## Texts

- No user-visible text in components. Every text is a key in a message file (`src/shared/i18n/messages/<area>.ts`, or a slice's `i18n/<area>.ts`) with all seven interface languages; a missing translation is a type error 🤖. `yarn check:texts` also checks placeholders, tags, plural forms, quotes, untranslated text, News ordering, and unused translation keys 🤖.
- Variables are `{placeholders}`; counts use plural forms (`one`, `few`, `many`, `other`), never `count === 1 ? … : …` in code.
- Markup inside a sentence uses tags (`<b>…</b>`, `<link>…</link>`) and `rich()`, so each language keeps its own word order. Don't glue a sentence together from pieces.
- Quotes follow the language: `“ ”` in English, `« »` in Russian and French, `„ “` in German. Apostrophes are `’`.
- An empty value is shown as `—`.
- Dates, times and numbers are formatted with `Intl` and the interface locale.
- Words in the language being learned carry `lang={language}`; Russian translations carry `lang="ru"`.

## Server (`api/`)

- `yarn check:api-security` checks the shared `checkPost` guard and each handler’s entry checks and error handling 🤖. See [TESTING.md](TESTING.md#static-checks) for the GET exceptions.
- An endpoint is thin: check the method and the class code first (await `checkPost` for JSON writes, including origin, access code and rate limit), validate the input, call a helper in `api/_lib/`, answer. Logic lives in `_lib/`.
- Every field of a request is read defensively (`text(value, maxLength)`, `asLevel`, `asLanguage`) and limited in size. Limits are named constants. Cap upstream response sizes before buffering (`content-length` check + streaming byte cap), validate and `encodeURIComponent`-encode IDs inside exported external-API helpers, and set `Cache-Control: no-store` before auth/rate-limit returns on private endpoints.
- Every handler in `api/` must wrap its work in `try / catch` ending with `fail(response, error)` (including synchronous handlers that parse JSON or sign tokens) so nothing crashes unhandled. Errors are `HttpError`s (`ClaudeError`, `GoogleError`, `NotionError`, `TelegramError`). Every error the server sends is a `snake_case` code (`not_shared`, `lesson_too_long`), never an English sentence, so the student reads it in the interface language: add its text to `common.ts` and its code to `ERROR_TEXTS` in `src/shared/api/index.ts`. A value the text needs goes along in the error's `details` (`{ email }`, `{ count }`).
- Secrets come only from environment variables, are never sent to the browser and never logged. New variables are documented in the README table.
- All prompts are in `api/_lib/prompts.ts`. A prompt says what JSON to return; the app never trusts that JSON without a `normalizeX` function.
- Only `console.error` and `console.warn`, and only for real problems 🤖.
- Imports of project files end in `.js` (Node's module resolution on Vercel).

## Comments

- **Do not add comments for self-explanatory code.** Prefer explicit, descriptive names for variables, components, functions, and types over explanatory comments.
- Only add a comment when a function, component, or block has complex or non-evident logic — explain **why**, invariants, edge cases, or workarounds, never what the code already says.
- **A comment that fits on one line is `//`**, wherever it is: above a function, a type, a field or a line of code. `/** … */` only for a comment of several lines; a file's purpose goes in a `/* … */` block at its top. Two exceptions, where `//` doesn't work: JSX keeps `{/* … */}`, and CSS keeps `/* … */`.
- Comments are in English and stay true: when the code changes, change or delete the comment.
- An `eslint-disable` needs a reason on the same line, and is the last resort; unused disable directives are errors 🤖.

## Styles

- CSS and CSS Modules are linted by Stylelint (`yarn lint:css`, `.stylelintrc.json`) 🤖.
- Theme variables, base styles and the app shell live in `src/app/styles.css`. Keep shared button styles in `src/shared/ui/controls/Buttons.css` so buttons, links and file-picker labels can use them.
- When extracting or moving a UI component during a refactor, move the styles it owns beside the component in the same change. Keep styles that arrange it within a page or feature with that page or feature. Shared select styles live in `src/shared/ui/controls/Select.css`.
- Keep styles owned by a page or feature in a `.module.css` file beside its UI, as in `src/pages/settings/ui/Settings.module.css`. Use `:global(...)` for an existing shared class only under a local selector. Keep rules for the same element together and define each selector once.
- Rules for narrow screens and for reduced motion sit at the end of the section or module they affect. There is one phone breakpoint, `max-width: 760px`. Three others are allowed, each for one layout: lesson mode folds its two columns at 860px, the top bar gives the next lesson a row of its own at 920px, and narrow phones stretch the top bar's lesson button at 440px.
- Colours, fonts and radii only through the CSS variables at the top (`var(--accent)`, `var(--line)`…), so both themes work; hardcoded hex, named, RGB and HSL colours and `!important` are blocked by Stylelint outside `src/app/styles.css` 🤖. The dark values are defined once, under `:root[data-theme='dark']`; `settings.ts` and the small script in `index.html` set `data-theme`.
- Check every change in light and dark, and at phone width (390 px): nothing may scroll sideways.
- Class names are lowercase with hyphens, named after what the element is (`lesson-link`, `next-lesson-widget`), not how it looks. A class shared by several pages has a general name (`form-field`), not the name of the first page that used it.
- Motion respects `prefers-reduced-motion` (including JS `scrollIntoView({ behavior: 'smooth' })`, which must fall back to `'auto'` when reduced motion is preferred). Give preview `<img>` elements explicit dimensions or `aspect-ratio` to prevent layout shift (CLS).
- A class that nothing uses any more is deleted with the code that used it.

## Accessibility

- Static JSX accessibility checks run via `eslint-plugin-jsx-a11y` 🤖 (with `jsx-a11y/no-autofocus` off for quiz/dialog focus).
- Every top-level screen renders a `<main>` landmark and a single `<h1>`. Use `<Spinner />` (which sets `aria-hidden="true"`) instead of raw `<span className="spinner" />`.
- Every input has a visible label or an `aria-label`; icon-only buttons have an `aria-label` and a `data-tooltip` (the short visible hint).
- Tooltips use `data-tooltip`, never `title` on HTML elements 🤖: `TooltipLayer` shows them styled, on hover and on keyboard focus, in both themes. `title` stays only where it names something for screen readers, such as an `<iframe>`.
- Groups of toggle buttons use `role="group"` with a label and `aria-pressed`; selectable tiles also set `aria-pressed`; the current page link has `aria-current="page"`.
- Status messages and exercise feedback/loading blocks that appear on their own use `role="status"`; errors use `role="alert"`. Keep `lang` accurately scoped so UI-language labels never inherit a parent learned-language `lang`, and always set `lang={translationOf(language)}` (or `lang={explainIn}`) on AI-generated explanations/hints (such as `GapFill` `item.why`) and `lang={language}` on interpolated target-language answers.

## Dependencies

- Exact versions in `package.json`, no `^` or `~`.
- A new dependency needs a reason a few lines of our own code can't cover. Prefer the platform (`Intl`, `fetch`, `<dialog>`, Web Speech).

## Before a commit (by hand)

1. Read the diff top to bottom.
2. Click through the changed page and the pages next to it, in both themes and at phone width.
3. Type bad input into every changed form field.
4. New text: all seven interface languages filled in, and it reads naturally in each.
5. New feature or route change: update `README.md` (including the Pages table), `public/robots.txt`, `TESTING.md`, a guide or step in the Tutorial, validate any dynamic sub-slugs, and remove completed items from local `DEVEL/` task notes.
6. A change students will notice: an entry for today in `src/pages/news/model/news.ts`, so it shows on the News page.

## Lesson correctness and release safeguards

- Resolve teaching explanations and practice prompts with the effective translation language. Use the same language for requests, cached explanations and their HTML `lang`. Keep navigation and action labels in the interface language.
- Separate whole-phrase speech alternatives from inline grammatical variants. Preserve the subject and predicate of the selected reading across all supported study languages using Unicode letter boundaries.
- Wait for a positive capability check for the current document before starting automatic paid work. Keep local reading available while waiting and on failure.
- Estimate proficiency only for assessed levels. Recommend a lower test when its prerequisites are unknown. Parse homework labels and tense aliases consistently when detecting and extracting tasks.
- Match choices exactly first, then normalize case, whitespace and apostrophes with `normalizeWordText`. Grade against the actual displayed option.
- Give loading, error and retry screens the same landmark and heading guarantees as loaded routes. Preserve keyboard access, focus return and text selection in interactive reading passages.
- Run CI tools from exact project dependencies or explicit versions. Scope transitive overrides to compatible consumers and recheck them when upgrading their parents.
- Budget gzip sizes for Zoom and other lazy chunks separately from startup resources. Reserve layout space for asynchronously decoded previews.
- Provide initial share metadata with absolute URLs for public pages. Keep the sitemap limited to public routes and exclude student documents.
