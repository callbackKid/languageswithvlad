import type { EnglishChoiceQuestion, EverydayLesson, LessonText } from '../types';
import { type EnglishTopicId, englishCards } from './cards';
import { CONVERSATION_PRACTICE } from './conversationPractice';
import { buildListeningPractice } from './listeningPractice';

export const line = (
  en: string,
  ru: string,
  fr: string,
  de: string,
  es: string,
  pt: string,
  it: string
): LessonText => ({ en, ru, fr, de, es, pt, it });

type WordEntry = {
  group?: string;
  term: LessonText;
  example: string;
  picture?: string;
};

export type DialogueEntry = {
  title: string;
  context?: LessonText;
  task?: LessonText;
  turns: readonly [LessonText, LessonText, LessonText, LessonText, ...LessonText[]];
  distractors: readonly string[];
};

// A single bracketed answer keeps the spoken, ordered and gap versions of a scene in sync.
export const splitTurn = (translation: LessonText, index: number) => {
  const marked = translation.en;
  const answers: string[] = [];
  const segments: string[] = [];
  const pattern = /\[([^\]]+)\]/g;
  let lastIndex = 0;
  let match = pattern.exec(marked);

  while (match !== null) {
    segments.push(marked.slice(lastIndex, match.index));
    const answer = match[1];

    if (answer) {
      answers.push(answer);
    }

    lastIndex = match.index + match[0].length;
    match = pattern.exec(marked);
  }

  segments.push(marked.slice(lastIndex));
  const text = marked.replace(/[[\]]/g, '');

  return {
    who: index % 2 === 0 ? 'A' : 'B',
    translation: { ...translation, en: text },
    text,
    answers,
    segments,
  };
};

const examples = {
  beHave: [
    [
      'Verb to be',
      'I am Sam.',
      'You are Ana.',
      'He is at home.',
      'She is at home.',
      'It is a cat.',
      'We are at home.',
      'They are at home.',
    ],
    [
      'Verb to have',
      'I have a cat.',
      'You have a bag.',
      'He has a ball.',
      'She has a bag.',
      'It has a ball.',
      'We have a cat.',
      'They have a ball.',
    ],
  ],
  questions: [
    [
      'Be',
      'Are you ready?',
      'Is she here?',
      'Are they from Spain?',
      'Where is the bag?',
      'Who is he?',
      'How are you?',
      'When is your class?',
      'Why is he at home?',
    ],
    [
      'Have',
      'Do you have a pet?',
      'Does he have a car?',
      'Do they have a book?',
      'What does she have?',
    ],
  ],
  possessives: [
    [
      'One person or thing',
      'I → my name',
      'you → your seat',
      'he → his coat',
      'she → her bag',
      'it → its tail',
    ],
    ['More than one person', 'we → our house', 'you → your book', 'they → their bikes'],
  ],
  room: [
    [
      'Where is it?',
      'The ball is in the box.',
      'The book is on the table.',
      'The cat is under the chair.',
      'My bag is on the bed.',
      'The cup is in the cupboard.',
      'Your shoes are under the bed.',
    ],
  ],
  feelings: [
    [
      'How do you feel?',
      'I am happy today.',
      'He is not sad.',
      'She is hungry.',
      'Are you tired?',
      'Yes, I am.',
      'No, we are not cold.',
    ],
  ],
  adjectives: [
    [
      'Opposites',
      'big and small',
      'cheap and expensive',
      'dark and light',
      'good and bad',
      'new and old',
      'short and long',
    ],
    [
      'Colours',
      'a red bag',
      'a blue pen',
      'a green book',
      'a yellow pencil',
      'a black bag',
      'grey glasses',
      'white boots',
    ],
  ],
  introductions: [
    ['Hello!', 'Hi!', 'Good morning!', 'I am Sam.', 'Nice to meet you.'],
    ['Goodbye!', 'See you!', 'See you tomorrow!', 'Good night!', 'Bye!'],
  ],
  countries: [
    [
      'Where are you from?',
      'France — French',
      'Italy — Italian',
      'Spain — Spanish',
      'Brazil — Brazilian',
      'Japan — Japanese',
    ],
    [
      'Where are they from?',
      'China — Chinese',
      'Canada — Canadian',
      'Mexico — Mexican',
      'Portugal — Portuguese',
      'India — Indian',
    ],
  ],
  classroom: [
    [
      'The teacher',
      'Stand up, please.',
      'Sit down, please.',
      'Open your book.',
      'Close your book.',
      'Listen, please.',
    ],
    [
      'The student',
      'Can you repeat that?',
      'Can you repeat that, please?',
      'How do you spell it?',
      'Where is the board?',
    ],
  ],
} as const satisfies Record<string, [string, ...string[]][]>;

type A0TopicId = keyof typeof examples;

const COLOUR_SWATCHES: Record<string, string> = {
  'a red bag': '/english/colour-red.svg',
  'a blue pen': '/english/colour-blue.svg',
  'a green book': '/english/colour-green.svg',
  'a yellow pencil': '/english/colour-yellow.svg',
  'a black bag': '/english/colour-black.svg',
  'grey glasses': '/english/colour-grey.svg',
  'white boots': '/english/colour-white.svg',
};

export const buildDialogues = (id: EnglishTopicId, entries: readonly DialogueEntry[]) => {
  const dialogues = entries.map(({ title, turns, distractors, context, task }) => {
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

  // Split the scenes so ordering and gap-fill never repeat the same dialogues.
  return {
    dialogues,
    listeningPractice: buildListeningPractice(id, dialogues),
    conversationPractice: CONVERSATION_PRACTICE[id],
    orderDialogues: dialogues.filter((_dialogue, index) => index % 2 === 0),
    gapDialogues: dialogues.filter((_dialogue, index) => index % 2 === 1),
  };
};

export const buildLesson = (
  id: A0TopicId,
  intro: LessonText,
  words: readonly WordEntry[],
  dialogues: readonly DialogueEntry[],
  choiceExercise: readonly EnglishChoiceQuestion[]
): EverydayLesson => ({
  ...englishCards[id],
  intro,
  ...buildDialogues(id, dialogues),
  choiceExercise,
  phrases: examples[id].map(([title, ...phrases]) => ({
    title,
    phrases,
    ...(id === 'adjectives' &&
      title === 'Colours' && {
        swatches: phrases.map((phrase) => COLOUR_SWATCHES[phrase] ?? ''),
      }),
  })),
  words: words.map(({ term, example, picture, group }) => ({
    word: term.en,
    meaning: term,
    translations: term,
    example,
    ...(group && { group }),
    ...(picture && { picture }),
  })),
});
