import type { VercelRequest, VercelResponse } from '@vercel/node';

import { FAST_MODEL, claudeJSON } from './_lib/claude.js';
import { asFields, asLevel, checkPost, fail, text } from './_lib/http.js';
import {
  asExplainLanguage,
  asLanguage,
  gapPrompt,
  phraseBuilderPrompt,
  translateCheckPrompt,
  translateSentencePrompt,
} from './_lib/prompts.js';

// at most this many words get sentences in one request, each word and translation this long
const MAX_WORDS = 30;
// the longest answer, in tokens: room for the sentences asked for, and a cost cap
const GAPS_TOKENS = 3000;
const MAX_WORD_LENGTH = 80;
const MAX_TRANSLATION_LENGTH = 120;
// the sentences in a round: one a word, between these
const MIN_SENTENCES = 4;
const MAX_SENTENCES = 8;
// a translation to check: the sentence, its accepted translations and the learner's answer
const MAX_SENTENCE_LENGTH = 300;
const MAX_ACCEPTED = 5;
const CHECK_TOKENS = 600;

const promptFor = (fields: Record<string, unknown>, words: { fr: string; ru: string }[]) => {
  const count = Math.min(MAX_SENTENCES, Math.max(MIN_SENTENCES, words.length));
  const language = asLanguage(fields.language);
  const level = asLevel(fields.level) ?? 'A1';
  // already resolved by the app: never the language of the words
  const translateTo = asExplainLanguage(fields.translateTo);

  switch (fields.kind) {
    case 'phrases':
      return phraseBuilderPrompt(words, count, language, level, translateTo);
    case 'translate':
      return translateSentencePrompt(words, count, language, level, translateTo);
    default:
      return gapPrompt(words, count, language, level, translateTo);
  }
};

// Whether the learner's translation of one sentence is right, with a tip when it isn't.
const checkTranslation = async (fields: Record<string, unknown>, response: VercelResponse) => {
  const source = text(fields.source, MAX_SENTENCE_LENGTH);
  const answer = text(fields.answer, MAX_SENTENCE_LENGTH);
  const raw: unknown[] = Array.isArray(fields.accepted) ? fields.accepted : [];
  const accepted = raw
    .slice(0, MAX_ACCEPTED)
    .map((item) => text(item, MAX_SENTENCE_LENGTH))
    .filter(Boolean);

  if (!source || !answer || !accepted.length) {
    return response.status(400).json({ error: 'nothing_sent' });
  }

  const prompt = translateCheckPrompt({
    source,
    accepted,
    answer,
    language: asLanguage(fields.language),
    level: asLevel(fields.level) ?? 'A1',
    explainIn: asExplainLanguage(fields.explainIn),
  });

  // the same answer to the same sentence gets the same verdict, so it may come from the cache
  return response
    .status(200)
    .json(await claudeJSON(prompt, { model: FAST_MODEL, maxTokens: CHECK_TOKENS }));
};

// Sentences for some of the lesson's words, at the student's level: with a gap, to put in order
// or to translate; and the check of one translated sentence.
const handler = async (request: VercelRequest, response: VercelResponse) => {
  try {
    if (!(await checkPost(request, response, 'ai'))) {
      return;
    }

    const fields = asFields(request.body);

    if (fields.kind === 'translate-check') {
      return await checkTranslation(fields, response);
    }

    if (
      fields.kind !== undefined &&
      fields.kind !== 'gaps' &&
      fields.kind !== 'phrases' &&
      fields.kind !== 'translate'
    ) {
      return response.status(400).json({ error: 'bad_request' });
    }

    const raw: unknown[] = Array.isArray(fields.words) ? fields.words : [];
    const words = raw
      .slice(0, MAX_WORDS)
      .map(asFields)
      .map((word) => ({
        fr: text(word.fr, MAX_WORD_LENGTH),
        ru: text(word.ru, MAX_TRANSLATION_LENGTH),
      }))
      .filter((word) => word.fr);

    if (!words.length) {
      return response.status(400).json({ error: 'nothing_sent' });
    }

    // Fresh sentences every time, so no caching.
    return response.status(200).json(
      await claudeJSON(promptFor(fields, words), {
        model: FAST_MODEL,
        maxTokens: GAPS_TOKENS,
        cache: false,
      })
    );
  } catch (error) {
    return fail(response, error);
  }
};

export default handler;
