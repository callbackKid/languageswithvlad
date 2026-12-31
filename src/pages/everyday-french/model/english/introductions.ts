import { buildLesson, line } from './buildLesson';

// Lesson 1 strict vocabulary (15 English words + 2 names Sam, Ana):
// hello, hi, good, morning, night, goodbye, bye, see, you, tomorrow, nice, to, meet, i, am.
export default buildLesson(
  'introductions',
  line(
    'Start with 15 simple English words: say hello, say who you are, say nice to meet you, and say goodbye.',
    'Начните с 15 простых английских слов: поздоровайтесь, представьтесь, скажите «Приятно познакомиться» и попрощайтесь.',
    'Commencez avec 15 mots simples en anglais : saluez, présentez-vous, dites « Enchanté » et « Au revoir ».',
    'Starte mit 15 einfachen englischen Wörtern: Begrüße andere, stelle dich vor, sage „Freut mich“ und verabschiede dich.',
    'Empieza con 15 palabras sencillas en inglés: saluda, preséntate, di «Mucho gusto» y despídete.',
    'Comece com 15 palavras simples em inglês: cumprimente, apresente-se, diga «Muito prazer» e despeça-se.',
    'Inizia con 15 parole semplici in inglese: saluta, presentati, di’ «Piacere» e «Arrivederci».'
  ),
  [
    {
      title: 'Hello!',
      group: 'Hello',
      term: line('Hello!', 'Здравствуйте!', 'Bonjour !', 'Hallo!', '¡Hola!', 'Olá!', 'Ciao!'),
      example: 'Hello! I am Sam.',
      turns: [
        line('[Hello]!', 'Привет!', 'Bonjour !', 'Hallo!', '¡Hola!', 'Olá!', 'Ciao!'),
        line(
          'Hi! I am Sam.',
          'Привет! Я Сэм.',
          'Salut ! Je suis Sam.',
          'Hi! Ich bin Sam.',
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
      example: 'Hi, Ana!',
      turns: [
        line(
          '[Hi], Ana!',
          'Привет, Ана!',
          'Salut, Ana !',
          'Hi, Ana!',
          '¡Hola, Ana!',
          'Olá, Ana!',
          'Ciao, Ana!'
        ),
        line(
          'Hi, Sam! Good morning!',
          'Привет, Сэм! Доброе утро!',
          'Salut, Sam ! Bonjour !',
          'Hi, Sam! Guten Morgen!',
          '¡Hola, Sam! ¡Buenos días!',
          'Olá, Sam! Bom dia!',
          'Ciao, Sam! Buongiorno!'
        ),
        line(
          'Good morning, Ana!',
          'Доброе утро, Ана!',
          'Bonjour, Ana !',
          'Guten Morgen, Ana!',
          '¡Buenos días, Ana!',
          'Bom dia, Ana!',
          'Buongiorno, Ana!'
        ),
        line(
          'See you tomorrow, Sam!',
          'Увидимся завтра, Сэм!',
          'À demain, Sam !',
          'Bis morgen, Sam!',
          '¡Hasta mañana, Sam!',
          'Até amanhã, Sam!',
          'A domani, Sam!'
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
      example: 'Good morning, Sam!',
      turns: [
        line(
          'Good [morning], Sam!',
          'Доброе утро, Сэм!',
          'Bonjour, Sam !',
          'Guten Morgen, Sam!',
          '¡Buenos días, Sam!',
          'Bom dia, Sam!',
          'Buongiorno, Sam!'
        ),
        line(
          'Good morning, Ana!',
          'Доброе утро, Ана!',
          'Bonjour, Ana !',
          'Guten Morgen, Ana!',
          '¡Buenos días, Ana!',
          'Bom dia, Ana!',
          'Buongiorno, Ana!'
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
          'Goodbye, Ana!',
          'До свидания, Ана!',
          'Au revoir, Ana !',
          'Auf Wiedersehen, Ana!',
          '¡Adiós, Ana!',
          'Adeus, Ana!',
          'Arrivederci, Ana!'
        ),
      ],
      alternatives: ['night', 'bye'],
    },
    {
      title: 'I am…',
      group: 'Hello',
      term: line('I am…', 'Я…', 'Je suis…', 'Ich bin…', 'Soy…', 'Eu sou…', 'Io sono…'),
      example: 'I am Ana.',
      turns: [
        line(
          'Hello! I [am] Ana.',
          'Привет! Я Ана.',
          'Bonjour ! Je suis Ana.',
          'Hallo! Ich bin Ana.',
          '¡Hola! Soy Ana.',
          'Olá! Eu sou a Ana.',
          'Ciao! Sono Ana.'
        ),
        line(
          'Hello, Ana! I am Sam.',
          'Привет, Ана! Я Сэм.',
          'Bonjour, Ana ! Je suis Sam.',
          'Hallo, Ana! Ich bin Sam.',
          '¡Hola, Ana! Soy Sam.',
          'Olá, Ana! Eu sou o Sam.',
          'Ciao, Ana! Sono Sam.'
        ),
        line(
          'Nice to meet you, Sam!',
          'Приятно познакомиться, Сэм!',
          'Ravie de te rencontrer, Sam !',
          'Freut mich, Sam!',
          '¡Mucho gusto, Sam!',
          'Muito prazer, Sam!',
          'Piacere, Sam!'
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
      ],
      alternatives: ['see', 'meet'],
    },
    {
      title: 'Nice to meet you.',
      group: 'Hello',
      term: line(
        'Nice to meet you.',
        'Приятно познакомиться.',
        'Ravi de te rencontrer.',
        'Freut mich, dich kennenzulernen.',
        'Mucho gusto.',
        'Muito prazer.',
        'Piacere di conoscerti.'
      ),
      example: 'Nice to meet you, Sam!',
      turns: [
        line(
          'Hi! I am Sam.',
          'Привет! Я Сэм.',
          'Salut ! Je suis Sam.',
          'Hi! Ich bin Sam.',
          '¡Hola! Soy Sam.',
          'Olá! Eu sou o Sam.',
          'Ciao! Sono Sam.'
        ),
        line(
          'Hi! I am Ana.',
          'Привет! Я Ана.',
          'Salut ! Je suis Ana.',
          'Hi! Ich bin Ana.',
          '¡Hola! Soy Ana.',
          'Olá! Eu sou a Ana.',
          'Ciao! Sono Ana.'
        ),
        line(
          'Nice to [meet] you, Ana.',
          'Приятно познакомиться, Ана.',
          'Ravi de te rencontrer, Ana.',
          'Freut mich, Ana.',
          'Mucho gusto, Ana.',
          'Muito prazer, Ana.',
          'Piacere, Ana.'
        ),
        line(
          'Nice to meet you, Sam!',
          'Приятно познакомиться, Сэм!',
          'Ravie de te rencontrer, Sam !',
          'Freut mich, Sam!',
          '¡Mucho gusto, Sam!',
          'Muito prazer, Sam!',
          'Piacere, Sam!'
        ),
      ],
      alternatives: ['see', 'good'],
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
          'Goodbye, Sam!',
          'До свидания, Сэм!',
          'Au revoir, Sam !',
          'Auf Wiedersehen, Sam!',
          '¡Adiós, Sam!',
          'Adeus, Sam!',
          'Arrivederci, Sam!'
        ),
        line(
          '[See] you, Ana!',
          'Увидимся, Ана!',
          'À plus, Ana !',
          'Bis dann, Ana!',
          '¡Nos vemos, Ana!',
          'Até logo, Ana!',
          'Ci vediamo, Ana!'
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
        line('Bye!', 'Пока!', 'Salut !', 'Tschüss!', '¡Chao!', 'Tchau!', 'Ciao!'),
      ],
      alternatives: ['Meet', 'Hello'],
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
      example: 'See you tomorrow, Sam!',
      turns: [
        line(
          'Goodbye, Ana!',
          'До свидания, Ана!',
          'Au revoir, Ana !',
          'Auf Wiedersehen, Ana!',
          '¡Adiós, Ana!',
          'Adeus, Ana!',
          'Arrivederci, Ana!'
        ),
        line(
          'See you [tomorrow], Sam!',
          'Увидимся завтра, Сэм!',
          'À demain, Sam !',
          'Bis morgen, Sam!',
          '¡Hasta mañana, Sam!',
          'Até amanhã, Sam!',
          'A domani, Sam!'
        ),
        line(
          'Good night, Ana!',
          'Спокойной ночи, Ана!',
          'Bonne nuit, Ana !',
          'Gute Nacht, Ana!',
          '¡Buenas noches, Ana!',
          'Boa noite, Ana!',
          'Buonanotte, Ana!'
        ),
        line(
          'Good night, Sam!',
          'Спокойной ночи, Сэм!',
          'Bonne nuit, Sam !',
          'Gute Nacht, Sam!',
          '¡Buenas noches, Sam!',
          'Boa noite, Sam!',
          'Buonanotte, Sam!'
        ),
      ],
      alternatives: ['morning', 'nice'],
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
      example: 'Good night, Ana!',
      turns: [
        line(
          'Good [night], Sam!',
          'Спокойной ночи, Сэм!',
          'Bonne nuit, Sam !',
          'Gute Nacht, Sam!',
          '¡Buenas noches, Sam!',
          'Boa noite, Sam!',
          'Buonanotte, Sam!'
        ),
        line(
          'Good night, Ana!',
          'Спокойной ночи, Ана!',
          'Bonne nuit, Ana !',
          'Gute Nacht, Ana!',
          '¡Buenas noches, Ana!',
          'Boa noite, Ana!',
          'Buonanotte, Ana!'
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
          'Bye, Ana!',
          'Пока, Ана!',
          'Salut, Ana !',
          'Tschüss, Ana!',
          '¡Chao, Ana!',
          'Tchau, Ana!',
          'Ciao, Ana!'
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
      example: 'Goodbye, Sam!',
      turns: [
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
          'Nice to meet you, Sam!',
          'Приятно познакомиться, Сэм!',
          'Ravie de te rencontrer, Sam !',
          'Freut mich, Sam!',
          '¡Mucho gusto, Sam!',
          'Muito prazer, Sam!',
          'Piacere, Sam!'
        ),
        line(
          '[Goodbye], Ana!',
          'До свидания, Ана!',
          'Au revoir, Ana !',
          'Auf Wiedersehen, Ana!',
          '¡Adiós, Ana!',
          'Adeus, Ana!',
          'Arrivederci, Ana!'
        ),
        line(
          'Goodbye, Sam! See you tomorrow!',
          'До свидания, Сэм! Увидимся завтра!',
          'Au revoir, Sam ! À demain !',
          'Auf Wiedersehen, Sam! Bis morgen!',
          '¡Adiós, Sam! ¡Hasta mañana!',
          'Adeus, Sam! Até amanhã!',
          'Arrivederci, Sam! A domani!'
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
        'Ciao! (saluto finale)'
      ),
      example: 'Bye! See you tomorrow!',
      turns: [
        line(
          'Good morning, Ana!',
          'Доброе утро, Ана!',
          'Bonjour, Ana !',
          'Guten Morgen, Ana!',
          '¡Buenos días, Ana!',
          'Bom dia, Ana!',
          'Buongiorno, Ana!'
        ),
        line(
          'Hi, Sam!',
          'Привет, Сэм!',
          'Salut, Sam !',
          'Hi, Sam!',
          '¡Hola, Sam!',
          'Olá, Sam!',
          'Ciao, Sam!'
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
          '[Bye], Sam!',
          'Пока, Сэм!',
          'Salut, Sam !',
          'Tschüss, Sam!',
          '¡Chao, Sam!',
          'Tchau, Sam!',
          'Ciao, Sam!'
        ),
      ],
      alternatives: ['Hi', 'Nice'],
    },
  ]
);
