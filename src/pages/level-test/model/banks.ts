import { GRAMMAR_A1_BANK } from './grammarA1Bank';
import { GRAMMAR_A2_BANK } from './grammarA2Bank';
import { GRAMMAR_BANK } from './grammarBank';
import { type TestKind, type TestQuestion } from './types';
import { VOCABULARY_BANK } from './vocabularyBank';

export const bankForKind = (kind: TestKind): readonly TestQuestion[] => {
  switch (kind) {
    case 'grammar':
      return GRAMMAR_BANK;
    case 'vocabulary':
      return VOCABULARY_BANK;
    case 'grammar-a1':
      return GRAMMAR_A1_BANK;
    case 'grammar-a2':
      return GRAMMAR_A2_BANK;
  }
};
