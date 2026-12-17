import type { VercelRequest, VercelResponse } from '@vercel/node';

import { checkAccess, checkRateLimit, fail, onlyPost, text } from './_lib/http.js';
import { MAX_SPEECH_TEXT, asSpeechLanguage, asSpeechSpeed, synthesizeSpeech } from './_lib/tts.js';

// Generous limit for active study sessions (cached phrases don't hit the server).
const SPEECH_RATE_LIMIT = 120;

// Synthesizes a word or phrase into MP3 audio via Google Cloud Text-to-Speech (WaveNet).
const handler = async (request: VercelRequest, response: VercelResponse) => {
  if (!onlyPost(request, response) || !checkAccess(request, response)) {
    return;
  }
  if (!checkRateLimit(request, response, 'speech', SPEECH_RATE_LIMIT)) {
    return;
  }
  try {
    const body =
      request.body && typeof request.body === 'object'
        ? (request.body as Record<string, unknown>)
        : {};
    const spoken = text(body.text, MAX_SPEECH_TEXT);
    const language = asSpeechLanguage(body.language);
    if (!spoken || !language) {
      return response.status(400).json({ error: 'bad_request' });
    }
    const speed = asSpeechSpeed(body.speed);
    const audio = await synthesizeSpeech(spoken, language, speed);
    response.setHeader('Content-Type', 'audio/mpeg');
    response.setHeader('Cache-Control', 'private, max-age=86400');
    return response.status(200).send(audio);
  } catch (error) {
    return fail(response, error);
  }
};

export default handler;
