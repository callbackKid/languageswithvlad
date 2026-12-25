import { example, listen, odd, pair, soundQuiz } from './soundExercises';
import type { PhoneticsLesson } from './types';

const classify = soundQuiz('[s]', '[z]');

export const S_Z: PhoneticsLesson = {
  slug: 's-z',
  symbol: '[s] [z]',
  title: 'S / Z — saisir, baisser, basque',
  eyebrow: 'Consonnes · A1',
  summary: 'Dans saisir, le premier s souffle et le deuxième fait vibrer la gorge.',
  modelWord: 'saisir',
  spellings: ['s', 'ss', 'z'],
  rules: [
    'Posez deux doigts sur la gorge. Soufflez pour [s], puis faites vibrer la voix pour [z] sans changer la position de la langue.',
    'Au début du mot ou à côté d’une consonne, s se prononce souvent [s] : « sac », « basque », « piste ». Dans « basque », le s précède le q.',
    'Entre deux voyelles, un seul s donne généralement [z] et ss donne [s]. Comparez « cousin » [ku.zɛ̃] et « coussin » [ku.sɛ̃].',
    'Dans « saisir » [sɛ.ziʁ], le deuxième s est entre i et i. La lettre z donne aussi [z] dans « zéro » et « onze ».',
  ],
  sentences: [
    'Sophie sait saisir sa chance.',
    'Il faut baisser le son de la musique.',
    'Mon cousin visite le Pays basque.',
  ],
  examples: [
    example('', 's', 'ac', '[sak]'),
    example('', 's', 'aisir', '[sɛ.ziʁ]'),
    example('bai', 'ss', 'er', '[bɛ.se]'),
    example('ba', 's', 'que', '[bask]'),
    example('pi', 's', 'te', '[pist]'),
    example('mai', 's', 'on', '[mɛ.zɔ̃]'),
    example('', 'z', 'éro', '[ze.ʁo]'),
    example('on', 'z', 'e', '[ɔ̃z]'),
  ],
  minimalPairs: [
    pair('poisson', '[pwa.sɔ̃]', 'poison', '[pwa.zɔ̃]'),
    pair('coussin', '[ku.sɛ̃]', 'cousin', '[ku.zɛ̃]'),
    pair('dessert', '[de.sɛʁ]', 'désert', '[de.zɛʁ]'),
    pair('visser', '[vi.se]', 'viser', '[vi.ze]'),
  ],
  listenExercise: [
    listen(['poison', 'poisson', 'boisson'], 1, 'Dans « poisson » [pwa.sɔ̃], ss donne [s].'),
    listen(['cousin', 'coussin', 'cuisine'], 0, '« Cousin » [ku.zɛ̃] a un s sonore [z].'),
    listen(
      ['dessert', 'dessin', 'désert'],
      2,
      'Dans « désert » [de.zɛʁ], le s entre deux voyelles donne [z].'
    ),
    listen(['visser', 'viser', 'vider'], 1, '« Viser » [vi.ze] contient [z].'),
  ],
  oddOneOutExercise: [
    odd(['basque', 'piste', 'rose', 'classe'], 2, 'Seul « rose » contient [z].'),
    odd(['maison', 'poisson', 'zéro', 'cousin'], 1, 'Dans « poisson », le double s donne [s].'),
    odd(['visser', 'valise', 'musée', 'onze'], 0, 'Seul « visser » contient [s].'),
  ],
  classifyExercise: [
    classify(example('sai', 's', 'ir', '[sɛ.ziʁ]'), '[z]'),
    classify(example('bai', 'ss', 'er', '[bɛ.se]'), '[s]'),
    classify(example('ba', 's', 'que', '[bask]'), '[s]'),
    classify(example('mu', 's', 'ique', '[my.zik]'), '[z]'),
    classify(example('', 's', 'oleil', '[sɔ.lɛj]'), '[s]'),
    classify(example('', 'z', 'èbre', '[zɛbʁ]'), '[z]'),
  ],
  classifyHintKey: 'classifySoundHint',
};
