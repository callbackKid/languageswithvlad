import { type Language } from '@/shared/config';
import { triggersFrenchElision } from '@/shared/lib/french';

import { type GapItem } from './types';

// Elidable French word at the end of "before", not preceded by a hyphen (Ai-je, Prends-le stay whole).
const ELIDABLE_BEFORE =
  /(^|[\s(«"'])(je|me|te|se|ne|le|la|de|que|jusque|lorsque|puisque|quoique)$/i;
const SI_BEFORE = /(^|[\s(«"'])(si)$/i;
const IL_ONSET = /^ils?(?!\p{L})/iu;

const TRAILING_APOSTROPHE = /['’]$/;
const ATTACHED_AFTER = /^[.,)\]…]/;

const elideFrenchBefore = (before: string, targets: string[]): string => {
  if (!targets.length) {
    return before;
  }

  const siMatch = before.match(SI_BEFORE);

  if (siMatch) {
    const [, prefix = '', word = ''] = siMatch;

    if (targets.every((target) => IL_ONSET.test(target.trim()))) {
      return before.slice(0, before.length - siMatch[0].length) + prefix + word.slice(0, -1) + "'";
    }

    return before;
  }

  const match = before.match(ELIDABLE_BEFORE);

  if (!match) {
    return before;
  }

  const [, prefix = '', word = ''] = match;

  if (!targets.every(triggersFrenchElision)) {
    return before;
  }

  return before.slice(0, before.length - match[0].length) + prefix + word.slice(0, -1) + "'";
};

export type FormattedGapSentence = {
  before: string;
  spaceBefore: boolean;
  after: string;
  spaceAfter: boolean;
};

/** Formats a gap sentence's surrounding text: applies French elision (Je + ai → J'ai) when
    answered or when every choice elides, and removes stray spaces after apostrophes or before
    closing punctuation. */
export const formatGapSentence = (
  item: GapItem,
  language: Language,
  isAnswered: boolean
): FormattedGapSentence => {
  let before = item.before.trim();
  const after = item.after.trim();

  if (language === 'fr' && before) {
    const targets = isAnswered ? [item.answer] : item.choices;
    before = elideFrenchBefore(before, targets);
  }

  const tightBefore = (language === 'fr' || language === 'it') && TRAILING_APOSTROPHE.test(before);

  return {
    before,
    spaceBefore: Boolean(before) && !tightBefore,
    after,
    spaceAfter: Boolean(after) && !ATTACHED_AFTER.test(after),
  };
};
