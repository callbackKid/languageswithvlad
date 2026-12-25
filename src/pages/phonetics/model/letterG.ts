import { example, listen, odd, pair, soundQuiz } from './soundExercises';
import type { PhoneticsLesson } from './types';

const classify = soundQuiz('[ɡ]', '[ʒ]');

export const LETTER_G: PhoneticsLesson = {
  slug: 'g',
  symbol: '[ɡ] [ʒ]',
  title: 'G — gare ou girafe ?',
  eyebrow: 'Consonnes · A1',
  summary: 'Regardez la lettre qui suit le g dans gare, gomme, légume, gel, girafe et gymnase.',
  modelWord: 'girafe',
  spellings: ['ga', 'go', 'gu', 'ge', 'gi', 'gy', 'gue', 'gui', 'gea', 'geo'],
  rules: [
    'Devant a, o ou u, g se prononce [ɡ] : « gare », « gomme », « légume ». Le dos de la langue touche le palais puis se décolle.',
    'Devant e, i ou y, g se prononce généralement [ʒ], comme le j de « jour » : « gel », « girafe », « gymnase ».',
    'Pour garder [ɡ] devant e ou i, on ajoute un u qui reste généralement muet : « guerre », « guide ». Comparez « guitare » [ɡi.taʁ] et « légume » [le.ɡym], où le u se prononce.',
    'Pour garder [ʒ] devant a ou o, on ajoute un e : « il mangeait », « nous mangeons ».',
  ],
  sentences: [
    'Gisèle joue de la guitare.',
    'Le guide attend à la gare, près du gymnase.',
    'Nous mangeons des légumes dans le jardin.',
  ],
  examples: [
    example('', 'g', 'are', '[ɡaʁ]'),
    example('', 'g', 'omme', '[ɡɔm]'),
    example('lé', 'g', 'ume', '[le.ɡym]'),
    example('', 'g', 'el', '[ʒɛl]'),
    example('', 'g', 'irafe', '[ʒi.ʁaf]'),
    example('', 'g', 'ymnase', '[ʒim.naz]'),
    example('', 'gu', 'ide', '[ɡid]'),
    example('pi', 'ge', 'on', '[pi.ʒɔ̃]'),
  ],
  minimalPairs: [
    pair('guerre', '[ɡɛʁ]', 'gère', '[ʒɛʁ]'),
    pair('gare', '[ɡaʁ]', 'jarre', '[ʒaʁ]'),
    pair('goût', '[ɡu]', 'joue', '[ʒu]'),
  ],
  listenExercise: [
    listen(['joue', 'goût', 'cou'], 1, '« Goût » [ɡu] commence par [ɡ].'),
    listen(['gère', 'guerre', 'gel'], 0, 'Dans « gère » [ʒɛʁ], g devant è donne [ʒ].'),
    listen(['douche', 'bouche', 'gauche'], 2, '« Gauche » [ɡoʃ] commence par [ɡ] devant a.'),
    listen(
      ['guide', 'girafe', 'guitare'],
      1,
      'Dans « girafe », le i suit directement le g. On entend [ʒ].'
    ),
  ],
  oddOneOutExercise: [
    odd(['gare', 'gomme', 'gel', 'légume'], 2, 'Dans « gel », g devant e donne [ʒ].'),
    odd(['girafe', 'guide', 'gymnase', 'pigeon'], 1, 'Le u de « guide » permet de garder [ɡ].'),
    odd(['guitare', 'orange', 'neige', 'page'], 0, 'Seul « guitare » contient [ɡ].'),
  ],
  classifyExercise: [
    classify(example('', 'g', 'âteau', '[ɡɑ.to]'), '[ɡ]'),
    classify(example('', 'g', 'ilet', '[ʒi.lɛ]'), '[ʒ]'),
    classify(example('', 'g', 'ymnastique', '[ʒim.nas.tik]'), '[ʒ]'),
    classify(example('', 'gu', 'erre', '[ɡɛʁ]'), '[ɡ]'),
    classify(example('man', 'ge', 'ons', '[mɑ̃.ʒɔ̃]'), '[ʒ]'),
    classify(example('fi', 'g', 'ure', '[fi.ɡyʁ]'), '[ɡ]'),
    classify(example('', 'g', 'orge', '[ɡɔʁʒ]'), '[ɡ]'),
    classify(example('gor', 'g', 'e', '[ɡɔʁʒ]'), '[ʒ]'),
  ],
  classifyHintKey: 'classifySoundHint',
};
