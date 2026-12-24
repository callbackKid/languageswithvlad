import { createHash, timingSafeEqual } from 'node:crypto';

import type { VercelRequest, VercelResponse } from '@vercel/node';

import type { LearnLanguage } from './prompts.js';
import { isRateLimitBlocked, isRateLimited } from './rateLimit.js';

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

const secretDigest = (value: string) => createHash('sha256').update(value).digest();

// Compares SHA-256 digests in constant time so neither length nor content leaks via timing.
const sameSecret = (given: string, expected: string): boolean =>
  timingSafeEqual(secretDigest(given), secretDigest(expected));

const hasAccess = (request: VercelRequest): boolean => {
  const code = process.env.APP_ACCESS_CODE;

  if (!code) {
    return true;
  }

  const given = request.headers['x-access-code'];

  return typeof given === 'string' && sameSecret(given, code);
};

// Failed guesses and paid requests have separate per-visitor budgets.
const MAX_ACCESS_GUESSES = 10;
const MAX_TEACHER_GUESSES = 5;
const AI_RATE_LIMIT = 40;

const runLimitCheck = async (check: Promise<boolean>): Promise<boolean> => {
  try {
    return await check;
  } catch {
    // Never log a Redis URL, credentials or response, or bypass a configured limit.
    console.error('Rate limit store unavailable');
    throw new HttpError(503, 'server_error');
  }
};

const limitReached = (request: VercelRequest, bucket: string, limit: number) =>
  runLimitCheck(isRateLimited(request, bucket, limit));

const isBlocked = (request: VercelRequest, bucket: string, limit: number) =>
  runLimitCheck(isRateLimitBlocked(request, bucket, limit));

export type SecretCheck = 'ok' | 'invalid' | 'limited';

// Reject already-blocked visitors before checking a secret so 429 vs 200 cannot be used as an oracle.
const checkSecretGuess = async (
  request: VercelRequest,
  header: 'x-access-code' | 'x-teacher-code',
  bucket: string,
  limit: number,
  matches: () => boolean
): Promise<SecretCheck> => {
  const given = request.headers[header];
  const hasGuess = typeof given === 'string' && !!given;

  if (hasGuess && (await isBlocked(request, bucket, limit))) {
    return 'limited';
  }

  if (matches()) {
    return 'ok';
  }

  if (hasGuess && (await limitReached(request, bucket, limit))) {
    return 'limited';
  }

  return 'invalid';
};

export const verifyAccess = (request: VercelRequest): Promise<SecretCheck> => {
  if (!process.env.APP_ACCESS_CODE) {
    return Promise.resolve('ok');
  }

  return checkSecretGuess(request, 'x-access-code', 'access-guess', MAX_ACCESS_GUESSES, () =>
    hasAccess(request)
  );
};

export const checkAccess = async (
  request: VercelRequest,
  response: VercelResponse
): Promise<boolean> => {
  const status = await verifyAccess(request);

  if (status === 'ok') {
    return true;
  }

  if (status === 'limited') {
    response.status(429).json({ error: 'too_many' });

    return false;
  }

  response.status(401).json({ error: 'access_code' });

  return false;
};

export const checkRateLimit = async (
  request: VercelRequest,
  response: VercelResponse,
  bucket: string,
  limit = AI_RATE_LIMIT
): Promise<boolean> => {
  if (!(await limitReached(request, bucket, limit))) {
    return true;
  }

  response.status(429).json({ error: 'too_many' });

  return false;
};

/** True when the request carries the teacher code (APP_TEACHER_CODE), which unlocks the teacher's
    tools; without the variable nobody is a teacher. */
const isTeacher = (request: VercelRequest): boolean => {
  const code = process.env.APP_TEACHER_CODE;
  const given = request.headers['x-teacher-code'];

  return !!code && typeof given === 'string' && sameSecret(given, code);
};

export const verifyTeacher = (request: VercelRequest): Promise<SecretCheck> =>
  checkSecretGuess(request, 'x-teacher-code', 'teacher-guess', MAX_TEACHER_GUESSES, () =>
    isTeacher(request)
  );

export const checkTeacher = async (
  request: VercelRequest,
  response: VercelResponse
): Promise<boolean> => {
  const status = await verifyTeacher(request);

  if (status === 'ok') {
    return true;
  }

  if (status === 'limited') {
    response.status(429).json({ error: 'too_many' });

    return false;
  }

  response.status(403).json({ error: 'teacher_code' });

  return false;
};

// Browser writes must come from this deployment, even when the class code is optional.
const onlyPost = (request: VercelRequest, response: VercelResponse): boolean => {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    response.status(405).json({ error: 'method' });

    return false;
  }

  const { host, origin } = request.headers;
  const local = !!host && /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(host);

  if (!host || (origin !== `https://${host}` && !(local && origin === `http://${host}`))) {
    response.status(403).json({ error: 'bad_request' });

    return false;
  }

  if (request.headers['content-type']?.split(';')[0]?.trim().toLowerCase() !== 'application/json') {
    response.status(415).json({ error: 'bad_request' });

    return false;
  }

  return true;
};

export const checkPost = async (
  request: VercelRequest,
  response: VercelResponse,
  bucket: string,
  limit?: number
): Promise<boolean> =>
  onlyPost(request, response) &&
  (await checkAccess(request, response)) &&
  checkRateLimit(request, response, bucket, limit);

export const isRecord = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

export const asFields = (value: unknown): Record<string, unknown> => (isRecord(value) ? value : {});

export const fail = (response: VercelResponse, error: unknown) => {
  if (error instanceof HttpError) {
    return response.status(error.status).json({ ...error.details, error: error.message });
  }

  console.error(error);

  return response.status(500).json({ error: 'server_error' });
};

export const text = (value: unknown, maxLength: number): string =>
  typeof value === 'string' ? value.trim().slice(0, maxLength) : '';

// Keep in step with LEVELS in src/shared/config/settings.ts.
export const LEVELS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;
export type Level = (typeof LEVELS)[number];
const LEVEL_LENGTH = 2;

export const asLevel = (value: unknown): Level | null => {
  const level = text(value, LEVEL_LENGTH).toUpperCase();

  return LEVELS.find((candidate) => candidate === level) ?? null;
};

const DEFAULT_LEVEL: Level = 'A2';

export const asLevels = (value: unknown): Record<LearnLanguage, Level> => {
  const given = asFields(value);

  return {
    fr: asLevel(given.fr) ?? DEFAULT_LEVEL,
    en: asLevel(given.en) ?? DEFAULT_LEVEL,
    de: asLevel(given.de) ?? DEFAULT_LEVEL,
    es: asLevel(given.es) ?? DEFAULT_LEVEL,
    pt: asLevel(given.pt) ?? DEFAULT_LEVEL,
    it: asLevel(given.it) ?? DEFAULT_LEVEL,
  };
};
