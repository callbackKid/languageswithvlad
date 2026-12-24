import type { EverydayGapDialogue, EverydayGapTurn } from './types';

export type BlankLocation = {
  turnIndex: number;
  blankInTurn: number;
  globalIndex: number;
  answer: string;
};

export const collectDialogueBlanks = (dialogue: EverydayGapDialogue): BlankLocation[] => {
  const blanks: BlankLocation[] = [];
  let globalIndex = 0;
  dialogue.turns.forEach((turn, turnIndex) => {
    turn.answers.forEach((answer, blankInTurn) => {
      blanks.push({ turnIndex, blankInTurn, globalIndex, answer });
      globalIndex++;
    });
  });

  return blanks;
};

export const formatCompleteTurn = (turn: EverydayGapTurn): string => {
  return turn.segments.map((segment, index) => segment + (turn.answers[index] ?? '')).join('');
};

export const gradeDialogueGaps = (
  filled: readonly (string | null)[],
  blanks: readonly BlankLocation[]
): boolean[] => {
  return blanks.map((blank, index) => filled[index] === blank.answer);
};
