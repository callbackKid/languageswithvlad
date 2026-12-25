/* Rule-based French sound and silent-letter annotator for sentences, dialogues and word cards.
   Marks multi-letter vowel/nasal spellings with consistent colours and crosses out unpronounced
   letters while keeping regular single consonants and vowels neutral for readability. */

type SoundColour =
  | 'red'
  | 'brown'
  | 'green'
  | 'pink'
  | 'violet'
  | 'blue'
  | 'teal'
  | 'gold'
  | 'indigo'
  | 'silent';

type SoundGroupId = 'ou' | 'au' | 'eu' | 'oi' | 'oin' | 'ai' | 'an' | 'on' | 'in';

type SoundGroup = {
  id: SoundGroupId;
  colour: Exclude<SoundColour, 'silent'>;
  spellings: string;
  ipa: string;
};

type SoundToken = {
  text: string;
  colour?: SoundColour;
  ipa?: string;
};

// Fixed 1-to-1 palette shared across Phonetics and Vocabulary (legend order).
export const SOUND_GROUPS: readonly SoundGroup[] = [
  { id: 'ou', colour: 'red', spellings: 'ou', ipa: '[u]' },
  { id: 'au', colour: 'brown', spellings: 'au · eau', ipa: '[o]' },
  { id: 'eu', colour: 'green', spellings: 'eu · œu', ipa: '[ø / œ]' },
  { id: 'oi', colour: 'pink', spellings: 'oi · oy', ipa: '[wa]' },
  { id: 'oin', colour: 'violet', spellings: 'oin', ipa: '[wɛ̃]' },
  { id: 'ai', colour: 'blue', spellings: 'ai · ei', ipa: '[ɛ]' },
  { id: 'an', colour: 'teal', spellings: 'an · en', ipa: '[ɑ̃]' },
  { id: 'on', colour: 'gold', spellings: 'on · om', ipa: '[ɔ̃]' },
  { id: 'in', colour: 'indigo', spellings: 'in · ain · ein', ipa: '[ɛ̃]' },
];

export const SOUND_GROUP_COLOURS: Readonly<Record<SoundGroupId, Exclude<SoundColour, 'silent'>>> = {
  ou: 'red',
  au: 'brown',
  eu: 'green',
  oi: 'pink',
  oin: 'violet',
  ai: 'blue',
  an: 'teal',
  on: 'gold',
  in: 'indigo',
};

const GROUP_IPA: Readonly<Record<SoundGroupId, string>> = {
  ou: '[u]',
  au: '[o]',
  eu: '[ø / œ]',
  oi: '[wa]',
  oin: '[wɛ̃]',
  ai: '[ɛ]',
  an: '[ɑ̃]',
  on: '[ɔ̃]',
  in: '[ɛ̃]',
};

type OverridePart = readonly [length: number, group: SoundGroupId | 'silent' | null];

const VOWELS = new Set([
  'a',
  'à',
  'â',
  'ä',
  'e',
  'é',
  'è',
  'ê',
  'ë',
  'i',
  'î',
  'ï',
  'o',
  'ô',
  'ö',
  'u',
  'ù',
  'û',
  'ü',
  'y',
  'ÿ',
  'œ',
  'æ',
]);

// Monosyllabic clitics where final -e is a pronounced schwa [ə], never silent.
const SCHWA_CLITICS = new Set(['le', 'de', 'ce', 'je', 'me', 'te', 'se', 'ne', 'que']);

// Short words where -es is pronounced [e]/[ɛ] and only the final -s is silent.
const PRONOUNCED_E_ES = new Set(['es', 'les', 'des', 'ces', 'mes', 'tes', 'ses']);

// Words where final -s is pronounced (or context-dependent like plus / tous).
const PRONOUNCED_FINAL_S = new Set([
  'atlas',
  'autobus',
  'bonus',
  'bus',
  'campus',
  'cassis',
  'couscous',
  'cursus',
  'express',
  'focus',
  'hélas',
  'iris',
  'jadis',
  'lotus',
  'maïs',
  'mars',
  'minibus',
  'oasis',
  'os',
  'ours',
  'palmarès',
  'plus',
  'processus',
  'sens',
  'sinus',
  'stress',
  'tennis',
  'terminus',
  'tous',
  'trolleybus',
  'virus',
  'vis',
]);

// Words where final -t is pronounced.
const PRONOUNCED_FINAL_T = new Set([
  'brut',
  'but',
  'cet',
  'chut',
  'compact',
  'concept',
  'contact',
  'correct',
  'direct',
  'dot',
  'exact',
  'foot',
  'fret',
  'granit',
  'huit',
  'impact',
  'incorrect',
  'inexact',
  'intact',
  'internet',
  'jet',
  'kit',
  'lift',
  'mat',
  'net',
  'ouest',
  'scout',
  'sept',
  'set',
  'short',
  'sprint',
  'start',
  'strict',
  'suspect',
  'tact',
  'test',
  'toast',
  'transit',
  'yacht',
  'yaourt',
]);

const PRONOUNCED_FINAL_D = new Set(['fjord', 'madrid', 'raid', 'stand', 'sud']);

const PRONOUNCED_FINAL_P = new Set([
  'bip',
  'cap',
  'chip',
  'clip',
  'flip',
  'handicap',
  'ketchup',
  'laptop',
  'pop',
  'rap',
  'shop',
  'slip',
  'stop',
  'top',
  'zip',
]);

// Six and dix vary by following word, so their final x is kept unmarked.
const PRONOUNCED_FINAL_X = new Set([
  'box',
  'dix',
  'fax',
  'index',
  'inox',
  'lynx',
  'max',
  'relax',
  'six',
  'sphinx',
  'tax',
]);

const PRONOUNCED_FINAL_Z = new Set(['buzz', 'fez', 'gaz', 'hertz', 'jazz', 'quartz', 'quiz']);

const SILENT_FINAL_C = new Set([
  'accroc',
  'banc',
  'blanc',
  'broc',
  'caoutchouc',
  'clerc',
  'cric',
  'croc',
  'escroc',
  'estomac',
  'franc',
  'jonc',
  'porc',
  'tabac',
  'tronc',
]);

const SILENT_FINAL_G = new Set([
  'bourg',
  'étang',
  'faubourg',
  'hareng',
  'joug',
  'legs',
  'long',
  'poing',
  'rang',
  'sang',
]);

const SILENT_FINAL_F = new Set(['cerf', 'clef', 'nerf', 'serf']);
const SILENT_FINAL_FS = new Set(['bœufs', 'cerfs', 'clefs', 'nerfs', 'œufs']);

const SILENT_FINAL_L = new Set([
  'baril',
  'chenil',
  'cul',
  'fournil',
  'fusil',
  'gentil',
  'gril',
  'nombril',
  'outil',
  'persil',
  'saoul',
  'soûl',
  'sourcil',
]);

// Words ending in -er where the final r IS pronounced [ɛʁ].
const PRONOUNCED_FINAL_ER = new Set([
  'amer',
  'blogger',
  'boxer',
  'bunker',
  'burger',
  'cancer',
  'charter',
  'cheeseburger',
  'cher',
  'container',
  'corner',
  'cuiller',
  'cyber',
  'designer',
  'docker',
  'enfer',
  'éther',
  'fer',
  'fier',
  'freezer',
  'gangster',
  'geyser',
  'hacker',
  'hamburger',
  'hamster',
  'hier',
  'hiver',
  'hyper',
  'inter',
  'jogger',
  'joker',
  'laser',
  'leader',
  'manager',
  'master',
  'mer',
  'mixer',
  'partner',
  'poker',
  'poster',
  'pullover',
  'reporter',
  'revolver',
  'rocker',
  'scanner',
  'scooter',
  'shaker',
  'speaker',
  'starter',
  'sticker',
  'super',
  'supporter',
  'sweater',
  'thriller',
  'toaster',
  'tracker',
  'trailer',
  'transfer',
  'uber',
  'ver',
  'voucher',
]);

// Words ending in -ers where r IS pronounced (only s is silent).
const PRONOUNCED_ERS_R = new Set([
  'amers',
  'chers',
  'divers',
  'enfers',
  'envers',
  'fers',
  'fiers',
  'hivers',
  'mers',
  'revers',
  'tiers',
  'travers',
  'univers',
  'vers',
]);

// Non-verb words ending in -ent (excluding -ment) where en is nasal [ɑ̃] and only t is silent.
const PRONOUNCED_ENT_WORDS = new Set([
  'absent',
  'accent',
  'accident',
  'agent',
  'argent',
  'cent',
  'client',
  'coefficient',
  'compétent',
  'conscient',
  'content',
  'continent',
  'décent',
  'dent',
  'différent',
  'évident',
  'excellent',
  'expédient',
  'fréquent',
  'impatient',
  'incident',
  'incompétent',
  'inconscient',
  'inconvénient',
  'ingrédient',
  'innocent',
  'intelligent',
  'lent',
  'occident',
  'orient',
  'parent',
  'patient',
  'pendant',
  'permanent',
  'précédent',
  'présent',
  'président',
  'prudent',
  'quotient',
  'récent',
  'récipient',
  'résident',
  'sergent',
  'serpent',
  'souvent',
  'talent',
  'torrent',
  'transparent',
  'urgent',
  'vent',
  'violent',
]);

// Third-person plural verbs ending in -ment where -ent is silent (unlike adverbs/nouns in -ment).
const SILENT_MENT_VERBS = new Set([
  'aiment',
  'allument',
  'animent',
  'assument',
  'calment',
  'confirment',
  'consomment',
  'dorment',
  'endorment',
  'enferment',
  'entament',
  'estiment',
  'expriment',
  'ferment',
  'filment',
  'forment',
  'fument',
  'impriment',
  'informent',
  'nomment',
  'parfument',
  'réclament',
  'renferment',
  'résument',
  'sèment',
  'transforment',
]);

// Words where -ien- is pronounced [jɑ̃] (an/en) rather than [jɛ̃] (in).
const IEN_AS_AN_PREFIXES = [
  'ambiance',
  'audience',
  'client',
  'coefficient',
  'conscien',
  'expédient',
  'expérien',
  'impatient',
  'inconscien',
  'inconvénient',
  'ingrédient',
  'orient',
  'patien',
  'quotient',
  'récipient',
  'scien',
];

// Rare words where u after q or g is pronounced rather than silent.
const PRONOUNCED_QU_WORDS = new Set([
  'adéquat',
  'adéquate',
  'aquarelle',
  'aquarium',
  'aquatique',
  'équateur',
  'équation',
  'quad',
  'quartz',
  'square',
]);

const PRONOUNCED_GU_WORDS = new Set([
  'aiguille',
  'aiguilles',
  'aiguiser',
  'linguiste',
  'linguistes',
  'linguistique',
]);

// Prefixes where emm-/enn- is nasal [ɑ̃] despite double consonant.
const NASAL_DOUBLE_PREFIXES = ['emménag', 'emmen', 'ennu'];

// Acronyms and short loanwords left unannotated.
const UNMARKED_WORDS = new Set([
  'cb',
  'denim',
  'gps',
  'pmr',
  'qr',
  'ratp',
  'rer',
  'sms',
  'sncf',
  'ter',
  'tgv',
  'wifi',
]);

// Irregular high-frequency words whose spelling breaks general rules.
const WORD_OVERRIDES: Readonly<Record<string, readonly OverridePart[]>> = {
  automne: [
    [2, 'au'],
    [2, null],
    [1, 'silent'],
    [1, null],
    [1, 'silent'],
  ],
  corps: [
    [3, null],
    [2, 'silent'],
  ],
  doigt: [
    [1, null],
    [2, 'oi'],
    [2, 'silent'],
  ],
  doigts: [
    [1, null],
    [2, 'oi'],
    [3, 'silent'],
  ],
  et: [
    [1, null],
    [1, 'silent'],
  ],
  eu: [[2, null]],
  eue: [
    [2, null],
    [1, 'silent'],
  ],
  eues: [
    [2, null],
    [2, 'silent'],
  ],
  eurent: [
    [3, null],
    [3, 'silent'],
  ],
  eus: [
    [2, null],
    [1, 'silent'],
  ],
  eut: [
    [2, null],
    [1, 'silent'],
  ],
  eût: [
    [2, null],
    [1, 'silent'],
  ],
  examen: [
    [4, null],
    [2, 'in'],
  ],
  examens: [
    [4, null],
    [2, 'in'],
    [1, 'silent'],
  ],
  faisaient: [
    [6, null],
    [3, 'silent'],
  ],
  faisais: [
    [6, null],
    [1, 'silent'],
  ],
  faisait: [
    [6, null],
    [1, 'silent'],
  ],
  faisons: [
    [4, null],
    [2, 'on'],
    [1, 'silent'],
  ],
  femme: [
    [4, null],
    [1, 'silent'],
  ],
  femmes: [
    [4, null],
    [2, 'silent'],
  ],
  fils: [
    [2, null],
    [1, 'silent'],
    [1, null],
  ],
  longtemps: [
    [1, null],
    [2, 'on'],
    [1, 'silent'],
    [1, null],
    [2, 'an'],
    [2, 'silent'],
  ],
  messieurs: [
    [5, null],
    [2, 'eu'],
    [2, 'silent'],
  ],
  monsieur: [
    [5, null],
    [2, 'eu'],
    [1, 'silent'],
  ],
  oignon: [
    [1, null],
    [1, 'silent'],
    [2, null],
    [2, 'on'],
  ],
  oignons: [
    [1, null],
    [1, 'silent'],
    [2, null],
    [2, 'on'],
    [1, 'silent'],
  ],
  oui: [[3, null]],
  pays: [
    [3, null],
    [1, 'silent'],
  ],
  printemps: [
    [2, null],
    [2, 'in'],
    [1, null],
    [2, 'an'],
    [2, 'silent'],
  ],
  sept: [
    [2, null],
    [1, 'silent'],
    [1, null],
  ],
  temps: [
    [1, null],
    [2, 'an'],
    [2, 'silent'],
  ],
  vingt: [
    [1, null],
    [2, 'in'],
    [2, 'silent'],
  ],
  vingts: [
    [1, null],
    [2, 'in'],
    [3, 'silent'],
  ],
  yeux: [
    [1, null],
    [2, 'eu'],
    [1, 'silent'],
  ],
};

const COMPASS_PREFIXES = new Set(['l', 'd', 'nord', 'sud']);
const VINGT_COMPOUND_NEXT = new Set([
  'et',
  'deux',
  'trois',
  'quatre',
  'cinq',
  'six',
  'sept',
  'huit',
  'neuf',
]);

const isVowel = (char: string | undefined) => char !== undefined && VOWELS.has(char);

const isSilentEntVerb = (lower: string) => {
  if (!lower.endsWith('ent') || lower.length <= 4) {
    return false;
  }

  // Third-person singular forms of venir / tenir end in -vient / -tient ([jɛ̃]), not silent -ent.
  if (lower.endsWith('vient') || lower.endsWith('tient')) {
    return false;
  }

  if (lower.endsWith('aient') || lower.endsWith('issent')) {
    return true;
  }

  if (lower.endsWith('ment')) {
    return SILENT_MENT_VERBS.has(lower);
  }

  return !PRONOUNCED_ENT_WORDS.has(lower);
};

const hasSilentFinalEr = (lower: string) =>
  lower.endsWith('er') && lower.length >= 4 && !PRONOUNCED_FINAL_ER.has(lower);

const silentSuffixLength = (lower: string): number => {
  if (lower.length <= 1) {
    return 0;
  }

  if (isSilentEntVerb(lower)) {
    return 3;
  }

  if (lower.endsWith('es') && lower.length > 2 && !PRONOUNCED_E_ES.has(lower)) {
    return 2;
  }

  if (lower.endsWith('e') && !SCHWA_CLITICS.has(lower)) {
    return 1;
  }

  if (hasSilentFinalEr(lower)) {
    return 1;
  }

  if (lower.endsWith('ers') && lower.length >= 5) {
    const singular = lower.slice(0, -1);

    if (!PRONOUNCED_ERS_R.has(lower) && hasSilentFinalEr(singular)) {
      return 2;
    }

    return 1;
  }

  if (lower.endsWith('s')) {
    if (PRONOUNCED_FINAL_S.has(lower)) {
      return 0;
    }

    const singular = lower.slice(0, -1);

    if (
      (lower.endsWith('ts') && !PRONOUNCED_FINAL_T.has(singular)) ||
      (lower.endsWith('ds') && !PRONOUNCED_FINAL_D.has(singular)) ||
      (lower.endsWith('ps') && !PRONOUNCED_FINAL_P.has(singular)) ||
      (lower.endsWith('cs') && SILENT_FINAL_C.has(singular)) ||
      (lower.endsWith('gs') && SILENT_FINAL_G.has(singular)) ||
      (lower.endsWith('ls') && SILENT_FINAL_L.has(singular)) ||
      SILENT_FINAL_FS.has(lower)
    ) {
      return 2;
    }

    return 1;
  }

  if (lower.endsWith('t')) {
    return PRONOUNCED_FINAL_T.has(lower) ? 0 : 1;
  }

  if (lower.endsWith('d')) {
    return PRONOUNCED_FINAL_D.has(lower) ? 0 : 1;
  }

  if (lower.endsWith('p')) {
    return PRONOUNCED_FINAL_P.has(lower) ? 0 : 1;
  }

  if (lower.endsWith('x')) {
    return PRONOUNCED_FINAL_X.has(lower) ? 0 : 1;
  }

  if (lower.endsWith('z')) {
    return PRONOUNCED_FINAL_Z.has(lower) ? 0 : 1;
  }

  if (lower.endsWith('c') && SILENT_FINAL_C.has(lower)) {
    return 1;
  }

  if (lower.endsWith('g') && SILENT_FINAL_G.has(lower)) {
    return 1;
  }

  if (lower.endsWith('f') && SILENT_FINAL_F.has(lower)) {
    return 1;
  }

  if (lower.endsWith('l') && SILENT_FINAL_L.has(lower)) {
    return 1;
  }

  return 0;
};

const isNasalBoundary = (lower: string, nextIndex: number): boolean => {
  const next = lower[nextIndex];

  if (next === undefined) {
    return true;
  }

  if (isVowel(next) || next === 'n' || next === 'm') {
    return false;
  }

  // Vowel following mute h keeps the nasal consonant pronounced (e.g. bonheur, inhumain).
  if (next === 'h' && isVowel(lower[nextIndex + 1])) {
    return false;
  }

  return true;
};

const isIenAsAn = (lower: string) => IEN_AS_AN_PREFIXES.some((prefix) => lower.startsWith(prefix));

const isOuGlide = (lower: string, nextIndex: number, bodyEnd: number): boolean => {
  const next = lower[nextIndex];

  if (next === undefined || nextIndex >= bodyEnd) {
    return false;
  }

  // ou + ill is [uj] (brouillard, mouillé), where ou keeps [u].
  if (next === 'i' && lower.slice(nextIndex, nextIndex + 3) === 'ill') {
    return false;
  }

  if (next === 'e') {
    return nextIndex + 1 < bodyEnd;
  }

  return isVowel(next);
};

const pushToken = (tokens: SoundToken[], text: string, colour?: SoundColour, ipa?: string) => {
  if (!text) {
    return;
  }

  const last = tokens[tokens.length - 1];

  if (last && last.colour === colour && last.ipa === ipa) {
    last.text += text;

    return;
  }

  if (colour && ipa) {
    tokens.push({ text, colour, ipa });
  } else if (colour) {
    tokens.push({ text, colour });
  } else {
    tokens.push({ text });
  }
};

const applyOverride = (word: string, parts: readonly OverridePart[]): SoundToken[] => {
  const tokens: SoundToken[] = [];
  let offset = 0;

  for (const [length, group] of parts) {
    const slice = word.slice(offset, offset + length);
    offset += length;

    if (group === 'silent') {
      pushToken(tokens, slice, 'silent');
    } else if (group) {
      pushToken(tokens, slice, SOUND_GROUP_COLOURS[group], GROUP_IPA[group]);
    } else {
      pushToken(tokens, slice);
    }
  }

  return tokens;
};

const isSilentComptP = (lower: string, index: number) =>
  lower[index] === 'p' &&
  index >= 3 &&
  lower.slice(index - 3, index + 2) === 'compt' &&
  (lower.startsWith('compt') ||
    lower.startsWith('acompt') ||
    lower.startsWith('décompt') ||
    lower.startsWith('escompt') ||
    lower.startsWith('recompt'));

const matchSoundGroup = (
  lower: string,
  index: number,
  bodyEnd: number
): readonly [length: number, group: SoundGroupId] | null => {
  const remaining = bodyEnd - index;
  const three = remaining >= 3 ? lower.slice(index, index + 3) : '';
  const two = remaining >= 2 ? lower.slice(index, index + 2) : '';

  if (
    three === 'oin' &&
    isNasalBoundary(lower, index + 3) &&
    lower.slice(index + 3, index + 5) !== 'gn'
  ) {
    return [3, 'oin'];
  }

  if (three === 'eau') {
    return [3, 'au'];
  }

  if (
    (three === 'ain' || three === 'aim' || three === 'ein' || three === 'eim') &&
    isNasalBoundary(lower, index + 3)
  ) {
    return [3, 'in'];
  }

  if (two === 'œu') {
    return [2, 'eu'];
  }

  if (two === 'au') {
    return [2, 'au'];
  }

  if ((two === 'ou' || two === 'où' || two === 'oû') && !isOuGlide(lower, index + 2, bodyEnd)) {
    return [2, 'ou'];
  }

  if (two === 'eu' || two === 'eû') {
    return [2, 'eu'];
  }

  if (two === 'oi' || two === 'oî') {
    return [2, 'oi'];
  }

  if (two === 'oy' && isVowel(lower[index + 2])) {
    return [2, 'oi'];
  }

  if (two === 'ai' || two === 'aî' || two === 'ei') {
    const isAil =
      two === 'ai' &&
      lower[index + 2] === 'l' &&
      (index + 3 === bodyEnd || lower[index + 3] === 'l');

    if (!isAil) {
      return [2, 'ai'];
    }
  }

  if (
    two === 'en' &&
    index > 0 &&
    (lower[index - 1] === 'i' || lower[index - 1] === 'y' || lower[index - 1] === 'é')
  ) {
    if (isNasalBoundary(lower, index + 2) && !isIenAsAn(lower)) {
      return [2, 'in'];
    }
  }

  if (two === 'an' || two === 'am' || two === 'en' || two === 'em') {
    const isNasalDouble =
      index === 0 && NASAL_DOUBLE_PREFIXES.some((prefix) => lower.startsWith(prefix));

    if (isNasalDouble || isNasalBoundary(lower, index + 2)) {
      return [2, 'an'];
    }
  }

  if ((two === 'on' || two === 'om') && isNasalBoundary(lower, index + 2)) {
    return [2, 'on'];
  }

  if (
    (two === 'in' || two === 'im' || two === 'yn' || two === 'ym') &&
    isNasalBoundary(lower, index + 2)
  ) {
    const isEnglishIng =
      two === 'in' &&
      lower[index + 2] === 'g' &&
      (index + 3 === lower.length || (index + 4 === lower.length && lower[index + 3] === 's'));

    if (!isEnglishIng) {
      return [2, 'in'];
    }
  }

  return null;
};

const ALL_CAPS_ACRONYM = /^\p{Lu}{2,}$/u;

const annotateWord = (
  word: string,
  previousWord: string,
  separatorBefore: string,
  nextWord: string,
  separatorAfter: string
): SoundToken[] => {
  const lower = word.toLocaleLowerCase('fr');

  if (UNMARKED_WORDS.has(lower) || ALL_CAPS_ACRONYM.test(word)) {
    return [{ text: word }];
  }

  // "week-end" keeps its English pronunciation rather than French nasal en + silent d.
  if (lower === 'end' && separatorBefore === '-' && previousWord === 'week') {
    return [{ text: word }];
  }

  // "aujourd’hui" pronounces the d before ’hui; "nord-est" / "nord-ouest" link the d.
  if (
    lower === 'aujourd' &&
    (separatorAfter === '’' || separatorAfter === "'") &&
    nextWord === 'hui'
  ) {
    return applyOverride(word, [
      [2, 'au'],
      [1, null],
      [2, 'ou'],
      [2, null],
    ]);
  }

  if (lower === 'nord' && separatorAfter === '-' && (nextWord === 'est' || nextWord === 'ouest')) {
    return [{ text: word }];
  }

  // "est" is [ɛst] for East (l'est, d'est, nord-est, sud-est) and [ɛ] for the verb être.
  if (lower === 'est') {
    if (
      (separatorBefore === '’' || separatorBefore === "'" || separatorBefore === '-') &&
      COMPASS_PREFIXES.has(previousWord)
    ) {
      return [{ text: word }];
    }

    return applyOverride(word, [
      [1, null],
      [2, 'silent'],
    ]);
  }

  // In "peut-être", t links into être; in "vingt-cinq" etc., t is pronounced while g is silent.
  if (lower === 'peut' && separatorAfter === '-' && nextWord === 'être') {
    return applyOverride(word, [
      [1, null],
      [2, 'eu'],
      [1, null],
    ]);
  }

  if (lower === 'vingt' && separatorAfter === '-' && VINGT_COMPOUND_NEXT.has(nextWord)) {
    return applyOverride(word, [
      [1, null],
      [2, 'in'],
      [1, 'silent'],
      [1, null],
    ]);
  }

  // Elided clitic ending in -qu (qu'on, quelqu'un): the u before the apostrophe is silent.
  if ((separatorAfter === '’' || separatorAfter === "'") && lower.endsWith('qu')) {
    const prefix = word.slice(0, -1);
    const tokens = annotateWord(prefix, previousWord, separatorBefore, '', '');
    pushToken(tokens, word.slice(-1), 'silent');

    return tokens;
  }

  const override = WORD_OVERRIDES[lower];

  if (override) {
    return applyOverride(word, override);
  }

  const suffix = silentSuffixLength(lower);
  const bodyEnd = word.length - suffix;
  const tokens: SoundToken[] = [];
  let index = 0;

  while (index < bodyEnd) {
    const char = lower[index];
    const previous = index > 0 ? lower[index - 1] : undefined;
    const next = lower[index + 1];

    if (char === 'h' && previous !== 'c' && previous !== 'p' && previous !== 's') {
      pushToken(tokens, word[index] ?? '', 'silent');
      index += 1;
      continue;
    }

    if (isSilentComptP(lower, index)) {
      pushToken(tokens, word[index] ?? '', 'silent');
      index += 1;
      continue;
    }

    if (char === 'u' && previous === 'q' && !PRONOUNCED_QU_WORDS.has(lower) && isVowel(next)) {
      pushToken(tokens, word[index] ?? '', 'silent');
      index += 1;
      continue;
    }

    if (
      char === 'u' &&
      previous === 'g' &&
      !PRONOUNCED_GU_WORDS.has(lower) &&
      (next === 'e' ||
        next === 'é' ||
        next === 'è' ||
        next === 'ê' ||
        next === 'i' ||
        next === 'î' ||
        next === 'y')
    ) {
      pushToken(tokens, word[index] ?? '', 'silent');
      index += 1;
      continue;
    }

    if (char === 'e' && previous === 'g' && (next === 'a' || next === 'o')) {
      pushToken(tokens, word[index] ?? '', 'silent');
      index += 1;
      continue;
    }

    const match = matchSoundGroup(lower, index, bodyEnd);

    if (match) {
      const [length, group] = match;
      pushToken(
        tokens,
        word.slice(index, index + length),
        SOUND_GROUP_COLOURS[group],
        GROUP_IPA[group]
      );
      index += length;
      continue;
    }

    pushToken(tokens, word[index] ?? '');
    index += 1;
  }

  if (suffix > 0) {
    pushToken(tokens, word.slice(bodyEnd), 'silent');
  }

  return tokens;
};

const WORD_SEGMENT = /(\p{L}+)/gu;

export const annotateFrenchSounds = (text: string): SoundToken[] => {
  const pieces = text.split(WORD_SEGMENT);
  const tokens: SoundToken[] = [];

  for (let position = 0; position < pieces.length; position += 1) {
    const piece = pieces[position] ?? '';

    if (!piece) {
      continue;
    }

    // Odd positions are letter runs matched by the capture group; even positions are separators.
    if (position % 2 === 0) {
      pushToken(tokens, piece);
      continue;
    }

    const previousWord = (pieces[position - 2] ?? '').toLocaleLowerCase('fr');
    const separatorBefore = pieces[position - 1] ?? '';
    const separatorAfter = pieces[position + 1] ?? '';
    const nextWord = (pieces[position + 2] ?? '').toLocaleLowerCase('fr');

    for (const token of annotateWord(
      piece,
      previousWord,
      separatorBefore,
      nextWord,
      separatorAfter
    )) {
      pushToken(tokens, token.text, token.colour, token.ipa);
    }
  }

  return tokens;
};
