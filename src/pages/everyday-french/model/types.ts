import type { UiLanguage } from '@/shared/i18n';

export type EverydayTranslationLanguage = Exclude<UiLanguage, 'fr'>;

type LessonText = Record<UiLanguage, string>;

export type EverydayWord = {
  word: string;
  meaning: LessonText;
  translations: Record<EverydayTranslationLanguage, string>;
};

export type EverydayPhraseGroup = {
  title: string;
  phrases: readonly string[];
};

export type EverydayDialogueTurn = {
  who: string;
  translation: LessonText;
  text: string;
};

export type EverydayDialogue = {
  title: string;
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
  wordBank: readonly string[];
  turns: readonly EverydayGapTurn[];
};

export type EverydayLesson = {
  id: string;
  path: string;
  eyebrow: string;
  title: string;
  cardSummary: string;
  intro: LessonText;
  dialoguesTitle: string;
  words: readonly EverydayWord[];
  phrases: readonly EverydayPhraseGroup[];
  dialogues: readonly EverydayDialogue[];
  gapDialogues: readonly EverydayGapDialogue[];
};

export const wordTranslation = (word: EverydayWord, translationLanguage: UiLanguage): string =>
  translationLanguage === 'fr' ? word.meaning.fr : word.translations[translationLanguage];
