import { GRAMMAR_BANK } from './grammarBank';
import { type TestKind, type TestQuestion } from './types';
import { VOCABULARY_BANK } from './vocabularyBank';

export const bankForKind = (kind: TestKind): readonly TestQuestion[] =>
  kind === 'grammar' ? GRAMMAR_BANK : VOCABULARY_BANK;
