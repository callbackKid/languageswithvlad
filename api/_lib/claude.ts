import { createHash } from 'node:crypto';

import { HttpError } from './http.js';

const API_URL = 'https://api.anthropic.com/v1/messages';
export const MODEL = process.env.CLAUDE_MODEL || 'claude-sonnet-5-5';
export const FAST_MODEL = process.env.CLAUDE_FAST_MODEL || 'claude-haiku-5-5';
// the longest answer, in tokens, when a request doesn't set its own (each endpoint names its limits)
const DEFAULT_MAX_TOKENS = 4000;
// long enough for thinking + 16k-token answers, short enough to avoid hanging serverless invocations
const DEFAULT_TIMEOUT_MS = 120_000;
const MIN_TIMEOUT_MS = 1_000;
// short retries with exponential backoff for transient 429/529 overload responses
const MAX_RETRIES = 2;
const RETRY_BASE_DELAY_MS = 800;
const MAX_RETRY_DELAY_MS = 5_000;
const RETRY_JITTER_MS = 250;
const STRUCTURED_TOOL_NAME = 'json_response';
// truncated SHA-256 hash for correlating repeated prompts in metrics without logging any content
const KEY_HASH_LENGTH = 12;

/* Small in-memory cache and in-flight table: warm instances skip repeated identical prompts
   and coalesce concurrent identical calls (many students opening the same lesson or verb). */
const cache = new Map<string, unknown>();
const inflight = new Map<string, Promise<unknown>>();
const recentKeys = new Set<string>();
const MAX_CACHE = 500;

type ClaudeOutcome =
  | 'cache_hit'
  | 'coalesced'
  | 'coalesced_error'
  | 'ok'
  | 'timeout'
  | 'transport_error'
  | 'http_error'
  | 'unreadable';

const isTimeoutError = (error: unknown): boolean =>
  error instanceof Error && (error.name === 'TimeoutError' || error.name === 'AbortError');

const isRetryableStatus = (status: number): boolean => status === 429 || status === 529;

// Respects Retry-After seconds when present; falls back to exponential backoff with small jitter.
const retryDelayMs = (attempt: number, retryAfterHeader: string | null): number => {
  const seconds = retryAfterHeader ? Number(retryAfterHeader) : Number.NaN;
  if (Number.isFinite(seconds) && seconds > 0) {
    return Math.min(MAX_RETRY_DELAY_MS, Math.round(seconds * 1000));
  }
  const exponential = RETRY_BASE_DELAY_MS * 2 ** attempt;
  const jitter = Math.floor(Math.random() * RETRY_JITTER_MS);
  return Math.min(MAX_RETRY_DELAY_MS, exponential + jitter);
};

const sleep = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

const rememberKey = (key: string): boolean => {
  const seen = recentKeys.has(key);
  if (!seen) {
    if (recentKeys.size >= MAX_CACHE) {
      const oldest = recentKeys.values().next().value;
      if (oldest !== undefined) {
        recentKeys.delete(oldest);
      }
    }
    recentKeys.add(key);
  }
  return seen;
};

export class ClaudeError extends HttpError {}

export interface ImageInput {
  mediaType: 'image/jpeg' | 'image/png' | 'image/webp' | 'image/gif';
  data: string;
}

const MEDIA_TYPES = new Set<string>(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
// The app shrinks photos before sending them; Vercel refuses bodies over 4.5 MB anyway.
const MAX_TOTAL_BASE64 = 4_000_000;

// Reads up to maxCount photos from the request body ({images: [{mediaType, data}]}); an HttpError is the answer to send back.
export const readImages = (body: unknown, maxCount: number): ImageInput[] | HttpError => {
  const raw = (body as { images?: unknown } | null)?.images;
  const list = Array.isArray(raw) ? raw : [];
  if (!list.length) {
    return new HttpError(400, 'nothing_sent');
  }
  if (list.length > maxCount) {
    return new HttpError(400, 'too_many_pictures', { count: String(maxCount) });
  }
  const images: ImageInput[] = [];
  let total = 0;
  for (const entry of list) {
    const { mediaType, data } = (entry || {}) as { mediaType?: unknown; data?: unknown };
    if (
      typeof data !== 'string' ||
      !data ||
      typeof mediaType !== 'string' ||
      !MEDIA_TYPES.has(mediaType)
    ) {
      return new HttpError(400, 'picture_type');
    }
    total += data.length;
    images.push({ mediaType: mediaType as ImageInput['mediaType'], data });
  }
  if (total > MAX_TOTAL_BASE64) {
    return new HttpError(413, 'pictures_too_large');
  }
  return images;
};

// Asks Claude and returns the JSON in its answer; a warm instance answers an identical prompt from its cache or shares an in-flight call.
export const claudeJSON = async (
  prompt: string,
  options: {
    model?: string;
    maxTokens?: number;
    timeoutMs?: number;
    cache?: boolean;
    // static instructions cached ephemerally by Anthropic across repeated calls
    system?: string;
    // JSON Schema enforced via forced tool_choice so Claude always returns structured JSON
    schema?: Record<string, unknown>;
    images?: ImageInput[];
    // base64 PDFs, read before the prompt
    pdfs?: string[];
  } = {}
): Promise<unknown> => {
  const model = options.model || MODEL;
  const maxTokens = options.maxTokens ?? DEFAULT_MAX_TOKENS;
  const timeoutMs = Math.max(MIN_TIMEOUT_MS, options.timeoutMs ?? DEFAULT_TIMEOUT_MS);
  const started = performance.now();
  const images = options.images || [];
  const pdfs = options.pdfs || [];
  const attachments = [
    ...pdfs.map((data) => ({
      type: 'document',
      source: { type: 'base64', media_type: 'application/pdf', data },
    })),
    ...images.map((image) => ({
      type: 'image',
      source: { type: 'base64', media_type: image.mediaType, data: image.data },
    })),
  ];
  // photos and PDFs are never cached: the key would be the whole file
  const useCache = options.cache !== false && !attachments.length;
  const key = createHash('sha256')
    .update(
      JSON.stringify([
        model,
        maxTokens,
        options.system ?? '',
        options.schema ?? null,
        prompt,
        attachments.length,
      ])
    )
    .digest('hex');
  const keyHash = key.slice(0, KEY_HASH_LENGTH);

  const report = (
    outcome: ClaudeOutcome,
    details: {
      duplicate: boolean;
      status?: number;
      stopReason?: string;
      inputTokens?: number;
      outputTokens?: number;
      cacheCreationInputTokens?: number;
      cacheReadInputTokens?: number;
    }
  ) => {
    if (process.env.CLAUDE_METRICS !== '1') {
      return;
    }
    process.stdout.write(
      `${JSON.stringify({
        event: 'claude_request',
        outcome,
        model,
        ms: Math.round(performance.now() - started),
        timeoutMs,
        maxTokens,
        attachments: attachments.length,
        keyHash,
        ...details,
      })}\n`
    );
  };

  if (useCache && cache.has(key)) {
    report('cache_hit', { duplicate: true });
    return cache.get(key);
  }

  if (useCache) {
    const shared = inflight.get(key);
    if (shared) {
      try {
        const value = await shared;
        report('coalesced', { duplicate: true });
        return value;
      } catch (error: unknown) {
        report('coalesced_error', { duplicate: true });
        throw error;
      }
    }
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new ClaudeError(500, 'claude_off');
  }

  const duplicate = rememberKey(key);
  const requestBody: Record<string, unknown> = {
    model,
    max_tokens: maxTokens,
    messages: [
      {
        role: 'user',
        content: attachments.length ? [...attachments, { type: 'text', text: prompt }] : prompt,
      },
    ],
  };
  if (options.system) {
    requestBody.system = [
      { type: 'text', text: options.system, cache_control: { type: 'ephemeral' } },
    ];
  }
  if (options.schema) {
    requestBody.tools = [
      {
        name: STRUCTURED_TOOL_NAME,
        description: 'Return the structured JSON response.',
        input_schema: options.schema,
      },
    ];
    requestBody.tool_choice = { type: 'tool', name: STRUCTURED_TOOL_NAME };
  }
  const serializedBody = JSON.stringify(requestBody);
  const deadline = performance.now() + timeoutMs;

  const fetchWithRetries = async (): Promise<Response> => {
    for (let attempt = 0; ; attempt += 1) {
      const remainingMs = Math.max(MIN_TIMEOUT_MS, Math.round(deadline - performance.now()));
      const apiResponse = await fetch(API_URL, {
        method: 'POST',
        signal: AbortSignal.timeout(remainingMs),
        headers: {
          'content-type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
        },
        body: serializedBody,
      }).catch((error: unknown) => {
        if (isTimeoutError(error)) {
          report('timeout', { duplicate });
          console.warn('Claude API timeout', timeoutMs);
          throw new ClaudeError(504, 'claude_busy');
        }
        report('transport_error', { duplicate });
        throw new ClaudeError(502, 'claude_failed');
      });
      if (apiResponse.ok || !isRetryableStatus(apiResponse.status) || attempt >= MAX_RETRIES) {
        return apiResponse;
      }
      const delay = retryDelayMs(attempt, apiResponse.headers.get('retry-after'));
      if (performance.now() + delay + MIN_TIMEOUT_MS >= deadline) {
        return apiResponse;
      }
      // release the underlying socket before waiting to retry
      await apiResponse.body?.cancel().catch(() => {});
      await sleep(delay);
    }
  };

  const runUpstream = async (): Promise<unknown> => {
    const apiResponse = await fetchWithRetries();
    if (!apiResponse.ok) {
      report('http_error', { duplicate, status: apiResponse.status });
      console.error('Claude API error', apiResponse.status);
      if (isRetryableStatus(apiResponse.status)) {
        throw new ClaudeError(503, 'claude_busy');
      }
      throw new ClaudeError(502, 'claude_failed');
    }
    const data = (await apiResponse.json().catch((error: unknown) => {
      if (isTimeoutError(error)) {
        report('timeout', { duplicate, status: apiResponse.status });
        console.warn('Claude API body timeout', timeoutMs);
        throw new ClaudeError(504, 'claude_busy');
      }
      report('unreadable', { duplicate, status: apiResponse.status });
      throw new ClaudeError(502, 'claude_unreadable');
    })) as {
      content?: { type: string; text?: string; name?: string; input?: unknown }[];
      stop_reason?: string;
      usage?: {
        input_tokens?: number;
        output_tokens?: number;
        cache_creation_input_tokens?: number;
        cache_read_input_tokens?: number;
      };
    };
    const usage = {
      stopReason: data.stop_reason,
      inputTokens: data.usage?.input_tokens,
      outputTokens: data.usage?.output_tokens,
      cacheCreationInputTokens: data.usage?.cache_creation_input_tokens,
      cacheReadInputTokens: data.usage?.cache_read_input_tokens,
    };
    const blocks = data.content || [];
    const toolBlock = options.schema
      ? blocks.find((block) => block.type === 'tool_use' && block.name === STRUCTURED_TOOL_NAME)
      : undefined;
    const text = blocks
      .filter((block) => block.type === 'text')
      .map((block) => block.text || '')
      .join('\n');
    const value = toolBlock ? toolBlock.input : extractJSON(text);
    if (value === undefined) {
      report('unreadable', { duplicate, ...usage });
      // an answer cut off at max_tokens (thinking counts towards it) ends mid-JSON: say so in the log
      console.warn('Claude answer unreadable', data.stop_reason, data.usage?.output_tokens);
      throw new ClaudeError(502, 'claude_unreadable');
    }

    if (useCache) {
      if (cache.size >= MAX_CACHE) {
        cache.delete(cache.keys().next().value as string);
      }
      cache.set(key, value);
    }
    report('ok', { duplicate, ...usage });
    return value;
  };

  if (!useCache) {
    return runUpstream();
  }
  const request = runUpstream().finally(() => {
    inflight.delete(key);
  });
  inflight.set(key, request);
  return request;
};

// The JSON in Claude's reply, also when it comes in a ```json fence or after a sentence; undefined when there is none.
export const extractJSON = (text: string): unknown => {
  const trimmed = text.trim();
  const tries = [trimmed];
  const fence = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fence?.[1]) {
    tries.push(fence[1]);
  }
  const first = trimmed.search(/[[{]/);
  const last = Math.max(trimmed.lastIndexOf('}'), trimmed.lastIndexOf(']'));
  if (first >= 0 && last > first) {
    tries.push(trimmed.slice(first, last + 1));
  }
  for (const candidate of tries) {
    try {
      return JSON.parse(candidate);
    } catch {
      // next
    }
  }
  return undefined;
};
