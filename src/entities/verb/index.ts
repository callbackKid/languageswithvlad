// The public API of entities/verb: everything outside the slice imports from here.
export { negate } from './lib/negation';
export { knownTenses, tensesForLevel } from './lib/tenses';
export { type VerbSort, VERB_SORTS, sortVerbs, verbGroup } from './lib/verbGroups';
export { verbIdentity, verbLanguageOf } from './model/identity';
export { type Conjugation, type Form, type VerbRef } from './model/types';
export { default as ConjugationTable } from './ui/ConjugationTable';
