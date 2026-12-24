import { createHash, randomUUID } from 'node:crypto';

import type { VercelRequest } from '@vercel/node';

const WINDOW_MS = 10 * 60 * 1000;
const REDIS_TIMEOUT_MS = 3000;
// Bound memory for deployments without a shared store.
const MAX_LOCAL_VISITORS = 5000;
const localHits = new Map<string, number[]>();

// Vercel sets x-real-ip. Never take the first address of a client-supplied forwarding chain.
const clientIp = (request: VercelRequest): string => {
  const direct = request.headers['x-real-ip'] ?? request.headers['x-vercel-forwarded-for'];

  if (typeof direct === 'string' && direct.trim()) {
    return direct.split(',')[0]?.trim() || 'unknown';
  }

  const forwarded = request.headers['x-forwarded-for'];

  if (typeof forwarded === 'string') {
    return forwarded.split(',').at(-1)?.trim() || 'unknown';
  }

  return request.socket?.remoteAddress || 'unknown';
};

const localLimit = (key: string, limit: number, record: boolean): boolean => {
  const now = Date.now();
  const recent = (localHits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);

  if (recent.length >= limit) {
    return true;
  }

  if (!record) {
    return false;
  }

  localHits.delete(key);

  if (localHits.size >= MAX_LOCAL_VISITORS) {
    const oldest = localHits.keys().next();

    if (!oldest.done) {
      localHits.delete(oldest.value);
    }
  }

  localHits.set(key, [...recent, now]);

  return false;
};

// One atomic decision across instances. Redis supplies the clock, and a unique member
// counts simultaneous requests separately. Rejected hits cannot grow or prolong the set.
const SLIDING_WINDOW = `
local key = KEYS[1]
local window = tonumber(ARGV[1])
local now = redis.call('TIME')
local milliseconds = now[1] * 1000 + math.floor(now[2] / 1000)
redis.call('ZREMRANGEBYSCORE', key, '-inf', milliseconds - window)
if redis.call('ZCARD', key) >= tonumber(ARGV[2]) then return 1 end
redis.call('ZADD', key, milliseconds, ARGV[3])
redis.call('PEXPIRE', key, window)
return 0
`;

// Read-only check so blocked visitors are rejected before evaluating secrets, without charging valid requests.
const SLIDING_WINDOW_CHECK = `
local key = KEYS[1]
local window = tonumber(ARGV[1])
local now = redis.call('TIME')
local milliseconds = now[1] * 1000 + math.floor(now[2] / 1000)
redis.call('ZREMRANGEBYSCORE', key, '-inf', milliseconds - window)
if redis.call('ZCARD', key) >= tonumber(ARGV[2]) then return 1 end
return 0
`;

const runRateLimit = async (
  request: VercelRequest,
  bucket: string,
  limit: number,
  record: boolean
): Promise<boolean> => {
  const visitor = createHash('sha256').update(clientIp(request)).digest('hex');
  const key = `cahier:limit:${bucket}:${visitor}`;
  const { UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN, KV_REST_API_URL, KV_REST_API_TOKEN } =
    process.env;
  const [url, token] =
    UPSTASH_REDIS_REST_URL || UPSTASH_REDIS_REST_TOKEN
      ? [UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN]
      : [KV_REST_API_URL, KV_REST_API_TOKEN];

  if (!url && !token) {
    return localLimit(key, limit, record);
  }

  if (!url?.startsWith('https://') || !token) {
    throw new Error('Incomplete Redis configuration');
  }

  const command = record
    ? ['EVAL', SLIDING_WINDOW, 1, key, WINDOW_MS, limit, randomUUID()]
    : ['EVAL', SLIDING_WINDOW_CHECK, 1, key, WINDOW_MS, limit];
  const response = await fetch(url, {
    method: 'POST',
    redirect: 'error',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(command),
    signal: AbortSignal.timeout(REDIS_TIMEOUT_MS),
  });
  const reply: unknown = response.ok ? await response.json() : null;

  if (reply !== null && typeof reply === 'object' && 'result' in reply) {
    if (reply.result === 0 || reply.result === 1) {
      return reply.result === 1;
    }
  }

  throw new Error('Invalid Redis response');
};

export const isRateLimited = (
  request: VercelRequest,
  bucket: string,
  limit: number
): Promise<boolean> => runRateLimit(request, bucket, limit, true);

export const isRateLimitBlocked = (
  request: VercelRequest,
  bucket: string,
  limit: number
): Promise<boolean> => runRateLimit(request, bucket, limit, false);
