import type {
  ClassifyOption,
  ClassifyQuestion,
  ListenQuestion,
  MinimalPair,
  OddOneOutQuestion,
  PhoneticsExample,
  Pronunciation,
} from './types';

export const example = (
  before: string,
  focus: string,
  after: string,
  ipa: string,
  all = false
): PhoneticsExample => ({
  word: before + focus + after,
  highlight: { before, focus, after, ...(all ? { all: true } : {}) },
  ipa,
});

export const pair = (
  first: string,
  firstIpa: string,
  second: string,
  secondIpa: string
): MinimalPair => ({
  first: { word: first, ipa: firstIpa },
  second: { word: second, ipa: secondIpa },
});

export const listen = (
  options: ListenQuestion['options'],
  answerIndex: ListenQuestion['answerIndex'],
  explanation: Pronunciation
): ListenQuestion => ({ audioWord: options[answerIndex], options, answerIndex, explanation });

export const odd = (
  options: OddOneOutQuestion['options'],
  answerIndex: OddOneOutQuestion['answerIndex'],
  explanation: Pronunciation
): OddOneOutQuestion => ({ options, answerIndex, explanation });

export const soundQuiz = <const Sounds extends readonly string[]>(...sounds: Sounds) => {
  const options: ClassifyOption[] = sounds.map((label) => ({ kind: 'sound', label }));

  return (item: PhoneticsExample, sound: Sounds[number]): ClassifyQuestion => ({
    word: item.word,
    highlight: item.highlight,
    options,
    answerIndex: sounds.indexOf(sound),
    explanation: { kind: 'sound', letters: item.highlight.focus, ipa: item.ipa, sound },
  });
};
