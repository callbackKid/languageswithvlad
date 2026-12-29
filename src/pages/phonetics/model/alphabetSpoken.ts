// Spoken French letter names so both WaveNet and browser voices pronounce single letters reliably.
export const FRENCH_ALPHABET_SPOKEN = {
  A: 'ah',
  B: 'bé',
  C: 'cé',
  D: 'dé',
  E: 'euh',
  F: 'èfe',
  G: 'gé',
  H: 'hache',
  I: 'i',
  J: 'ji',
  K: 'ka',
  L: 'elle',
  M: 'aime',
  N: 'ène',
  O: 'eau',
  P: 'pé',
  Q: 'cu',
  R: 'erre',
  S: 'esse',
  T: 'té',
  U: 'u',
  V: 'vé',
  W: 'double vé',
  X: 'ixe',
  Y: 'i grec',
  Z: 'zède',
} as const;

export type FrenchAlphabetLetter = keyof typeof FRENCH_ALPHABET_SPOKEN;

const SPOKEN_BY_LETTER: ReadonlyMap<string, string> = new Map(
  Object.entries(FRENCH_ALPHABET_SPOKEN)
);

export const spokenAlphabetLetter = (letter: string): string | undefined =>
  SPOKEN_BY_LETTER.get(letter);
