import { example, listen, odd, pair } from '../soundExercises';
import type { ClassifyQuestion, PhoneticsLesson, Pronunciation } from '../types';

const elide = (full: string, short: string, ipa: string): Pronunciation => ({
  kind: 'elision',
  full,
  short,
  ipa,
});

const keep = (form: string, ipa: string): Pronunciation => ({
  kind: 'noElision',
  form,
  ipa,
});

const classifyElision = (
  promptPrefix: string,
  initial: string,
  rest: string,
  options: readonly [string, string],
  answerIndex: 0 | 1,
  explanation: Pronunciation
): ClassifyQuestion => ({
  word: options[answerIndex],
  highlight: { before: `${promptPrefix} + `, focus: initial, after: rest },
  options: [
    { kind: 'sound', label: options[0] },
    { kind: 'sound', label: options[1] },
  ],
  answerIndex,
  explanation,
});

export const ELISION: PhoneticsLesson = {
  slug: 'elision',
  symbol: 'j’ l’ d’ n’',
  title: 'L’élision — j’aime l’été, l’hiver',
  eyebrow: 'Lettres non prononcées · A1',
  summary: {
    sample: 'j’aime, j’habite, l’été, l’hiver, l’école, n’aime pas, d’accord, c’est.',
    en: 'Drop the final -e or -a of short words (le, la, je, ne, de, ce, que) before a vowel or silent h and link them into one smooth block.',
    ru: 'Опускайте конечные -e или -a в коротких словах (le, la, je, ne, de, ce, que) перед гласной или немым h и произносите их слитно как одно целое.',
    fr: 'Supprimez le -e ou le -a final des petits mots (le, la, je, ne, de, ce, que) devant une voyelle ou un h muet et liez-les en un seul bloc fluide : j’aime, j’habite, l’été, l’hiver, l’école, n’aime pas, d’accord, c’est.',
    de: 'Lass das -e oder -a am Ende kurzer Wörter (le, la, je, ne, de, ce, que) vor einem Vokal oder stummen h weg und verbinde sie zu einer fließenden Einheit.',
    es: 'Suprime la -e o la -a final de las palabras cortas (le, la, je, ne, de, ce, que) ante una vocal o una h muda y únelas en un solo bloque fluido.',
    pt: 'Suprima o -e ou o -a final das palavras curtas (le, la, je, ne, de, ce, que) antes de uma vogal ou de um h mudo e ligue-as num só bloco fluido.',
    it: 'Togli la -e o la -a finale delle parole brevi (le, la, je, ne, de, ce, que) davanti a una vocale o a una h muta e uniscile in un unico blocco fluido.',
  },
  modelWord: 'j’aime l’été',
  spellings: ['je → j’', 'le / la → l’', 'ne → n’', 'de → d’', 'ce → c’', 'que → qu’'],
  rules: [
    {
      sample: 'j’aime [ʒɛm], l’été [le.te], l’hiver [li.vɛʁ], l’école [le.kɔl].',
      en: 'Before a vowel (a, e, i, o, u, y) or silent h, short words ending in -e or -a drop their vowel and attach with an apostrophe (’).',
      ru: 'Перед гласной (a, e, i, o, u, y) или немым h короткие слова на -e или -a теряют конечную гласную и присоединяются через апостроф (’).',
      fr: 'Devant une voyelle (a, e, i, o, u, y) ou un h muet, les petits mots terminés par -e ou -a perdent leur voyelle et s’attachent avec une apostrophe (’) : j’aime [ʒɛm], l’été [le.te], l’hiver [li.vɛʁ], l’école [le.kɔl].',
      de: 'Vor einem Vokal (a, e, i, o, u, y) oder einem stummen h verlieren kurze Wörter auf -e oder -a ihren Endvokal und werden mit einem Apostroph (’) verbunden.',
      es: 'Ante una vocal (a, e, i, o, u, y) o una h muda, las palabras cortas terminadas en -e o -a pierden su vocal y se unen con un apóstrofo (’).',
      pt: 'Antes de uma vogal (a, e, i, o, u, y) ou de um h mudo, as palavras curtas terminadas em -e ou -a perdem a vogal e juntam-se com um apóstrofo (’).',
      it: 'Davanti a una vocale (a, e, i, o, u, y) o a una h muta, le parole brevi che finiscono in -e o -a perdono la vocale e si uniscono con un apostrofo (’).',
    },
    {
      en: 'The short words that elide most often:',
      ru: 'Короткие слова, в которых элизия происходит чаще всего:',
      fr: 'Les petits mots qui s’élident le plus souvent :',
      de: 'Die kurzen Wörter, bei denen eine Elision am häufigsten vorkommt:',
      es: 'Las palabras cortas que se eliden con más frecuencia:',
      pt: 'As palavras curtas que sofrem elisão com mais frequência:',
      it: 'Le parole brevi che si elidono più spesso:',
      points: [
        'le / la → l’ : l’ami [la.mi], l’été [le.te], l’école [le.kɔl], l’hiver [li.vɛʁ], l’hôtel [lo.tɛl]',
        'je / me / te / se → j’ / m’ / t’ / s’ : j’aime [ʒɛm], j’habite [ʒa.bit], je m’appelle [ʒə.ma.pɛl]',
        'ne / de / ce / que → n’ / d’ / c’ / qu’ : n’aime pas [nɛm.pa], d’accord [da.kɔʁ], c’est [sɛ], qu’il [kil]',
      ],
    },
    {
      en: 'Read an elided pair as one single word with no pause: j’aime is one syllable [ʒɛm], and l’été is two [le.te].',
      ru: 'Читайте сочетание с элизией как одно слово без паузы: в j’aime один слог [ʒɛm], а в l’été — два [le.te].',
      fr: 'Lisez un groupe élidé comme un seul mot sans pause : j’aime compte une seule syllabe [ʒɛm], et l’été en compte deux [le.te].',
      de: 'Lies ein elidiertes Paar ohne Pause wie ein einziges Wort: j’aime hat eine Silbe [ʒɛm] und l’été hat zwei [le.te].',
      es: 'Lee un par con elisión como una sola palabra sin pausa: j’aime tiene una sílaba [ʒɛm] y l’été tiene dos [le.te].',
      pt: 'Leia um par com elisão como uma só palavra, sem pausa: j’aime tem uma sílaba [ʒɛm] e l’été tem duas [le.te].',
      it: 'Leggi una coppia elisa come una sola parola senza pause: j’aime ha una sillaba [ʒɛm] e l’été ne ha due [le.te].',
    },
    {
      en: 'Do not elide in these cases:',
      ru: 'Не делайте элизию в следующих случаях:',
      fr: 'Ne faites pas d’élision dans ces cas :',
      de: 'Mach in diesen Fällen keine Elision:',
      es: 'No hagas elisión en estos casos:',
      pt: 'Não faça elisão nestes casos:',
      it: 'Non fare l’elisione in questi casi:',
      points: [
        {
          en: 'Before a consonant: le livre, la table, je parle, de Paris.',
          ru: 'Перед согласной: le livre, la table, je parle, de Paris.',
          fr: 'Devant une consonne : le livre, la table, je parle, de Paris.',
          de: 'Vor einem Konsonanten: le livre, la table, je parle, de Paris.',
          es: 'Ante una consonante: le livre, la table, je parle, de Paris.',
          pt: 'Antes de uma consoante: le livre, la table, je parle, de Paris.',
          it: 'Davanti a una consonante: le livre, la table, je parle, de Paris.',
        },
        {
          en: 'Before an aspirated h: le héros, la hache, le hibou.',
          ru: 'Перед придыхательным h: le héros, la hache, le hibou.',
          fr: 'Devant un h aspiré : le héros, la hache, le hibou.',
          de: 'Vor einem angehauchten h: le héros, la hache, le hibou.',
          es: 'Ante una h aspirada: le héros, la hache, le hibou.',
          pt: 'Antes de um h aspirado: le héros, la hache, le hibou.',
          it: 'Davanti a una h aspirata: le héros, la hache, le hibou.',
        },
        {
          en: 'Never elide tu in writing (tu aimes, tu habites) or plural les / des (les amis uses liaison [z], not elision).',
          ru: 'Никогда не сокращайте tu на письме (tu aimes, tu habites) и формы множественного числа les / des (в les amis используется связывание [z], а не элизия).',
          fr: 'N’élidez jamais tu à l’écrit (tu aimes, tu habites) ni les pluriels les / des (dans les amis, on fait la liaison [z], pas d’élision).',
          de: 'Kürze tu beim Schreiben nie ab (tu aimes, tu habites) und auch nicht die Pluralformen les / des (bei les amis gibt es eine Liaison [z], keine Elision).',
          es: 'No elidas nunca tu por escrito (tu aimes, tu habites) ni los plurales les / des (en les amis hay enlace [z], no elisión).',
          pt: 'Nunca faça elisão de tu por escrito (tu aimes, tu habites) nem dos plurais les / des (em les amis usa-se ligação [z], não elisão).',
          it: 'Non elidere mai tu nello scritto (tu aimes, tu habites) né i plurali les / des (in les amis si fa la liaison [z], non l’elisione).',
        },
      ],
    },
  ],
  examples: [
    example('', 'j’', 'aime', '[ʒɛm]'),
    example('', 'j’', 'habite', '[ʒa.bit]'),
    example('', 'l’', 'été', '[le.te]'),
    example('', 'l’', 'hiver', '[li.vɛʁ]'),
    example('', 'l’', 'école', '[le.kɔl]'),
    example('', 'l’', 'ami', '[la.mi]'),
    example('', 'l’', 'hôtel', '[lo.tɛl]'),
    example('', 'n’', 'aime pas', '[nɛm.pa]'),
    example('', 'd’', 'accord', '[da.kɔʁ]'),
    example('', 'c’', 'est', '[sɛ]'),
    example('', 'qu’', 'il', '[kil]'),
    example('l', 'e', ' livre', '[lə.livʁ]'),
  ],
  minimalPairs: [
    pair('l’été', '[le.te]', 'le thé', '[lə.te]'),
    pair('l’ami', '[la.mi]', 'le lit', '[lə.li]'),
    pair('j’aime', '[ʒɛm]', 'je mange', '[ʒə.mɑ̃ʒ]'),
    pair('l’hôtel', '[lo.tɛl]', 'le héros', '[lə.e.ʁo]'),
  ],
  sentences: [
    'J’aime l’été, je n’aime pas l’hiver !',
    'J’habite près de l’école et de l’hôtel.',
    'D’accord, c’est l’ami qu’il cherche.',
    'Tu aimes le livre, mais moi j’aime l’histoire.',
  ],
  listenExercise: [
    listen(['l’été', 'le thé', 'les thés'], 0, elide('le', 'l’', '[le.te]')),
    listen(['je sème', 'j’aime', 'je mène'], 1, elide('je', 'j’', '[ʒɛm]')),
    listen(['le verre', 'la mer', 'l’hiver'], 2, elide('le', 'l’', '[li.vɛʁ]')),
    listen(['la colle', 'l’école', 'le col'], 1, elide('la', 'l’', '[le.kɔl]')),
    listen(['j’habite', 'je quitte', 'j’invite'], 0, elide('je', 'j’', '[ʒa.bit]')),
    listen(['d’abord', 'le port', 'd’accord'], 2, elide('de', 'd’', '[da.kɔʁ]')),
  ],
  oddOneOutExercise: [
    odd(['l’été', 'l’hiver', 'le héros', 'l’hôtel'], 2, keep('le', '[lə.e.ʁo]')),
    odd(['j’aime', 'je parle', 'j’habite', 'j’écoute'], 1, keep('je', '[ʒə.paʁl]')),
    odd(['l’école', 'le livre', 'la table', 'le café'], 0, elide('la', 'l’', '[le.kɔl]')),
    odd(['d’accord', 'c’est', 'n’aime pas', 'de Paris'], 3, keep('de', '[də.pa.ʁi]')),
    odd(['l’ami', 'l’école', 'tu aimes', 'l’hiver'], 2, keep('tu', '[ty.ɛm]')),
  ],
  classifyExercise: [
    classifyElision('le / l’', 'é', 'té', ['l’été', 'le été'], 0, elide('le', 'l’', '[le.te]')),
    classifyElision('le / l’', 'h', 'éros', ['l’héros', 'le héros'], 1, keep('le', '[lə.e.ʁo]')),
    classifyElision('je / j’', 'a', 'ime', ['j’aime', 'je aime'], 0, elide('je', 'j’', '[ʒɛm]')),
    classifyElision('je / j’', 'p', 'arle', ['j’parle', 'je parle'], 1, keep('je', '[ʒə.paʁl]')),
    classifyElision(
      'la / l’',
      'é',
      'cole',
      ['l’école', 'la école'],
      0,
      elide('la', 'l’', '[le.kɔl]')
    ),
    classifyElision(
      'le / l’',
      'h',
      'iver',
      ['l’hiver', 'le hiver'],
      0,
      elide('le', 'l’', '[li.vɛʁ]')
    ),
    classifyElision('de / d’', 'P', 'aris', ['d’Paris', 'de Paris'], 1, keep('de', '[də.pa.ʁi]')),
    classifyElision('tu / t’', 'a', 'imes', ['t’aimes', 'tu aimes'], 1, keep('tu', '[ty.ɛm]')),
  ],
  classifyHintKey: 'classifyElisionHint',
};
