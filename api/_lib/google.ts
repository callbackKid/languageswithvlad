import { createSign } from 'node:crypto';

import { asFields, HttpError, isRecord } from './http.js';
import { type LessonTarget, findLesson } from './lessons.js';

/* Writing to Google Docs as a service account: a robot Google account whose key lives in
   the GOOGLE_SERVICE_ACCOUNT env variable (the whole JSON key file). It can edit only the
   documents shared with its email as Editor. */

type ServiceAccount = {
  client_email: string;
  private_key: string;
};

// What a Google Docs id looks like; only such ids ever reach a Google URL.
export const GOOGLE_DOC_ID = /^[a-zA-Z0-9_-]{20,100}$/;

const SCOPE = 'https://www.googleapis.com/auth/documents';
const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const GOOGLE_API_TIMEOUT_MS = 15_000;
// characters of Google's error answer written to the log: enough to see what went wrong
const LOGGED_DETAIL = 300;

export class GoogleError extends HttpError {}

// The service account in GOOGLE_SERVICE_ACCOUNT; null when it isn't set or can't be read.
export const serviceAccount = (): ServiceAccount | null => {
  const raw = process.env.GOOGLE_SERVICE_ACCOUNT;

  if (!raw) {
    return null;
  }

  try {
    const { client_email: email, private_key: privateKey } = asFields(JSON.parse(raw));

    return typeof email === 'string' && email && typeof privateKey === 'string' && privateKey
      ? { client_email: email, private_key: privateKey }
      : null;
  } catch {
    return null;
  }
};

const base64Url = (input: string | Buffer) => Buffer.from(input).toString('base64url');

let cachedToken: { value: string; expiresAt: number } | null = null;

// A short-lived access token, reused while it is valid.
const accessToken = async (account: ServiceAccount): Promise<string> => {
  if (cachedToken && cachedToken.expiresAt > Date.now() + 60_000) {
    return cachedToken.value;
  }

  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claims = base64Url(
    JSON.stringify({
      iss: account.client_email,
      scope: SCOPE,
      aud: TOKEN_URL,
      iat: now,
      exp: now + 3600,
    })
  );
  const signer = createSign('RSA-SHA256');
  signer.update(`${header}.${claims}`);
  const assertion = `${header}.${claims}.${base64Url(signer.sign(account.private_key))}`;

  let tokenResponse: Response;

  try {
    tokenResponse = await fetch(TOKEN_URL, {
      method: 'POST',
      signal: AbortSignal.timeout(GOOGLE_API_TIMEOUT_MS),
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
        assertion,
      }),
    });
  } catch (error) {
    console.error('Google token network error', error instanceof Error ? error.name : 'unknown');
    throw new GoogleError(500, 'google_key');
  }

  if (!tokenResponse.ok) {
    console.error(
      'Google token error',
      tokenResponse.status,
      (await tokenResponse.text().catch(() => '')).slice(0, LOGGED_DETAIL)
    );
    throw new GoogleError(500, 'google_key');
  }

  const { access_token: token, expires_in: expiresIn } = asFields(
    await tokenResponse.json().catch(() => null)
  );

  if (
    typeof token !== 'string' ||
    !token ||
    typeof expiresIn !== 'number' ||
    !Number.isFinite(expiresIn) ||
    expiresIn <= 0
  ) {
    throw new GoogleError(500, 'google_key');
  }

  cachedToken = { value: token, expiresAt: Date.now() + expiresIn * 1000 };

  return token;
};

const normalizeParagraph = (value: unknown) => {
  if (!isRecord(value)) {
    throw new GoogleError(502, 'google_unreachable');
  }

  const { startIndex, paragraph } = value;

  if (paragraph === undefined) {
    return null;
  }

  const { elements } = asFields(paragraph);

  if (
    !Array.isArray(elements) ||
    (startIndex !== undefined &&
      (typeof startIndex !== 'number' || !Number.isSafeInteger(startIndex) || startIndex < 0))
  ) {
    throw new GoogleError(502, 'google_unreachable');
  }

  const line = elements
    .map((part: unknown) => {
      const { textRun } = asFields(part);

      if (textRun === undefined) {
        return '';
      }

      const { content } = asFields(textRun);

      if (typeof content !== 'string') {
        throw new GoogleError(502, 'google_unreachable');
      }

      return content;
    })
    .join('');

  return { startIndex, line };
};

/** Inserts the text at the end of one lesson: just before the next lesson's heading, or at the
    end of the document for the newest one. False when the lesson isn't in the document. */
export const insertIntoLesson = async (
  documentId: string,
  target: LessonTarget,
  text: string
): Promise<boolean> => {
  const account = serviceAccount();

  if (!account) {
    throw new GoogleError(501, 'google_off');
  }

  const token = await accessToken(account);
  const url = `https://docs.googleapis.com/v1/documents/${encodeURIComponent(documentId)}`;
  let documentResponse: Response;

  try {
    documentResponse = await fetch(`${url}?fields=body.content(startIndex,paragraph)`, {
      headers: { authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(GOOGLE_API_TIMEOUT_MS),
    });
  } catch (error) {
    console.error(
      'Google Docs read network error',
      error instanceof Error ? error.name : 'unknown'
    );
    throw new GoogleError(502, 'google_unreachable');
  }

  if (!documentResponse.ok) {
    if (documentResponse.status === 403 || documentResponse.status === 404) {
      throw new GoogleError(403, 'google_no_edit', { email: account.client_email });
    }

    throw new GoogleError(502, 'google_unreachable');
  }

  const { body } = asFields(await documentResponse.json().catch(() => null));
  const { content } = asFields(body);

  if (!Array.isArray(content)) {
    throw new GoogleError(502, 'google_unreachable');
  }

  const paragraphs = content.map(normalizeParagraph).filter((paragraph) => paragraph !== null);
  const lesson = findLesson(
    paragraphs.map((paragraph) => paragraph.line),
    target
  );

  if (!lesson) {
    return false;
  }

  const nextStart = lesson.next === null ? undefined : paragraphs[lesson.next]?.startIndex;

  if (lesson.next !== null && !nextStart) {
    throw new GoogleError(502, 'google_unreachable');
  }

  // Just before the newline that ends the lesson's last line: the new lines take that line's
  // plain style instead of the next heading's.
  const location =
    nextStart === undefined ? { endOfSegmentLocation: {} } : { location: { index: nextStart - 1 } };
  let docsResponse: Response;

  try {
    docsResponse = await fetch(`${url}:batchUpdate`, {
      method: 'POST',
      signal: AbortSignal.timeout(GOOGLE_API_TIMEOUT_MS),
      headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
      body: JSON.stringify({
        requests: [{ insertText: { ...location, text: `\n${text.trim()}\n` } }],
      }),
    });
  } catch (error) {
    console.error(
      'Google Docs update network error',
      error instanceof Error ? error.name : 'unknown'
    );
    throw new GoogleError(502, 'google_rejected');
  }

  if (!docsResponse.ok) {
    throw new GoogleError(502, 'google_rejected');
  }

  return true;
};

export const appendToDoc = async (documentId: string, text: string): Promise<void> => {
  const account = serviceAccount();

  if (!account) {
    throw new GoogleError(501, 'google_off');
  }

  const token = await accessToken(account);
  let docsResponse: Response;

  try {
    docsResponse = await fetch(
      `https://docs.googleapis.com/v1/documents/${encodeURIComponent(documentId)}:batchUpdate`,
      {
        method: 'POST',
        signal: AbortSignal.timeout(GOOGLE_API_TIMEOUT_MS),
        headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
        body: JSON.stringify({ requests: [{ insertText: { endOfSegmentLocation: {}, text } }] }),
      }
    );
  } catch (error) {
    console.error(
      'Google Docs append network error',
      error instanceof Error ? error.name : 'unknown'
    );
    throw new GoogleError(502, 'google_rejected');
  }

  if (docsResponse.ok) {
    return;
  }

  console.error(
    'Google Docs error',
    docsResponse.status,
    (await docsResponse.text().catch(() => '')).slice(0, LOGGED_DETAIL)
  );

  if (docsResponse.status === 403 || docsResponse.status === 404) {
    throw new GoogleError(403, 'google_no_edit', { email: account.client_email });
  }

  throw new GoogleError(502, 'google_rejected');
};
