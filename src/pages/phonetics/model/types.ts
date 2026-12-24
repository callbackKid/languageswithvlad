export type WordHighlight = {
  before: string;
  focus: string;
  after: string;
  // Silent letters get a muted/dashed highlight instead of the accented sound highlight.
  silent?: boolean;
};

export type PhoneticsExample = {
  word: string;
  highlight: WordHighlight;
  ipa: string;
};

export type MinimalPair = {
  first: { word: string; ipa: string };
  second: { word: string; ipa: string };
};

export type ListenQuestion = {
  audioWord: string;
  options: readonly [string, string, string];
  answerIndex: 0 | 1 | 2;
  explanation: string;
};

export type OddOneOutQuestion = {
  options: readonly [string, string, string, string];
  answerIndex: 0 | 1 | 2 | 3;
  explanation: string;
};

export type ClassifyOption =
  | { kind: 'sound'; label: string }
  | { kind: 'key'; key: 'pronounced' | 'silent' };

export type ClassifyQuestion = {
  word: string;
  highlight: WordHighlight;
  options: readonly ClassifyOption[];
  answerIndex: number;
  explanation: string;
};

export type PhoneticsLesson = {
  slug: string;
  symbol: string;
  title: string;
  eyebrow: string;
  summary: string;
  modelWord: string;
  spellings: readonly string[];
  rules: readonly string[];
  examples: readonly PhoneticsExample[];
  minimalPairs: readonly MinimalPair[];
  sentences: readonly string[];
  listenExercise: readonly ListenQuestion[];
  oddOneOutExercise: readonly OddOneOutQuestion[];
  classifyExercise: readonly ClassifyQuestion[];
  classifyHintKey: 'classifySoundHint' | 'classifySilentHint';
};
