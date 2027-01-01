import type {
  ConversationScenario,
  EverydayDialogue,
  EverydayLesson,
  LessonText,
  ListeningRound,
} from './types';

export const lessonText = (
  fr: string,
  en: string,
  ru: string,
  de: string,
  es: string,
  pt: string,
  it: string
): LessonText => ({ fr, en, ru, de, es, pt, it });

type Situation = { level: 'A1' | 'A2'; context: LessonText; task: LessonText };
type ListeningQuestion = {
  title: string;
  question: string;
  options: readonly [string, string, string];
  answerIndex: 0 | 1 | 2;
};

type FrenchPractice = {
  situations: readonly Situation[];
  examples: readonly string[];
  questions: readonly ListeningQuestion[];
  dictation: { title: string; index: number };
  conversation: ConversationScenario;
};

export const withFrenchPractice = (
  lesson: EverydayLesson,
  practice: FrenchPractice
): EverydayLesson => {
  const dialogues = lesson.dialogues.map(
    (dialogue, index): EverydayDialogue => ({ ...dialogue, ...practice.situations[index] })
  );
  const listeningPractice: ListeningRound[] = practice.questions.flatMap(
    ({ title, ...question }) => {
      const dialogue = dialogues.find((item) => item.title === title);

      return dialogue ? [{ kind: 'comprehension', dialogue, ...question }] : [];
    }
  );
  const turn = dialogues.find((item) => item.title === practice.dictation.title)?.turns[
    practice.dictation.index
  ];

  if (turn) {
    listeningPractice.push({ kind: 'dictation', turn });
  }

  return {
    ...lesson,
    dialogues,
    words: lesson.words.map((word, index) => ({
      ...word,
      ...(practice.examples[index] ? { example: practice.examples[index] } : {}),
    })),
    listeningPractice,
    conversationPractice: practice.conversation,
  };
};
