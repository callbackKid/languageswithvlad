import { FRENCH_ALPHABET_SPOKEN } from '../alphabetSpoken';
import { listen, odd } from '../soundExercises';
import type {
  AlphabetLetter,
  ClassifyOption,
  ClassifyQuestion,
  MinimalPair,
  PhoneticsLesson,
  Pronunciation,
} from '../types';

const letterEntry = (
  letter: string,
  ipa: string,
  spoken: string,
  example: string,
  vowel = false
): AlphabetLetter => ({
  letter,
  ipa,
  spoken,
  example,
  ...(vowel ? { vowel: true } : {}),
});

const ALPHABET_LETTERS: readonly AlphabetLetter[] = [
  letterEntry('A', '[a]', 'A', 'ami', true),
  letterEntry('B', '[be]', 'bé', 'bonjour'),
  letterEntry('C', '[se]', 'cé', 'café'),
  letterEntry('D', '[de]', 'dé', 'deux'),
  letterEntry('E', '[ə]', 'euh', 'école', true),
  letterEntry('F', '[ɛf]', 'effe', 'fleur'),
  letterEntry('G', '[ʒe]', 'gé', 'gare'),
  letterEntry('H', '[aʃ]', 'hache', 'hôtel'),
  letterEntry('I', '[i]', 'i', 'île', true),
  letterEntry('J', '[ʒi]', 'ji', 'jour'),
  letterEntry('K', '[ka]', 'ka', 'kilo'),
  letterEntry('L', '[ɛl]', 'elle', 'lune'),
  letterEntry('M', '[ɛm]', 'emme', 'maison'),
  letterEntry('N', '[ɛn]', 'enne', 'nez'),
  letterEntry('O', '[o]', 'eau', 'orange', true),
  letterEntry('P', '[pe]', 'pé', 'pain'),
  letterEntry('Q', '[ky]', 'ku', 'quatre'),
  letterEntry('R', '[ɛʁ]', 'erre', 'rouge'),
  letterEntry('S', '[ɛs]', 'esse', 'soleil'),
  letterEntry('T', '[te]', 'té', 'table'),
  letterEntry('U', '[y]', 'u', 'usine', true),
  letterEntry('V', '[ve]', 'vé', 'voiture'),
  letterEntry('W', '[du.blə.ve]', 'double vé', 'wagon'),
  letterEntry('X', '[iks]', 'ixe', 'xylophone'),
  letterEntry('Y', '[i.ɡʁɛk]', 'i grec', 'yaourt', true),
  letterEntry('Z', '[zɛd]', 'zède', 'zéro'),
];

const ALPHABET_AUDIO = ALPHABET_LETTERS.map((entry) => entry.spoken).join(', ') + '.';

const letterSound = (ipa: string): Pronunciation => ({ kind: 'letter', ipa });

const letterPair = (
  first: string,
  firstIpa: string,
  second: string,
  secondIpa: string
): MinimalPair => ({
  first: { word: first, ipa: firstIpa },
  second: { word: second, ipa: secondIpa },
  comparison: `${FRENCH_ALPHABET_SPOKEN[first] ?? first}. ${FRENCH_ALPHABET_SPOKEN[second] ?? second}.`,
});

const letterClassify = (
  letter: string,
  ipa: string,
  choices: readonly string[]
): ClassifyQuestion => {
  const options: ClassifyOption[] = choices.map((label) => ({ kind: 'sound', label }));

  return {
    word: letter,
    highlight: { before: '', focus: letter, after: '' },
    options,
    answerIndex: choices.indexOf(ipa),
    explanation: letterSound(ipa),
  };
};

const GROUP_G_J_C_H = ['[ʒe]', '[ʒi]', '[se]', '[aʃ]'] as const;
const GROUP_I_Y_U_W = ['[i]', '[i.ɡʁɛk]', '[y]', '[du.blə.ve]'] as const;
const GROUP_K_Q_V_Z = ['[ka]', '[ky]', '[ve]', '[zɛd]'] as const;

export const ALPHABET: PhoneticsLesson = {
  slug: 'alphabet',
  symbol: 'A–Z',
  title: 'L’alphabet français',
  eyebrow: 'Alphabet · A0',
  summary: {
    en: 'The 26 French letters, their names, vowels, accents and tricky pairs (G/J, E/I, U/W).',
    ru: '26 букв французского алфавита, их названия, гласные, диакритические знаки и коварные пары (G/J, E/I, U/W).',
    fr: 'Les 26 lettres du français, leur nom, les voyelles, les accents et les paires à ne pas confondre (G/J, E/I, U/W).',
    de: 'Die 26 französischen Buchstaben, ihre Namen, Vokale, Akzente und knifflige Paare (G/J, E/I, U/W).',
    es: 'Las 26 letras del francés, sus nombres, las vocales, los acentos y los pares que suelen confundirse (G/J, E/I, U/W).',
    pt: 'As 26 letras do francês, os seus nomes, as vogais, os acentos e pares fáceis de confundir (G/J, E/I, U/W).',
    it: 'Le 26 lettere del francese, i loro nomi, le vocali, gli accenti e le coppie da non confondere (G/J, E/I, U/W).',
  },
  modelWord: 'alphabet',
  alphabet: ALPHABET_LETTERS,
  alphabetAudio: ALPHABET_AUDIO,
  spellings: ['é', 'è', 'ê', 'ë', 'à', 'â', 'î', 'ï', 'ô', 'ù', 'û', 'ç', 'œ'],
  rules: [
    {
      en: 'French uses the 26 letters of the Latin alphabet:',
      ru: 'Во французском 26 букв латиницы:',
      fr: 'Le français utilise les 26 lettres de l’alphabet latin :',
      de: 'Das Französische verwendet die 26 Buchstaben des lateinischen Alphabets:',
      es: 'El francés usa las 26 letras del alfabeto latino:',
      pt: 'O francês usa as 26 letras do alfabeto latino:',
      it: 'Il francese usa le 26 lettere dell’alfabeto latino:',
      points: [
        {
          en: '6 vowels (A, E, I, O, U, Y) and 20 consonants.',
          ru: '6 гласных (A, E, I, O, U, Y) и 20 согласных.',
          fr: '6 voyelles (A, E, I, O, U, Y) et 20 consonnes.',
          de: '6 Vokale (A, E, I, O, U, Y) und 20 Konsonanten.',
          es: '6 vocales (A, E, I, O, U, Y) y 20 consonantes.',
          pt: '6 vogais (A, E, I, O, U, Y) e 20 consoantes.',
          it: '6 vocali (A, E, I, O, U, Y) e 20 consonanti.',
        },
        {
          en: 'The letter H is never pronounced on its own.',
          ru: 'Буква H сама по себе никогда не произносится.',
          fr: 'La lettre H ne se prononce jamais seule.',
          de: 'Das H wird allein nie ausgesprochen.',
          es: 'La letra H nunca se pronuncia por sí sola.',
          pt: 'A letra H nunca se pronuncia sozinha.',
          it: 'La lettera H non si pronuncia mai da sola.',
        },
      ],
    },
    {
      en: 'Watch out for swapped or unusual letter names:',
      ru: 'Обратите внимание на непривычные названия букв:',
      fr: 'Attention aux noms de lettres piégeux :',
      de: 'Achte auf ungewohnte Buchstabennamen:',
      es: 'Atención a los nombres de letras fáciles de confundir:',
      pt: 'Atenção aos nomes de letras fáceis de confundir:',
      it: 'Attenzione ai nomi di lettere insidiosi:',
      points: [
        {
          en: 'A is [a] (like “a” in “car”, not “ay”)',
          ru: 'A — [a] (как русское «а», а не английское «эй»)',
          fr: 'A se dit [a] (comme dans « ami »)',
          de: 'A heißt [a] (wie das deutsche „A“, nicht wie im Englischen)',
          es: 'La A es [a] (como la «a» en español, no como en inglés)',
          pt: 'A diz-se [a] (como o «a» aberto em português, não como em inglês)',
          it: 'A si pronuncia [a] (come la «a» italiana, non come in inglese)',
        },
        {
          en: 'G is [ʒe] and J is [ʒi]',
          ru: 'G — [ʒe], а J — [ʒi]',
          fr: 'G se dit [ʒe] et J [ʒi]',
          de: 'G heißt [ʒe] und J [ʒi]',
          es: 'La G es [ʒe] y la J es [ʒi]',
          pt: 'G diz-se [ʒe] e J [ʒi]',
          it: 'G si pronuncia [ʒe] e J [ʒi]',
        },
        {
          en: 'E is [ə] and I is [i]',
          ru: 'E — [ə], а I — [i]',
          fr: 'E se dit [ə] et I [i]',
          de: 'E heißt [ə] und I [i]',
          es: 'La E es [ə] y la I es [i]',
          pt: 'E diz-se [ə] e I [i]',
          it: 'E si pronuncia [ə] e I [i]',
        },
        {
          en: 'C is [se] and S is [ɛs]',
          ru: 'C — [se], а S — [ɛs]',
          fr: 'C se dit [se] et S [ɛs]',
          de: 'C heißt [se] und S [ɛs]',
          es: 'La C es [se] y la S es [ɛs]',
          pt: 'C diz-se [se] e S [ɛs]',
          it: 'C si pronuncia [se] e S [ɛs]',
        },
        {
          en: 'U is [y] and Q is [ky]',
          ru: 'U — [y], а Q — [ky]',
          fr: 'U se dit [y] et Q [ky]',
          de: 'U heißt [y] und Q [ky]',
          es: 'La U es [y] y la Q es [ky]',
          pt: 'U diz-se [y] e Q [ky]',
          it: 'U si pronuncia [y] e Q [ky]',
        },
        {
          en: 'W is “double vé” [du.blə.ve]',
          ru: 'W — «double vé» [du.blə.ve]',
          fr: 'W se dit « double vé » [du.blə.ve]',
          de: 'W heißt „double vé“ [du.blə.ve]',
          es: 'La W es «double vé» [du.blə.ve]',
          pt: 'W diz-se «double vé» [du.blə.ve]',
          it: 'W si chiama «double vé» [du.blə.ve]',
        },
        {
          en: 'Y is “i grec” [i.ɡʁɛk]',
          ru: 'Y — «i grec» [i.ɡʁɛk]',
          fr: 'Y se dit « i grec » [i.ɡʁɛk]',
          de: 'Y heißt „i grec“ [i.ɡʁɛk]',
          es: 'La Y es «i grec» [i.ɡʁɛk]',
          pt: 'Y diz-se «i grec» [i.ɡʁɛk]',
          it: 'Y si chiama «i grec» [i.ɡʁɛk]',
        },
      ],
    },
    {
      en: 'Accents and marks change how a letter sounds or distinguish words:',
      ru: 'Диакритические знаки меняют звучание буквы или различают слова:',
      fr: 'Les accents et autres signes changent le son d’une lettre ou distinguent deux mots :',
      de: 'Akzente und Zusatzzeichen verändern den Laut eines Buchstabens oder unterscheiden Wörter:',
      es: 'Los acentos y otros signos cambian el sonido de una letra o distinguen palabras:',
      pt: 'Os acentos e outros sinais mudam o som de uma letra ou distinguem palavras:',
      it: 'Gli accenti e gli altri segni cambiano il suono di una lettera o distinguono le parole:',
      points: [
        {
          en: 'é sounds like [e] (café)',
          ru: 'é даёт [e] (café)',
          fr: 'é se prononce [e] (café)',
          de: 'é klingt wie [e] (café)',
          es: 'é suena como [e] (café)',
          pt: 'é lê-se [e] (café)',
          it: 'é si legge [e] (café)',
        },
        {
          en: 'è and ê sound like [ɛ] (mère, fête)',
          ru: 'è и ê дают [ɛ] (mère, fête)',
          fr: 'è et ê se prononcent [ɛ] (mère, fête)',
          de: 'è und ê klingen wie [ɛ] (mère, fête)',
          es: 'è y ê suenan como [ɛ] (mère, fête)',
          pt: 'è e ê leem-se [ɛ] (mère, fête)',
          it: 'è e ê si leggono [ɛ] (mère, fête)',
        },
        {
          en: 'ç makes c sound like [s] (français)',
          ru: 'ç превращает c в [s] (français)',
          fr: 'ç donne [s] (français)',
          de: 'ç macht c zu [s] (français)',
          es: 'ç hace que la c suene como [s] (français)',
          pt: 'ç faz com que o c se leia [s] (français)',
          it: 'ç fa suonare la c come [s] (français)',
        },
        {
          en: 'ë / ï separate two vowels (Noël)',
          ru: 'ë / ï разделяют две гласные (Noël)',
          fr: 'Le tréma (ë, ï) sépare deux voyelles (Noël)',
          de: 'ë / ï trennen zwei Vokale (Noël)',
          es: 'ë / ï separan dos vocales (Noël)',
          pt: 'ë / ï separam duas vogais (Noël)',
          it: 'ë / ï separano due vocali (Noël)',
        },
      ],
    },
    {
      en: 'Group the letters by their vowel sound to remember them faster:',
      ru: 'Объедините буквы в группы по общему гласному звуку, чтобы запомнить их быстрее:',
      fr: 'Regroupez les lettres selon leur son voyelle pour les retenir plus vite :',
      de: 'Gruppiere die Buchstaben nach ihrem Vokallaut, um sie dir schneller zu merken:',
      es: 'Agrupa las letras por su sonido vocálico para recordarlas más rápido:',
      pt: 'Agrupe as letras pelo som vocálico para as memorizar mais depressa:',
      it: 'Raggruppa le lettere in base al suono vocalico per ricordarle più in fretta:',
      points: [
        '[e] (B, C, D, G, P, T, V)',
        '[ɛ] (F, L, M, N, R, S, Z)',
        '[a] (A, H, K)',
        '[i] (I, J, X, Y)',
        '[y] (Q, U)',
      ],
    },
  ],
  examples: [],
  minimalPairs: [
    letterPair('G', '[ʒe]', 'J', '[ʒi]'),
    letterPair('E', '[ə]', 'I', '[i]'),
    letterPair('I', '[i]', 'Y', '[i.ɡʁɛk]'),
    letterPair('U', '[y]', 'V', '[ve]'),
    letterPair('V', '[ve]', 'W', '[du.blə.ve]'),
    letterPair('C', '[se]', 'S', '[ɛs]'),
    letterPair('B', '[be]', 'P', '[pe]'),
    letterPair('K', '[ka]', 'Q', '[ky]'),
  ],
  sentences: [
    'Comment ça s’écrit, s’il vous plaît ?',
    'Mon prénom commence par la lettre A.',
    'En français, il y a vingt-six lettres et six voyelles.',
    'Avec un « ç », on écrit « français » et « garçon ».',
  ],
  listenExercise: [
    listen(['G', 'J', 'C'], 0, letterSound('[ʒe]')),
    listen(['G', 'J', 'I'], 1, letterSound('[ʒi]')),
    listen(['I', 'A', 'E'], 2, letterSound('[ə]')),
    listen(['I', 'E', 'Y'], 0, letterSound('[i]')),
    listen(['I', 'Y', 'U'], 1, letterSound('[i.ɡʁɛk]')),
    listen(['V', 'U', 'W'], 2, letterSound('[du.blə.ve]')),
    listen(['Q', 'K', 'C'], 0, letterSound('[ky]')),
    listen(['A', 'H', 'R'], 1, letterSound('[aʃ]')),
  ],
  oddOneOutExercise: [
    odd(['B', 'C', 'J', 'D'], 2, { kind: 'oddLetter', sound: '[i]', other: '[e]', ipa: '[ʒi]' }),
    odd(['F', 'L', 'G', 'M'], 2, { kind: 'oddLetter', sound: '[e]', other: '[ɛ]', ipa: '[ʒe]' }),
    odd(['P', 'T', 'V', 'K'], 3, { kind: 'oddLetter', sound: '[a]', other: '[e]', ipa: '[ka]' }),
    odd(['N', 'R', 'S', 'Q'], 3, { kind: 'oddLetter', sound: '[y]', other: '[ɛ]', ipa: '[ky]' }),
    odd(['I', 'J', 'E', 'Y'], 2, { kind: 'oddLetter', sound: '[ə]', other: '[i]', ipa: '[ə]' }),
  ],
  classifyExercise: [
    letterClassify('G', '[ʒe]', GROUP_G_J_C_H),
    letterClassify('J', '[ʒi]', GROUP_G_J_C_H),
    letterClassify('H', '[aʃ]', GROUP_G_J_C_H),
    letterClassify('Y', '[i.ɡʁɛk]', GROUP_I_Y_U_W),
    letterClassify('W', '[du.blə.ve]', GROUP_I_Y_U_W),
    letterClassify('U', '[y]', GROUP_I_Y_U_W),
    letterClassify('Q', '[ky]', GROUP_K_Q_V_Z),
    letterClassify('Z', '[zɛd]', GROUP_K_Q_V_Z),
  ],
  classifyHintKey: 'classifySoundHint',
};
