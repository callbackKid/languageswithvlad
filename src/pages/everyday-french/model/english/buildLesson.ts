import type { EverydayLesson, LessonText } from '../types';
import { englishCards } from './cards';

export const line = (
  en: string,
  ru: string,
  fr: string,
  de: string,
  es: string,
  pt: string,
  it: string
): LessonText => ({ en, ru, fr, de, es, pt, it });

type Scene = {
  title: string;
  term: LessonText;
  example: string;
  turns: readonly [LessonText, LessonText, LessonText, LessonText, LessonText, ...LessonText[]];
  alternatives: [string, string];
  picture?: string;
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
      'Be',
      'I am Sam.',
      'You are my friend.',
      'He is a teacher.',
      'She is at home.',
      'It is cold today.',
      'We are in class.',
      'They are ten years old.',
    ],
    [
      'Have',
      'I have a cat.',
      'You have a nice bag.',
      'He has a blue bike.',
      'She has two brothers.',
      'It has a long tail.',
      'We have a big house.',
      'They have red pencils.',
    ],
  ],
  questions: [
    [
      'Be',
      'Are you ready?',
      'Is she at school?',
      'Are they from Spain?',
      'Where is my bag?',
      'Who is that boy?',
      'How old is your sister?',
    ],
    [
      'Have',
      'Do you have a pet?',
      'Does he have a car?',
      'Do they have tickets?',
      'What does she have in her bag?',
      'When do we have English class?',
      'Why do you have two coats?',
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
    ['More than one person', 'we → our house', 'you → your books', 'they → their bikes'],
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
      'I’m happy today.',
      'He isn’t sad.',
      'She is hungry.',
      'Are you tired?',
      'Yes, I am.',
      'No, we aren’t cold.',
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
    [
      'Hello!',
      'Good morning!',
      'Good afternoon!',
      'Good evening!',
      'Hi! I’m Sam.',
      'Nice to meet you.',
    ],
    ['Goodbye!', 'See you soon!', 'See you tomorrow!', 'Good night!', 'Bye!'],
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
      'What nationality are you?',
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
      'Look at the board.',
    ],
    [
      'The student',
      'I don’t understand.',
      'Can you help me?',
      'Can you repeat that, please?',
      'How do you spell it?',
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

export const buildLesson = (id: A0TopicId, intro: LessonText, scenes: Scene[]): EverydayLesson => {
  const dialogues = scenes.map(({ title, turns, alternatives, picture, term }) => {
    const lines = turns.map(splitTurn);
    const answers = lines.flatMap((turn) => turn.answers);

    if (answers.length !== 1) {
      throw new Error('Expected one gap in ' + title);
    }

    return {
      title,
      turns: lines,
      wordBank: [...answers, ...alternatives],
      ...(picture && { picture, pictureLabel: term }),
    };
  });

  return {
    ...englishCards[id],
    intro,
    dialogues,
    gapDialogues: dialogues,
    phrases: examples[id].map(([title, ...phrases]) => ({
      title,
      phrases,
      ...(id === 'adjectives' &&
        title === 'Colours' && {
          swatches: phrases.map((phrase) => COLOUR_SWATCHES[phrase] ?? ''),
        }),
    })),
    words: scenes.map(({ term, example, picture }) => ({
      word: term.en,
      meaning: term,
      translations: term,
      example,
      ...(picture && { picture }),
    })),
  };
};
