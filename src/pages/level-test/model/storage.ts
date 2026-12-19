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
  if (raw === null || typeof raw !== 'object') {
    return null;
  }
  const clean: Record<string, AnswerValue> = {};
  for (const [id, value] of Object.entries(raw as Record<string, unknown>)) {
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
  if (raw === null || typeof raw !== 'object') {
    return null;
  }
  const data = raw as Record<string, unknown>;
  if (data.kind !== kind || typeof data.completedAt !== 'number') {
    return null;
  }
  const answers = sanitizeAnswers(data.answers, validIds);
  if (!answers) {
    return null;
  }
  return { kind, completedAt: data.completedAt, answers };
};

const normalizeDraft = (raw: unknown, kind: TestKind, validIds: Set<string>): TestDraft | null => {
  if (raw === null || typeof raw !== 'object') {
    return null;
  }
  const data = raw as Record<string, unknown>;
  if (
    data.kind !== kind ||
    typeof data.index !== 'number' ||
    typeof data.startedAt !== 'number' ||
    !Array.isArray(data.items) ||
    data.items.length !== validIds.size
  ) {
    return null;
  }
  const seen = new Set<string>();
  const items: SessionItem[] = [];
  for (const entry of data.items) {
    if (entry === null || typeof entry !== 'object') {
      return null;
    }
    const candidate = entry as Record<string, unknown>;
    if (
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
  const answers = sanitizeAnswers(data.answers, validIds);
  if (!answers) {
    return null;
  }
  const boundedIndex = Math.max(0, Math.min(Math.floor(data.index), items.length - 1));
  return { kind, items, answers, index: boundedIndex, startedAt: data.startedAt };
};

export const hasStoredTest = (kind: TestKind): boolean =>
  load<unknown>(resultKey(kind)) !== null || load<unknown>(draftKey(kind)) !== null;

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
