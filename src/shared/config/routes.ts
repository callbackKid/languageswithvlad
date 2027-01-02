import type { Language } from './languages';

export type Section =
  | 'home'
  | 'lessons'
  | 'practice'
  | 'everyday-french'
  | 'verbs'
  | 'phonetics'
  | 'mine'
  | 'mistakes'
  | 'games'
  | 'stats'
  | 'photo'
  | 'text'
  | 'discuss'
  | 'level-test'
  | 'document'
  | 'tutorial'
  | 'news'
  | 'settings'
  | 'call';

// The menu's groups, drawn with a line between them.
export type SectionGroup = 'start' | 'lessons' | 'course' | 'practice' | 'games' | 'tools' | 'help';

export const EVERYDAY_FRENCH_PATH = '/everyday-french';
export const B1_PREPARATION_PATH = EVERYDAY_FRENCH_PATH + '/preparation-b1';
export const ENGLISH_PATH = '/everyday-english';
export const ENGLISH_TOPICS = {
  beHave: 'be-and-have',
  questions: 'questions',
  possessives: 'possessive-adjectives',
  room: 'in-on-under',
  feelings: 'feelings',
  adjectives: 'adjectives-and-colours',
  introductions: 'introductions',
  countries: 'countries',
  classroom: 'classroom',
  presentSimple: 'present-simple',
  dailyRoutine: 'daily-routine',
  frequencyAdverbs: 'frequency-adverbs',
  freeTime: 'free-time',
  presentSimpleQuestions: 'present-simple-questions',
} as const;

export const ORDER_A_DRINK_PATH = EVERYDAY_FRENCH_PATH + '/commander-une-boisson';
export const RESTAURANT_PATH = EVERYDAY_FRENCH_PATH + '/au-restaurant';
export const PRIMEUR_PATH = EVERYDAY_FRENCH_PATH + '/chez-le-primeur';
export const CUISINE_PATH = EVERYDAY_FRENCH_PATH + '/alimentation-et-cuisine';
export const COMPLIMENTS_PATH = EVERYDAY_FRENCH_PATH + '/faire-et-recevoir-des-compliments';
export const FLEA_MARKET_PATH = EVERYDAY_FRENCH_PATH + '/aller-au-marche-aux-puces';
export const POLITENESS_PATH = EVERYDAY_FRENCH_PATH + '/saluer-et-etre-poli';
export const MUSEUM_CINEMA_PATH = EVERYDAY_FRENCH_PATH + '/aller-au-musee-et-au-cinema';
export const INTRODUCE_YOURSELF_PATH = EVERYDAY_FRENCH_PATH + '/se-presenter-et-parler-de-soi';
export const DELIVERY_PATH = EVERYDAY_FRENCH_PATH + '/commander-et-recevoir-une-livraison';
export const GROCERIES_PATH = EVERYDAY_FRENCH_PATH + '/faire-les-courses';
export const CLOTHES_SHOPPING_PATH = EVERYDAY_FRENCH_PATH + '/acheter-des-vetements';
export const PHARMACY_PATH = EVERYDAY_FRENCH_PATH + '/a-la-pharmacie';
export const TAXI_PATH = EVERYDAY_FRENCH_PATH + '/prendre-un-taxi';
export const TRANSPORT_PATH = EVERYDAY_FRENCH_PATH + '/prendre-les-transports';
export const WEATHER_PATH = EVERYDAY_FRENCH_PATH + '/parler-de-la-meteo';
export const AIRPORT_PATH = EVERYDAY_FRENCH_PATH + '/a-l-aeroport';
export const BORDER_CUSTOMS_PATH = EVERYDAY_FRENCH_PATH + '/a-la-frontiere-et-a-la-douane';
export const DATING_PATH = EVERYDAY_FRENCH_PATH + '/les-rencontres-amoureuses';
export const SMALL_TALK_PATH = EVERYDAY_FRENCH_PATH + '/faire-la-conversation';
export const VERBS_PATH = '/verbs';
export const PHONETICS_PATH = '/phonetics';

const EVERYDAY_FRENCH_SUBSECTION_PATHS: readonly string[] = [
  B1_PREPARATION_PATH,
  ORDER_A_DRINK_PATH,
  RESTAURANT_PATH,
  PRIMEUR_PATH,
  CUISINE_PATH,
  FLEA_MARKET_PATH,
  COMPLIMENTS_PATH,
  POLITENESS_PATH,
  MUSEUM_CINEMA_PATH,
  INTRODUCE_YOURSELF_PATH,
  DELIVERY_PATH,
  GROCERIES_PATH,
  CLOTHES_SHOPPING_PATH,
  PHARMACY_PATH,
  TAXI_PATH,
  TRANSPORT_PATH,
  WEATHER_PATH,
  AIRPORT_PATH,
  BORDER_CUSTOMS_PATH,
  DATING_PATH,
  SMALL_TALK_PATH,
];

// Keep in step with FRENCH_VERBS in src/pages/verbs/model/frenchVerbs.ts.
const VERB_SLUGS: readonly string[] = [
  'aller',
  'faire',
  'avoir',
  'etre',
  'vouloir',
  'pouvoir',
  'prendre',
  'venir',
  'savoir',
  'premier-groupe',
];

// Keep in step with PHONETICS_STAGES in src/pages/phonetics/model/stages.ts.
const PHONETICS_SLUGS: readonly string[] = [
  'alphabet',
  'a',
  'i',
  'ou',
  'u',
  'ou-u',
  'i-y-u',
  'c',
  'g',
  's-z',
  'ez-e-er',
  'ei-ai',
  'e-open-close',
  'eu',
  'de-des',
  'au',
  'o-open-close',
  'eu-eau',
  'e-eu-o',
  'oi',
  'on',
  'an-en',
  'on-an',
  'in-un',
  'nasal-compare',
  'oral-vs-nasal',
  'nasal-vs-oral',
  'e-final-muet',
  'silent-final-letters',
  'elision',
  'e-instable',
  'h-muet',
  'liaisons',
];

// Every page of the app, in menu order. Their names are translated: app.ts, "section.<id>".
export const SECTIONS: {
  id: Section;
  path: string;
  group: SectionGroup;
  inMenu?: false;
  studyLanguages?: Language[];
  // a page shown as a tab of another section, whose menu link stays current on it
  tabOf?: Section;
}[] = [
  { id: 'home', path: '/', group: 'start' },
  { id: 'lessons', path: '/lessons', group: 'lessons' },
  // the second tab of Lesson history
  { id: 'practice', path: '/all-lessons', group: 'lessons', inMenu: false, tabOf: 'lessons' },
  // hidden from everyone until it is redone; /document still opens it
  { id: 'document', path: '/document', group: 'lessons', inMenu: false },
  { id: 'mine', path: '/my-words', group: 'lessons' },
  { id: 'mistakes', path: '/mistakes', group: 'lessons' },
  { id: 'stats', path: '/stats', group: 'lessons' },
  {
    id: 'everyday-french',
    path: EVERYDAY_FRENCH_PATH,
    group: 'course',
    studyLanguages: ['fr', 'en'],
  },
  { id: 'verbs', path: VERBS_PATH, group: 'course', studyLanguages: ['fr'] },
  { id: 'phonetics', path: PHONETICS_PATH, group: 'course', studyLanguages: ['fr'] },
  { id: 'level-test', path: '/level-test', group: 'practice' },
  { id: 'discuss', path: '/discuss', group: 'practice' },
  { id: 'games', path: '/games', group: 'games' },
  { id: 'text', path: '/text', group: 'tools' },
  { id: 'photo', path: '/photo', group: 'tools' },
  { id: 'tutorial', path: '/tutorial', group: 'help' },
  { id: 'news', path: '/news', group: 'help' },
  // opened from ⚙️ on the right of the top bar
  { id: 'settings', path: '/settings', group: 'help', inMenu: false },
  // lesson mode opens from Enter the lesson, not from the menu
  { id: 'call', path: '/call', group: 'lessons', inMenu: false },
];

// Sections that show the lessons' content, so they need at least one lesson in the document.
export const NEEDS_LESSONS: Section[] = [
  'home',
  'lessons',
  'practice',
  'mine',
  'mistakes',
  'games',
  'stats',
];

// "/lessons/2026-11-12_7" → the Lessons section and that lesson; null for a path the app doesn't have.
export const parsePath = (path: string): { section: Section; lessonKey: string | null } | null => {
  const segments = path.split('/').filter(Boolean);

  if (segments.length > 2) {
    return null;
  }

  const [first = '', second] = segments;

  if (
    '/' + first === ENGLISH_PATH &&
    (!second || Object.values(ENGLISH_TOPICS).some((slug) => slug === second))
  ) {
    return { section: 'everyday-french', lessonKey: null };
  }

  const entry = SECTIONS.find((candidate) => candidate.path === '/' + first);

  if (
    entry?.id === 'everyday-french' &&
    EVERYDAY_FRENCH_SUBSECTION_PATHS.includes('/' + segments.join('/'))
  ) {
    return { section: entry.id, lessonKey: null };
  }

  if (entry?.id === 'verbs' && second) {
    return VERB_SLUGS.includes(second) ? { section: entry.id, lessonKey: null } : null;
  }

  if (entry?.id === 'phonetics' && second) {
    return PHONETICS_SLUGS.includes(second) ? { section: entry.id, lessonKey: null } : null;
  }

  if (!entry || (second && entry.id !== 'lessons')) {
    return null;
  }

  if (!second) {
    return { section: entry.id, lessonKey: null };
  }

  try {
    return { section: entry.id, lessonKey: decodeURIComponent(second) };
  } catch {
    // a broken %-escape typed into the address: not a lesson
    return null;
  }
};

export const lessonPath = (key: string) => '/lessons/' + encodeURIComponent(key);
