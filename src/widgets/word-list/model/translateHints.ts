import { type WordMark } from './translateCompare';

export type HintPiece = {
  text: string;
  // right: typed right; masked: only its first letter shown; revealed: given by a hint
  state: 'right' | 'masked' | 'revealed';
};

// From this failed try on, the hint shows the right sentence with the wrong words masked.
const FIRST_MASKED_TRY = 2;
// From this failed try on, one more wrong word each try is shown in full, so the student always
// gets to the end without being shown the whole answer at once.
const FIRST_REVEALED_TRY = 3;

// "route" → "r____": the first letter, a line for every other letter, apostrophes and hyphens kept.
export const maskWord = (word: string): string => {
  let hasLetter = false;

  return [...word]
    .map((char) => {
      if (!/\p{L}/u.test(char)) {
        return char;
      }

      if (!hasLetter) {
        hasLetter = true;

        return char;
      }

      return '_';
    })
    .join('');
};

/** The hint after a number of failed tries: the right sentence, the words typed right as they
    are, the others masked or (more each try) shown in full; nothing before the second try. */
export const hintPieces = (marks: WordMark[], failedTries: number): HintPiece[] => {
  if (failedTries < FIRST_MASKED_TRY) {
    return [];
  }

  const revealCount = Math.max(0, failedTries - FIRST_REVEALED_TRY + 1);
  const pieces: HintPiece[] = [];
  let wrongCount = 0;

  for (const mark of marks) {
    if (mark.kind === 'extra') {
      continue;
    }

    if (mark.kind === 'ok') {
      pieces.push({ text: mark.expected, state: 'right' });
      continue;
    }

    wrongCount++;
    pieces.push(
      wrongCount <= revealCount
        ? { text: mark.expected, state: 'revealed' }
        : { text: maskWord(mark.expected), state: 'masked' }
    );
  }

  return pieces;
};
