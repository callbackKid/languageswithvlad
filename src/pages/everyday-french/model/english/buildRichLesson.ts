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
import { type DialogueEntry, buildDialogues } from './buildLesson';
import { type EnglishTopicId, englishCards } from './cards';

export type RichWordEntry = {
  word: string;
  group?: string;
  example: string;
  meaning: LessonText;
};

type RichEnglishLessonInput = {
  id: EnglishTopicId;
  intro: LessonText;
  grammarRules: readonly GrammarRuleCard[];
  contrasts: readonly ContrastPair[];
  words: readonly RichWordEntry[];
  phrases: readonly EverydayPhraseGroup[];
  dialogues: readonly DialogueEntry[];
  choiceExercise: readonly EnglishChoiceQuestion[];
  sentenceExercise: readonly SentenceBuilderQuestion[];
  spotFixExercise: readonly SpotFixQuestion[];
};

export const buildRichLesson = (input: RichEnglishLessonInput): EverydayLesson => ({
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
  ...buildDialogues(input.id, input.dialogues),
  choiceExercise: input.choiceExercise,
  sentenceExercise: input.sentenceExercise,
  spotFixExercise: input.spotFixExercise,
});
