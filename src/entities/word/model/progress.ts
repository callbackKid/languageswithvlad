import { useSyncExternalStore } from 'react';

import {
  type Language,
  type Tense,
  TENSES_BY_LANGUAGE,
  asLanguage,
  getSettings,
  isStudied,
  languageOfTense,
} from '@/shared/config';
import { dayKey } from '@/shared/lib/dates';
import { asObject } from '@/shared/lib/json';
import { asFields, loadChecked, trySave, watchStorage } from '@/shared/lib/storage';
import { isOneOf } from '@/shared/lib/util';

import { type Review, nextReview, readReview } from './review';
import { type Word } from './types';

// Correct answers in a row that make a word learned (and take it off the hard list).
export const LEARNED_STREAK = 3;

export type WordStat = {
  fr: string;
  ru: string;
  tr: string;
  kind: string;
  lesson: string;
  language?: Language;
  right: number;
  wrong: number;
  streak: number;
  last: number;
  // on the "Words to learn" list: starred by hand or missed in an exercise
  hard: boolean;
  review?: Review;
};
export type FormStat = {
  inf: string;
  t: string;
  p: string;
  f: string;
  negative?: boolean;
  right: number;
  wrong: number;
  last: number;
};
export type Progress = {
  words: Record<string, WordStat>;
  forms: Record<string, FormStat>;
  // answers given per local day, "2026-11-12" → 14
  days?: Record<string, number>;
};

const EMPTY: Progress = { words: {}, forms: {} };
const TENSES = Object.values(TENSES_BY_LANGUAGE).flat();

// Keep older progress intact even if a saved tense is no longer available for practice.
export const hasKnownTense = (stat: FormStat): stat is FormStat & { t: Tense } =>
  isOneOf(TENSES, stat.t);

/** Saved progress with every entry checked: a word or form with missing fields is dropped rather
    than breaking the exercises, Stats and Mistakes. */
const asProgress = (raw: unknown): Progress => {
  const data = asObject(raw);
  const words: Record<string, WordStat> = {};

  for (const [key, value] of Object.entries(asObject(data.words))) {
    const stat = asObject(value);
    const fields = asFields(stat, {
      fr: 'string',
      ru: 'string',
      right: 'number',
      wrong: 'number',
      streak: 'number',
      last: 'number',
    });

    if (!fields) {
      continue;
    }

    const review = readReview(stat.review, fields.last);
    words[key] = {
      ...(review && { review }),
      ...fields,
      tr: typeof stat.tr === 'string' ? stat.tr : '',
      kind: typeof stat.kind === 'string' ? stat.kind : 'other',
      lesson: typeof stat.lesson === 'string' ? stat.lesson : '',
      ...(stat.language !== undefined && { language: asLanguage(stat.language) }),
      hard: stat.hard === true,
    };
  }

  const forms: Record<string, FormStat> = {};

  for (const [key, value] of Object.entries(asObject(data.forms))) {
    const fields = asFields(value, {
      inf: 'string',
      t: 'string',
      p: 'string',
      f: 'string',
      right: 'number',
      wrong: 'number',
      last: 'number',
    });

    if (fields) {
      forms[key] = { ...fields, negative: asObject(value).negative === true };
    }
  }

  const days: Record<string, number> = {};

  for (const [day, count] of Object.entries(asObject(data.days))) {
    if (typeof count === 'number') {
      days[day] = count;
    }
  }

  return { words, forms, days };
};

let docId: string | null = null;
let state: Progress = EMPTY;
const subscribers = new Set<() => void>();
type ProgressUpdate = (progress: Progress) => Progress;
const pending = new Map<string, ProgressUpdate[]>();
const scheduled = new Set<string>();
let stopWatching: (() => void) | undefined;
const progressKey = (id: string) => `progress:${id}`;
const readProgress = (id: string) => loadChecked(progressKey(id), asProgress) ?? EMPTY;

const notifyProgress = () => {
  subscribers.forEach((notify) => notify());
};

const readWithPending = (id: string): Progress => {
  return (pending.get(id) ?? []).reduce((current, update) => update(current), readProgress(id));
};

// A word's key in saved progress. Saved in students' browsers: never change it.
export const wordKey = (fr: string) =>
  fr.toLowerCase().replace(/[’`ʼ]/g, "'").replace(/\s+/g, ' ').trim();
// Language-scoped word identity so identically spelled words in different languages stay distinct.
export const wordIdentity = (word: Pick<Word, 'fr' | 'language'>) =>
  `${word.language ?? 'fr'}:${wordKey(word.fr)}`;
// French keeps its legacy unprefixed key; other languages prefix with the code so identically
// spelled words (casa ES/IT, partir FR/ES/PT) never overwrite each other in saved progress.
const wordProgressKey = (word: Pick<Word, 'fr' | 'language'>) =>
  (word.language ?? 'fr') === 'fr' ? wordKey(word.fr) : wordIdentity(word);

// Reads a word's saved progress, falling back to an older unprefixed entry of the same language.
export const wordStatOf = (
  progress: Progress,
  word: Pick<Word, 'fr' | 'language'>
): WordStat | undefined => {
  const language = word.language ?? 'fr';
  const key = wordProgressKey(word);
  const direct = progress.words[key];

  if (direct && (direct.language ?? 'fr') === language) {
    return direct;
  }

  if (language === 'fr') {
    return undefined;
  }

  const legacy = progress.words[wordKey(word.fr)];

  return legacy && legacy.language === language ? legacy : undefined;
};

// A verb form's key in saved progress. Saved in students' browsers: never change it.
export const formKey = (infinitive: string, tense: string, person: string, negative = false) =>
  `${infinitive.toLowerCase()}|${tense}|${person}${negative ? '|ne' : ''}`;
export const isLearned = (stat: WordStat | undefined) => !!stat && stat.streak >= LEARNED_STREAK;

// Select the progress snapshot before the first render or when the user changes documents.
export const setProgressDoc = (id: string | null) => {
  if (id === docId) {
    return;
  }

  stopWatching?.();
  docId = id;
  state = id ? readWithPending(id) : EMPTY;
  stopWatching = id
    ? watchStorage(progressKey(id), () => {
        state = readWithPending(id);
        notifyProgress();
      })
    : undefined;
  queueMicrotask(notifyProgress);
};

const withAnswer = (progress: Progress, answeredAt: number): Progress => {
  const today = dayKey(new Date(answeredAt));
  const days = progress.days || {};

  return { ...progress, days: { ...days, [today]: (days[today] || 0) + 1 } };
};

// Today's answers and the run of days in a row with at least one answer; a run still counts until today is over.
export const dailyStats = (progress: Progress = state): { today: number; streak: number } => {
  const days = progress.days || {};
  const cursor = new Date();
  const today = days[dayKey(cursor)] || 0;

  if (!today) {
    cursor.setDate(cursor.getDate() - 1);
  }

  let streak = 0;

  while (days[dayKey(cursor)]) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }

  return { today, streak };
};

const flush = (id: string) => {
  if (!scheduled.delete(id)) {
    return;
  }

  const next = readWithPending(id);

  if (trySave(progressKey(id), next)) {
    pending.delete(id);
  }

  if (docId === id) {
    state = next;
    notifyProgress();
  }
};

const commit = (update: ProgressUpdate) => {
  const id = docId;
  // Keep feedback immediate even while another tab holds the document's write lock.
  state = update(state);

  if (!id) {
    notifyProgress();

    return;
  }

  const updates = pending.get(id);

  if (updates) {
    updates.push(update);
  } else {
    pending.set(id, [update]);
  }

  notifyProgress();

  if (scheduled.has(id)) {
    return;
  }

  scheduled.add(id);

  // Re-read inside the lock. A snapshot that was current when the answer was entered can be stale.
  if ('locks' in navigator) {
    void navigator.locks.request(progressKey(id), () => flush(id)).catch(() => flush(id));
  } else {
    // On older browsers, still read the latest snapshot before writing and listen for changes.
    flush(id);
  }
};

const baseStat = (word: Word, old?: WordStat): WordStat => {
  return {
    right: 0,
    wrong: 0,
    streak: 0,
    last: 0,
    hard: false,
    ...old,
    // keep the newest spelling, translation and lesson for the lists
    fr: word.fr,
    ru: word.ru,
    tr: word.tr,
    kind: word.kind,
    lesson: word.lesson || old?.lesson || '',
    ...(word.language && { language: word.language }),
  };
};

const withWordStat = (current: Progress, word: Word, stat: WordStat): Progress => {
  const language = word.language ?? 'fr';
  const key = wordProgressKey(word);
  const legacyKey = wordKey(word.fr);
  const nextWords = { ...current.words };
  const displaced = nextWords[key];

  if (
    key === legacyKey &&
    displaced &&
    displaced.language &&
    displaced.language !== 'fr' &&
    language === 'fr'
  ) {
    nextWords[wordIdentity(displaced)] = displaced;
  }

  nextWords[key] = stat;

  if (key !== legacyKey && nextWords[legacyKey]?.language === language) {
    delete nextWords[legacyKey];
  }

  return { ...current, words: nextWords };
};

// Counts an answer on a word; a wrong one puts the word on Words to learn.
export const recordWord = (word: Word, ok: boolean) => {
  const answeredAt = Date.now();
  commit((current) => {
    const stat = baseStat(word, wordStatOf(current, word));

    if (ok) {
      stat.right++;
      stat.streak++;

      if (stat.streak >= LEARNED_STREAK) {
        stat.hard = false;
      }
    } else {
      stat.wrong++;
      stat.streak = 0;
      stat.hard = true;
    }

    stat.review = nextReview(stat.review, ok, answeredAt);
    stat.last = answeredAt;

    return withAnswer(withWordStat(current, word, stat), answeredAt);
  });
};

export const setHard = (word: Word, hard: boolean) => {
  commit((current) => {
    const stat = baseStat(word, wordStatOf(current, word));
    stat.hard = hard;

    // starring a learned word means the student wants to review it again
    if (hard && stat.streak >= LEARNED_STREAK) {
      stat.streak = 0;
    }

    return withWordStat(current, word, stat);
  });
};

export const recordForm = (
  infinitive: string,
  tense: Tense,
  person: string,
  form: string,
  ok: boolean,
  negative = false
) => {
  const identity = formKey(infinitive, tense, person, negative);
  const answeredAt = Date.now();
  commit((current) => {
    const old = current.forms[identity];
    const stat: FormStat = {
      inf: infinitive,
      t: tense,
      p: person,
      f: form,
      negative,
      right: (old?.right ?? 0) + Number(ok),
      wrong: (old?.wrong ?? 0) + Number(!ok),
      last: answeredAt,
    };

    return withAnswer({ ...current, forms: { ...current.forms, [identity]: stat } }, answeredAt);
  });
};

// The open document's progress, for code outside React.
export const getProgress = () => state;

// outside the hook, so React subscribes once instead of on every render
const subscribe = (listener: () => void) => {
  subscribers.add(listener);

  return () => {
    subscribers.delete(listener);
  };
};

export const useProgress = (): Progress => {
  return useSyncExternalStore(subscribe, getProgress);
};

// Subscribe to one displayed value without rendering again for unrelated progress updates.
export const useProgressValue = <Value extends boolean | number>(
  select: (progress: Progress) => Value
): Value => useSyncExternalStore(subscribe, () => select(getProgress()));

// A saved word as a Word again, for exercises on Words to learn and mistakes.
export const statWord = (stat: WordStat): Word => ({
  fr: stat.fr,
  ru: stat.ru,
  tr: stat.tr,
  kind: stat.kind,
  added: false,
  lesson: stat.lesson,
  ...(stat.language && { language: stat.language }),
});

const byMisses = <T extends { wrong: number; right: number }>(first: T, second: T) =>
  second.wrong - first.wrong || first.right - second.right;

export const topMistakes = (progress: Progress = state, limit = 20) => {
  // only the languages the student learns (Settings); a verb form's tense names its language
  const settings = getSettings();

  return {
    words: Object.values(progress.words)
      .filter((stat) => stat.wrong > 0 && isStudied(stat.language, settings))
      .sort(byMisses)
      .slice(0, limit),
    forms: Object.values(progress.forms)
      .filter(hasKnownTense)
      .filter((stat) => stat.wrong > 0 && isStudied(languageOfTense(stat.t), settings))
      .sort(byMisses)
      .slice(0, limit),
  };
};
