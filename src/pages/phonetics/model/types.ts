import type { UiLanguage } from '@/shared/i18n';

export type ReadingRule = Record<UiLanguage, string> & {
  sample?: string;
  // Optional grouped sub-points rendered as a compact list below the rule lead-in.
  points?: readonly (Record<UiLanguage, string> | string)[];
};

export type Pronunciation = { ipa: string } & (
  | { kind: 'sound'; letters: string; sound: string }
  | { kind: 'odd' | 'oddLetter'; sound: string; other: string }
  | { kind: 'silent' | 'final'; letters: string }
  | { kind: 'liaison' | 'separate' | 'letter' }
  | { kind: 'liaisonSound'; letters: string; sound: string }
  | { kind: 'forbiddenLiaison'; letters: string }
  | { kind: 'elision'; full: string; short: string }
  | { kind: 'noElision'; form: string }
);

export type AlphabetLetter = {
  letter: string;
  ipa: string;
  spoken: string;
  example: string;
  vowel?: boolean;
};

export type WordHighlight = {
  before: string;
  focus: string;
  after: string;
  // Highlight every occurrence of focus in the word, not only the first match.
  all?: boolean;
  // Silent letters get a muted/dashed highlight instead of the accented sound highlight.
  silent?: boolean;
};

export type PhoneticsExample = {
  word: string;
  highlight: WordHighlight;
  ipa: string;
};

export type MinimalPair = {
  comparison?: string;
  first: { word: string; ipa: string };
  second: { word: string; ipa: string };
};

export type ListenQuestion = {
  audioWord: string;
  options: readonly [string, string, string];
  answerIndex: 0 | 1 | 2;
  explanation: Pronunciation;
};

export type OddOneOutQuestion = {
  options: readonly [string, string, string, string];
  answerIndex: 0 | 1 | 2 | 3;
  explanation: Pronunciation;
};

export type ClassifyOption =
  | { kind: 'sound'; label: string }
  | { kind: 'key'; key: 'pronounced' | 'silent' | 'noLiaison' };

export type ClassifyQuestion = {
  word: string;
  highlight: WordHighlight;
  options: readonly ClassifyOption[];
  answerIndex: number;
  explanation: Pronunciation;
};

export type PhoneticsLesson = {
  slug: string;
  symbol: string;
  title: string;
  eyebrow: string;
  summary: ReadingRule;
  modelWord: string;
  alphabet?: readonly AlphabetLetter[];
  alphabetAudio?: string;
  spellings: readonly string[];
  rules: readonly ReadingRule[];
  examples: readonly PhoneticsExample[];
  minimalPairs: readonly MinimalPair[];
  sentences: readonly string[];
  listenExercise: readonly ListenQuestion[];
  oddOneOutExercise: readonly OddOneOutQuestion[];
  classifyExercise: readonly ClassifyQuestion[];
  classifyHintKey:
    | 'classifySoundHint'
    | 'classifySilentHint'
    | 'classifyCaducHint'
    | 'classifyLiaisonHint'
    | 'classifyElisionHint'
    | 'silentHint';
};
