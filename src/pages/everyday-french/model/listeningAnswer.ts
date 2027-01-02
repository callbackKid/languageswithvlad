import { normalizeWordText } from '@/shared/lib/util';

// Ignore case, typographic apostrophes and punctuation but preserve the actual spoken words.
const normalizeDictation = (value: string): string =>
  normalizeWordText(value)
    .replace(/[^\p{L}\p{M}\p{N}\s]/gu, '')
    .replace(/\s+/gu, ' ')
    .trim();

export const isDictationCorrect = (
  answer: string,
  expected: string,
  alternatives: readonly string[] = []
): boolean => {
  const normalized = normalizeDictation(answer);

  return [expected, ...alternatives].some((text) => normalizeDictation(text) === normalized);
};
