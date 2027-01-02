import {
  AIRPORT_PATH,
  BORDER_CUSTOMS_PATH,
  CLOTHES_SHOPPING_PATH,
  COMPLIMENTS_PATH,
  CUISINE_PATH,
  DATING_PATH,
  DELIVERY_PATH,
  FLEA_MARKET_PATH,
  GROCERIES_PATH,
  INTRODUCE_YOURSELF_PATH,
  MUSEUM_CINEMA_PATH,
  ORDER_A_DRINK_PATH,
  PHARMACY_PATH,
  POLITENESS_PATH,
  PRIMEUR_PATH,
  RESTAURANT_PATH,
  SMALL_TALK_PATH,
  TAXI_PATH,
  TRANSPORT_PATH,
  WEATHER_PATH,
} from '@/shared/config';

import { englishCards } from './english/cards';
import type { EverydayLesson } from './types';

export type EverydayLessonCard = Pick<
  EverydayLesson,
  'language' | 'id' | 'path' | 'eyebrow' | 'title' | 'cardSummary'
>;

// Lightweight card metadata so the Vocabulary index stays small; full lessons load on demand.
export const EVERYDAY_LESSON_CARDS: readonly (EverydayLessonCard & { wordCount: number })[] = [
  {
    id: 'introduce-yourself',
    wordCount: 18,
    path: INTRODUCE_YOURSELF_PATH,
    eyebrow: 'Grand débutant · A0',
    title: 'Se présenter et parler de soi',
    cardSummary:
      'Dire son prénom, son âge, son pays, sa ville, ses langues, son métier et ce qu’on aime, avec six dialogues très simples.',
  },
  {
    id: 'taxi',
    wordCount: 18,
    path: TAXI_PATH,
    eyebrow: 'Taxi · A1',
    title: 'Prendre un taxi',
    cardSummary:
      'Appeler un taxi, donner son adresse, demander la durée et le prix de la course, puis payer, avec six dialogues simples.',
  },
  {
    id: 'transport',
    wordCount: 18,
    path: TRANSPORT_PATH,
    eyebrow: 'Transports · A1',
    title: 'Prendre les transports en commun',
    cardSummary:
      'Acheter un ticket, trouver sa ligne de métro ou de bus, faire une correspondance et descendre au bon arrêt, avec six dialogues.',
  },
  {
    id: 'weather',
    wordCount: 18,
    path: WEATHER_PATH,
    eyebrow: 'Météo · A1',
    title: 'Parler de la météo',
    cardSummary:
      'Dire le temps qu’il fait, comprendre les prévisions, parler des saisons et choisir ses vêtements, avec six dialogues simples.',
  },
  {
    id: 'airport',
    wordCount: 18,
    path: AIRPORT_PATH,
    eyebrow: 'Aéroport · A1',
    title: 'À l’aéroport',
    cardSummary:
      'Enregistrer ses bagages, passer la sécurité, trouver sa porte d’embarquement et gérer un retard, avec six dialogues.',
  },
  {
    id: 'border-customs',
    wordCount: 18,
    path: BORDER_CUSTOMS_PATH,
    eyebrow: 'Frontière · A1',
    title: 'À la frontière et à la douane',
    cardSummary:
      'Présenter son passeport, expliquer son séjour et passer la douane avec ou sans articles à déclarer, avec six dialogues.',
  },
  {
    id: 'politeness',
    wordCount: 18,
    path: POLITENESS_PATH,
    eyebrow: 'Politesse · A1–B1',
    title: 'Saluer, prendre congé et être poli',
    cardSummary:
      'Des formules pour dire bonjour, au revoir, demander des nouvelles et rester poli, avec six dialogues.',
  },
  {
    id: 'small-talk',
    wordCount: 16,
    path: SMALL_TALK_PATH,
    eyebrow: 'Conversation · A1–B1',
    title: 'Faire la conversation',
    cardSummary:
      'Briser la glace, parler du quotidien, réagir avec naturel et terminer une conversation poliment, avec cinq dialogues.',
  },
  {
    id: 'dating',
    wordCount: 15,
    path: DATING_PATH,
    eyebrow: 'Rencontres · A1–B1',
    title: 'Les rencontres amoureuses',
    cardSummary:
      'Faire connaissance, proposer un rendez-vous, parler de ses intentions et donner suite après une soirée, avec cinq dialogues.',
  },
  {
    id: 'groceries',
    wordCount: 18,
    path: GROCERIES_PATH,
    eyebrow: 'Alimentation · A1–A2',
    title: 'Faire les courses',
    cardSummary:
      'Acheter du pain, des fruits, du fromage ou des produits au supermarché, demander une quantité et payer, avec six dialogues.',
  },
  {
    id: 'clothes-shopping',
    wordCount: 18,
    path: CLOTHES_SHOPPING_PATH,
    eyebrow: 'Magasin · A1–B1',
    title: 'Acheter des vêtements',
    cardSummary:
      'Demander sa taille ou sa pointure, essayer en cabine, demander une autre couleur et échanger un article, avec six dialogues.',
  },
  {
    id: 'museum-cinema',
    wordCount: 18,
    path: MUSEUM_CINEMA_PATH,
    eyebrow: 'Culture · A2–B1',
    title: 'Aller au musée et au cinéma',
    cardSummary:
      'Acheter un billet, demander un audioguide, choisir une séance et donner son avis, avec six dialogues.',
  },
  {
    id: 'delivery',
    wordCount: 18,
    path: DELIVERY_PATH,
    eyebrow: 'Livraison · A2–B1',
    title: 'Commander et recevoir une livraison',
    cardSummary:
      'Passer commande, donner son adresse, le digicode et l’étage au livreur, ou récupérer un colis, avec six dialogues.',
  },
  {
    id: 'pharmacy',
    wordCount: 18,
    path: PHARMACY_PATH,
    eyebrow: 'Santé · A2–B1',
    title: 'Aller à la pharmacie',
    cardSummary:
      'Décrire ses symptômes, demander un médicament avec ou sans ordonnance et comprendre la posologie, avec six dialogues.',
  },
  {
    id: 'drinks',
    wordCount: 12,
    path: ORDER_A_DRINK_PATH,
    eyebrow: 'Au café · A1–A2',
    title: 'Commander une boisson',
    cardSummary: 'Des mots utiles et sept dialogues, de la commande à l’addition.',
  },
  {
    id: 'restaurant',
    wordCount: 18,
    path: RESTAURANT_PATH,
    eyebrow: 'Restaurant · A1–A2',
    title: 'Au restaurant',
    cardSummary:
      'Réserver une table, choisir un plat, préciser ses préférences et demander l’addition.',
  },
  {
    id: 'primeur',
    wordCount: 18,
    path: PRIMEUR_PATH,
    eyebrow: 'Fruits et légumes · A1–A2',
    title: 'Chez le primeur',
    cardSummary:
      'Choisir des fruits et légumes de saison, demander le prix au kilo et trouver les produits mûrs au bon moment.',
  },
  {
    id: 'cuisine',
    wordCount: 18,
    path: CUISINE_PATH,
    eyebrow: 'Cuisine · A1–A2',
    title: 'L’alimentation et la cuisine',
    cardSummary:
      'Choisir un repas, préparer des ingrédients, expliquer une recette et cuisiner ensemble.',
  },
  {
    id: 'compliments',
    wordCount: 18,
    path: COMPLIMENTS_PATH,
    eyebrow: 'Communication · A1–A2',
    title: 'Faire et recevoir des compliments',
    cardSummary:
      'Complimenter une tenue, un travail, un repas ou un talent, et répondre naturellement.',
  },
  {
    id: 'flea-market',
    wordCount: 21,
    path: FLEA_MARKET_PATH,
    eyebrow: 'Aux puces · A1–A2',
    title: 'Aller au marché aux puces',
    cardSummary: 'Chercher un objet, demander son prix et son état, négocier et payer.',
  },
];

const LOADERS: Record<string, () => Promise<EverydayLesson>> = {
  [englishCards.beHave.path]: () => import('./english/beHave').then((module) => module.default),
  [englishCards.questions.path]: () =>
    import('./english/questions').then((module) => module.default),
  [englishCards.possessives.path]: () =>
    import('./english/possessives').then((module) => module.default),
  [englishCards.room.path]: () => import('./english/room').then((module) => module.default),
  [englishCards.feelings.path]: () => import('./english/feelings').then((module) => module.default),
  [englishCards.adjectives.path]: () =>
    import('./english/adjectives').then((module) => module.default),
  [englishCards.introductions.path]: () =>
    import('./english/introductions').then((module) => module.default),
  [englishCards.countries.path]: () =>
    import('./english/countries').then((module) => module.default),
  [englishCards.classroom.path]: () =>
    import('./english/classroom').then((module) => module.default),
  [englishCards.presentSimple.path]: () =>
    import('./english/presentSimple').then((module) => module.default),
  [englishCards.dailyRoutine.path]: () =>
    import('./english/dailyRoutine').then((module) => module.default),
  [englishCards.frequencyAdverbs.path]: () =>
    import('./english/frequencyAdverbs').then((module) => module.default),
  [englishCards.freeTime.path]: () => import('./english/freeTime').then((module) => module.default),
  [englishCards.presentSimpleQuestions.path]: () =>
    import('./english/presentSimpleQuestions').then((module) => module.default),
  [INTRODUCE_YOURSELF_PATH]: () =>
    import('./introduceYourself').then((module) => module.INTRODUCE_YOURSELF_LESSON),
  [TAXI_PATH]: () => import('./taxi').then((module) => module.TAXI_LESSON),
  [TRANSPORT_PATH]: () => import('./transport').then((module) => module.TRANSPORT_LESSON),
  [WEATHER_PATH]: () => import('./weather').then((module) => module.WEATHER_LESSON),
  [AIRPORT_PATH]: () => import('./airport').then((module) => module.AIRPORT_LESSON),
  [BORDER_CUSTOMS_PATH]: () =>
    import('./borderCustoms').then((module) => module.BORDER_CUSTOMS_LESSON),
  [POLITENESS_PATH]: () => import('./politeness').then((module) => module.POLITENESS_LESSON),
  [SMALL_TALK_PATH]: () => import('./smallTalk').then((module) => module.SMALL_TALK_LESSON),
  [DATING_PATH]: () => import('./dating').then((module) => module.DATING_LESSON),
  [GROCERIES_PATH]: () => import('./groceries').then((module) => module.GROCERIES_LESSON),
  [CLOTHES_SHOPPING_PATH]: () =>
    import('./clothesShopping').then((module) => module.CLOTHES_SHOPPING_LESSON),
  [MUSEUM_CINEMA_PATH]: () =>
    import('./museumCinema').then((module) => module.MUSEUM_CINEMA_LESSON),
  [DELIVERY_PATH]: () => import('./delivery').then((module) => module.DELIVERY_LESSON),
  [PHARMACY_PATH]: () => import('./pharmacy').then((module) => module.PHARMACY_LESSON),
  [ORDER_A_DRINK_PATH]: () => import('./orderADrink').then((module) => module.ORDER_A_DRINK_LESSON),
  [RESTAURANT_PATH]: () => import('./restaurant').then((module) => module.RESTAURANT_LESSON),
  [PRIMEUR_PATH]: () => import('./primeur').then((module) => module.PRIMEUR_LESSON),
  [CUISINE_PATH]: () => import('./cuisine').then((module) => module.CUISINE_LESSON),
  [COMPLIMENTS_PATH]: () => import('./compliments').then((module) => module.COMPLIMENTS_LESSON),
  [FLEA_MARKET_PATH]: () => import('./fleaMarket').then((module) => module.FLEA_MARKET_LESSON),
};

const loadedLessons = new Map<string, EverydayLesson>();

const normalizePath = (path: string) => '/' + path.split('/').filter(Boolean).join('/');

export const findEverydayCard = (path: string): EverydayLessonCard | undefined => {
  const normalized = normalizePath(path);

  return (
    EVERYDAY_LESSON_CARDS.find((card) => card.path === normalized) ??
    Object.values(englishCards).find((card) => card.path === normalized)
  );
};

export const getCachedEverydayLesson = (path: string): EverydayLesson | undefined =>
  loadedLessons.get(normalizePath(path));

export const loadEverydayLesson = async (path: string): Promise<EverydayLesson | null> => {
  const normalized = normalizePath(path);
  const cached = loadedLessons.get(normalized);

  if (cached) {
    return cached;
  }

  const load = LOADERS[normalized];

  if (!load) {
    return null;
  }

  const lesson = await load();
  loadedLessons.set(normalized, lesson);

  return lesson;
};
