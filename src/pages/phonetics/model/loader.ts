import type { PhoneticsLesson } from './types';

const LOADERS: Readonly<Record<string, () => Promise<PhoneticsLesson>>> = {
  alphabet: () => import('./lessons/alphabet').then((module) => module.ALPHABET),
  a: () => import('./lessons/soundA').then((module) => module.SOUND_A),
  i: () => import('./lessons/soundI').then((module) => module.SOUND_I),
  ou: () => import('./lessons/ou').then((module) => module.SOUND_OU),
  au: () => import('./lessons/au').then((module) => module.SOUND_AU),
  u: () => import('./lessons/u').then((module) => module.SOUND_U),
  'ou-u': () => import('./lessons/ouVsU').then((module) => module.OU_VS_U),
  'i-y-u': () => import('./lessons/closedVowels').then((module) => module.CLOSED_VOWELS),
  oi: () => import('./lessons/oi').then((module) => module.SOUND_OI),
  'silent-final-letters': () =>
    import('./lessons/silentFinal').then((module) => module.SILENT_FINAL),
  'e-final-muet': () => import('./lessons/silentFinalE').then((module) => module.SILENT_FINAL_E),
  elision: () => import('./lessons/elision').then((module) => module.ELISION),
  'ei-ai': () => import('./lessons/eiAi').then((module) => module.EI_AI),
  'e-open-close': () => import('./lessons/midE').then((module) => module.MID_E),
  eu: () => import('./lessons/midEu').then((module) => module.MID_EU),
  'o-open-close': () => import('./lessons/midO').then((module) => module.MID_O),
  'eu-eau': () => import('./lessons/euEau').then((module) => module.EU_EAU),
  'e-eu-o': () => import('./lessons/midVowelsCompare').then((module) => module.MID_VOWELS_COMPARE),
  'e-instable': () => import('./lessons/unstableE').then((module) => module.UNSTABLE_E),
  on: () => import('./lessons/soundOn').then((module) => module.SOUND_ON),
  'an-en': () => import('./lessons/soundAnEn').then((module) => module.SOUND_AN_EN),
  'on-an': () => import('./lessons/onVsAn').then((module) => module.ON_VS_AN),
  'in-un': () => import('./lessons/soundInUn').then((module) => module.SOUND_IN_UN),
  'oral-vs-nasal': () => import('./lessons/oralVsNasal').then((module) => module.ORAL_VS_NASAL),
  'nasal-compare': () => import('./lessons/nasalCompare').then((module) => module.NASAL_COMPARE),
  'nasal-vs-oral': () => import('./lessons/nasalVsOral').then((module) => module.NASAL_VS_ORAL),
  'de-des': () => import('./lessons/shortWords').then((module) => module.SHORT_WORDS),
  'ez-e-er': () => import('./lessons/finalE').then((module) => module.FINAL_E),
  's-z': () => import('./lessons/sZ').then((module) => module.S_Z),
  g: () => import('./lessons/letterG').then((module) => module.LETTER_G),
  c: () => import('./lessons/letterC').then((module) => module.LETTER_C),
  liaisons: () => import('./lessons/liaisons').then((module) => module.LIAISONS),
  'h-muet': () => import('./lessons/silentH').then((module) => module.SILENT_H),
};

const loadedLessons = new Map<string, PhoneticsLesson>();

export const getCachedPhoneticsLesson = (slug: string): PhoneticsLesson | undefined =>
  loadedLessons.get(slug);

export const loadPhoneticsLesson = async (slug: string): Promise<PhoneticsLesson | null> => {
  const cached = loadedLessons.get(slug);

  if (cached) {
    return cached;
  }

  const load = LOADERS[slug];

  if (!load) {
    return null;
  }

  const lesson = await load();
  loadedLessons.set(slug, lesson);

  return lesson;
};
