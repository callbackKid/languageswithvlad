import { shuffle } from '@/shared/lib/util';

const ENGLISH_TASKS = 10;

export const practiceRound = <Item>(items: readonly Item[], language: 'fr' | 'en') =>
  language === 'en' && items.length > ENGLISH_TASKS
    ? shuffle(items).slice(0, ENGLISH_TASKS)
    : items;
