import { timingSafeEqual } from 'node:crypto';

import type { VercelRequest, VercelResponse } from '@vercel/node';

import { type LearnLanguage, LEARN_LANGUAGES } from './prompts.js';

/* What every endpoint shares: the class-code check, the method check, reading request fields
   safely, and turning errors into answers. */

/** An error with the HTTP status to answer with. The message goes to the app: either a code
    it translates ("not_shared", "notion_token") or a sentence it shows as it is. */
export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
    // more fields for the app's text, e.g. the address to share a document with
    public details: Record<string, string> = {}
  ) {
    super(message);
  }
}

// Compares in constant time, so the answer's timing doesn't leak how much of a guess was right.
const sameSecret = (given: string, expected: string): boolean => {
  const givenBytes = Buffer.from(given);
  const expectedBytes = Buffer.from(expected);
  return givenBytes.length === expectedBytes.length && timingSafeEqual(givenBytes, expectedBytes);
};

// True when no class access code is set or the request carries the right one.
export const hasAccess = (request: VercelRequest): boolean => {
  const code = process.env.APP_ACCESS_CODE;
  if (!code) {
    return true;
  }
  const given = request.headers['x-access-code'];
  return typeof given === 'string' && sameSecret(given, code);
};

// Rejects requests without the shared access code (when one is configured), rate-limiting guesses.
export const checkAccess = (request: VercelRequest, response: VercelResponse): boolean => {
  if (hasAccess(request)) {
    return true;
  }
  const given = request.headers['x-access-code'];
  if (
    typeof given === 'string' &&
    given &&
    isRateLimited('access-guess', clientIp(request), MAX_ACCESS_GUESSES, RATE_LIMIT_WINDOW_MS)
  ) {
    response.status(429).json({ error: 'too_many' });
    return false;
  }
  response.status(401).json({ error: 'access_code' });
  return false;
};

// Best-effort client IP for rate limiting, preferring Vercel's trusted headers over x-forwarded-for.
export const clientIp = (request: VercelRequest): string => {
  const direct = request.headers['x-real-ip'] ?? request.headers['x-vercel-forwarded-for'];
  if (typeof direct === 'string' && direct.trim()) {
    return direct.split(',')[0]?.trim() || 'unknown';
  }
  const forwarded = String(request.headers['x-forwarded-for'] ?? '')
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean);
  return forwarded[forwarded.length - 1] || 'unknown';
};

// Sliding-window in-memory rate limits per serverless instance (bucket -> visitor -> timestamps).
const rateLimitBuckets = new Map<string, Map<string, number[]>>();
// Cap distinct visitors tracked per bucket so a spray of unique IPs cannot grow memory unbounded.
const MAX_RATE_LIMIT_ENTRIES = 5_000;
// Failed class-code guesses allowed per visitor within one window before returning 429.
const MAX_ACCESS_GUESSES = 10;
// Default rate limit for paid AI endpoints (generous for real lessons, caps runaway loops).
export const AI_RATE_LIMIT = 40;
export const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

// Records one hit for a visitor in a bucket and returns true once the limit is exceeded.
export const isRateLimited = (
  bucket: string,
  visitor: string,
  limit: number,
  windowMs: number
): boolean => {
  const now = Date.now();
  let entries = rateLimitBuckets.get(bucket);
  if (!entries) {
    entries = new Map();
    rateLimitBuckets.set(bucket, entries);
  }
  for (const [known, times] of entries) {
    if (times.every((time) => now - time >= windowMs)) {
      entries.delete(known);
    }
  }
  if (!entries.has(visitor) && entries.size >= MAX_RATE_LIMIT_ENTRIES) {
    const oldest = entries.keys().next().value;
    if (oldest !== undefined) {
      entries.delete(oldest);
    }
  }
  const times = (entries.get(visitor) ?? []).filter((time) => now - time < windowMs);
  times.push(now);
  entries.set(visitor, times);
  return times.length > limit;
};

// Rejects requests that exceed the per-IP sliding window limit with 429 too_many.
export const checkRateLimit = (
  request: VercelRequest,
  response: VercelResponse,
  bucket: string,
  limit = AI_RATE_LIMIT,
  windowMs = RATE_LIMIT_WINDOW_MS
): boolean => {
  if (!isRateLimited(bucket, clientIp(request), limit, windowMs)) {
    return true;
  }
  response.status(429).json({ error: 'too_many' });
  return false;
};

/** True when the request carries the teacher code (APP_TEACHER_CODE), which unlocks the teacher's
    tools; without the variable nobody is a teacher. */
export const isTeacher = (request: VercelRequest): boolean => {
  const code = process.env.APP_TEACHER_CODE;
  const given = request.headers['x-teacher-code'];
  return !!code && typeof given === 'string' && sameSecret(given, code);
};

// Rejects a request for a teacher's tool that doesn't carry the teacher code.
export const checkTeacher = (request: VercelRequest, response: VercelResponse): boolean => {
  if (isTeacher(request)) {
    return true;
  }
  response.status(403).json({ error: 'teacher_code' });
  return false;
};

// Rejects every method but POST, the only one the endpoints that change or cost something take.
export const onlyPost = (request: VercelRequest, response: VercelResponse): boolean => {
  if (request.method === 'POST') {
    return true;
  }
  response.setHeader('Allow', 'POST');
  response.status(405).json({ error: 'method' });
  return false;
};

// Answers with the error's own status and message when it is one of ours, 500 otherwise.
export const fail = (response: VercelResponse, error: unknown) => {
  if (error instanceof HttpError) {
    return response.status(error.status).json({ ...error.details, error: error.message });
  }
  console.error(error);
  return response.status(500).json({ error: 'server_error' });
};

// A request field as trimmed text of at most maxLength characters; "" when it isn't a string.
export const text = (value: unknown, maxLength: number): string =>
  typeof value === 'string' ? value.trim().slice(0, maxLength) : '';

// CEFR levels, with A0 for a complete beginner. Keep in step with LEVELS in src/shared/config/settings.ts.
export const LEVELS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;
export type Level = (typeof LEVELS)[number];
// a level's code is two characters ("A0"…"C2")
const LEVEL_LENGTH = 2;
// The level a request asks for, or null when it isn't one.
export const asLevel = (value: unknown): Level | null => {
  const level = text(value, LEVEL_LENGTH).toUpperCase();
  return LEVELS.includes(level as Level) ? (level as Level) : null;
};

// the level assumed for a language the request gives none for
const DEFAULT_LEVEL: Level = 'A2';
// The learner's level in every language ({fr: "A1", de: "B1"…}), each checked, A2 when missing.
export const asLevels = (value: unknown): Record<LearnLanguage, Level> => {
  const given = value && typeof value === 'object' ? (value as Record<string, unknown>) : {};
  return Object.fromEntries(
    LEARN_LANGUAGES.map((language) => [language, asLevel(given[language]) ?? DEFAULT_LEVEL])
  ) as Record<LearnLanguage, Level>;
};
