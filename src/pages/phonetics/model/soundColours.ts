import { SOUND_GROUP_COLOURS } from '@/features/sound-markup';

import type { WordHighlight } from './types';

// Align the 9 multi-letter sound groups with the shared colour legend; contrasting sounds in
// minimal pairs keep distinct colours. An empty sound is silent.
const COLOURS = {
  u: SOUND_GROUP_COLOURS.ou,
  o: SOUND_GROUP_COLOURS.au,
  y: 'teal',
  ø: SOUND_GROUP_COLOURS.eu,
  œ: SOUND_GROUP_COLOURS.eu,
  wa: SOUND_GROUP_COLOURS.oi,
  s: 'green',
  z: 'violet',
  ɛ: SOUND_GROUP_COLOURS.ai,
  i: 'gold',
  e: 'indigo',
  k: 'brown',
  ɡ: 'gold',
  ʒ: 'pink',
  a: 'blue',
  ɑ̃: SOUND_GROUP_COLOURS.an,
  ɔ̃: SOUND_GROUP_COLOURS.on,
  ə: 'violet',
  ɛ̃: SOUND_GROUP_COLOURS.in,
  ɔ: 'blue',
  l: 'blue',
  'wa.j': SOUND_GROUP_COLOURS.oi,
  ɑ: 'blue',
  ɲ: 'blue',
  ʁ: 'blue',
  f: 'blue',
  wɛ̃: SOUND_GROUP_COLOURS.oin,
  '': 'silent',
} as const;

type Sound = keyof typeof COLOURS;
type Spelling = readonly [letters: string, sound: Sound];

const sound = (letters: string, pronunciation: Sound): Spelling => [letters, pronunciation];
const silent = (letters: string): Spelling => [letters, ''];

// Only mark the sounds being taught and silent letters. Keep the remaining consonants neutral.
// Each entry follows the spoken order, including the liaison in les hôtels.
const SPELLINGS: Readonly<Record<string, readonly Spelling[]>> = {
  la: [sound('a', 'a')],
  là: [sound('à', 'a')],
  ma: [sound('a', 'a')],
  ta: [sound('a', 'a')],
  sa: [sound('s', 's'), sound('a', 'a')],
  pas: [sound('a', 'a'), silent('s')],
  chat: [sound('a', 'a'), silent('t')],
  rat: [sound('a', 'a'), silent('t')],
  bras: [sound('a', 'a'), silent('s')],
  lac: [sound('a', 'a'), sound('c', 'k')],
  bal: [sound('a', 'a')],
  bar: [sound('a', 'a')],
  parc: [sound('a', 'a'), sound('c', 'k')],
  papa: [sound('a', 'a'), sound('a', 'a')],
  ami: [sound('a', 'a'), sound('i', 'i')],
  dame: [sound('a', 'a'), silent('e')],
  table: [sound('a', 'a'), silent('e')],
  tasse: [sound('a', 'a'), sound('ss', 's'), silent('e')],
  salle: [sound('s', 's'), sound('a', 'a'), silent('e')],
  balle: [sound('a', 'a'), silent('e')],
  carte: [sound('c', 'k'), sound('a', 'a'), silent('e')],
  tarte: [sound('a', 'a'), silent('e')],
  plage: [sound('a', 'a'), sound('g', 'ʒ'), silent('e')],
  vache: [sound('a', 'a'), silent('e')],
  sofa: [sound('s', 's'), sound('o', 'ɔ'), sound('a', 'a')],
  taxi: [sound('a', 'a'), sound('i', 'i')],
  mardi: [sound('a', 'a'), sound('i', 'i')],
  déjà: [sound('é', 'e'), sound('j', 'ʒ'), sound('à', 'a')],
  madame: [sound('a', 'a'), sound('a', 'a'), silent('e')],
  salade: [sound('s', 's'), sound('a', 'a'), sound('a', 'a'), silent('e')],
  banane: [sound('a', 'a'), sound('a', 'a'), silent('e')],
  tomate: [sound('o', 'ɔ'), sound('a', 'a'), silent('e')],
  malade: [sound('a', 'a'), sound('a', 'a'), silent('e')],
  pyjama: [sound('y', 'i'), sound('j', 'ʒ'), sound('a', 'a'), sound('a', 'a')],
  caméra: [sound('c', 'k'), sound('a', 'a'), sound('é', 'e'), sound('a', 'a')],
  chocolat: [sound('o', 'ɔ'), sound('c', 'k'), sound('o', 'ɔ'), sound('a', 'a'), silent('t')],
  sec: [sound('s', 's'), sound('e', 'ɛ'), sound('c', 'k')],
  bonjour: [sound('on', 'ɔ̃'), sound('j', 'ʒ'), sound('ou', 'u')],
  vous: [sound('ou', 'u'), silent('s')],
  beaucoup: [sound('eau', 'o'), sound('ou', 'u'), silent('p')],
  toujours: [sound('ou', 'u'), sound('j', 'ʒ'), sound('ou', 'u'), silent('s')],
  boulangerie: [
    sound('ou', 'u'),
    sound('an', 'ɑ̃'),
    sound('g', 'ʒ'),
    silent('e'),
    sound('i', 'i'),
    silent('e'),
  ],
  rouge: [sound('ou', 'u'), sound('g', 'ʒ'), silent('e')],
  où: [sound('où', 'u')],
  goût: [sound('g', 'ɡ'), sound('oû', 'u'), silent('t')],
  boue: [sound('ou', 'u'), silent('e')],
  tout: [sound('ou', 'u'), silent('t')],
  tu: [sound('u', 'y')],
  roue: [sound('ou', 'u'), silent('e')],
  rue: [sound('u', 'y'), silent('e')],
  vu: [sound('u', 'y')],
  dessous: [sound('e', 'ə'), sound('ss', 's'), sound('ou', 'u'), silent('s')],
  dessus: [sound('e', 'ə'), sound('ss', 's'), sound('u', 'y'), silent('s')],
  aussi: [sound('au', 'o'), sound('ss', 's'), sound('i', 'i')],
  chaud: [sound('au', 'o'), silent('d')],
  bateau: [sound('a', 'a'), sound('eau', 'o')],
  gâteau: [sound('g', 'ɡ'), sound('â', 'ɑ'), sound('eau', 'o')],
  château: [sound('â', 'ɑ'), sound('eau', 'o')],
  nouveau: [sound('ou', 'u'), sound('eau', 'o')],
  eau: [sound('eau', 'o')],
  peau: [sound('eau', 'o')],
  peu: [sound('eu', 'ø')],
  faux: [sound('au', 'o'), silent('x')],
  feu: [sound('eu', 'ø')],
  beau: [sound('eau', 'o')],
  bout: [sound('ou', 'u'), silent('t')],
  chou: [sound('ou', 'u')],
  pou: [sound('ou', 'u')],
  salut: [sound('s', 's'), sound('a', 'a'), sound('u', 'y'), silent('t')],
  lune: [sound('u', 'y'), silent('e')],
  musique: [sound('u', 'y'), sound('s', 'z'), sound('i', 'i'), sound('qu', 'k'), silent('e')],
  menu: [sound('e', 'ə'), sound('u', 'y')],
  sûr: [sound('s', 's'), sound('û', 'y')],
  bus: [sound('u', 'y'), sound('s', 's')],
  jus: [sound('j', 'ʒ'), sound('u', 'y'), silent('s')],
  joue: [sound('j', 'ʒ'), sound('ou', 'u'), silent('e')],
  bulle: [sound('u', 'y'), silent('e')],
  boule: [sound('ou', 'u'), silent('e')],
  moi: [sound('oi', 'wa')],
  trois: [sound('oi', 'wa'), silent('s')],
  bonsoir: [sound('on', 'ɔ̃'), sound('s', 's'), sound('oi', 'wa')],
  voiture: [sound('oi', 'wa'), sound('u', 'y'), silent('e')],
  poisson: [sound('oi', 'wa'), sound('ss', 's'), sound('on', 'ɔ̃')],
  boire: [sound('oi', 'wa'), silent('e')],
  boîte: [sound('oî', 'wa'), silent('e')],
  voyage: [sound('oy', 'wa.j'), sound('a', 'a'), sound('g', 'ʒ'), silent('e')],
  mot: [sound('o', 'o'), silent('t')],
  toi: [sound('oi', 'wa')],
  voix: [sound('oi', 'wa'), silent('x')],
  noir: [sound('oi', 'wa')],
  nord: [sound('o', 'ɔ'), silent('d')],
  loi: [sound('oi', 'wa')],
  loin: [sound('oin', 'wɛ̃')],
  petit: [sound('e', 'ə'), sound('i', 'i'), silent('t')],
  grand: [sound('g', 'ɡ'), sound('an', 'ɑ̃'), silent('d')],
  français: [sound('an', 'ɑ̃'), sound('ç', 's'), sound('ai', 'ɛ'), silent('s')],
  prix: [sound('i', 'i'), silent('x')],
  chez: [sound('e', 'e'), silent('z')],
  parler: [sound('a', 'a'), sound('e', 'e'), silent('r')],
  sac: [sound('s', 's'), sound('a', 'a'), sound('c', 'k')],
  mer: [sound('e', 'ɛ'), sound('r', 'ʁ')],
  chef: [sound('e', 'ɛ'), sound('f', 'f')],
  hôtel: [silent('h'), sound('ô', 'o'), sound('e', 'ɛ'), sound('l', 'l')],
  petite: [sound('e', 'ə'), sound('i', 'i'), silent('e')],
  grande: [sound('g', 'ɡ'), sound('an', 'ɑ̃'), silent('e')],
  française: [sound('an', 'ɑ̃'), sound('ç', 's'), sound('ai', 'ɛ'), sound('s', 'z'), silent('e')],
  vert: [sound('e', 'ɛ'), silent('t')],
  verte: [sound('e', 'ɛ'), silent('e')],
  neige: [sound('ei', 'ɛ'), sound('g', 'ʒ'), silent('e')],
  reine: [sound('ei', 'ɛ'), silent('e')],
  peine: [sound('ei', 'ɛ'), silent('e')],
  seize: [sound('s', 's'), sound('ei', 'ɛ'), sound('z', 'z'), silent('e')],
  chaise: [sound('ai', 'ɛ'), sound('s', 'z'), silent('e')],
  lait: [sound('ai', 'ɛ'), silent('t')],
  fraise: [sound('ai', 'ɛ'), sound('s', 'z'), silent('e')],
  maître: [sound('aî', 'ɛ'), silent('e')],
  pain: [sound('ain', 'ɛ̃')],
  rein: [sound('ein', 'ɛ̃')],
  chose: [sound('o', 'o'), sound('s', 'z'), silent('e')],
  deux: [sound('eu', 'ø'), silent('x')],
  bleu: [sound('eu', 'ø')],
  peur: [sound('eu', 'œ')],
  fleur: [sound('eu', 'œ')],
  sœur: [sound('s', 's'), sound('œu', 'œ')],
  dos: [sound('o', 'o'), silent('s')],
  ceux: [sound('c', 's'), sound('eu', 'ø'), silent('x')],
  seau: [sound('s', 's'), sound('eau', 'o')],
  de: [sound('e', 'ə')],
  des: [sound('e', 'e'), silent('s')],
  le: [sound('e', 'ə')],
  les: [sound('e', 'e'), silent('s')],
  ce: [sound('c', 's'), sound('e', 'ə')],
  ces: [sound('c', 's'), sound('e', 'e'), silent('s')],
  mes: [sound('e', 'e'), silent('s')],
  tes: [sound('e', 'e'), silent('s')],
  ses: [sound('s', 's'), sound('e', 'e'), silent('s')],
  parlez: [sound('a', 'a'), sound('e', 'e'), silent('z')],
  parlé: [sound('a', 'a'), sound('é', 'e')],
  nez: [sound('e', 'e'), silent('z')],
  café: [sound('c', 'k'), sound('a', 'a'), sound('é', 'e')],
  manger: [sound('an', 'ɑ̃'), sound('g', 'ʒ'), sound('e', 'e'), silent('r')],
  hiver: [silent('h'), sound('i', 'i'), sound('e', 'ɛ'), sound('r', 'ʁ')],
  nerf: [sound('e', 'ɛ'), silent('f')],
  thé: [sound('é', 'e')],
  terre: [sound('e', 'ɛ'), silent('e')],
  clé: [sound('c', 'k'), sound('é', 'e')],
  clair: [sound('c', 'k'), sound('ai', 'ɛ')],
  saisir: [sound('s', 's'), sound('ai', 'ɛ'), sound('s', 'z'), sound('i', 'i')],
  baisser: [sound('ai', 'ɛ'), sound('ss', 's'), sound('e', 'e'), silent('r')],
  basque: [sound('a', 'a'), sound('s', 's'), sound('qu', 'k'), silent('e')],
  piste: [sound('i', 'i'), sound('s', 's'), silent('e')],
  maison: [sound('ai', 'ɛ'), sound('s', 'z'), sound('on', 'ɔ̃')],
  zéro: [sound('z', 'z'), sound('é', 'e'), sound('o', 'o')],
  onze: [sound('on', 'ɔ̃'), sound('z', 'z'), silent('e')],
  poison: [sound('oi', 'wa'), sound('s', 'z'), sound('on', 'ɔ̃')],
  coussin: [sound('c', 'k'), sound('ou', 'u'), sound('ss', 's'), sound('in', 'ɛ̃')],
  cousin: [sound('c', 'k'), sound('ou', 'u'), sound('s', 'z'), sound('in', 'ɛ̃')],
  dessert: [sound('e', 'e'), sound('ss', 's'), sound('e', 'ɛ'), silent('t')],
  désert: [sound('é', 'e'), sound('s', 'z'), sound('e', 'ɛ'), silent('t')],
  visser: [sound('i', 'i'), sound('ss', 's'), sound('e', 'e'), silent('r')],
  viser: [sound('i', 'i'), sound('s', 'z'), sound('e', 'e'), silent('r')],
  gare: [sound('g', 'ɡ'), sound('a', 'a'), silent('e')],
  gomme: [sound('g', 'ɡ'), sound('o', 'ɔ'), silent('e')],
  légume: [sound('é', 'e'), sound('g', 'ɡ'), sound('u', 'y'), silent('e')],
  gel: [sound('g', 'ʒ'), sound('e', 'ɛ')],
  girafe: [sound('g', 'ʒ'), sound('i', 'i'), sound('a', 'a'), silent('e')],
  gymnase: [sound('g', 'ʒ'), sound('y', 'i'), sound('a', 'a'), sound('s', 'z'), silent('e')],
  guide: [sound('gu', 'ɡ'), sound('i', 'i'), silent('e')],
  pigeon: [sound('i', 'i'), sound('ge', 'ʒ'), sound('on', 'ɔ̃')],
  guerre: [sound('gu', 'ɡ'), sound('e', 'ɛ'), silent('e')],
  gère: [sound('g', 'ʒ'), sound('è', 'ɛ'), silent('e')],
  jarre: [sound('j', 'ʒ'), sound('a', 'a'), silent('e')],
  col: [sound('c', 'k'), sound('o', 'ɔ')],
  cube: [sound('c', 'k'), sound('u', 'y'), silent('e')],
  cerise: [sound('c', 's'), sound('e', 'ə'), sound('i', 'i'), sound('s', 'z'), silent('e')],
  citron: [sound('c', 's'), sound('i', 'i'), sound('on', 'ɔ̃')],
  cygne: [sound('c', 's'), sound('y', 'i'), sound('gn', 'ɲ'), silent('e')],
  ça: [sound('ç', 's'), sound('a', 'a')],
  garçon: [sound('g', 'ɡ'), sound('a', 'a'), sound('ç', 's'), sound('on', 'ɔ̃')],
  reçu: [sound('e', 'ə'), sound('ç', 's'), sound('u', 'y')],
  cou: [sound('c', 'k'), sound('ou', 'u')],
  sous: [sound('s', 's'), sound('ou', 'u'), silent('s')],
  cage: [sound('c', 'k'), sound('a', 'a'), sound('g', 'ʒ'), silent('e')],
  sage: [sound('s', 's'), sound('a', 'a'), sound('g', 'ʒ'), silent('e')],
  cœur: [sound('c', 'k'), sound('œu', 'œ')],
  'l’homme': [silent('h'), sound('o', 'ɔ'), silent('e')],
  'l’histoire': [silent('h'), sound('i', 'i'), sound('s', 's'), sound('oi', 'wa'), silent('e')],
  'les hôtels': [
    sound('e', 'e'),
    sound('s', 'z'),
    silent('h'),
    sound('ô', 'o'),
    sound('e', 'ɛ'),
    silent('s'),
  ],
  'les heures': [
    sound('e', 'e'),
    sound('s', 'z'),
    silent('h'),
    sound('eu', 'œ'),
    silent('e'),
    silent('s'),
  ],
  'le héros': [sound('e', 'ə'), silent('h'), sound('é', 'e'), sound('o', 'o'), silent('s')],
  'la hache': [sound('a', 'a'), silent('h'), sound('a', 'a'), silent('e')],
  'les haricots': [
    sound('e', 'e'),
    silent('s'),
    silent('h'),
    sound('a', 'a'),
    sound('i', 'i'),
    sound('c', 'k'),
    sound('o', 'o'),
    silent('t'),
    silent('s'),
  ],
  'les hiboux': [
    sound('e', 'e'),
    silent('s'),
    silent('h'),
    sound('i', 'i'),
    sound('ou', 'u'),
    silent('x'),
  ],
  'les héros': [
    sound('e', 'e'),
    silent('s'),
    silent('h'),
    sound('é', 'e'),
    sound('o', 'o'),
    silent('s'),
  ],
  'les zéros': [
    sound('e', 'e'),
    silent('s'),
    sound('z', 'z'),
    sound('é', 'e'),
    sound('o', 'o'),
    silent('s'),
  ],
  'les hauteurs': [
    sound('e', 'e'),
    silent('s'),
    silent('h'),
    sound('au', 'o'),
    sound('eu', 'œ'),
    silent('s'),
  ],
  'les auteurs': [
    sound('e', 'e'),
    sound('s', 'z'),
    sound('au', 'o'),
    sound('eu', 'œ'),
    silent('s'),
  ],
  'les hêtres': [
    sound('e', 'e'),
    silent('s'),
    silent('h'),
    sound('ê', 'ɛ'),
    silent('e'),
    silent('s'),
  ],
  'les êtres': [sound('e', 'e'), sound('s', 'z'), sound('ê', 'ɛ'), silent('e'), silent('s')],
};

type Part = {
  text: string;
  colour?: (typeof COLOURS)[Sound];
  sound?: Sound;
  focused?: boolean;
};

const splitSounds = (
  text: string,
  spellings: readonly Spelling[],
  isIpa: boolean,
  focus?: WordHighlight
): Part[] => {
  const parts: Part[] = [];
  let offset = 0;

  for (const [letters, sound] of spellings) {
    const token = isIpa ? sound : letters;

    if (!token) {
      continue;
    }

    const start = text.indexOf(token, offset);

    if (start < 0) {
      return [{ text }];
    }

    if (start > offset) {
      parts.push({ text: text.slice(offset, start) });
    }

    const focused =
      focus !== undefined &&
      (focus.all
        ? letters === focus.focus
        : start >= focus.before.length && start < focus.before.length + focus.focus.length);
    parts.push({ text: token, colour: COLOURS[sound], sound, focused });
    offset = start + token.length;
  }

  if (offset < text.length) {
    parts.push({ text: text.slice(offset) });
  }

  return parts;
};

export const colouredSounds = (word: string, ipa: string, focus?: WordHighlight) => {
  const spellings = SPELLINGS[word] ?? [];

  return {
    word: splitSounds(word, spellings, false, focus),
    ipa: splitSounds(ipa, spellings, true),
  };
};
