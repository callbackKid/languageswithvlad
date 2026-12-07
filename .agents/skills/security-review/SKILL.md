---
name: security-review
description: Security audit of languageswithvlad — server endpoints in api/, authentication and access codes, rate limiting, external integrations (Claude, Google Docs, Notion, Telegram, Zoom, Jitsi, Supabase), client XSS/URL safety, and HTTP headers. Use when asked to review security or before exposing new endpoints or integrations.
---

A security-focused pass over `api/`, `vercel.json`, `src/shared/api/`, and client boundaries. It **finds and reports; it fixes nothing** unless the owner asks.

## 1. Access control & authentication (`api/`)

Inspect `api/_lib/http.ts` and every file in `api/*.ts`:

- Every endpoint checks `onlyPost` (or explicit method check) and `checkAccess` before reading private data or calling paid/external APIs.
- Teacher-only actions check `checkTeacher` on the server (not only `useTeacher()` in the UI) and compare secrets in constant time (`timingSafeEqual`).
- `api/health.ts` never leaks `docWriter`, `jitsi`, `board`, or other private details to unauthorized callers, and rate-limits failed teacher-code guesses.
- Error responses never leak stack traces, environment variables, tokens, or raw upstream error bodies.

## 2. Input validation, injection & abuse

- Every request field in `api/*.ts` is read defensively (`text(value, MAX_...)`, `asLanguage`, `asLevel`, `asLevels`, allowlisted `kind`/`action`) with named size limits.
- IDs interpolated into outbound URLs (Google Doc IDs, Notion IDs) are validated with strict regexes and passed through `encodeURIComponent` — no SSRF or path traversal.
- Paid AI endpoints, `append`, and `feedback` enforce `checkRateLimit`; image/PDF uploads enforce MIME allowlists, count caps, and total base64 size caps.
- Prompts in `api/_lib/prompts.ts` isolate untrusted user/document text and never trust model output without client `normalizeX` validation.

## 3. Client & transport security

- Check `vercel.json` security headers (`HSTS`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy`).
- Grep `src/` for unsafe sinks: `dangerouslySetInnerHTML`, `innerHTML`, `eval`, `new Function`, unencoded user data in URLs, `target="_blank"` without `rel="noopener noreferrer"`, or `href` accepting `javascript:` URLs.
- Check that no secrets, tokens, or `.env.local` values appear in `src/`, `public/`, logs, or git history (`git ls-files .env*`).

## 4. Dependencies

- Check `package.json` for exact pinned versions (no `^` or `~`) and run `yarn audit --level moderate` (report known advisories with their severity and whether they affect runtime or dev-only tools).

## 5. Report

Rank findings by severity (**Critical**, **High**, **Medium**, **Low**). For each: `file:line`, attack scenario or failure mode, and concrete mitigation. Note any structural limits (such as in-memory serverless rate limits on Vercel) separately from code bugs.
