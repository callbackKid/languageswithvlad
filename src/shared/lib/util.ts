import type { UiLanguage } from '@/shared/i18n';

/** A lesson's topic as shown: Claude writes it in English only, so with another interface
    language it is left out rather than shown in English. */
export const shownTopic = (topic: string, uiLanguage: UiLanguage): string =>
  uiLanguage === 'en' ? topic : '';

export const isOneOf = <const Value extends string | number>(
  values: readonly Value[],
  value: unknown
): value is Value => values.some((candidate) => candidate === value);

export const shuffle = <T>(items: readonly T[]): T[] => {
  const copy = items.slice();

  // Inside-out Fisher–Yates moves the displaced value to the end of the shuffled prefix.
  for (const [index, item] of items.entries()) {
    if (index > 0) {
      const position = Math.floor(Math.random() * (index + 1));
      copy.copyWithin(index, position, position + 1);
      copy[position] = item;
    }
  }

  return copy;
};

// A short hash of a text (djb2): the key of a lesson's cached analysis.
export const hash = (text: string): string => {
  let digest = 5381;

  for (let index = 0; index < text.length; index++) {
    digest = ((digest << 5) + digest + text.charCodeAt(index)) | 0;
  }

  return (digest >>> 0).toString(36);
};

export const asText = (value: unknown): string => (typeof value === 'string' ? value.trim() : '');

// Lowercase text with unified straight apostrophes and collapsed whitespace for matching.
export const normalizeWordText = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[’‘ʼ`]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();

/** Keeps "levé(e)(s)" on one line: browsers may break before "(", so a word joiner (U+2060) glues it
    to the letter before. For display only; grading and speech use the plain form. */
export const keepBracketsTogether = (text: string): string => text.replace(/(\S)\(/g, '$1⁠(');
