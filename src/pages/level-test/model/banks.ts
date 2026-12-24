import { type TestKind, type TestQuestion } from './types';

// Keep in step with each bank's length so the overview cards need not download every question bank.
export const BANK_LENGTHS: Record<TestKind, number> = {
  grammar: 45,
  vocabulary: 45,
  'grammar-a1': 90,
  'grammar-a2': 60,
  'vocabulary-a1': 64,
  'vocabulary-a2': 56,
};

const loadedBanks: Partial<Record<TestKind, readonly TestQuestion[]>> = {};

// Loads one test bank on demand and keeps it cached in memory for the session.
export const loadBank = async (kind: TestKind): Promise<readonly TestQuestion[]> => {
  const cached = loadedBanks[kind];

  if (cached) {
    return cached;
  }

  let bank: readonly TestQuestion[];

  switch (kind) {
    case 'grammar':
      bank = (await import('./grammarBank')).GRAMMAR_BANK;
      break;
    case 'vocabulary':
      bank = (await import('./vocabularyBank')).VOCABULARY_BANK;
      break;
    case 'grammar-a1':
      bank = (await import('./grammarA1Bank')).GRAMMAR_A1_BANK;
      break;
    case 'grammar-a2':
      bank = (await import('./grammarA2Bank')).GRAMMAR_A2_BANK;
      break;
    case 'vocabulary-a1':
      bank = (await import('./vocabularyA1Bank')).VOCABULARY_A1_BANK;
      break;
    case 'vocabulary-a2':
      bank = (await import('./vocabularyA2Bank')).VOCABULARY_A2_BANK;
      break;
  }

  loadedBanks[kind] = bank;

  return bank;
};
