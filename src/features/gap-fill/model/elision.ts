import { type Language } from '@/shared/config';

import { type GapItem } from './types';

// French vowel or h at the start of a word (elision candidate before excluding aspirated h).
const FRENCH_VOWEL_OR_H = /^[aeiouyàâäéèêëîïôöûùüœæh]/i;

// Common French words with aspirated h or non-eliding vowel/y onset that block elision.
const NO_ELISION_ONSET =
  /^(?:ha[iï]|hurl|hach|hauss|heurt|hiss|hant|harc[eè]l|hât|hu[eé]|hoch|hasard|hériss|hal[eè]t|happ|harang|harass|harnach|h[eéè]l|henni|hoqu[eè]t|handicap|hum(?!il|an|id)|h[ée]ros\b|honte|hibou|hall\b|haricot|hockey|hollande|hongrie|hors|huit|haie|hameau|hamac|hamburger|hanche|hangar|hareng|harpe|hêtre|hiérarchie|horde|houblon|houle|housse|hublot|hutte|haut|onze|onzième|oui\b|ouate|yaourt|yogourt|yoga|yacht|yole)/i;

// Elidable French word at the end of "before", not preceded by a hyphen (Ai-je, Prends-le stay whole).
const ELIDABLE_BEFORE =
  /(^|[\s(«"'])(je|me|te|se|ne|le|la|de|que|jusque|lorsque|puisque|quoique)$/i;
const SI_BEFORE = /(^|[\s(«"'])(si)$/i;
const IL_ONSET = /^ils?\b/i;

const TRAILING_APOSTROPHE = /['’]$/;
const ATTACHED_AFTER = /^[.,)\]…]/;

const triggersFrenchElision = (word: string): boolean => {
  const trimmed = word.trim();
  return FRENCH_VOWEL_OR_H.test(trimmed) && !NO_ELISION_ONSET.test(trimmed);
};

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
