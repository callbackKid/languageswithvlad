import type {
  ClassifyOption,
  ClassifyQuestion,
  ListenQuestion,
  MinimalPair,
  OddOneOutQuestion,
  PhoneticsExample,
} from './types';

export const example = (
  before: string,
  focus: string,
  after: string,
  ipa: string
): PhoneticsExample => ({
  word: before + focus + after,
  highlight: { before, focus, after },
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
  explanation: string
): ListenQuestion => ({ audioWord: options[answerIndex], options, answerIndex, explanation });

export const odd = (
  options: OddOneOutQuestion['options'],
  answerIndex: OddOneOutQuestion['answerIndex'],
  explanation: string
): OddOneOutQuestion => ({ options, answerIndex, explanation });

export const soundQuiz = <const Sounds extends readonly string[]>(...sounds: Sounds) => {
  const options: ClassifyOption[] = sounds.map((label) => ({ kind: 'sound', label }));

  return (item: PhoneticsExample, sound: Sounds[number]): ClassifyQuestion => ({
    word: item.word,
    highlight: item.highlight,
    options,
    answerIndex: sounds.indexOf(sound),
    explanation: `« ${item.word} » ${item.ipa} : « ${item.highlight.focus} » se prononce ${sound}.`,
  });
};
