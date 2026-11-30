import { type Word } from '@/entities/word';
import { load, save } from '@/shared/lib/storage';

import { type CrosswordGrid, generateCrossword } from './generator';

interface CachedCrossword {
  lessonKey: string;
  grid: CrosswordGrid;
  timestamp: number;
}

const CACHE_VERSION = 'cw1:';
const CACHE_EXPIRY_MS = 7 * 24 * 60 * 60 * 1000;

export const getCachedCrossword = (lessonKey: string, words: Word[]): CrosswordGrid => {
  if (words.length < 3) {
    return { size: 10, grid: [], words: [], clues: { across: [], down: [] } };
  }

  const cacheKey = CACHE_VERSION + lessonKey;
  const cached = load<CachedCrossword>(cacheKey);

  if (cached && cached.lessonKey === lessonKey) {
    const age = Date.now() - cached.timestamp;
    if (age < CACHE_EXPIRY_MS) {
      return cached.grid;
    }
  }

  const grid = generateCrossword(words);

  save(cacheKey, {
    lessonKey,
    grid,
    timestamp: Date.now(),
  });

  return grid;
};
