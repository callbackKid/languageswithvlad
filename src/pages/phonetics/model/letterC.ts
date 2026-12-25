import { example, listen, odd, pair, soundQuiz } from './soundExercises';
import type { PhoneticsLesson } from './types';

const classify = soundQuiz('[k]', '[s]');

export const LETTER_C: PhoneticsLesson = {
  slug: 'c',
  symbol: '[k] [s]',
  title: 'C / Ç — café ou citron ?',
  eyebrow: 'Consonnes · A1',
  summary: 'Comparez ca, co, cu et ce, ci, cy. Dans cinéma, on entend [s], comme dans ça.',
  modelWord: 'citron',
  spellings: ['ca', 'co', 'cu', 'ce', 'ci', 'cy', 'ça', 'ço', 'çu', 'qu'],
  rules: [
    'Devant a, o ou u, c donne généralement [k] : « café », « col », « cube ». On entend aussi [k] devant une consonne dans « classe ».',
    'Devant e, i ou y, c donne généralement [s] : « cerise », « citron », « cygne ». Dans « cycle » [sikl], le premier c donne [s] et le second [k].',
    'La cédille garde le son [s] devant a, o ou u : « ça », « garçon », « reçu ». Comparez « nous plaçons » et « vous placez ».',
    'Pour écrire [k] devant e ou i, on emploie souvent qu : « question », « qui ».',
  ],
  sentences: [
    'Cécile coupe un citron.',
    'Ce garçon a reçu cinq cartes.',
    'Nous plaçons les cubes à côté du cygne.',
  ],
  examples: [
    example('', 'c', 'afé', '[ka.fe]'),
    example('', 'c', 'ol', '[kɔl]'),
    example('', 'c', 'ube', '[kyb]'),
    example('', 'c', 'erise', '[sə.ʁiz]'),
    example('', 'c', 'itron', '[si.tʁɔ̃]'),
    example('', 'c', 'ygne', '[siɲ]'),
    example('', 'ç', 'a', '[sa]'),
    example('gar', 'ç', 'on', '[ɡaʁ.sɔ̃]'),
    example('re', 'ç', 'u', '[ʁə.sy]'),
  ],
  minimalPairs: [
    pair('cou', '[ku]', 'sous', '[su]'),
    pair('cage', '[kaʒ]', 'sage', '[saʒ]'),
    pair('cœur', '[kœʁ]', 'sœur', '[sœʁ]'),
  ],
  listenExercise: [
    listen(['cou', 'sous', 'joue'], 0, '« Cou » [ku] commence par [k].'),
    listen(['cœur', 'sœur', 'peur'], 1, '« Sœur » [sœʁ] commence par [s], comme « ce ».'),
    listen(['gare', 'bar', 'car'], 2, 'Dans « car » [kaʁ], c devant a donne [k].'),
    listen(['cire', 'lire', 'tire'], 0, 'Dans « cire » [siʁ], c devant i donne [s].'),
  ],
  oddOneOutExercise: [
    odd(['café', 'col', 'citron', 'cube'], 2, 'Seul « citron » commence par [s].'),
    odd(['cerise', 'carte', 'cygne', 'cinéma'], 1, 'Dans « carte », c devant a donne [k].'),
    odd(
      ['cadeau', 'garçon', 'reçu', 'ça'],
      0,
      'Seul « cadeau » contient [k]. Les trois ç donnent [s].'
    ),
  ],
  classifyExercise: [
    classify(example('', 'c', 'ycle', '[sikl]'), '[s]'),
    classify(example('cy', 'c', 'le', '[sikl]'), '[k]'),
    classify(example('', 'c', 'uisine', '[kɥi.zin]'), '[k]'),
    classify(example('le', 'ç', 'on', '[lə.sɔ̃]'), '[s]'),
    classify(example('', 'c', 'entre', '[sɑ̃tʁ]'), '[s]'),
    classify(example('', 'c', 'ode', '[kɔd]'), '[k]'),
    classify(example('', 'qu', 'i', '[ki]'), '[k]'),
    classify(example('fran', 'ç', 'ais', '[fʁɑ̃.sɛ]'), '[s]'),
  ],
  classifyHintKey: 'classifySoundHint',
};
