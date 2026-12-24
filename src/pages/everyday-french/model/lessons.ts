import { CLOTHES_SHOPPING_LESSON } from './clothesShopping';
import { DELIVERY_LESSON } from './delivery';
import { FLEA_MARKET_LESSON } from './fleaMarket';
import { GROCERIES_LESSON } from './groceries';
import { INTRODUCE_YOURSELF_LESSON } from './introduceYourself';
import { MUSEUM_CINEMA_LESSON } from './museumCinema';
import { ORDER_A_DRINK_LESSON } from './orderADrink';
import { PHARMACY_LESSON } from './pharmacy';
import { POLITENESS_LESSON } from './politeness';
import type { EverydayLesson } from './types';

export const EVERYDAY_FRENCH_LESSONS: readonly EverydayLesson[] = [
  INTRODUCE_YOURSELF_LESSON,
  POLITENESS_LESSON,
  GROCERIES_LESSON,
  CLOTHES_SHOPPING_LESSON,
  MUSEUM_CINEMA_LESSON,
  DELIVERY_LESSON,
  PHARMACY_LESSON,
  ORDER_A_DRINK_LESSON,
  FLEA_MARKET_LESSON,
];

export const findEverydayLesson = (path: string): EverydayLesson | undefined => {
  const normalized = '/' + path.split('/').filter(Boolean).join('/');

  return EVERYDAY_FRENCH_LESSONS.find((lesson) => lesson.path === normalized);
};
