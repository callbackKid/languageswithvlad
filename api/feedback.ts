import type { VercelRequest, VercelResponse } from '@vercel/node';

import { asFields, checkPost, fail, text } from './_lib/http.js';
import { sendWithPhotos, telegramConfigured } from './_lib/telegram.js';
import { readImages } from './_lib/uploads.js';

const KINDS: Record<string, string> = {
  bug: '🐞 Bug report',
  idea: '💡 Suggestion',
  other: '💬 Message',
};
const MAX_PHOTOS = 3;
// the message itself; keep in step with maxLength in src/widgets/feedback/ui/Feedback.tsx
const MAX_MESSAGE_LENGTH = 3000;
// the contact, the page and the document's name
const MAX_DETAIL_LENGTH = 200;
// a browser's user agent and window size
const MAX_BROWSER_LENGTH = 300;
const MAX_DATE_LENGTH = 80;
const MAX_KIND_LENGTH = 10;
// a few reports per visitor in a short time, so a stuck button or a script can't flood the chat
const RECENT_LIMIT = 5;

// A bug report, suggestion or any message from a student, with optional screenshots, sent to the teacher's Telegram.
const handler = async (request: VercelRequest, response: VercelResponse) => {
  try {
    if (!(await checkPost(request, response, 'feedback', RECENT_LIMIT))) {
      return;
    }

    const body = asFields(request.body);

    if (!telegramConfigured()) {
      return response.status(501).json({ error: 'feedback_off' });
    }

    const message = text(body.message, MAX_MESSAGE_LENGTH);

    if (!message) {
      return response.status(400).json({ error: 'nothing_sent' });
    }

    const photos = readImages(body.images, MAX_PHOTOS, 'feedback');

    const details = [
      ['From', text(body.contact, MAX_DETAIL_LENGTH) || 'not given'],
      ['Page', text(body.page, MAX_DETAIL_LENGTH)],
      ['Document', text(body.docTitle, MAX_DETAIL_LENGTH)],
      ['Browser', text(body.browser, MAX_BROWSER_LENGTH)],
      ['Sent', text(body.sentAt, MAX_DATE_LENGTH)],
    ]
      .filter(([, value]) => value)
      .map(([label, value]) => `${label}: ${value}`);
    const kind = text(body.kind, MAX_KIND_LENGTH);
    const report = [
      Object.hasOwn(KINDS, kind) ? KINDS[kind] : KINDS.other,
      '',
      message,
      '',
      ...details,
    ].join('\n');

    await sendWithPhotos(report, photos);

    return response.status(200).json({ ok: true });
  } catch (error) {
    return fail(response, error);
  }
};

export default handler;
