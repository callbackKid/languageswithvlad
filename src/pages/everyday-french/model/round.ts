import { shuffle } from '@/shared/lib/util';

const ENGLISH_TASKS = 10;
const ENGLISH_DIALOGUE_TASKS = 5;

export type RoundScore = {
  right: number;
  total: number;
};

export const practiceRound = <Item>(items: readonly Item[], language: 'fr' | 'en') =>
  language === 'en' && items.length > ENGLISH_TASKS
    ? shuffle(items).slice(0, ENGLISH_TASKS)
    : items;

export const practiceDialogueRound = <Item>(items: readonly Item[], language: 'fr' | 'en') =>
  language === 'en' && items.length > ENGLISH_DIALOGUE_TASKS
    ? shuffle(items).slice(0, ENGLISH_DIALOGUE_TASKS)
    : items;

// Finds the next unchecked dialogue after currentIndex, wrapping to earlier ones if needed.
export const nextUncheckedRound = (
  total: number,
  currentIndex: number,
  completed: ReadonlyMap<number, RoundScore>
): number | null => {
  for (let offset = 1; offset <= total; offset++) {
    const candidate = (currentIndex + offset) % total;

    if (!completed.has(candidate)) {
      return candidate;
    }
  }

  return null;
};

export const totalRoundScores = (scores: ReadonlyMap<number, RoundScore>): RoundScore => {
  let right = 0;
  let total = 0;

  for (const entry of scores.values()) {
    right += entry.right;
    total += entry.total;
  }

  return { right, total };
};
