import { isObject } from '@/shared/lib/json';
import { load, loadChecked, remove, trySave } from '@/shared/lib/storage';

import {
  type AnswerValue,
  type OptionIndex,
  type SavedTestResult,
  type SessionItem,
  type TestDraft,
  type TestKind,
  type TestQuestion,
} from './types';

const resultKey = (kind: TestKind) => `level-test:v1:result:${kind}`;
const draftKey = (kind: TestKind) => `level-test:v1:draft:${kind}`;

const isOptionIndex = (value: unknown): value is OptionIndex =>
  value === 0 || value === 1 || value === 2 || value === 3;

const sanitizeAnswers = (
  raw: unknown,
  validIds: Set<string>
): Record<string, AnswerValue> | null => {
  if (!isObject(raw)) {
    return null;
  }

  const clean: Record<string, AnswerValue> = {};

  for (const [id, value] of Object.entries(raw)) {
    if (!validIds.has(id)) {
      continue;
    }

    if (value === null || isOptionIndex(value)) {
      clean[id] = value;
    }
  }

  return clean;
};

const normalizeResult = (
  raw: unknown,
  kind: TestKind,
  validIds: Set<string>
): SavedTestResult | null => {
  if (!isObject(raw) || raw.kind !== kind || typeof raw.completedAt !== 'number') {
    return null;
  }

  const answers = sanitizeAnswers(raw.answers, validIds);

  if (!answers) {
    return null;
  }

  return { kind, completedAt: raw.completedAt, answers };
};

const normalizeDraft = (raw: unknown, kind: TestKind, validIds: Set<string>): TestDraft | null => {
  if (
    !isObject(raw) ||
    raw.kind !== kind ||
    typeof raw.index !== 'number' ||
    typeof raw.startedAt !== 'number' ||
    !Array.isArray(raw.items) ||
    raw.items.length !== validIds.size
  ) {
    return null;
  }

  const seen = new Set<string>();
  const items: SessionItem[] = [];

  for (const candidate of raw.items) {
    if (
      !isObject(candidate) ||
      typeof candidate.questionId !== 'string' ||
      !validIds.has(candidate.questionId) ||
      seen.has(candidate.questionId) ||
      !Array.isArray(candidate.optionOrder) ||
      candidate.optionOrder.length !== 4
    ) {
      return null;
    }

    const order = candidate.optionOrder;

    if (
      !isOptionIndex(order[0]) ||
      !isOptionIndex(order[1]) ||
      !isOptionIndex(order[2]) ||
      !isOptionIndex(order[3]) ||
      new Set(order).size !== 4
    ) {
      return null;
    }

    seen.add(candidate.questionId);
    items.push({
      questionId: candidate.questionId,
      optionOrder: [order[0], order[1], order[2], order[3]],
    });
  }

  const answers = sanitizeAnswers(raw.answers, validIds);

  if (!answers) {
    return null;
  }

  const boundedIndex = Math.max(0, Math.min(Math.floor(raw.index), items.length - 1));

  return { kind, items, answers, index: boundedIndex, startedAt: raw.startedAt };
};

export const hasStoredTest = (kind: TestKind): boolean =>
  load(resultKey(kind)) !== null || load(draftKey(kind)) !== null;

export const loadTestResult = (
  kind: TestKind,
  bank: readonly TestQuestion[]
): SavedTestResult | null => {
  const validIds = new Set(bank.map((question) => question.id));

  return loadChecked(resultKey(kind), (raw) => normalizeResult(raw, kind, validIds));
};

export const saveTestResult = (result: SavedTestResult): boolean =>
  trySave(resultKey(result.kind), result);

export const loadTestDraft = (kind: TestKind, bank: readonly TestQuestion[]): TestDraft | null => {
  const validIds = new Set(bank.map((question) => question.id));

  return loadChecked(draftKey(kind), (raw) => normalizeDraft(raw, kind, validIds));
};

export const saveTestDraft = (draft: TestDraft): boolean => trySave(draftKey(draft.kind), draft);

export const clearTestDraft = (kind: TestKind): void => remove(draftKey(kind));
