// French vowel or h at the start of a word after stripping combining marks.
const FRENCH_VOWEL_OR_H = /^[aeiouyœæh]/iu;

// Common French words with aspirated h or non-eliding vowel/y onset that block elision.
const NO_ELISION_ONSET =
  /^(?:ha[iï]|hurl|hach|hauss|heurt|hiss|hant|harc[eè]l|hât|hu[eé]|hoch|hasard|hériss|hal[eè]t|happ|harang|harass|harnach|h[eéè]l|henni|hoqu[eè]t|handicap|hum(?!il|an|id)|h[ée]ros(?!\p{L})|honte|hibou|hall(?!\p{L})|haricot|hockey|hollande|hongrie|hors|huit|haie|hameau|hamac|hamburger|hanche|hangar|hareng|harpe|hêtre|hiérarchie|horde|houblon|houle|housse|hublot|hutte|haut|onze|onzième|oui(?!\p{L})|ouate|yaourt|yogourt|yoga|yacht|yole)/iu;

const withoutDiacritics = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '');

// Whether a French word starts with a vowel or mute h and therefore triggers elision (j', l', d'…).
export const triggersFrenchElision = (word: string): boolean => {
  const normalized = word.trim().normalize('NFC');

  return (
    FRENCH_VOWEL_OR_H.test(withoutDiacritics(normalized)) && !NO_ELISION_ONSET.test(normalized)
  );
};
