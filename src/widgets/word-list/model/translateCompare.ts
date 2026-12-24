import { grade } from '@/shared/lib/grade';

export type MarkKind = 'ok' | 'accent' | 'bad' | 'extra' | 'missing';
// One word of the answer against the closest right translation: typed is '' for a missing word,
// expected is '' for an extra one.
export type WordMark = { kind: MarkKind; typed: string; expected: string };
export type Comparison = { marks: WordMark[]; isCorrect: boolean };

type WordGrade = 'ok' | 'accent' | 'bad';

// Costs of the alignment, in whole numbers so the sums stay exact: a word with only a wrong
// accent is nearly a match, and a wrong word costs as much as a missing or an extra one.
const COST: Record<WordGrade, number> = { ok: 0, accent: 2, bad: 5 };
const GAP_COST = 5;
const PUNCTUATION_ONLY = /^[^\p{L}\p{N}]+$/u;

/** The words of a sentence. An elided word is a word of its own ("l'ami" → "l'", "ami"), so
    "Je ai" marks only "Je", and "l' ami" typed with a space still matches "l'ami". */
export const splitWords = (text: string): string[] =>
  text
    .replace(/[’‘`ʼ]/g, "'")
    .split(/\s+/)
    .flatMap((token) => token.split(/(?<=')/))
    .filter((token) => token && !PUNCTUATION_ONLY.test(token));

// An elided word is written against the next one, without a space.
export const joinsNext = (word: string): boolean => word.endsWith("'");

const gradeToken = (typed: string, expected: string): WordGrade => {
  const result = grade(typed, expected);

  return result === 'ok' || result === 'accent' ? result : 'bad';
};

// The cheapest way to turn the typed words into the expected ones (edit distance over words).
const align = (typed: string[], expected: string[]): { cost: number; marks: WordMark[] } => {
  const columns = expected.length + 1;
  const costs = new Array<number>((typed.length + 1) * columns).fill(0);
  const costAt = (row: number, column: number) => costs[row * columns + column] ?? 0;
  const gradeAt = (row: number, column: number) =>
    gradeToken(typed[row - 1] ?? '', expected[column - 1] ?? '');

  for (let row = 0; row <= typed.length; row++) {
    for (let column = 0; column <= expected.length; column++) {
      let best = (row + column) * GAP_COST;

      if (row > 0 && column > 0) {
        best = Math.min(
          costAt(row - 1, column - 1) + COST[gradeAt(row, column)],
          costAt(row - 1, column) + GAP_COST,
          costAt(row, column - 1) + GAP_COST
        );
      }

      costs[row * columns + column] = best;
    }
  }

  const marks: WordMark[] = [];
  let row = typed.length;
  let column = expected.length;

  while (row > 0 || column > 0) {
    const typedWord = typed[row - 1] ?? '';
    const expectedWord = expected[column - 1] ?? '';
    const wordGrade = row > 0 && column > 0 ? gradeAt(row, column) : 'bad';

    if (
      row > 0 &&
      column > 0 &&
      costAt(row, column) === costAt(row - 1, column - 1) + COST[wordGrade]
    ) {
      marks.push({ kind: wordGrade, typed: typedWord, expected: expectedWord });
      row--;
      column--;
    } else if (
      row > 0 &&
      (column === 0 || costAt(row, column) === costAt(row - 1, column) + GAP_COST)
    ) {
      marks.push({ kind: 'extra', typed: typedWord, expected: '' });
      row--;
    } else {
      marks.push({ kind: 'missing', typed: '', expected: expectedWord });
      column--;
    }
  }

  return { cost: costAt(typed.length, expected.length), marks: marks.reverse() };
};

/** Compares an answer with every right translation and marks its words against the closest one.
    Right means every word right, accents included; case and punctuation don't count. */
export const compareTranslation = (answer: string, accepted: string[]): Comparison => {
  const typed = splitWords(answer);
  let closest: { cost: number; marks: WordMark[] } | null = null;

  for (const translation of accepted) {
    const result = align(typed, splitWords(translation));

    if (!closest || result.cost < closest.cost) {
      closest = result;
    }
  }

  const marks = closest?.marks ?? [];

  return {
    marks,
    isCorrect: marks.length > 0 && marks.every((mark) => mark.kind === 'ok'),
  };
};
