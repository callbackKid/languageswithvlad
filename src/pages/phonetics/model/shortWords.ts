import { example, listen, odd, pair, soundQuiz } from './soundExercises';
import type { PhoneticsLesson } from './types';

const classify = soundQuiz('[ə]', '[e]', '[z]');

export const SHORT_WORDS: PhoneticsLesson = {
  slug: 'de-des',
  symbol: '[ə] [e]',
  title: 'DE / DES · LE / LES · CE / CES',
  eyebrow: 'Petits mots · A1',
  summary: 'Écoutez ce qui change entre le livre et les livres, ce sac et ces sacs.',
  modelWord: 'les livres',
  spellings: ['de', 'des', 'le', 'les', 'ce', 'ces', 'mes', 'tes', 'ses'],
  rules: [
    'En articulant lentement, prononcez un e léger [ə] dans « de », « le » et « ce ». Dans la conversation, ce son peut disparaître : « le train » devient parfois [ltʁɛ̃].',
    'Dans « des », « les », « ces », « mes », « tes » et « ses », on entend généralement [e]. Devant une consonne, le s reste muet : « les livres » [le.livʁ].',
    'Devant une voyelle ou un h muet, faites la liaison avec le nom : « les amis » [le.za.mi], « des hôtels » [de.zo.tɛl].',
    '« Ces » et « ses » se prononcent de la même façon. Le sens de la phrase permet de choisir la bonne orthographe.',
  ],
  sentences: [
    'Le chat regarde les chats.',
    'Je parle de ce livre et des autres livres.',
    'Ces amis arrivent avec leurs enfants.',
  ],
  examples: [
    example('d', 'e', '', '[də]'),
    example('d', 'es', '', '[de]'),
    example('l', 'e', '', '[lə]'),
    example('l', 'es', '', '[le]'),
    example('c', 'e', '', '[sə]'),
    example('c', 'es', '', '[se]'),
    example('m', 'es', '', '[me]'),
    example('t', 'es', '', '[te]'),
    example('s', 'es', '', '[se]'),
  ],
  minimalPairs: [
    pair('de', '[də]', 'des', '[de]'),
    pair('le', '[lə]', 'les', '[le]'),
    pair('ce', '[sə]', 'ces', '[se]'),
  ],
  listenExercise: [
    listen(['le', 'les', 'la'], 0, '« Le » [lə] a un e léger.'),
    listen(['du', 'de', 'des'], 2, '« Des » [de] se termine par [e].'),
    listen(['ce', 'ces', 'ça'], 1, 'Dans « ces » [se], on entend [e].'),
    listen(['mes', 'me', 'ma'], 0, '« Mes » [me] rime avec « les ».'),
  ],
  oddOneOutExercise: [
    odd(['le', 'de', 'les', 'ce'], 2, '« Les » se prononce [le]. Les autres mots ont un e léger.'),
    odd(['des', 'ce', 'mes', 'tes'], 1, 'Seul « ce » contient [ə] quand on articule.'),
    odd(
      ['de', 'ses', 'ces', 'les'],
      0,
      '« De » se prononce [də]. Les autres mots finissent par [e].'
    ),
  ],
  classifyExercise: [
    classify(example('l', 'e', '', '[lə]'), '[ə]'),
    classify(example('d', 'es', '', '[de]'), '[e]'),
    classify(example('c', 'e', '', '[sə]'), '[ə]'),
    classify(example('m', 'es', '', '[me]'), '[e]'),
    classify(example('le', 's', ' amis', '[le.za.mi]'), '[z]'),
    classify(example('d', 'e', '', '[də]'), '[ə]'),
    classify(example('c', 'es', '', '[se]'), '[e]'),
    classify(example('de', 's', ' hôtels', '[de.zo.tɛl]'), '[z]'),
  ],
  classifyHintKey: 'classifySoundHint',
};
