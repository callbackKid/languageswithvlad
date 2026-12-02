/* The crossword's logic without UI: turns lesson words into answers and lays them out on a grid
   so that every word crosses another one and no two words touch side by side. */
import type { Word } from '@/entities/word';

export type Direction = 'across' | 'down';

export interface CrosswordEntry {
  // shared by an across and a down entry that start in the same cell
  number: number;
  direction: Direction;
  row: number;
  col: number;
  // capital letters without accents: what the student types
  answer: string;
  // the translation of the word
  clue: string;
}

export interface Crossword {
  rows: number;
  columns: number;
  // the letter of a cell, or null where there is none
  cells: (string | null)[][];
  entries: CrosswordEntry[];
}

const MIN_LENGTH = 3;
const MAX_LENGTH = 12;
// Enough for a lesson's words; more would make the grid too big for a phone.
const MAX_WORDS = 14;
const MIN_WORDS = 3;
// Room for a word of MAX_LENGTH to cross the first one in either direction.
const BOARD_SIZE = MAX_LENGTH * 2 + 1;

// Articles and the reflexive pronoun are no part of the answer: "la boulangerie" → BOULANGERIE.
const LEADING_PARTICLE =
  /^(?:l['’]|s['’]|se\s+|le\s+|la\s+|les\s+|un\s+|une\s+|der\s+|die\s+|das\s+|ein\s+|eine\s+|el\s+|los\s+|las\s+|il\s+|lo\s+|gli\s+|os\s+|as\s+)/i;

// Turns the last typed character into uppercase ASCII letters (2 for œ/æ/ß), or '' when not a letter.
export const toCrosswordLetters = (text: string): string => {
  const letters = text
    .slice(-1)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/œ/gi, 'oe')
    .replace(/æ/gi, 'ae')
    .replace(/ß/g, 'ss')
    .toUpperCase();
  return /^[A-Z]+$/.test(letters) ? letters : '';
};

// The letters to type for a word, or null when it doesn't fit a crossword (a phrase, a short word).
export const toAnswer = (text: string): string | null => {
  const answer = text
    .trim()
    .replace(LEADING_PARTICLE, '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/œ/gi, 'oe')
    .replace(/æ/gi, 'ae')
    .replace(/ß/g, 'ss')
    .toUpperCase();
  return /^[A-Z]+$/.test(answer) && answer.length >= MIN_LENGTH && answer.length <= MAX_LENGTH
    ? answer
    : null;
};

interface Board {
  letters: (string | null)[][];
  // which directions a cell already belongs to: a word may only cross, never run along another
  across: boolean[][];
  down: boolean[][];
}

const emptyGrid = <Value>(value: Value): Value[][] =>
  Array.from({ length: BOARD_SIZE }, () => Array.from({ length: BOARD_SIZE }, () => value));

const letterAt = (board: Board, row: number, col: number): string | null =>
  board.letters[row]?.[col] ?? null;

// How many letters the word shares with the board if it can go here, or -1 when it can't.
const crossings = (
  board: Board,
  answer: string,
  row: number,
  col: number,
  direction: Direction
): number => {
  const stepRow = direction === 'down' ? 1 : 0;
  const stepCol = 1 - stepRow;
  const endRow = row + (answer.length - 1) * stepRow;
  const endCol = col + (answer.length - 1) * stepCol;
  if (row < 0 || col < 0 || endRow >= BOARD_SIZE || endCol >= BOARD_SIZE) {
    return -1;
  }
  // a word must not run into another one at either end
  if (letterAt(board, row - stepRow, col - stepCol) !== null) {
    return -1;
  }
  if (letterAt(board, endRow + stepRow, endCol + stepCol) !== null) {
    return -1;
  }

  const owners = direction === 'across' ? board.across : board.down;
  let shared = 0;
  for (let index = 0; index < answer.length; index += 1) {
    const cellRow = row + index * stepRow;
    const cellCol = col + index * stepCol;
    const existing = letterAt(board, cellRow, cellCol);
    if (existing === null) {
      // a new letter must not touch a letter of another word from the side
      if (letterAt(board, cellRow + stepCol, cellCol + stepRow) !== null) {
        return -1;
      }
      if (letterAt(board, cellRow - stepCol, cellCol - stepRow) !== null) {
        return -1;
      }
    } else {
      if (existing !== answer[index] || owners[cellRow]?.[cellCol]) {
        return -1;
      }
      shared += 1;
    }
  }
  return shared;
};

interface Placement {
  answer: string;
  clue: string;
  row: number;
  col: number;
  direction: Direction;
}

const place = (board: Board, { answer, row, col, direction }: Placement): void => {
  const owners = direction === 'across' ? board.across : board.down;
  for (let index = 0; index < answer.length; index += 1) {
    const cellRow = row + (direction === 'down' ? index : 0);
    const cellCol = col + (direction === 'across' ? index : 0);
    const letterRow = board.letters[cellRow];
    const ownerRow = owners[cellRow];
    if (!letterRow || !ownerRow) {
      continue;
    }
    letterRow[cellCol] = answer[index] ?? null;
    ownerRow[cellCol] = true;
  }
};

// The best crossing of a word with the words already placed: the one sharing the most letters.
const bestPlacement = (
  board: Board,
  placed: Placement[],
  { answer, clue }: { answer: string; clue: string }
): Placement | null => {
  let best: Placement | null = null;
  let bestShared = 0;
  for (const other of placed) {
    const direction: Direction = other.direction === 'across' ? 'down' : 'across';
    for (let index = 0; index < answer.length; index += 1) {
      for (let otherIndex = 0; otherIndex < other.answer.length; otherIndex += 1) {
        if (answer[index] !== other.answer[otherIndex]) {
          continue;
        }
        const row = direction === 'down' ? other.row - index : other.row + otherIndex;
        const col = direction === 'down' ? other.col + otherIndex : other.col - index;
        const shared = crossings(board, answer, row, col, direction);
        if (shared > bestShared) {
          best = { answer, clue, row, col, direction };
          bestShared = shared;
        }
      }
    }
  }
  return best;
};

// Lays out the words of a lesson; null when fewer than a few of them can be crossed.
export const generateCrossword = (words: Word[]): Crossword | null => {
  const seen = new Set<string>();
  const candidates: { answer: string; clue: string }[] = [];
  for (const word of words) {
    const answer = toAnswer(word.fr);
    const clue = word.ru.trim();
    if (!answer || !clue || seen.has(answer)) {
      continue;
    }
    seen.add(answer);
    candidates.push({ answer, clue });
  }
  // longer words first: they have more letters for the others to cross
  candidates.sort((a, b) => b.answer.length - a.answer.length);
  const [first, ...rest] = candidates.slice(0, MAX_WORDS);
  if (!first) {
    return null;
  }

  const board: Board = {
    letters: emptyGrid<string | null>(null),
    across: emptyGrid(false),
    down: emptyGrid(false),
  };
  const start: Placement = {
    ...first,
    row: Math.floor(BOARD_SIZE / 2),
    col: Math.floor((BOARD_SIZE - first.answer.length) / 2),
    direction: 'across',
  };
  const placed = [start];
  place(board, start);

  // A word that fits nowhere yet may fit once later words are on the board: repeat while it helps.
  let pending = rest;
  let progress = true;
  while (progress && pending.length > 0) {
    progress = false;
    const unplaced: typeof pending = [];
    for (const candidate of pending) {
      const placement = bestPlacement(board, placed, candidate);
      if (placement) {
        place(board, placement);
        placed.push(placement);
        progress = true;
      } else {
        unplaced.push(candidate);
      }
    }
    pending = unplaced;
  }
  if (placed.length < MIN_WORDS) {
    return null;
  }

  const rowsUsed = placed.flatMap((item) =>
    item.direction === 'down' ? [item.row, item.row + item.answer.length - 1] : [item.row]
  );
  const colsUsed = placed.flatMap((item) =>
    item.direction === 'across' ? [item.col, item.col + item.answer.length - 1] : [item.col]
  );
  const top = Math.min(...rowsUsed);
  const leftmost = Math.min(...colsUsed);
  const rows = Math.max(...rowsUsed) - top + 1;
  const columns = Math.max(...colsUsed) - leftmost + 1;
  const cells = Array.from({ length: rows }, (_row, row) =>
    Array.from({ length: columns }, (_column, col) => letterAt(board, top + row, leftmost + col))
  );

  // Numbers go by the reading order of the start cells, as in a printed crossword.
  const ordered = placed
    .map((item) => ({ ...item, row: item.row - top, col: item.col - leftmost }))
    .sort((a, b) => a.row - b.row || a.col - b.col || (a.direction === 'across' ? -1 : 1));
  const numbers = new Map<string, number>();
  const entries = ordered.map(({ answer, clue, row, col, direction }): CrosswordEntry => {
    const key = `${row},${col}`;
    const number = numbers.get(key) ?? numbers.size + 1;
    numbers.set(key, number);
    return { number, direction, row, col, answer, clue };
  });

  return { rows, columns, cells, entries };
};
