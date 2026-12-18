export type EverydayWord = {
  word: string;
  meaning: string;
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
};
