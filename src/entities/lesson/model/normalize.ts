import { type VerbRef, verbKey } from '@/entities/verb/@x/lesson';
import { type Pair, type Word, withTranscription, wordKey } from '@/entities/word/@x/lesson';
import { asLanguage } from '@/shared/config';
import { asArray, asObject, asTexts } from '@/shared/lib/json';
import { asText } from '@/shared/lib/util';

import { type Analysis, type GrammarRule, type LessonExtras, type LessonPhonetics } from './types';

// The grammar, homework and book exercises Claude found in a lesson; missing parts are empty.
export const normalizeExtras = (raw: unknown): LessonExtras => {
  const data = asObject(raw);

  return {
    language: asLanguage(data.language),
    grammar: asArray(data.grammar)
      .map(normalizeGrammarRule)
      .filter((rule): rule is GrammarRule => !!rule?.title),
    homework: asArray(data.homework)
      .map(asObject)
      .map((item) => ({ task: asText(item.task), meaning: asText(item.meaning) }))
      .filter((item) => item.task),
    book: asArray(data.book)
      .map(asObject)
      .map((exercise) => ({
        title: asText(exercise.title),
        instructions: asText(exercise.instructions),
        items: asTexts(exercise.items),
      }))
      .filter((exercise) => exercise.title || exercise.instructions || exercise.items.length),
  };
};

/** The pronunciation points Claude found in a lesson (or the device's copy, raw or already
    normalized), as rules with transcribed examples; [] when the lesson has none. Throws when
    neither `phonetics` nor `topics` is present as a list. */
export const normalizePhonetics = (raw: unknown): LessonPhonetics => {
  const data = asObject(raw);
  let rawTopics: unknown[] | null = null;

  if (Array.isArray(data.phonetics)) {
    rawTopics = data.phonetics;
  } else if (Array.isArray(data.topics)) {
    rawTopics = data.topics;
  }

  if (!rawTopics) {
    throw new Error('no_phonetics');
  }

  return {
    language: asLanguage(data.language),
    topics: rawTopics
      .map(asObject)
      .map(
        (topic): GrammarRule => ({
          title: asText(topic.title),
          summary: asText(topic.summary),
          formation: asTexts(topic.rules ?? topic.formation),
          usage: [],
          examples: asArray(topic.examples)
            .map(asObject)
            .map((item) => ({
              text: asText(item.text),
              translation: asText(item.translation),
              // without the brackets or slashes Claude may add: Transcription adds its own
              transcription: asText(item.transcription).replace(/^[[/]|[\]/]$/g, ''),
            }))
            .filter((item) => item.text),
          pitfall: asText(topic.pitfall),
        })
      )
      .filter((topic) => topic.title),
  };
};

// Core lexical classes that must match on both sides of a synonym/antonym pair.
const STRICT_PAIR_KINDS = new Set(['noun', 'verb', 'adjective', 'adverb']);

// A lesson's words, pairs and verbs from Claude's answer or the device's copy; throws when the words are missing.
export const normalizeAnalysis = (raw: unknown): Analysis => {
  const data = asObject(raw);
  const wordsByKey = new Map<string, Word>();
  const words: Word[] = asArray(data.words)
    .map(asObject)
    .map((word) => {
      const sense = asText(word.sense).toLowerCase();

      return withTranscription({
        fr: asText(word.fr),
        ru: asText(word.ru),
        kind: asText(word.kind) || 'other',
        added: Boolean(word.added),
        tr: asText(word.tr),
        ...(sense && { sense }),
        ...(word.key === true && { key: true }),
      });
    })
    .filter((word) => {
      const key = wordKey(word.fr);

      if (!word.fr || wordsByKey.has(key)) {
        return false;
      }

      wordsByKey.set(key, word);

      return true;
    });
  const usedInPair = new Set<string>();
  const pairs: Pair[] = [];

  for (const item of asArray(data.pairs).map(asObject)) {
    if (item.kind !== 'synonym' && item.kind !== 'antonym') {
      continue;
    }

    const keyA = wordKey(asText(item.a));
    const keyB = wordKey(asText(item.b));

    if (!keyA || !keyB || keyA === keyB || usedInPair.has(keyA) || usedInPair.has(keyB)) {
      continue;
    }

    const wordA = wordsByKey.get(keyA);
    const wordB = wordsByKey.get(keyB);

    if (!wordA || !wordB) {
      continue;
    }

    if (
      STRICT_PAIR_KINDS.has(wordA.kind) &&
      STRICT_PAIR_KINDS.has(wordB.kind) &&
      wordA.kind !== wordB.kind
    ) {
      continue;
    }

    usedInPair.add(keyA);
    usedInPair.add(keyB);
    pairs.push({ a: wordA.fr, b: wordB.fr, kind: item.kind });
  }

  const seenVerbs = new Set<string>();
  const verbs: VerbRef[] = asArray(data.verbs)
    .map(asObject)
    .map((verb) => ({ inf: asText(verb.inf), ru: asText(verb.ru) }))
    .filter((verb) => {
      const key = verbKey(verb.inf);

      if (!verb.inf || seenVerbs.has(key)) {
        return false;
      }

      seenVerbs.add(key);

      return true;
    });

  // An empty list is a real answer (a lesson without vocabulary); a missing one means the reply was malformed.
  if (!Array.isArray(data.words)) {
    throw new Error('malformed');
  }

  const language = asLanguage(data.language);

  return { language, topic: asText(data.topic), words, pairs, verbs, local: false };
};

// The grammar rule Claude explains for a lesson; null when the answer has neither a title nor a summary.
export const normalizeGrammarRule = (raw: unknown): GrammarRule | null => {
  const data = asObject(raw);
  const title = asText(data.title);
  const summary = asText(data.summary);

  if (!title && !summary) {
    return null;
  }

  return {
    title,
    summary,
    formation: asTexts(data.formation),
    usage: asTexts(data.usage),
    examples: asArray(data.examples)
      .map(asObject)
      .map((item) => ({ text: asText(item.text), translation: asText(item.translation) }))
      .filter((item) => item.text),
    pitfall: asText(data.pitfall),
  };
};
