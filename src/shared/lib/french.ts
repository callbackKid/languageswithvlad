// French vowel or h at the start of a word (elision candidate before excluding aspirated h).
const FRENCH_VOWEL_OR_H = /^[aeiouyàâäéèêëîïôöûùüœæh]/i;

// Common French words with aspirated h or non-eliding vowel/y onset that block elision.
const NO_ELISION_ONSET =
  /^(?:ha[iï]|hurl|hach|hauss|heurt|hiss|hant|harc[eè]l|hât|hu[eé]|hoch|hasard|hériss|hal[eè]t|happ|harang|harass|harnach|h[eéè]l|henni|hoqu[eè]t|handicap|hum(?!il|an|id)|h[ée]ros\b|honte|hibou|hall\b|haricot|hockey|hollande|hongrie|hors|huit|haie|hameau|hamac|hamburger|hanche|hangar|hareng|harpe|hêtre|hiérarchie|horde|houblon|houle|housse|hublot|hutte|haut|onze|onzième|oui\b|ouate|yaourt|yogourt|yoga|yacht|yole)/i;

// Whether a French word starts with a vowel or mute h and therefore triggers elision (j', l', d'…).
export const triggersFrenchElision = (word: string): boolean => {
  const trimmed = word.trim();

  return FRENCH_VOWEL_OR_H.test(trimmed) && !NO_ELISION_ONSET.test(trimmed);
};
