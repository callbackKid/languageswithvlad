import { FLEA_MARKET_LESSON } from './fleaMarket';
import { ORDER_A_DRINK_LESSON } from './orderADrink';
import { POLITENESS_LESSON } from './politeness';
import type { EverydayLesson } from './types';

export const EVERYDAY_FRENCH_LESSONS: readonly EverydayLesson[] = [
  ORDER_A_DRINK_LESSON,
  FLEA_MARKET_LESSON,
  POLITENESS_LESSON,
];

export const findEverydayLesson = (path: string): EverydayLesson | undefined => {
  const normalized = '/' + path.split('/').filter(Boolean).join('/');
  return EVERYDAY_FRENCH_LESSONS.find((lesson) => lesson.path === normalized);
};
