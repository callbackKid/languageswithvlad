import type { EverydayDialogue, ListeningRound } from '../types';
import type { EnglishTopicId } from './cards';

type Question = readonly [
  scene: string,
  question: string,
  options: readonly [string, string, string],
  answerIndex: 0 | 1 | 2,
];

type ListeningPlan = {
  questions: readonly Question[];
  dictation: readonly [scene: string, turn: number, acceptedTranscriptions?: readonly string[]];
};

const PLANS: Record<EnglishTopicId, ListeningPlan> = {
  introductions: {
    questions: [
      ['First English class', 'Who says hello to Ana?', ['Sam', 'Tom', 'Mia'], 1],
      ['Leaving class', 'See you when?', ['Tomorrow', 'This morning', 'Tonight'], 0],
    ],
    dictation: ['At reception', 0],
  },
  beHave: {
    questions: [
      ['At the door', 'Where is Sam?', ['Here', 'In the car', 'At home'], 2],
      ['A pet photo', 'Whose bag is it?', ['Sam', 'Ana', 'Tom'], 1],
    ],
    dictation: ['Ready to play', 1],
  },
  countries: {
    questions: [
      [
        'First class',
        'Which two countries do you hear?',
        ['Brazil and Spain', 'Brazil and Japan', 'Japan and Canada'],
        1,
      ],
      ['A friend’s photo', 'Where is Sam from?', ['Canada', 'France', 'India'], 0],
    ],
    dictation: ['A guess', 1],
  },
  questions: {
    questions: [
      ['Before class', 'What does the student need?', ['A bag', 'A book', 'A pen'], 2],
      [
        'A lost bag',
        'What is inside the bag?',
        ['A pen and a book', 'A ball and a book', 'A coat and a pen'],
        0,
      ],
    ],
    dictation: ['Looking for Ana', 3],
  },
  possessives: {
    questions: [
      ['Bags and coats', 'Where is Sam’s coat?', ['At a desk', 'In the car', 'At home'], 1],
      ['The bikes', 'Where are the speakers’ bikes?', ['At home', 'In the car', 'Here'], 0],
    ],
    dictation: ['A family photo', 1],
  },
  classroom: {
    questions: [
      ['An extra pencil', 'What does the student ask for?', ['A ruler', 'A book', 'A pencil'], 2],
      [
        'I didn’t hear',
        'What does the teacher say to do?',
        ['Open the book', 'Close the book and listen', 'Stand up'],
        1,
      ],
    ],
    dictation: ['Teacher instructions', 0],
  },
  adjectives: {
    questions: [
      [
        'Which bag?',
        'Which bag does the customer choose?',
        ['The red bag', 'The black bag', 'The blue bag'],
        0,
      ],
      [
        'At the clothes shop',
        'Which boots are cheap?',
        ['The black boots', 'The red boots', 'The white boots'],
        2,
      ],
    ],
    dictation: ['The book for class', 1],
  },
  room: {
    questions: [
      [
        'The missing shoes',
        'Where are the shoes?',
        ['On the bed', 'Under the bed', 'Under the table'],
        1,
      ],
      [
        'Find the red ball',
        'Where is the ball in the end?',
        ['Under the chair', 'In the box', 'On the table'],
        0,
      ],
    ],
    dictation: ['A cup for a guest', 2],
  },
  feelings: {
    questions: [
      ['A hot day', 'What does the person ask for?', ['Food', 'A book', 'Water'], 2],
      ['Before the lesson', 'How does Sam feel?', ['Bored', 'Worried', 'Happy'], 1],
    ],
    dictation: ['After a long day', 0],
  },
  presentSimple: {
    questions: [
      ['Something to drink', 'Which drink will Ana get?', ['Coffee', 'Tea', 'Water'], 0],
      [
        'Dinner at home',
        'Does Sam cook on Saturdays?',
        ['Yes, he does', 'They do not say', 'No, he doesn’t'],
        2,
      ],
    ],
    dictation: ['New neighbours', 2],
  },
  dailyRoutine: {
    questions: [
      [
        'Before work',
        'What time does the speaker who has breakfast at half past seven leave home?',
        ['7:00', '8:00', '6:30'],
        1,
      ],
      ['Lunch together', 'When do they agree to have lunch?', ['2:00', '1:00', '1:30'], 0],
    ],
    dictation: ['Getting home', 2, ['Can we have dinner at 8?']],
  },
  frequencyAdverbs: {
    questions: [
      ['Coffee in the evening', 'What does the guest ask for?', ['Coffee', 'Water', 'Tea'], 2],
      [
        'Meeting a friend',
        'How often will the friends meet?',
        ['Every day', 'Once a week', 'Twice a month'],
        1,
      ],
    ],
    dictation: ['Waiting for the teacher', 3],
  },
  freeTime: {
    questions: [
      [
        'Find a shared hobby',
        'When do the speakers agree to meet?',
        ['Saturday at ten', 'Sunday at ten', 'Friday evening'],
        0,
      ],
      [
        'An evening at home',
        'What do they decide to do?',
        ['Go swimming', 'Go for a walk', 'Cook and listen to music'],
        2,
      ],
    ],
    dictation: ['Making time for hobbies', 4],
  },
  presentSimpleQuestions: {
    questions: [
      ['At the station', 'What time does the train leave?', ['10:00', '10:30', '9:30'], 1],
      [
        'Before the shop closes',
        'When does the shop open on Monday?',
        ['9:00', '10:00', '8:00'],
        0,
      ],
    ],
    dictation: ['The way to work', 3],
  },
};

export const buildListeningPractice = (
  id: EnglishTopicId,
  dialogues: readonly EverydayDialogue[]
): ListeningRound[] => {
  const plan = PLANS[id];
  const rounds: ListeningRound[] = [];

  for (const [scene, question, options, answerIndex] of plan.questions) {
    const dialogue = dialogues.find((item) => item.title === scene);

    if (dialogue) {
      rounds.push({ kind: 'comprehension', dialogue, question, options, answerIndex });
    }
  }

  const [scene, index, acceptedTranscriptions] = plan.dictation;
  const turn = dialogues.find((item) => item.title === scene)?.turns[index];

  if (turn) {
    rounds.push({
      kind: 'dictation',
      turn,
      ...(acceptedTranscriptions ? { acceptedTranscriptions } : {}),
    });
  }

  return rounds;
};
