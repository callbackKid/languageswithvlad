import { listen, odd } from './soundExercises';
import type {
  AlphabetLetter,
  ClassifyOption,
  ClassifyQuestion,
  MinimalPair,
  PhoneticsLesson,
  Pronunciation,
} from './types';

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

// Spoken letter names so both WaveNet and browser French voices pronounce single letters reliably.
export const FRENCH_ALPHABET_SPOKEN: Readonly<Record<string, string>> = Object.fromEntries(
  ALPHABET_LETTERS.map((entry) => [entry.letter, entry.spoken])
);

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
      en: 'French uses the 26 letters of the Latin alphabet: 6 vowels (A, E, I, O, U, Y) and 20 consonants. The letter H is never pronounced on its own.',
      ru: 'Во французском 26 букв латиницы: 6 гласных (A, E, I, O, U, Y) и 20 согласных. Буква H сама по себе никогда не произносится.',
      fr: 'Le français utilise les 26 lettres de l’alphabet latin : 6 voyelles (A, E, I, O, U, Y) et 20 consonnes. La lettre H ne se prononce jamais seule.',
      de: 'Das Französische verwendet die 26 Buchstaben des lateinischen Alphabets: 6 Vokale (A, E, I, O, U, Y) und 20 Konsonanten. Das H wird allein nie ausgesprochen.',
      es: 'El francés usa las 26 letras del alfabeto latino: 6 vocales (A, E, I, O, U, Y) y 20 consonantes. La letra H nunca se pronuncia por sí sola.',
      pt: 'O francês usa as 26 letras do alfabeto latino: 6 vogais (A, E, I, O, U, Y) e 20 consoantes. A letra H nunca se pronuncia sozinha.',
      it: 'Il francese usa le 26 lettere dell’alfabeto latino: 6 vocali (A, E, I, O, U, Y) e 20 consonanti. La lettera H non si pronuncia mai da sola.',
    },
    {
      en: 'Watch out for swapped or unusual letter names: G is [ʒe] and J is [ʒi]; E is [ə] and I is [i]; U is [y], W is “double vé” [du.blə.ve] and Y is “i grec” [i.ɡʁɛk].',
      ru: 'Обратите внимание на непривычные названия букв: G — [ʒe], а J — [ʒi]; E — [ə], а I — [i]; U — [y], W — «double vé» [du.blə.ve], а Y — «i grec» [i.ɡʁɛk].',
      fr: 'Attention aux noms de lettres piégeux : G se dit [ʒe] et J [ʒi] ; E [ə] et I [i] ; U [y], W « double vé » [du.blə.ve] et Y « i grec » [i.ɡʁɛk].',
      de: 'Achte auf ungewohnte Buchstabennamen: G heißt [ʒe] und J [ʒi]; E [ə] und I [i]; U [y], W „double vé“ [du.blə.ve] und Y „i grec“ [i.ɡʁɛk].',
      es: 'Atención a los nombres de letras fáciles de confundir: la G es [ʒe] y la J, [ʒi]; la E, [ə] y la I, [i]; la U, [y]; la W, «double vé» [du.blə.ve] y la Y, «i grec» [i.ɡʁɛk].',
      pt: 'Atenção aos nomes de letras fáceis de confundir: G diz-se [ʒe] e J [ʒi]; E [ə] e I [i]; U [y], W «double vé» [du.blə.ve] e Y «i grec» [i.ɡʁɛk].',
      it: 'Attenzione ai nomi di lettere insidiosi: G si pronuncia [ʒe] e J [ʒi]; E [ə] e I [i]; U [y], W «double vé» [du.blə.ve] e Y «i grec» [i.ɡʁɛk].',
    },
    {
      en: 'Accents and marks change how a letter sounds or distinguish words: é sounds like [e] (café), è and ê sound like [ɛ] (mère, fête), ç makes c sound like [s] (français), and ë / ï separate two vowels (Noël).',
      ru: 'Диакритические знаки меняют звучание буквы или различают слова: é даёт [e] (café), è и ê — [ɛ] (mère, fête), ç превращает c в [s] (français), а ë / ï разделяют две гласные (Noël).',
      fr: 'Les accents et autres signes changent le son d’une lettre ou distinguent deux mots : é se prononce [e] (café), è et ê [ɛ] (mère, fête), ç donne [s] (français) et le tréma (ë, ï) sépare deux voyelles (Noël).',
      de: 'Akzente und Zusatzzeichen verändern den Laut eines Buchstabens oder unterscheiden Wörter: é klingt wie [e] (café), è und ê wie [ɛ] (mère, fête), ç macht c zu [s] (français) und ë / ï trennen zwei Vokale (Noël).',
      es: 'Los acentos y otros signos cambian el sonido de una letra o distinguen palabras: é suena como [e] (café), è y ê suenan como [ɛ] (mère, fête), ç hace que la c suene como [s] (français) y ë / ï separan dos vocales (Noël).',
      pt: 'Os acentos e outros sinais mudam o som de uma letra ou distinguem palavras: é lê-se [e] (café), è e ê [ɛ] (mère, fête), ç faz com que o c se leia [s] (français) e ë / ï separam duas vogais (Noël).',
      it: 'Gli accenti e gli altri segni cambiano il suono di una lettera o distinguono le parole: é si legge [e] (café), è e ê [ɛ] (mère, fête), ç fa suonare la c come [s] (français) e ë / ï separano due vocali (Noël).',
    },
    {
      en: 'Group the letters by their vowel sound to remember them faster: [e] (B, C, D, G, P, T, V), [ɛ] (F, L, M, N, R, S, Z), [a] (A, H, K), [i] (I, J, X, Y) and [y] (Q, U).',
      ru: 'Объедините буквы в группы по общему гласному звуку, чтобы запомнить их быстрее: [e] (B, C, D, G, P, T, V), [ɛ] (F, L, M, N, R, S, Z), [a] (A, H, K), [i] (I, J, X, Y) и [y] (Q, U).',
      fr: 'Regroupez les lettres selon leur son voyelle pour les retenir plus vite : [e] (B, C, D, G, P, T, V), [ɛ] (F, L, M, N, R, S, Z), [a] (A, H, K), [i] (I, J, X, Y) et [y] (Q, U).',
      de: 'Gruppiere die Buchstaben nach ihrem Vokallaut, um sie dir schneller zu merken: [e] (B, C, D, G, P, T, V), [ɛ] (F, L, M, N, R, S, Z), [a] (A, H, K), [i] (I, J, X, Y) und [y] (Q, U).',
      es: 'Agrupa las letras por su sonido vocálico para recordarlas más rápido: [e] (B, C, D, G, P, T, V), [ɛ] (F, L, M, N, R, S, Z), [a] (A, H, K), [i] (I, J, X, Y) y [y] (Q, U).',
      pt: 'Agrupe as letras pelo som vocálico para as memorizar mais depressa: [e] (B, C, D, G, P, T, V), [ɛ] (F, L, M, N, R, S, Z), [a] (A, H, K), [i] (I, J, X, Y) e [y] (Q, U).',
      it: 'Raggruppa le lettere in base al suono vocalico per ricordarle più in fretta: [e] (B, C, D, G, P, T, V), [ɛ] (F, L, M, N, R, S, Z), [a] (A, H, K), [i] (I, J, X, Y) e [y] (Q, U).',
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
