import { buildLesson, line } from './buildLesson';

// Lesson 1 strict vocabulary (17 simple English words + 4 short names Sam, Ana, Tom, Mia):
// hello, hi, good, morning, night, goodbye, bye, see, you, tomorrow, nice, to, meet, too, i, am, and.
export default buildLesson(
  'introductions',
  line(
    'Start with simple English words: say hello, introduce yourself, say nice to meet you, and say goodbye.',
    'Начните с простых английских слов: поздоровайтесь, представьтесь, скажите «Приятно познакомиться» и попрощайтесь.',
    'Commencez avec des mots simples en anglais : saluez, présentez-vous, dites « Enchanté » et « Au revoir ».',
    'Starte mit einfachen englischen Wörtern: Begrüße andere, stelle dich vor, sage „Freut mich“ und verabschiede dich.',
    'Empieza con palabras sencillas en inglés: saluda, preséntate, di «Mucho gusto» y despídete.',
    'Comece com palavras simples em inglês: cumprimente, apresente-se, diga «Muito prazer» e despeça-se.',
    'Inizia con parole semplici in inglese: saluta, presentati, di’ «Piacere» e «Arrivederci».'
  ),
  [
    {
      title: 'Hello!',
      group: 'Hello',
      term: line('Hello!', 'Здравствуйте!', 'Bonjour !', 'Hallo!', '¡Hola!', 'Olá!', 'Ciao!'),
      example: 'Hello! I am Sam.',
      turns: [
        line(
          '[Hello]! I am Sam.',
          'Привет! Я Сэм.',
          'Bonjour ! Je suis Sam.',
          'Hallo! Ich bin Sam.',
          '¡Hola! Soy Sam.',
          'Olá! Eu sou o Sam.',
          'Ciao! Sono Sam.'
        ),
        line(
          'Hello, Sam! I am Ana.',
          'Привет, Сэм! Я Ана.',
          'Bonjour, Sam ! Je suis Ana.',
          'Hallo, Sam! Ich bin Ana.',
          '¡Hola, Sam! Soy Ana.',
          'Olá, Sam! Eu sou a Ana.',
          'Ciao, Sam! Sono Ana.'
        ),
        line(
          'Nice to meet you, Ana!',
          'Приятно познакомиться, Ана!',
          'Ravi de te rencontrer, Ana !',
          'Freut mich, Ana!',
          '¡Mucho gusto, Ana!',
          'Muito prazer, Ana!',
          'Piacere, Ana!'
        ),
        line(
          'Nice to meet you, too, Sam!',
          'Мне тоже приятно познакомиться, Сэм!',
          'Ravie moi aussi, Sam !',
          'Freut mich auch, Sam!',
          '¡Igualmente, Sam!',
          'Igualmente, Sam!',
          'Piacere mio, Sam!'
        ),
      ],
      alternatives: ['Goodbye', 'Night'],
    },
    {
      title: 'Hi!',
      group: 'Hello',
      term: line(
        'Hi!',
        'Привет!',
        'Salut !',
        'Hi!',
        '¡Hola! (informal)',
        'Olá! (informal)',
        'Ciao! (informale)'
      ),
      example: 'Hi! I am Tom.',
      turns: [
        line(
          '[Hi]! I am Tom.',
          'Привет! Я Том.',
          'Salut ! Je suis Tom.',
          'Hi! Ich bin Tom.',
          '¡Hola! Soy Tom.',
          'Olá! Eu sou o Tom.',
          'Ciao! Sono Tom.'
        ),
        line(
          'Hi, Tom! I am Mia.',
          'Привет, Том! Я Мия.',
          'Salut, Tom ! Je suis Mia.',
          'Hi, Tom! Ich bin Mia.',
          '¡Hola, Tom! Soy Mia.',
          'Olá, Tom! Eu sou a Mia.',
          'Ciao, Tom! Sono Mia.'
        ),
        line(
          'Nice to meet you, Mia!',
          'Приятно познакомиться, Мия!',
          'Ravi de te rencontrer, Mia !',
          'Freut mich, Mia!',
          '¡Mucho gusto, Mia!',
          'Muito prazer, Mia!',
          'Piacere, Mia!'
        ),
        line(
          'Nice to meet you, too, Tom!',
          'Мне тоже приятно познакомиться, Том!',
          'Ravie moi aussi, Tom !',
          'Freut mich auch, Tom!',
          '¡Igualmente, Tom!',
          'Igualmente, Tom!',
          'Piacere mio, Tom!'
        ),
      ],
      alternatives: ['Bye', 'Good'],
    },
    {
      title: 'Good morning!',
      group: 'Hello',
      term: line(
        'Good morning!',
        'Доброе утро!',
        'Bonjour ! (matin)',
        'Guten Morgen!',
        '¡Buenos días!',
        'Bom dia!',
        'Buongiorno!'
      ),
      example: 'Good morning! I am Ana.',
      turns: [
        line(
          'Good [morning]! I am Ana.',
          'Доброе утро! Я Ана.',
          'Bonjour ! Je suis Ana.',
          'Guten Morgen! Ich bin Ana.',
          '¡Buenos días! Soy Ana.',
          'Bom dia! Eu sou a Ana.',
          'Buongiorno! Sono Ana.'
        ),
        line(
          'Good morning, Ana! I am Tom.',
          'Доброе утро, Ана! Я Том.',
          'Bonjour, Ana ! Je suis Tom.',
          'Guten Morgen, Ana! Ich bin Tom.',
          '¡Buenos días, Ana! Soy Tom.',
          'Bom dia, Ana! Eu sou o Tom.',
          'Buongiorno, Ana! Sono Tom.'
        ),
        line(
          'Nice to meet you, Tom!',
          'Приятно познакомиться, Том!',
          'Ravie de te rencontrer, Tom !',
          'Freut mich, Tom!',
          '¡Mucho gusto, Tom!',
          'Muito prazer, Tom!',
          'Piacere, Tom!'
        ),
        line(
          'Nice to meet you, too, Ana!',
          'Мне тоже приятно познакомиться, Ана!',
          'Ravi moi aussi, Ana !',
          'Freut mich auch, Ana!',
          '¡Igualmente, Ana!',
          'Igualmente, Ana!',
          'Piacere mio, Ana!'
        ),
      ],
      alternatives: ['night', 'bye'],
    },
    {
      title: 'I am…',
      group: 'Hello',
      term: line('I am…', 'Я…', 'Je suis…', 'Ich bin…', 'Soy…', 'Eu sou…', 'Sono…'),
      example: 'I am Sam.',
      turns: [
        line(
          'Good morning! I [am] Sam, and you?',
          'Доброе утро! Я Сэм, а ты?',
          'Bonjour ! Je suis Sam, et toi ?',
          'Guten Morgen! Ich bin Sam, und du?',
          '¡Buenos días! Soy Sam, ¿y tú?',
          'Bom dia! Eu sou o Sam, e tu?',
          'Buongiorno! Sono Sam, e tu?'
        ),
        line(
          'Good morning, Sam! I am Mia.',
          'Доброе утро, Сэм! Я Мия.',
          'Bonjour, Sam ! Je suis Mia.',
          'Guten Morgen, Sam! Ich bin Mia.',
          '¡Buenos días, Sam! Soy Mia.',
          'Bom dia, Sam! Eu sou a Mia.',
          'Buongiorno, Sam! Sono Mia.'
        ),
        line(
          'Nice to meet you, Mia!',
          'Приятно познакомиться, Мия!',
          'Ravi de te rencontrer, Mia !',
          'Freut mich, Mia!',
          '¡Mucho gusto, Mia!',
          'Muito prazer, Mia!',
          'Piacere, Mia!'
        ),
        line(
          'Nice to meet you, too!',
          'Мне тоже приятно познакомиться!',
          'Ravie moi aussi !',
          'Freut mich auch!',
          '¡Igualmente!',
          'Igualmente!',
          'Piacere mio!'
        ),
      ],
      alternatives: ['see', 'meet'],
    },
    {
      title: 'Nice to meet you.',
      group: 'Hello',
      term: line(
        'Nice to meet you.',
        'Приятно познакомиться.',
        'Enchanté.',
        'Freut mich.',
        'Mucho gusto.',
        'Muito prazer.',
        'Piacere.'
      ),
      example: 'Nice to meet you, Sam!',
      turns: [
        line(
          'Hi! I am Mia, and you?',
          'Привет! Я Мия, а ты?',
          'Salut ! Je suis Mia, et toi ?',
          'Hi! Ich bin Mia, und du?',
          '¡Hola! Soy Mia, ¿y tú?',
          'Olá! Eu sou a Mia, e tu?',
          'Ciao! Sono Mia, e tu?'
        ),
        line(
          'Hi, Mia! I am Sam.',
          'Привет, Мия! Я Сэм.',
          'Salut, Mia ! Je suis Sam.',
          'Hi, Mia! Ich bin Sam.',
          '¡Hola, Mia! Soy Sam.',
          'Olá, Mia! Eu sou o Sam.',
          'Ciao, Mia! Sono Sam.'
        ),
        line(
          '[Nice] to meet you, Sam!',
          'Приятно познакомиться, Сэм!',
          'Ravie de te rencontrer, Sam !',
          'Freut mich, Sam!',
          '¡Mucho gusto, Sam!',
          'Muito prazer, Sam!',
          'Piacere, Sam!'
        ),
        line(
          'Nice to meet you, too! See you tomorrow!',
          'Мне тоже приятно познакомиться! Увидимся завтра!',
          'Ravi moi aussi ! À demain !',
          'Freut mich auch! Bis morgen!',
          '¡Igualmente! ¡Hasta mañana!',
          'Igualmente! Até amanhã!',
          'Piacere mio! A domani!'
        ),
      ],
      alternatives: ['Good', 'Bye'],
    },
    {
      title: 'See you!',
      group: 'Goodbye',
      term: line(
        'See you!',
        'Увидимся!',
        'À plus !',
        'Bis dann!',
        '¡Nos vemos!',
        'Até logo!',
        'Ci vediamo!'
      ),
      example: 'See you, Ana!',
      turns: [
        line(
          'Hi, Ana! Nice to see you!',
          'Привет, Ана! Рад тебя видеть!',
          'Salut, Ana ! Content de te voir !',
          'Hi, Ana! Schön, dich zu sehen!',
          '¡Hola, Ana! ¡Qué alegría verte!',
          'Olá, Ana! Que bom ver-te!',
          'Ciao, Ana! Che piacere vederti!'
        ),
        line(
          'Hello, Sam! Nice to see you, too!',
          'Привет, Сэм! Я тоже рада тебя видеть!',
          'Bonjour, Sam ! Moi aussi, contente de te voir !',
          'Hallo, Sam! Freut mich auch, dich zu sehen!',
          '¡Hola, Sam! ¡Igualmente!',
          'Olá, Sam! Igualmente!',
          'Ciao, Sam! Anche per me!'
        ),
        line(
          'Goodbye, Ana! [See] you!',
          'До свидания, Ана! Увидимся!',
          'Au revoir, Ana ! À plus !',
          'Auf Wiedersehen, Ana! Bis dann!',
          '¡Adiós, Ana! ¡Nos vemos!',
          'Adeus, Ana! Até logo!',
          'Arrivederci, Ana! Ci vediamo!'
        ),
        line(
          'See you, Sam! Bye!',
          'Увидимся, Сэм! Пока!',
          'À plus, Sam ! Salut !',
          'Bis dann, Sam! Tschüss!',
          '¡Nos vemos, Sam! ¡Chao!',
          'Até logo, Sam! Tchau!',
          'Ci vediamo, Sam! Ciao!'
        ),
      ],
      alternatives: ['Meet', 'Good'],
    },
    {
      title: 'See you tomorrow!',
      group: 'Goodbye',
      term: line(
        'See you tomorrow!',
        'Увидимся завтра!',
        'À demain !',
        'Bis morgen!',
        '¡Hasta mañana!',
        'Até amanhã!',
        'A domani!'
      ),
      example: 'See you tomorrow, Tom!',
      turns: [
        line(
          'Hello, Tom! Nice to see you!',
          'Привет, Том! Рада тебя видеть!',
          'Bonjour, Tom ! Contente de te voir !',
          'Hallo, Tom! Schön, dich zu sehen!',
          '¡Hola, Tom! ¡Qué alegría verte!',
          'Olá, Tom! Que bom ver-te!',
          'Ciao, Tom! Che piacere vederti!'
        ),
        line(
          'Hi, Ana! Nice to see you, too!',
          'Привет, Ана! Я тоже рад тебя видеть!',
          'Salut, Ana ! Moi aussi, content de te voir !',
          'Hi, Ana! Freut mich auch, dich zu sehen!',
          '¡Hola, Ana! ¡Igualmente!',
          'Olá, Ana! Igualmente!',
          'Ciao, Ana! Anche per me!'
        ),
        line(
          'Goodbye, Tom! See you [tomorrow]!',
          'До свидания, Том! Увидимся завтра!',
          'Au revoir, Tom ! À demain !',
          'Auf Wiedersehen, Tom! Bis morgen!',
          '¡Adiós, Tom! ¡Hasta mañana!',
          'Adeus, Tom! Até amanhã!',
          'Arrivederci, Tom! A domani!'
        ),
        line(
          'See you tomorrow, Ana! Bye!',
          'Увидимся завтра, Ана! Пока!',
          'À demain, Ana ! Salut !',
          'Bis morgen, Ana! Tschüss!',
          '¡Hasta mañana, Ana! ¡Chao!',
          'Até amanhã, Ana! Tchau!',
          'A domani, Ana! Ciao!'
        ),
      ],
      alternatives: ['morning', 'night'],
    },
    {
      title: 'Good night!',
      group: 'Goodbye',
      term: line(
        'Good night!',
        'Спокойной ночи!',
        'Bonne nuit !',
        'Gute Nacht!',
        '¡Buenas noches!',
        'Boa noite!',
        'Buonanotte!'
      ),
      example: 'Good night, Tom!',
      turns: [
        line(
          'Good [night], Tom!',
          'Спокойной ночи, Том!',
          'Bonne nuit, Tom !',
          'Gute Nacht, Tom!',
          '¡Buenas noches, Tom!',
          'Boa noite, Tom!',
          'Buonanotte, Tom!'
        ),
        line(
          'Good night, Mia!',
          'Спокойной ночи, Мия!',
          'Bonne nuit, Mia !',
          'Gute Nacht, Mia!',
          '¡Buenas noches, Mia!',
          'Boa noite, Mia!',
          'Buonanotte, Mia!'
        ),
        line(
          'See you tomorrow!',
          'Увидимся завтра!',
          'À demain !',
          'Bis morgen!',
          '¡Hasta mañana!',
          'Até amanhã!',
          'A domani!'
        ),
        line(
          'See you tomorrow, Mia! Bye!',
          'Увидимся завтра, Мия! Пока!',
          'À demain, Mia ! Salut !',
          'Bis morgen, Mia! Tschüss!',
          '¡Hasta mañana, Mia! ¡Chao!',
          'Até amanhã, Mia! Tchau!',
          'A domani, Mia! Ciao!'
        ),
      ],
      alternatives: ['morning', 'hello'],
    },
    {
      title: 'Goodbye!',
      group: 'Goodbye',
      term: line(
        'Goodbye!',
        'До свидания!',
        'Au revoir !',
        'Auf Wiedersehen!',
        '¡Adiós!',
        'Adeus!',
        'Arrivederci!'
      ),
      example: 'Goodbye, Ana!',
      turns: [
        line(
          '[Goodbye], Ana! Good night!',
          'До свидания, Ана! Спокойной ночи!',
          'Au revoir, Ana ! Bonne nuit !',
          'Auf Wiedersehen, Ana! Gute Nacht!',
          '¡Adiós, Ana! ¡Buenas noches!',
          'Adeus, Ana! Boa noite!',
          'Arrivederci, Ana! Buonanotte!'
        ),
        line(
          'Good night, Sam! See you tomorrow!',
          'Спокойной ночи, Сэм! Увидимся завтра!',
          'Bonne nuit, Sam ! À demain !',
          'Gute Nacht, Sam! Bis morgen!',
          '¡Buenas noches, Sam! ¡Hasta mañana!',
          'Boa noite, Sam! Até amanhã!',
          'Buonanotte, Sam! A domani!'
        ),
        line(
          'See you tomorrow, Ana!',
          'Увидимся завтра, Ана!',
          'À demain, Ana !',
          'Bis morgen, Ana!',
          '¡Hasta mañana, Ana!',
          'Até amanhã, Ana!',
          'A domani, Ana!'
        ),
        line(
          'Bye, Sam!',
          'Пока, Сэм!',
          'Salut, Sam !',
          'Tschüss, Sam!',
          '¡Chao, Sam!',
          'Tchau, Sam!',
          'Ciao, Sam!'
        ),
      ],
      alternatives: ['Hello', 'Good'],
    },
    {
      title: 'Bye!',
      group: 'Goodbye',
      term: line(
        'Bye!',
        'Пока!',
        'Salut ! (au revoir)',
        'Tschüss!',
        '¡Chao!',
        'Tchau!',
        'Ciao! (arrivederci)'
      ),
      example: 'Bye! See you tomorrow!',
      turns: [
        line(
          'Good morning, Sam! Nice to see you!',
          'Доброе утро, Сэм! Рад тебя видеть!',
          'Bonjour, Sam ! Content de te voir !',
          'Guten Morgen, Sam! Schön, dich zu sehen!',
          '¡Buenos días, Sam! ¡Qué alegría verte!',
          'Bom dia, Sam! Que bom ver-te!',
          'Buongiorno, Sam! Che piacere vederti!'
        ),
        line(
          'Good morning, Tom! Nice to see you, too!',
          'Доброе утро, Том! Я тоже рад тебя видеть!',
          'Bonjour, Tom ! Moi aussi, content de te voir !',
          'Guten Morgen, Tom! Freut mich auch, dich zu sehen!',
          '¡Buenos días, Tom! ¡Igualmente!',
          'Bom dia, Tom! Igualmente!',
          'Buongiorno, Tom! Anche per me!'
        ),
        line(
          '[Bye], Sam! See you tomorrow!',
          'Пока, Сэм! Увидимся завтра!',
          'Salut, Sam ! À demain !',
          'Tschüss, Sam! Bis morgen!',
          '¡Chao, Sam! ¡Hasta mañana!',
          'Tchau, Sam! Até amanhã!',
          'Ciao, Sam! A domani!'
        ),
        line(
          'Bye, Tom! See you!',
          'Пока, Том! Увидимся!',
          'Salut, Tom ! À plus !',
          'Tschüss, Tom! Bis dann!',
          '¡Chao, Tom! ¡Nos vemos!',
          'Tchau, Tom! Até logo!',
          'Ciao, Tom! Ci vediamo!'
        ),
      ],
      alternatives: ['Hello', 'Morning'],
    },
  ]
);
