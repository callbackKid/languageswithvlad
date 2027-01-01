import type {
  ContrastPair,
  EnglishChoiceQuestion,
  EverydayLesson,
  EverydayPhraseGroup,
  GrammarRuleCard,
  LessonText,
  SentenceBuilderQuestion,
  SpotFixQuestion,
} from '../types';
import { splitTurn } from './buildLesson';
import { type EnglishTopicId, englishCards } from './cards';

export type RichWordEntry = {
  word: string;
  group?: string;
  example: string;
  meaning: LessonText;
};

export type RichDialogueEntry = {
  title: string;
  context?: LessonText;
  task?: LessonText;
  turns: readonly [LessonText, LessonText, LessonText, LessonText, ...LessonText[]];
  distractors: readonly string[];
};

type RichEnglishLessonInput = {
  id: EnglishTopicId;
  intro: LessonText;
  grammarRules: readonly GrammarRuleCard[];
  contrasts: readonly ContrastPair[];
  words: readonly RichWordEntry[];
  phrases: readonly EverydayPhraseGroup[];
  dialogues: readonly RichDialogueEntry[];
  choiceExercise: readonly EnglishChoiceQuestion[];
  sentenceExercise: readonly SentenceBuilderQuestion[];
  spotFixExercise: readonly SpotFixQuestion[];
};

export const buildRichLesson = (input: RichEnglishLessonInput): EverydayLesson => {
  const dialogues = input.dialogues.map(({ title, turns, distractors, context, task }) => {
    const lines = turns.map(splitTurn);
    const answers = lines.flatMap((turn) => turn.answers);

    if (answers.length === 0) {
      throw new Error('Expected at least one gap in ' + title);
    }

    return {
      title,
      ...(context ? { context } : {}),
      ...(task ? { task } : {}),
      turns: lines,
      wordBank: [...answers, ...distractors],
    };
  });

  const orderDialogues = dialogues.filter((_dialogue, index) => index % 2 === 0);
  const gapDialogues = dialogues.filter((_dialogue, index) => index % 2 === 1);

  return {
    ...englishCards[input.id],
    intro: input.intro,
    grammarRules: input.grammarRules,
    contrasts: input.contrasts,
    words: input.words.map(({ word, group, example, meaning }) => ({
      word,
      ...(group ? { group } : {}),
      example,
      meaning,
      translations: {
        en: meaning.en,
        ru: meaning.ru,
        de: meaning.de,
        es: meaning.es,
        pt: meaning.pt,
        it: meaning.it,
      },
    })),
    phrases: input.phrases,
    dialogues,
    orderDialogues,
    gapDialogues,
    choiceExercise: input.choiceExercise,
    sentenceExercise: input.sentenceExercise,
    spotFixExercise: input.spotFixExercise,
  };
};
