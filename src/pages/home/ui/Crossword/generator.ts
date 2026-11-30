import type { Word } from '@/entities/word';

export interface CrosswordGrid {
  size: number;
  grid: (string | null)[][];
  words: CrosswordWord[];
  clues: { across: Clue[]; down: Clue[] };
}

export interface CrosswordWord {
  word: string;
  startRow: number;
  startCol: number;
  direction: 'across' | 'down';
  number: number;
  fr: string;
}

export interface Clue {
  number: number;
  text: string;
}

const SIZE = 10;
const MAX_ATTEMPTS = 100;

export const generateCrossword = (words: Word[]): CrosswordGrid => {
  if (words.length < 3) {
    return { size: SIZE, grid: [], words: [], clues: { across: [], down: [] } };
  }

  const sorted = [...words].sort((wordA, wordB) => wordB.fr.length - wordA.fr.length).slice(0, 15);

  const grid: (string | null)[][] = Array.from({ length: SIZE }, () =>
    Array.from({ length: SIZE }, () => null)
  );
  const placedWords: CrosswordWord[] = [];
  let number = 1;

  if (sorted.length > 0) {
    const firstWordData = sorted[0];
    if (firstWordData) {
      const firstWord = firstWordData.fr.toUpperCase();
      const startCol = Math.max(0, Math.floor((SIZE - firstWord.length) / 2));
      const startRow = Math.floor(SIZE / 2);

      placeWord(grid, firstWord, startRow, startCol, 'across');
      placedWords.push({
        word: firstWord,
        startRow,
        startCol,
        direction: 'across',
        number,
        fr: firstWordData.fr,
      });
      number += 1;
    }
  }

  for (let wordIdx = 1; wordIdx < sorted.length; wordIdx += 1) {
    const wordData = sorted[wordIdx];
    if (!wordData) continue;
    const word = wordData.fr.toUpperCase();
    let placed = false;
    let attempts = 0;

    while (!placed && attempts < MAX_ATTEMPTS) {
      for (const placedWord of placedWords) {
        if (placed) break;

        for (let charIdx = 0; charIdx < word.length; charIdx += 1) {
          if (placed) break;
          for (let placeIdx = 0; placeIdx < placedWord.word.length; placeIdx += 1) {
            if (word[charIdx] === placedWord.word[placeIdx]) {
              const newRow = placedWord.startRow - charIdx;
              const newCol = placedWord.startCol + placeIdx;

              if (canPlaceWord(grid, word, newRow, newCol, 'down')) {
                placeWord(grid, word, newRow, newCol, 'down');
                placedWords.push({
                  word,
                  startRow: newRow,
                  startCol: newCol,
                  direction: 'down',
                  number,
                  fr: wordData.fr,
                });
                number += 1;
                placed = true;
              }
            }
          }
        }

        for (let charIdx = 0; charIdx < word.length; charIdx += 1) {
          if (placed) break;
          for (let placeIdx = 0; placeIdx < placedWord.word.length; placeIdx += 1) {
            if (word[charIdx] === placedWord.word[placeIdx]) {
              const newRow = placedWord.startRow + placeIdx;
              const newCol = placedWord.startCol - charIdx;

              if (canPlaceWord(grid, word, newRow, newCol, 'across')) {
                placeWord(grid, word, newRow, newCol, 'across');
                placedWords.push({
                  word,
                  startRow: newRow,
                  startCol: newCol,
                  direction: 'across',
                  number,
                  fr: wordData.fr,
                });
                number += 1;
                placed = true;
              }
            }
          }
        }
      }

      attempts += 1;
    }
  }

  const across: Clue[] = [];
  const down: Clue[] = [];

  for (const placedWord of placedWords.sort((wordA, wordB) => wordA.number - wordB.number)) {
    const clue = { number: placedWord.number, text: placedWord.fr };
    if (placedWord.direction === 'across') {
      across.push(clue);
    } else {
      down.push(clue);
    }
  }

  return {
    size: SIZE,
    grid,
    words: placedWords,
    clues: { across, down },
  };
};

const canPlaceWord = (
  grid: (string | null)[][],
  word: string,
  row: number,
  col: number,
  direction: 'across' | 'down'
): boolean => {
  if (row < 0 || col < 0 || row >= grid.length) return false;

  const gridRow = grid[row];
  if (!gridRow) return false;

  if (direction === 'across') {
    if (col + word.length > gridRow.length) return false;
    for (let idx = 0; idx < word.length; idx += 1) {
      const cell = gridRow[col + idx];
      if (cell !== null && cell !== word[idx]) return false;
    }
  } else {
    if (row + word.length > grid.length) return false;
    for (let idx = 0; idx < word.length; idx += 1) {
      const nextRow = grid[row + idx];
      if (!nextRow) return false;
      const cell = nextRow[col];
      if (cell !== null && cell !== word[idx]) return false;
    }
  }

  return true;
};

const placeWord = (
  grid: (string | null)[][],
  word: string,
  row: number,
  col: number,
  direction: 'across' | 'down'
): void => {
  for (let idx = 0; idx < word.length; idx += 1) {
    const char = word[idx];
    if (char == null) continue;

    if (direction === 'across') {
      const gridRow = grid[row];
      if (gridRow) {
        gridRow[col + idx] = char;
      }
    } else {
      const gridRow = grid[row + idx];
      if (gridRow) {
        gridRow[col] = char;
      }
    }
  }
};
