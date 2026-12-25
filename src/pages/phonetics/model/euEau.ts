import { example, listen, odd, pair, soundQuiz } from './soundExercises';
import type { PhoneticsLesson } from './types';

const classify = soundQuiz('[ø]', '[œ]', '[o]', '[y]');

export const EU_EAU: PhoneticsLesson = {
  slug: 'eu-eau',
  symbol: '[ø] [œ] [o]',
  title: 'EU / EAU — feu et beau',
  eyebrow: 'Voyelles · A1',
  summary: 'Comparez les lèvres arrondies de feu, fleur et beau. La langue change de position.',
  modelWord: 'feu',
  spellings: ['eu', 'œu', 'eau'],
  rules: [
    'Pour [ø], partez de [e] et arrondissez les lèvres sans reculer la langue. En fin de syllabe, eu se lit souvent [ø] comme dans « deux ».',
    'Pour [œ], ouvrez un peu plus la bouche. On entend souvent [œ] devant une consonne prononcée, comme dans « peur » et « sœur ». Comparez « jeune » [ʒœn] et « jeûne » [ʒøn].',
    'Pour [o], reculez la langue en gardant les lèvres arrondies. Les trois lettres eau donnent un seul son : « bateau » [ba.to].',
    'Le participe passé du verbe avoir est une exception : « eu » se prononce [y] dans « j’ai eu ».',
  ],
  sentences: [
    'Il y a deux bateaux bleus sur l’eau.',
    'Ma sœur veut des fleurs.',
    'Le feu éclaire le beau château.',
  ],
  examples: [
    example('f', 'eu', '', '[fø]'),
    example('d', 'eu', 'x', '[dø]'),
    example('bl', 'eu', '', '[blø]'),
    example('p', 'eu', 'r', '[pœʁ]'),
    example('fl', 'eu', 'r', '[flœʁ]'),
    example('s', 'œu', 'r', '[sœʁ]'),
    example('b', 'eau', '', '[bo]'),
    example('bat', 'eau', '', '[ba.to]'),
  ],
  minimalPairs: [
    pair('peu', '[pø]', 'peau', '[po]'),
    pair('deux', '[dø]', 'dos', '[do]'),
    pair('ceux', '[sø]', 'seau', '[so]'),
    pair('feu', '[fø]', 'faux', '[fo]'),
  ],
  listenExercise: [
    listen(['peau', 'peu', 'peur'], 1, '« Peu » [pø] se termine par [ø], sans r.'),
    listen(['ceux', 'sel', 'seau'], 2, '« Seau » [so] finit comme « beau ».'),
    listen(['peur', 'peu', 'port'], 0, 'On entend [œ] puis [ʁ] dans « peur ».'),
    listen(['faux', 'feu', 'fou'], 1, 'Pour « feu » [fø], la langue reste en avant.'),
  ],
  oddOneOutExercise: [
    odd(
      ['feu', 'bleu', 'beau', 'deux'],
      2,
      '« Beau » finit par [o]. Les autres mots finissent par [ø].'
    ),
    odd(
      ['peu', 'fleur', 'peur', 'sœur'],
      0,
      '« Peu » a un [ø] fermé. Les autres ont un [œ] ouvert.'
    ),
    odd(['peau', 'seau', 'bateau', 'jeu'], 3, 'Seul « jeu » se termine par [ø].'),
  ],
  classifyExercise: [
    classify(example('j', 'eu', '', '[ʒø]'), '[ø]'),
    classify(example('c', 'œu', 'r', '[kœʁ]'), '[œ]'),
    classify(example('p', 'eau', '', '[po]'), '[o]'),
    classify(example('h', 'eu', 're', '[œʁ]'), '[œ]'),
    classify(example('v', 'eu', 't', '[vø]'), '[ø]'),
    classify(example('chât', 'eau', '', '[ʃɑ.to]'), '[o]'),
    classify(example('', 'eu', '', '[y]'), '[y]'),
  ],
  classifyHintKey: 'classifySoundHint',
};
