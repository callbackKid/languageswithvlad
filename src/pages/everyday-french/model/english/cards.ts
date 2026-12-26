import { ENGLISH_PATH, ENGLISH_TOPICS } from '@/shared/config';

type Topic = keyof typeof ENGLISH_TOPICS;

const card = (id: Topic, title: string, cardSummary: string) => ({
  id,
  path: ENGLISH_PATH + '/' + ENGLISH_TOPICS[id],
  title,
  cardSummary,
  eyebrow: 'English · A0',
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
    'Introduce yourself. Say your name, age and where you live.'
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
};
