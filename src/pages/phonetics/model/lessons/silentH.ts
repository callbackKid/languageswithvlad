import { example, listen, odd, pair } from '../soundExercises';
import type { ClassifyQuestion, PhoneticsLesson, Pronunciation } from '../types';

const link = (ipa: string): Pronunciation => ({ kind: 'liaison', ipa });
const separate = (ipa: string): Pronunciation => ({ kind: 'separate', ipa });

const classify = (noun: string, explanation: Pronunciation): ClassifyQuestion => ({
  word: 'les ' + noun,
  highlight: { before: '', focus: 'les', after: ' ' + noun },
  options: [
    { kind: 'sound', label: '[le.z…]' },
    { kind: 'sound', label: '[le…]' },
  ],
  answerIndex: explanation.kind === 'liaison' ? 0 : 1,
  explanation,
});

export const SILENT_H: PhoneticsLesson = {
  slug: 'h-muet',
  symbol: '[z] / ∅',
  title: 'H muet ou H aspiré ?',
  eyebrow: 'Liaison · A1',
  summary: {
    en: 'Silent H allows elision and liaison. Compare l’hôtel and le héros.',
    ru: 'Перед немым h можно опустить гласную и связать слова. Сравните l’hôtel и le héros.',
    fr: 'Le h muet permet l’élision et la liaison. Comparez l’hôtel et le héros.',
    de: 'Vor einem stummen h sind Auslassung und Liaison möglich. Vergleiche l’hôtel und le héros.',
    es: 'La h muda permite la elisión y el enlace. Compara l’hôtel y le héros.',
    pt: 'O h mudo permite a elisão e a ligação. Compare l’hôtel e le héros.',
    it: 'La h muta permette l’elisione e la liaison. Confronta l’hôtel e le héros.',
  },
  modelWord: 'les hôtels',
  spellings: ['l’hôtel', 'les hôtels', 'le héros', 'les héros'],
  rules: [
    {
      en: 'Neither type of H makes a sound. With silent H, drop the vowel in le or la, just as before a vowel. Say l’homme and l’histoire.',
      ru: 'Ни немое, ни придыхательное h не произносится. Перед немым h опустите гласную в le или la, как перед гласной. Скажите l’homme и l’histoire.',
      fr: 'Aucun des deux h ne se prononce. Devant un h muet, supprimez la voyelle de le ou la comme devant une voyelle. Dites l’homme et l’histoire.',
      de: 'Beide Arten von h bleiben unhörbar. Vor einem stummen h fällt der Vokal in le oder la weg, genau wie vor einem Vokal. Sag l’homme und l’histoire.',
      es: 'Ninguno de los dos tipos de h se pronuncia. Ante una h muda, omite la vocal de le o la, igual que ante una vocal. Di l’homme y l’histoire.',
      pt: 'Nenhum dos dois tipos de h se pronuncia. Antes de um h mudo, omita a vogal de le ou la, tal como antes de uma vogal. Diga l’homme e l’histoire.',
      it: 'Nessuno dei due tipi di h si pronuncia. Davanti a una h muta togli la vocale di le o la, come davanti a una vocale. Di’ l’homme e l’histoire.',
    },
    {
      en: 'In the plural, link les or des to a noun with silent H. In les hôtels and des histoires, the final s sounds like [z].',
      ru: 'Во множественном числе свяжите les или des с существительным на немое h. В les hôtels и des histoires конечное s читается как [z].',
      fr: 'Au pluriel, faites la liaison entre les ou des et le nom qui commence par un h muet. Dans les hôtels et des histoires, le s final se prononce [z].',
      de: 'Verbinde im Plural les oder des mit dem Nomen, das mit einem stummen h beginnt. In les hôtels und des histoires hörst du das s am Ende des Artikels als [z].',
      es: 'En plural, enlaza les o des con el sustantivo que empieza por h muda. En les hôtels y des histoires, la s final se pronuncia [z].',
      pt: 'No plural, ligue les ou des ao nome que começa por h mudo. Em les hôtels e des histoires, o s final lê-se [z].',
      it: 'Al plurale lega les o des al nome che inizia con h muta. In les hôtels e des histoires la s finale si pronuncia [z].',
    },
    {
      en: 'Aspirated H blocks both changes. Say le héros, la hache and les haricots without a linking [z]. Learn each noun with its article.',
      ru: 'Перед придыхательным h гласная сохраняется, а слова не связываются. Скажите le héros, la hache и les haricots без связующего [z]. Учите каждое существительное с артиклем.',
      fr: 'Le h aspiré empêche l’élision et la liaison. Dites le héros, la hache et les haricots sans ajouter de [z]. Apprenez chaque nom avec son article.',
      de: 'Vor einem angehauchten h entfällt kein Vokal und es gibt keine Liaison. Sag le héros, la hache und les haricots ohne verbindendes [z]. Lerne jedes Nomen mit seinem Artikel.',
      es: 'La h aspirada impide ambos cambios. Di le héros, la hache y les haricots sin añadir una [z] de enlace. Aprende cada sustantivo con su artículo.',
      pt: 'O h aspirado impede ambas as alterações. Diga le héros, la hache e les haricots sem acrescentar um [z] de ligação. Aprenda cada nome com o respetivo artigo.',
      it: 'La h aspirata impedisce entrambi i cambiamenti. Di’ le héros, la hache e les haricots senza aggiungere una [z] di collegamento. Impara ogni nome con il suo articolo.',
    },
  ],
  examples: [
    example('l’', 'h', 'omme', '[lɔm]'),
    example('l’', 'h', 'istoire', '[lis.twaʁ]'),
    example('le', 's', ' hôtels', '[le.zo.tɛl]'),
    example('le', 's', ' heures', '[le.zœʁ]'),
    example('le ', 'h', 'éros', '[lə.e.ʁo]'),
    example('la ', 'h', 'ache', '[la.aʃ]'),
    example('les ', 'h', 'aricots', '[le.a.ʁi.ko]'),
    example('les ', 'h', 'iboux', '[le.i.bu]'),
  ],
  minimalPairs: [
    pair('les héros', '[le.e.ʁo]', 'les zéros', '[le.ze.ʁo]'),
    pair('les hauteurs', '[le.o.tœʁ]', 'les auteurs', '[le.zo.tœʁ]'),
    pair('les hêtres', '[le.ɛtʁ]', 'les êtres', '[le.zɛtʁ]'),
  ],
  sentences: [
    'L’homme arrive à l’hôtel à huit heures.',
    'Les héros de cette histoire habitent ici.',
    'Les hiboux regardent les étoiles.',
  ],
  listenExercise: [
    listen(['les hôtels', 'les toiles', 'les halles'], 0, link('[le.zo.tɛl]')),
    listen(['les zéros', 'les héros', 'les vélos'], 1, separate('[le.e.ʁo]')),
    listen(['les sommes', 'les pommes', 'les hommes'], 2, link('[le.zɔm]')),
    listen(['les haricots', 'les abricots', 'les chariots'], 0, separate('[le.a.ʁi.ko]')),
  ],
  oddOneOutExercise: [
    odd(['les hôtels', 'les hommes', 'les hiboux', 'les heures'], 2, separate('[le.i.bu]')),
    odd(['les haches', 'les histoires', 'les héros', 'les haricots'], 1, link('[le.zis.twaʁ]')),
    odd(['les heures', 'les histoires', 'les hôtels', 'les haches'], 3, separate('[le.aʃ]')),
  ],
  classifyExercise: [
    classify('héros', separate('[le.e.ʁo]')),
    classify('heures', link('[le.zœʁ]')),
    classify('hôtels', link('[le.zo.tɛl]')),
    classify('haricots', separate('[le.a.ʁi.ko]')),
    classify('hiboux', separate('[le.i.bu]')),
    classify('hommes', link('[le.zɔm]')),
  ],
  classifyHintKey: 'silentHint',
};
