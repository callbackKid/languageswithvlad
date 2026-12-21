import type { UiLanguage } from '@/shared/i18n';

export type EverydayTranslationLanguage = Exclude<UiLanguage, 'fr'>;

export type EverydayWord = {
  word: string;
  meaning: string;
  translations: Record<EverydayTranslationLanguage, string>;
};

export type EverydayPhraseGroup = {
  title: string;
  phrases: readonly string[];
};

export type EverydayDialogueTurn = {
  who: string;
  text: string;
};

export type EverydayDialogue = {
  title: string;
  turns: readonly EverydayDialogueTurn[];
};

export type EverydayGapTurn = {
  who: string;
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
  intro: string;
  dialoguesTitle: string;
  words: readonly EverydayWord[];
  phrases: readonly EverydayPhraseGroup[];
  dialogues: readonly EverydayDialogue[];
  gapDialogues: readonly EverydayGapDialogue[];
};

export const wordTranslation = (word: EverydayWord, translationLanguage: UiLanguage): string =>
  translationLanguage === 'fr' ? word.meaning : word.translations[translationLanguage];
