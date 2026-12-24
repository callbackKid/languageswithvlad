import { asArray, asObject } from '@/shared/lib/json';
import { asText } from '@/shared/lib/util';

export type TranslateItem = {
  // the sentence the student sees, in their translation language
  source: string;
  // every translation that counts as right, the most likely one first
  accepted: string[];
  word: string;
};

export type TranslationVerdict = {
  isCorrect: boolean;
  corrected: string;
  tip: string;
};

/** Validates Claude's sentences to translate; an item without a source or a translation is
    dropped, and the variants repeating the main translation are left out. */
export const normalizeTranslateItems = (raw: unknown): TranslateItem[] => {
  const items = asArray(raw)
    .map(asObject)
    .map((item) => {
      const source = asText(item.source);
      const sentence = asText(item.sentence);

      if (!source || !sentence) {
        return null;
      }

      const variants = asArray(item.accepted).map(asText).filter(Boolean);

      return {
        source,
        accepted: [...new Set([sentence, ...variants])],
        word: asText(item.word),
      };
    })
    .filter((item): item is TranslateItem => !!item);

  if (!items.length) {
    throw new Error('empty');
  }

  return items;
};

// Claude's verdict on one translation; a reply without a usable verdict throws.
export const normalizeTranslationVerdict = (raw: unknown): TranslationVerdict => {
  const verdict = asObject(raw);

  if (typeof verdict.correct !== 'boolean') {
    throw new Error('no verdict');
  }

  return {
    isCorrect: verdict.correct,
    corrected: asText(verdict.corrected),
    tip: asText(verdict.tip),
  };
};
