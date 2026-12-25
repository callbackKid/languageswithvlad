import { example, listen, odd, pair, soundQuiz } from './soundExercises';
import type { PhoneticsLesson } from './types';

const classify = soundQuiz('[ɛ]', '[e]', '[ɛ̃]');

export const EI_AI: PhoneticsLesson = {
  slug: 'ei-ai',
  symbol: '[ɛ]',
  title: 'EI / AI — neige et lait',
  eyebrow: 'Voyelle · A1',
  summary: 'Dans neige et chaise, deux lettres donnent le même son ouvert [ɛ].',
  modelWord: 'neige',
  spellings: ['ei', 'ai', 'aî'],
  rules: [
    'Pour [ɛ], ouvrez un peu plus la bouche que pour [e]. Comparez « été » [e.te] et « tête » [tɛt].',
    'On entend [ɛ] dans « reine », « chaise » et « maître ». Le mot « maître » s’écrit avec un accent circonflexe.',
    'Dans « j’ai » et « je parlerai », on entend souvent [e]. En fin de mot, la distinction entre [e] et [ɛ] varie selon les régions.',
    'Devant un n final, les lettres se lisent ensemble : « plein » et « pain » ont la voyelle nasale [ɛ̃].',
  ],
  examples: [
    example('n', 'ei', 'ge', '[nɛʒ]'),
    example('r', 'ei', 'ne', '[ʁɛn]'),
    example('p', 'ei', 'ne', '[pɛn]'),
    example('s', 'ei', 'ze', '[sɛz]'),
    example('ch', 'ai', 'se', '[ʃɛz]'),
    example('l', 'ai', 't', '[lɛ]'),
    example('fr', 'ai', 'se', '[fʁɛz]'),
    example('m', 'aî', 'tre', '[mɛtʁ]'),
  ],
  minimalPairs: [
    pair('peine', '[pɛn]', 'pain', '[pɛ̃]'),
    pair('reine', '[ʁɛn]', 'rein', '[ʁɛ̃]'),
    pair('chaise', '[ʃɛz]', 'chose', '[ʃoz]'),
  ],
  sentences: [
    'La reine aime la neige.',
    'J’ai laissé seize fraises sur la chaise.',
    'Tu veux du lait ou du pain ?',
  ],
  listenExercise: [
    listen(['pain', 'peine', 'panne'], 1, 'Dans « peine » [pɛn], on entend le n après [ɛ].'),
    listen(['chaise', 'chose', 'chasse'], 0, '« Chaise » [ʃɛz] a le même son que « neige ».'),
    listen(['roue', 'rein', 'reine'], 2, '« Reine » [ʁɛn] se termine par un n prononcé.'),
    listen(['fraise', 'phrase', 'frise'], 0, 'Dans « fraise » [fʁɛz], ai donne [ɛ].'),
  ],
  oddOneOutExercise: [
    odd(
      ['neige', 'chaise', 'pain', 'reine'],
      2,
      '« Pain » [pɛ̃] a une voyelle nasale. Les autres mots ont [ɛ].'
    ),
    odd(
      ['plein', 'peine', 'main', 'bain'],
      1,
      'Dans « peine » [pɛn], le n est prononcé après [ɛ].'
    ),
    odd(
      ['fraise', 'seize', 'aide', 'rose'],
      3,
      '« Rose » contient [o]. Les trois autres mots contiennent [ɛ].'
    ),
  ],
  classifyExercise: [
    classify(example('b', 'ei', 'ge', '[bɛʒ]'), '[ɛ]'),
    classify(example('m', 'ain', '', '[mɛ̃]'), '[ɛ̃]'),
    classify(example('', 'ai', 'de', '[ɛd]'), '[ɛ]'),
    classify(example('caf', 'é', '', '[ka.fe]'), '[e]'),
    classify(example('pl', 'ein', '', '[plɛ̃]'), '[ɛ̃]'),
    classify(example('s', 'ai', 'son', '[sɛ.zɔ̃]'), '[ɛ]'),
  ],
  classifyHintKey: 'classifySoundHint',
};
