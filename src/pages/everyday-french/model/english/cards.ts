import { ENGLISH_PATH, ENGLISH_TOPICS } from '@/shared/config';

export type EnglishTopicId = keyof typeof ENGLISH_TOPICS;

const card = (
  id: EnglishTopicId,
  title: string,
  cardSummary: string,
  cefr: 'A0' | 'A1' = 'A0'
) => ({
  id,
  path: ENGLISH_PATH + '/' + ENGLISH_TOPICS[id],
  title,
  cardSummary,
  eyebrow: `English · ${cefr}`,
  language: 'en' as const,
});

export const englishCards = {
  beHave: card('beHave', 'Be and have in the present', 'I am Sam. She is at home. We have a ball.'),
  questions: card(
    'questions',
    'Asking questions',
    'Are you ready? Do you have a pen? Where is my bag?'
  ),
  possessives: card(
    'possessives',
    'Possessive adjectives',
    'My name, your book, his coat, her bag, its tail, our house and their bikes.'
  ),
  room: card(
    'room',
    'In, on and under',
    'Find the red ball in the room. Is it on the bed or under the chair?'
  ),
  feelings: card(
    'feelings',
    'How do you feel?',
    'Learn twelve feelings with pictures. Are you happy, tired or hungry?'
  ),
  adjectives: card(
    'adjectives',
    'Adjectives and colours',
    'Describe a big bag, a black book and a pair of grey glasses.'
  ),
  introductions: card(
    'introductions',
    'Hello and goodbye',
    'Say hello, say your name, say nice to meet you, and say goodbye.'
  ),
  countries: card(
    'countries',
    'Countries and nationalities',
    'I’m from Brazil. I’m Brazilian. Learn ten countries and nationalities.'
  ),
  classroom: card(
    'classroom',
    'In the classroom',
    'Name classroom objects and ask your teacher for help.'
  ),
  presentSimple: card(
    'presentSimple',
    'Present Simple: I work, she works',
    'Talk about habits and facts: add -s for he/she/it and use don’t or doesn’t.',
    'A1'
  ),
  dailyRoutine: card(
    'dailyRoutine',
    'Daily routine and telling time',
    'Wake up, have breakfast, go to work, and say the time with half past and quarter to.',
    'A1'
  ),
  frequencyAdverbs: card(
    'frequencyAdverbs',
    'Always, sometimes, never',
    'Put frequency adverbs before the main verb and after am, is or are.',
    'A1'
  ),
  freeTime: card(
    'freeTime',
    'Free time and hobbies',
    'Talk about weekends and hobbies with play, go and do collocations.',
    'A1'
  ),
  presentSimpleQuestions: card(
    'presentSimpleQuestions',
    'Do you…? Does she…?',
    'Ask yes/no and wh-questions in the Present Simple and give short answers.',
    'A1'
  ),
};
