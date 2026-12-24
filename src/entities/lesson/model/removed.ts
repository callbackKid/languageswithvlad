import { useSyncExternalStore } from 'react';

import { verbKey } from '@/entities/verb/@x/lesson';
import { wordKey } from '@/entities/word/@x/lesson';
import { asObject } from '@/shared/lib/json';
import { load, remove, save, trySave, watchStorage } from '@/shared/lib/storage';

import { type Analysis } from './types';

/* What the student took out of a lesson's lists on this device: words and verbs Claude picked up
   by mistake, or that the student doesn't want to practise. They leave the lesson's tabs and every
   exercise, and come back with Restore. Kept per document by lesson key, apart from the lesson's
   analysis, so they stay out when the teacher edits the lesson and Claude reads it again. */

const LEGACY_KEY = 'removed';
const removedKey = (id: string) => `removed:${id}`;

export type Removed = {
  // lesson key → wordKey of each word taken out
  words: Record<string, string[]>;
  // lesson key → each verb's infinitive taken out, in lower case
  verbs: Record<string, string[]>;
};
export type RemovedKind = keyof Removed;

const EMPTY: Removed = { words: {}, verbs: {} };

// Only lists of texts under each lesson are kept: anything else saved there is dropped.
const asLists = (stored: unknown): Record<string, string[]> => {
  const lists: Record<string, string[]> = {};

  if (stored !== null && typeof stored === 'object') {
    for (const [lessonKey, list] of Object.entries(stored)) {
      const texts = Array.isArray(list)
        ? list.filter((item): item is string => typeof item === 'string')
        : [];

      if (texts.length) {
        lists[lessonKey] = texts;
      }
    }
  }

  return lists;
};

const asRemoved = (raw: unknown): Removed => {
  const stored = asObject(raw);

  return { words: asLists(stored.words), verbs: asLists(stored.verbs) };
};

const hasEntries = (removed: Removed): boolean =>
  Object.keys(removed.words).length > 0 || Object.keys(removed.verbs).length > 0;

const readRemovedForDoc = (id: string): Removed => {
  const scoped = load(removedKey(id));

  if (scoped !== null) {
    return asRemoved(scoped);
  }

  // Older versions stored removed items globally under "removed"; migrate once to this document.
  const legacyRaw = load(LEGACY_KEY);

  if (legacyRaw === null) {
    return EMPTY;
  }

  const legacy = asRemoved(legacyRaw);

  if (hasEntries(legacy) && trySave(removedKey(id), legacy)) {
    remove(LEGACY_KEY);
  }

  return legacy;
};

let docId: string | null = null;
let current: Removed = EMPTY;
let stopWatching: (() => void) | undefined;
const listeners = new Set<() => void>();

const notify = () => {
  listeners.forEach((listener) => listener());
};

// Select the removed-items snapshot before the first render or when the user switches documents.
export const setRemovedDoc = (id: string | null) => {
  if (id === docId) {
    return;
  }

  stopWatching?.();
  docId = id;
  current = id ? readRemovedForDoc(id) : EMPTY;
  stopWatching = id
    ? watchStorage(removedKey(id), () => {
        current = asRemoved(load(removedKey(id)));
        notify();
      })
    : undefined;
  notify();
};

const publish = (next: Removed) => {
  current = next;

  if (docId) {
    save(removedKey(docId), next);
  }

  notify();
};

const removeFrom = (kind: RemovedKind, lessonKey: string, key: string) => {
  const list = current[kind][lessonKey] ?? [];

  if (list.includes(key)) {
    return;
  }

  publish({ ...current, [kind]: { ...current[kind], [lessonKey]: [...list, key] } });
};

export const removeWord = (lessonKey: string, fr: string) =>
  removeFrom('words', lessonKey, wordKey(fr));
export const removeVerb = (lessonKey: string, infinitive: string) =>
  removeFrom('verbs', lessonKey, verbKey(infinitive));

export const restore = (kind: RemovedKind, lessonKeys: string[]) => {
  const lists = { ...current[kind] };

  for (const lessonKey of lessonKeys) {
    delete lists[lessonKey];
  }

  publish({ ...current, [kind]: lists });
};

export const removedCount = (removed: Removed, kind: RemovedKind, lessonKeys: string[]) =>
  lessonKeys.reduce((sum, lessonKey) => sum + (removed[kind][lessonKey]?.length ?? 0), 0);

// A lesson's analysis without the words and verbs taken out of it; the same object when nothing was.
export const withoutRemoved = (
  analysis: Analysis,
  lessonKey: string,
  removed: Removed
): Analysis => {
  const words = removed.words[lessonKey] ?? [];
  const verbs = removed.verbs[lessonKey] ?? [];

  if (!words.length && !verbs.length) {
    return analysis;
  }

  return {
    ...analysis,
    words: analysis.words.filter((word) => !words.includes(wordKey(word.fr))),
    pairs: analysis.pairs.filter(
      (pair) => !words.includes(wordKey(pair.a)) && !words.includes(wordKey(pair.b))
    ),
    verbs: analysis.verbs.filter((verb) => !verbs.includes(verbKey(verb.inf))),
  };
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);

  return () => listeners.delete(listener);
};

// For code outside React (lessonWords).
export const getRemoved = () => current;
export const useRemoved = () => useSyncExternalStore(subscribe, getRemoved, getRemoved);
