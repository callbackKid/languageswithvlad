import { type VerbLanguage, isVerbLanguage } from '@/shared/config';

import { type VerbRef } from './types';

// Normalized infinitive used for deduplication and lesson-scoped removal lists.
export const verbKey = (infinitive: string) => infinitive.trim().toLowerCase();

// The language of a verb's tables: its lesson's, or French when saved before others had any.
export const verbLanguageOf = (verb: Pick<VerbRef, 'language'>): VerbLanguage =>
  isVerbLanguage(verb.language) ? verb.language : 'fr';

// Language-scoped identity so identically spelled verbs in different languages stay distinct.
export const verbIdentity = (verb: Pick<VerbRef, 'inf' | 'language'>) =>
  `${verbLanguageOf(verb)}:${verbKey(verb.inf)}`;
