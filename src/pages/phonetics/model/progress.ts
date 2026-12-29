import { useSyncExternalStore } from 'react';

import { dayKey } from '@/shared/lib/dates';
import { isObject } from '@/shared/lib/json';
import { loadChecked, save, watchStorage } from '@/shared/lib/storage';

const PROGRESS_KEY = 'phonetics-progress';

// Minimum percentage score required to count a phonetics exercise as passed.
const PASSING_SCORE_PERCENT = 80;

// Passing two distinct exercises masters a lesson (also achievable when browser voices are absent).
export const MASTERY_EXERCISES = 2;

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export type LessonProgress = {
  completedExercises: readonly string[];
  bestScore?: number;
  masteredAt?: string;
};

export type PhoneticsProgress = {
  version: 1;
  lessons: Readonly<Record<string, LessonProgress>>;
};

const EMPTY_PROGRESS: PhoneticsProgress = {
  version: 1,
  lessons: {},
};

const asLessonProgress = (raw: unknown): LessonProgress | null => {
  if (!isObject(raw)) {
    return null;
  }

  const completed = Array.isArray(raw.completedExercises)
    ? Array.from(
        new Set(
          raw.completedExercises.filter(
            (item): item is string => typeof item === 'string' && item.length > 0
          )
        )
      )
    : [];

  const bestScore =
    typeof raw.bestScore === 'number' &&
    Number.isFinite(raw.bestScore) &&
    raw.bestScore >= 0 &&
    raw.bestScore <= 100
      ? Math.round(raw.bestScore)
      : undefined;

  const masteredAt =
    typeof raw.masteredAt === 'string' && DATE_PATTERN.test(raw.masteredAt)
      ? raw.masteredAt
      : undefined;

  if (completed.length === 0 && bestScore === undefined && masteredAt === undefined) {
    return null;
  }

  return {
    completedExercises: completed,
    ...(bestScore !== undefined ? { bestScore } : {}),
    ...(masteredAt !== undefined ? { masteredAt } : {}),
  };
};

const asPhoneticsProgress = (raw: unknown): PhoneticsProgress | null => {
  if (!isObject(raw) || raw.version !== 1 || !isObject(raw.lessons)) {
    return null;
  }

  const lessons: Record<string, LessonProgress> = {};

  for (const [slug, value] of Object.entries(raw.lessons)) {
    const entry = asLessonProgress(value);

    if (slug && entry) {
      lessons[slug] = entry;
    }
  }

  return { version: 1, lessons };
};

const readProgress = (): PhoneticsProgress =>
  loadChecked(PROGRESS_KEY, asPhoneticsProgress) ?? EMPTY_PROGRESS;

let current = readProgress();
const listeners = new Set<() => void>();
let stopWatching: (() => void) | null = null;

const notify = () => {
  for (const listener of listeners) {
    listener();
  }
};

const subscribe = (listener: () => void) => {
  if (listeners.size === 0) {
    stopWatching = watchStorage(PROGRESS_KEY, () => {
      current = readProgress();
      notify();
    });
  }

  listeners.add(listener);

  return () => {
    listeners.delete(listener);

    if (listeners.size === 0 && stopWatching) {
      stopWatching();
      stopWatching = null;
    }
  };
};

const getSnapshot = (): PhoneticsProgress => current;

export const usePhoneticsProgress = (): PhoneticsProgress =>
  useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

export const recordExerciseResult = (
  slug: string,
  exerciseId: string,
  score: number,
  total: number
): { masteredNow: boolean; passed: boolean; percent: number } => {
  const percent = total > 0 ? Math.round((score / total) * 100) : 0;
  const passed = percent >= PASSING_SCORE_PERCENT;
  const previous = current.lessons[slug];
  const previousCompleted = previous?.completedExercises ?? [];
  const completedExercises =
    passed && !previousCompleted.includes(exerciseId)
      ? [...previousCompleted, exerciseId]
      : previousCompleted;

  const bestScore = Math.max(previous?.bestScore ?? 0, percent);
  const wasMastered = Boolean(previous?.masteredAt);
  const masteredNow = !wasMastered && completedExercises.length >= MASTERY_EXERCISES;
  const masteredAt = masteredNow ? dayKey(new Date()) : previous?.masteredAt;

  const updated: LessonProgress = {
    completedExercises,
    bestScore,
    ...(masteredAt ? { masteredAt } : {}),
  };

  current = {
    version: 1,
    lessons: {
      ...current.lessons,
      [slug]: updated,
    },
  };

  save(PROGRESS_KEY, current);
  notify();

  return { masteredNow, passed, percent };
};

export const isLessonMastered = (progress: PhoneticsProgress, slug: string): boolean =>
  Boolean(progress.lessons[slug]?.masteredAt);

export const passedExerciseCount = (progress: PhoneticsProgress, slug: string): number =>
  progress.lessons[slug]?.completedExercises.length ?? 0;

export const hasPassedExercise = (
  progress: PhoneticsProgress,
  slug: string,
  exerciseId: string
): boolean => progress.lessons[slug]?.completedExercises.includes(exerciseId) ?? false;
