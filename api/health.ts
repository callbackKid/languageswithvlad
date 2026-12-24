import type { VercelRequest, VercelResponse } from '@vercel/node';

import { serviceAccount } from './_lib/google.js';
import { checkRateLimit, fail, verifyAccess, verifyTeacher } from './_lib/http.js';
import { jitsiAppId } from './_lib/jitsi.js';
import { notionConfigured } from './_lib/notion.js';
import { telegramConfigured } from './_lib/telegram.js';
import { ttsConfigured } from './_lib/tts.js';
import { zoomConfigured } from './_lib/zoom.js';

// Generous limit per visitor per 10-minute window for app startup and settings checks.
const HEALTH_RATE_LIMIT = 60;

// Lets the app know whether it should ask students for an access code, and what the server can do.
const handler = async (request: VercelRequest, response: VercelResponse) => {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');

    return response.status(405).json({ error: 'method' });
  }

  response.setHeader('Cache-Control', 'no-store');

  try {
    if (!(await checkRateLimit(request, response, 'health', HEALTH_RATE_LIMIT))) {
      return;
    }

    const accessCheck = await verifyAccess(request);

    if (accessCheck === 'limited') {
      return response.status(429).json({ error: 'too_many' });
    }

    const authorized = accessCheck === 'ok';
    const teacherCheck = authorized ? await verifyTeacher(request) : 'invalid';

    if (teacherCheck === 'limited') {
      return response.status(429).json({ error: 'too_many' });
    }

    const teacher = teacherCheck === 'ok';

    return response.status(200).json({
      needsCode: !!process.env.APP_ACCESS_CODE,
      // whether a teacher code is set up, and whether this request carries the right one; this is
      // how the app checks a teacher code (the free plan's 12 functions leave no room for another)
      teacherCode: !!process.env.APP_TEACHER_CODE,
      teacher,
      ai: !!process.env.ANTHROPIC_API_KEY,
      // the email the document has to be shared with, so the app can say so (only once authorized)
      docWriter: authorized ? (serviceAccount()?.client_email ?? null) : null,
      feedback: telegramConfigured(),
      zoom: zoomConfigured(),
      // the JaaS AppID when video calls on Jitsi can run inside the app (it is part of every call's address)
      jitsi: authorized ? jitsiAppId() : null,
      notion: notionConfigured(),
      speech: ttsConfigured(),
      // where the lesson board is shared live (Supabase Realtime); the key is the project's
      // public one, made to be used in browsers
      board:
        authorized && process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY
          ? { url: process.env.SUPABASE_URL, key: process.env.SUPABASE_ANON_KEY }
          : null,
    });
  } catch (error) {
    return fail(response, error);
  }
};

export default handler;
