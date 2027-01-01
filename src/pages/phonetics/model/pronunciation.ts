import { type UiLanguage, translator } from '@/shared/i18n';

import { phoneticsText } from '../i18n/phonetics';
import { FRENCH_ALPHABET_SPOKEN, spokenAlphabetLetter } from './alphabetSpoken';
import type { Pronunciation } from './types';

type SoundRecording = {
  audio: string;
  // Shown next to the IPA after checking when a reference word carries the sound.
  revealWord?: string;
};

// French audio recordings for sound-classification choices. Pure vowels use single-sound words;
// consonants and position-bound vowels use short reference words absent from the quiz prompts.
const SOUND_RECORDINGS: Readonly<Record<string, SoundRecording>> = {
  '[a]': { audio: FRENCH_ALPHABET_SPOKEN.A },
  '[ɑ̃]': { audio: 'vent', revealWord: 'vent' },
  '[ɔ̃]': { audio: 'pont', revealWord: 'pont' },
  '[ɔ]': { audio: 'bol', revealWord: 'bol' },
  '[u]': { audio: 'où' },
  '[o]': { audio: 'eau' },
  '[y]': { audio: FRENCH_ALPHABET_SPOKEN.U },
  '[wa]': { audio: 'oie' },
  '[ø]': { audio: 'eux' },
  '[œ]': { audio: 'fleur', revealWord: 'fleur' },
  '[ɛ]': { audio: 'tête', revealWord: 'tête' },
  '[e]': { audio: 'thé', revealWord: 'thé' },
  '[ɛ̃]': { audio: 'pain', revealWord: 'pain' },
  '[ɛʁ]': { audio: 'air', revealWord: 'air' },
  '[ə]': { audio: 'me', revealWord: 'me' },
  '[s]': { audio: 'soupe', revealWord: 'soupe' },
  '[z]': { audio: 'zéro', revealWord: 'zéro' },
  '[ɡ]': { audio: 'gare', revealWord: 'gare' },
  '[ʒ]': { audio: 'jupe', revealWord: 'jupe' },
  '[k]': { audio: 'kilo', revealWord: 'kilo' },
  '[be]': { audio: FRENCH_ALPHABET_SPOKEN.B },
  '[se]': { audio: FRENCH_ALPHABET_SPOKEN.C },
  '[ʒe]': { audio: FRENCH_ALPHABET_SPOKEN.G },
  '[ʒi]': { audio: FRENCH_ALPHABET_SPOKEN.J },
  '[aʃ]': { audio: FRENCH_ALPHABET_SPOKEN.H },
  '[i]': { audio: FRENCH_ALPHABET_SPOKEN.I },
  '[i.ɡʁɛk]': { audio: FRENCH_ALPHABET_SPOKEN.Y },
  '[ka]': { audio: FRENCH_ALPHABET_SPOKEN.K },
  '[ky]': { audio: FRENCH_ALPHABET_SPOKEN.Q },
  '[du.blə.ve]': { audio: FRENCH_ALPHABET_SPOKEN.W },
  '[ve]': { audio: FRENCH_ALPHABET_SPOKEN.V },
  '[zɛd]': { audio: FRENCH_ALPHABET_SPOKEN.Z },
};

export const soundRecording = (sound: string): SoundRecording | undefined =>
  SOUND_RECORDINGS[sound];

// A lead-in keeps the initial consonant audible when playback clips the start of a short word.
export const spokenExample = (word: string) => {
  const spokenLetter = spokenAlphabetLetter(word);

  if (spokenLetter) {
    return spokenLetter;
  }

  if (word === 'goût') {
    return 'Le goût. Goût.';
  }

  if (word === 'eu') {
    return 'J’ai eu. Eu.';
  }

  return word;
};

export const explainSound = (word: string, reading: Pronunciation, language: UiLanguage) => {
  const { t } = translator(phoneticsText, language);

  switch (reading.kind) {
    case 'sound':
      return t('soundRule', { word, letters: reading.letters, sound: reading.sound });
    case 'odd':
      return t('oddRule', { word, sound: reading.sound, other: reading.other });
    case 'oddLetter':
      return t('oddLetterRule', { word, sound: reading.sound, other: reading.other });
    case 'silent':
    case 'final':
      return t(reading.kind === 'silent' ? 'silentRule' : 'finalRule', {
        word,
        letters: reading.letters,
      });
    case 'liaison':
    case 'separate':
      return t(reading.kind === 'liaison' ? 'liaisonRule' : 'noLiaisonRule', { word });
    case 'liaisonSound':
      return t('liaisonSoundRule', { word, letters: reading.letters, sound: reading.sound });
    case 'forbiddenLiaison':
      return t('forbiddenLiaisonRule', { word, letters: reading.letters });
    case 'elision':
      return t('elisionRule', { word, full: reading.full, short: reading.short });
    case 'noElision':
      return t('noElisionRule', { word, form: reading.form });
    case 'letter':
      return t('letterRule', { word, sound: reading.ipa });
  }
};
