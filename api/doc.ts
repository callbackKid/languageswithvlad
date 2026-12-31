import type { VercelRequest, VercelResponse } from '@vercel/node';

import { checkAccess, checkRateLimit, fail } from './_lib/http.js';
import { NOTION_ID, readNotion } from './_lib/notion.js';

// What a Google Docs id looks like; only such ids ever reach a Google URL.
const GOOGLE_DOC_ID = /^[a-zA-Z0-9_-]{20,100}$/;

// Longest wait for Google's plain-text export before failing with 502.
const GOOGLE_EXPORT_TIMEOUT_MS = 15_000;
// Generous limit per visitor per 10-minute window (covers 1-minute lesson-mode syncs).
const DOC_RATE_LIMIT = 60;
// Cap upstream Google Docs plain-text export size before buffering into serverless memory.
const MAX_GOOGLE_DOC_BYTES = 2 * 1024 * 1024;

const readCappedText = async (upstream: Response, maxBytes: number): Promise<string | null> => {
  const declared = Number(upstream.headers.get('content-length') || 0);

  if (Number.isFinite(declared) && declared > maxBytes) {
    return null;
  }

  if (!upstream.body) {
    return '';
  }

  const reader = upstream.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  try {
    for (;;) {
      const { done, value } = await reader.read();

      if (done) {
        break;
      }

      total += value.byteLength;

      if (total > maxBytes) {
        await reader.cancel();

        return null;
      }

      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const merged = new Uint8Array(total);
  let offset = 0;

  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return new TextDecoder('utf-8').decode(merged);
};

// Reads a Google Doc shared as "Anyone with the link can view", or a Notion page, as plain text.
const handler = async (request: VercelRequest, response: VercelResponse) => {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');

    return response.status(405).json({ error: 'method' });
  }

  response.setHeader('Cache-Control', 'no-store');

  try {
    // the class code guards the lessons too: with Notion connected, this reads private pages
    if (
      !(await checkAccess(request, response)) ||
      !(await checkRateLimit(request, response, 'doc', DOC_RATE_LIMIT))
    ) {
      return;
    }

    const id = typeof request.query.id === 'string' ? request.query.id : '';
    const notionId = id.match(NOTION_ID)?.[1];

    if (notionId) {
      return response.status(200).json(await readNotion(notionId));
    }

    // Only real Docs ids reach the outgoing URL.
    if (!GOOGLE_DOC_ID.test(id)) {
      return response.status(400).json({ error: 'bad_id' });
    }

    try {
      const googleResponse = await fetch(
        `https://docs.google.com/document/d/${encodeURIComponent(id)}/export?format=txt`,
        { redirect: 'follow', signal: AbortSignal.timeout(GOOGLE_EXPORT_TIMEOUT_MS) }
      );
      const type = googleResponse.headers.get('content-type') || '';

      if (googleResponse.status === 404) {
        return response.status(404).json({ error: 'not_found' });
      }

      // A private doc redirects to Google's sign-in page instead of returning text.
      if (
        !googleResponse.ok ||
        type.includes('text/html') ||
        googleResponse.url.includes('accounts.google.com')
      ) {
        return response.status(403).json({ error: 'not_shared' });
      }

      const rawText = await readCappedText(googleResponse, MAX_GOOGLE_DOC_BYTES);

      if (rawText === null) {
        return response.status(413).json({ error: 'too_long' });
      }

      const text = rawText.replace(/^\uFEFF/, '');
      const disposition = googleResponse.headers.get('content-disposition') || '';
      const match =
        disposition.match(/filename\*=UTF-8''([^;]+)/i) || disposition.match(/filename="([^"]+)"/i);
      let title = '';

      if (match?.[1]) {
        try {
          title = decodeURIComponent(match[1]);
        } catch {
          title = match[1];
        }

        title = title.replace(/\.txt$/i, '');
      }

      return response.status(200).json({ title, text });
    } catch (error) {
      console.error(
        'Google Docs export network error',
        error instanceof Error ? error.name : 'unknown'
      );

      return response.status(502).json({ error: 'unreachable' });
    }
  } catch (error) {
    return fail(response, error);
  }
};

export default handler;
