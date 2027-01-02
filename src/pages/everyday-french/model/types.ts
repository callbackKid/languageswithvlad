import type { UiLanguage } from '@/shared/i18n';

export type EverydayTranslationLanguage = Exclude<UiLanguage, 'fr'>;

export type LessonText = Record<UiLanguage, string>;

export type EverydayWord = {
  word: string;
  group?: string;
  picture?: string;
  example?: string;
  meaning: LessonText;
  translations: Record<EverydayTranslationLanguage, string>;
};

export type EverydayPhraseGroup = {
  title: string;
  phrases: readonly string[];
  swatches?: readonly string[];
};

export type EverydayDialogueTurn = {
  who: string;
  translation: LessonText;
  text: string;
};

export type EverydayDialogue = {
  title: string;
  level?: 'A1' | 'A2';
  context?: LessonText;
  task?: LessonText;
  turns: readonly EverydayDialogueTurn[];
};

export type EverydayGapTurn = {
  who: string;
  translation: LessonText;
  // Text split around blanks: segments.length === answers.length + 1.
  segments: readonly string[];
  answers: readonly string[];
};

export type EverydayGapDialogue = {
  title: string;
  context?: LessonText;
  picture?: string;
  pictureLabel?: LessonText;
  wordBank: readonly string[];
  turns: readonly EverydayGapTurn[];
};

export type GrammarRuleExample = {
  sentence: string;
  translation: LessonText;
};

export type GrammarRuleCard = {
  title: string;
  pattern?: string;
  explanation: LessonText;
  examples: readonly GrammarRuleExample[];
};

export type ContrastPair = {
  first: string;
  second: string;
  // Marks a common learner mistake so only natural English forms get speech playback.
  wrong?: 'first' | 'second';
  note: LessonText;
};

export type EnglishChoiceQuestion = {
  prompt: string;
  options: readonly [string, string, string];
  answerIndex: 0 | 1 | 2;
  completed: string;
  explanation: LessonText;
};

export type SentenceBuilderQuestion = {
  translation: LessonText;
  tokens: readonly string[];
  sentence: string;
  acceptedSentences?: readonly string[];
  explanation: LessonText;
};

export type SpotFixQuestion = {
  mistake: string;
  options: readonly [string, string, string];
  answerIndex: 0 | 1 | 2;
  explanation: LessonText;
};

export type ListeningRound =
  | {
      kind: 'comprehension';
      dialogue: EverydayDialogue;
      question: string;
      options: readonly [string, string, string];
      answerIndex: 0 | 1 | 2;
    }
  | { kind: 'dictation'; turn: EverydayDialogueTurn; acceptedTranscriptions?: readonly string[] };

export type ConversationReply =
  | { text: string; kind: 'continue'; next: ConversationNode }
  | { text: string; kind: 'finish' | 'retry'; response: string };

export type ConversationNode = {
  prompt: string;
  replies: readonly ConversationReply[];
};

export type ConversationScenario = {
  goal: LessonText;
  start: ConversationNode;
};

export type EverydayLesson = {
  language?: 'fr' | 'en';
  id: string;
  path: string;
  eyebrow: string;
  title: string;
  cardSummary: string;
  intro: LessonText;
  dialoguesTitle?: string;
  grammarRules?: readonly GrammarRuleCard[];
  contrasts?: readonly ContrastPair[];
  words: readonly EverydayWord[];
  phrases: readonly EverydayPhraseGroup[];
  dialogues: readonly EverydayDialogue[];
  orderDialogues?: readonly EverydayDialogue[];
  gapDialogues: readonly EverydayGapDialogue[];
  choiceExercise?: readonly EnglishChoiceQuestion[];
  sentenceExercise?: readonly SentenceBuilderQuestion[];
  spotFixExercise?: readonly SpotFixQuestion[];
  listeningPractice?: readonly ListeningRound[];
  conversationPractice?: ConversationScenario;
};

export const wordTranslation = (word: EverydayWord, translationLanguage: UiLanguage): string =>
  translationLanguage === 'fr' ? word.meaning.fr : word.translations[translationLanguage];
