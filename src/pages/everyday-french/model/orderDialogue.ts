import { shuffle } from '@/shared/lib/util';

import type { EverydayDialogue, EverydayDialogueTurn, LessonText } from './types';

export type OrderDialogueLine = EverydayDialogueTurn & { id: number };

export type OrderDialogueRound = {
  title: string;
  context?: LessonText;
  expected: readonly OrderDialogueLine[];
  shuffled: readonly OrderDialogueLine[];
};

const isOrderableTurn = (turn: EverydayDialogueTurn) => turn.who !== 'Variante';

// Guarantees at least one line starts out of place when a dialogue has two or more lines.
const shuffleDifferent = <T>(items: readonly T[]): T[] => {
  if (items.length < 2) {
    return [...items];
  }

  const candidate = shuffle(items);
  const unchanged = candidate.every((item, index) => item === items[index]);

  if (!unchanged) {
    return candidate;
  }

  const [first, second, ...rest] = candidate;

  return first !== undefined && second !== undefined ? [second, first, ...rest] : candidate;
};

export const buildOrderDialogueRounds = (
  dialogues: readonly EverydayDialogue[]
): OrderDialogueRound[] => {
  return dialogues
    .map((dialogue) => {
      const expected = dialogue.turns.filter(isOrderableTurn).map((turn, index) => ({
        id: index,
        ...turn,
      }));

      return {
        title: dialogue.title,
        ...(dialogue.context ? { context: dialogue.context } : {}),
        expected,
        shuffled: shuffleDifferent(expected),
      };
    })
    .filter((round) => round.expected.length >= 3);
};

export const reshuffleOrderRound = (round: OrderDialogueRound): OrderDialogueRound => ({
  ...round,
  shuffled: shuffleDifferent(round.expected),
});

export const gradeOrderDialogue = (
  placed: readonly OrderDialogueLine[],
  expected: readonly OrderDialogueLine[]
): boolean[] => {
  return expected.map((line, index) => placed[index]?.text === line.text);
};
