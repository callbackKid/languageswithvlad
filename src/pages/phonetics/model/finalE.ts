import { example, listen, odd, pair, soundQuiz } from './soundExercises';
import type { PhoneticsLesson } from './types';

const classify = soundQuiz('[e]', '[ɛʁ]');

export const FINAL_E: PhoneticsLesson = {
  slug: 'ez-e-er',
  symbol: '[e]',
  title: '-EZ / -É / -ER — un même son',
  eyebrow: 'Fins de mots · A1',
  summary:
    'Vous parlez, vous avez parlé, vous aimez parler : trois écritures pour le même son final.',
  modelWord: 'parler',
  spellings: ['-ez', '-é', '-er'],
  rules: [
    'Pour [e], étirez légèrement les lèvres. Gardez la bouche plus fermée que pour [ɛ] dans « mer ».',
    'À la fin des verbes en -er, le r ne se prononce pas. « Parler » et « parlé » se prononcent tous les deux [paʁ.le].',
    'Avec vous, la terminaison -ez se prononce [e] : « vous parlez ». On retrouve ce son dans « chez » et « nez ».',
    'Attention à « mer », « fer », « hiver » et « hier ». Dans ces mots, on prononce le r et on entend [ɛʁ].',
  ],
  sentences: [
    'Vous aimez chanter ?',
    'J’ai acheté du café chez Paul.',
    'Cet hiver, vous allez marcher au bord de la mer.',
  ],
  examples: [
    example('parl', 'ez', '', '[paʁ.le]'),
    example('parl', 'é', '', '[paʁ.le]'),
    example('parl', 'er', '', '[paʁ.le]'),
    example('n', 'ez', '', '[ne]'),
    example('caf', 'é', '', '[ka.fe]'),
    example('mang', 'er', '', '[mɑ̃.ʒe]'),
    example('ch', 'ez', '', '[ʃe]'),
    example('hiv', 'er', '', '[i.vɛʁ]'),
  ],
  minimalPairs: [
    pair('nez', '[ne]', 'nerf', '[nɛʁ]'),
    pair('thé', '[te]', 'terre', '[tɛʁ]'),
    pair('clé', '[kle]', 'clair', '[klɛʁ]'),
  ],
  listenExercise: [
    listen(['nerf', 'nez', 'non'], 1, '« Nez » [ne] finit par [e]. Le z est muet.'),
    listen(
      ['chanter', 'chanson', 'chante'],
      0,
      'Dans « chanter » [ʃɑ̃.te], on entend une deuxième syllabe en [e].'
    ),
    listen(['mange', 'mangeons', 'mangez'], 2, '« Mangez » [mɑ̃.ʒe] se termine par [e].'),
    listen(['hiver', 'idée', 'aller'], 0, 'Le r s’entend à la fin de « hiver » [i.vɛʁ].'),
  ],
  oddOneOutExercise: [
    odd(
      ['jouer', 'mer', 'café', 'chez'],
      1,
      '« Mer » finit par [ɛʁ]. Les trois autres mots finissent par [e].'
    ),
    odd(
      ['fer', 'hier', 'hiver', 'danser'],
      3,
      'Seul « danser » se termine par [e], sans r prononcé.'
    ),
    odd(['cher', 'nez', 'été', 'marchez'], 0, 'Dans « cher » [ʃɛʁ], on prononce le r.'),
  ],
  classifyExercise: [
    classify(example('chant', 'er', '', '[ʃɑ̃.te]'), '[e]'),
    classify(example('m', 'er', '', '[mɛʁ]'), '[ɛʁ]'),
    classify(example('jou', 'ez', '', '[ʒwe]'), '[e]'),
    classify(example('ét', 'é', '', '[e.te]'), '[e]'),
    classify(example('f', 'er', '', '[fɛʁ]'), '[ɛʁ]'),
    classify(example('achet', 'er', '', '[aʃ.te]'), '[e]'),
  ],
  classifyHintKey: 'classifySoundHint',
};
