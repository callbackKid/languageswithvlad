import { type UiLanguage, translator } from '@/shared/i18n';

import { phoneticsText } from '../i18n/phonetics';
import type { Pronunciation } from './types';

// A lead-in keeps the initial consonant audible when playback clips the start of a short word.
export const spokenExample = (word: string) => {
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
    case 'silent':
    case 'final':
      return t(reading.kind === 'silent' ? 'silentRule' : 'finalRule', {
        word,
        letters: reading.letters,
      });
    case 'liaison':
    case 'separate':
      return t(reading.kind === 'liaison' ? 'liaisonRule' : 'noLiaisonRule', { word });
  }
};
