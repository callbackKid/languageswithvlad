import { line } from './buildLesson';
import { buildRichLesson } from './buildRichLesson';

// Pilot: four situated exchanges, with the original vocabulary bank retained.
export default buildRichLesson({
  id: 'introductions',
  intro: line(
    'Start with simple English words: say hello, introduce yourself, say nice to meet you, and say goodbye.',
    'Начните с простых английских слов: поздоровайтесь, представьтесь, скажите «Приятно познакомиться» и попрощайтесь.',
    'Commencez avec des mots simples en anglais : saluez, présentez-vous, dites « Enchanté » et « Au revoir ».',
    'Starte mit einfachen englischen Wörtern: Begrüße andere, stelle dich vor, sage „Freut mich“ und verabschiede dich.',
    'Empieza con palabras sencillas en inglés: saluda, preséntate, di «Mucho gusto» y despídete.',
    'Comece com palavras simples em inglês: cumprimente, apresente-se, diga «Muito prazer» e despeça-se.',
    'Inizia con parole semplici in inglese: saluta, presentati, di’ «Piacere» e «Arrivederci».'
  ),
  grammarRules: [],
  contrasts: [],
  words: [
    {
      word: 'Hello!',
      group: 'Hello',
      example: 'Hello! I am Sam.',
      meaning: line('Hello!', 'Здравствуйте!', 'Bonjour !', 'Hallo!', '¡Hola!', 'Olá!', 'Ciao!'),
    },
    {
      word: 'Hi!',
      group: 'Hello',
      example: 'Hi! I am Tom.',
      meaning: line(
        'Hi!',
        'Привет!',
        'Salut !',
        'Hi!',
        '¡Hola! (informal)',
        'Olá! (informal)',
        'Ciao! (informale)'
      ),
    },
    {
      word: 'Good morning!',
      group: 'Hello',
      example: 'Good morning! I am Ana.',
      meaning: line(
        'Good morning!',
        'Доброе утро!',
        'Bonjour ! (matin)',
        'Guten Morgen!',
        '¡Buenos días!',
        'Bom dia!',
        'Buongiorno!'
      ),
    },
    {
      word: 'I am…',
      group: 'Hello',
      example: 'I am Sam.',
      meaning: line('I am…', 'Я…', 'Je suis…', 'Ich bin…', 'Soy…', 'Eu sou…', 'Sono…'),
    },
    {
      word: 'Nice to meet you.',
      group: 'Hello',
      example: 'Nice to meet you, Sam!',
      meaning: line(
        'Nice to meet you.',
        'Приятно познакомиться.',
        'Enchanté.',
        'Freut mich.',
        'Mucho gusto.',
        'Muito prazer.',
        'Piacere.'
      ),
    },
    {
      word: 'See you!',
      group: 'Goodbye',
      example: 'See you, Ana!',
      meaning: line(
        'See you!',
        'Увидимся!',
        'À plus !',
        'Bis dann!',
        '¡Nos vemos!',
        'Até logo!',
        'Ci vediamo!'
      ),
    },
    {
      word: 'See you tomorrow!',
      group: 'Goodbye',
      example: 'See you tomorrow, Tom!',
      meaning: line(
        'See you tomorrow!',
        'Увидимся завтра!',
        'À demain !',
        'Bis morgen!',
        '¡Hasta mañana!',
        'Até amanhã!',
        'A domani!'
      ),
    },
    {
      word: 'Good night!',
      group: 'Goodbye',
      example: 'Good night, Tom!',
      meaning: line(
        'Good night!',
        'Спокойной ночи!',
        'Bonne nuit !',
        'Gute Nacht!',
        '¡Buenas noches!',
        'Boa noite!',
        'Buonanotte!'
      ),
    },
    {
      word: 'Goodbye!',
      group: 'Goodbye',
      example: 'Goodbye, Ana!',
      meaning: line(
        'Goodbye!',
        'До свидания!',
        'Au revoir !',
        'Auf Wiedersehen!',
        '¡Adiós!',
        'Adeus!',
        'Arrivederci!'
      ),
    },
    {
      word: 'Bye!',
      group: 'Goodbye',
      example: 'Bye! See you tomorrow!',
      meaning: line(
        'Bye!',
        'Пока!',
        'Salut ! (au revoir)',
        'Tschüss!',
        '¡Chao!',
        'Tchau!',
        'Ciao! (arrivederci)'
      ),
    },
  ],
  phrases: [
    { title: 'Hello!', phrases: ['Hi!', 'Good morning!', 'I am Sam.', 'Nice to meet you.'] },
    {
      title: 'At reception',
      phrases: ['What’s your name?', 'I’m Sam.', 'Yes, Sam.', 'Nice to meet you, too.'],
    },
    { title: 'Goodbye!', phrases: ['See you!', 'See you tomorrow!', 'Good night!', 'Bye!'] },
  ],
  dialogues: [
    {
      title: 'First English class',
      context: line(
        'Two students meet before their first lesson.',
        'Два ученика знакомятся перед первым уроком.',
        'Deux élèves se rencontrent avant leur premier cours.',
        'Zwei Lernende treffen sich vor ihrer ersten Stunde.',
        'Dos estudiantes se conocen antes de la primera clase.',
        'Dois alunos conhecem-se antes da primeira aula.',
        'Due studenti si incontrano prima della prima lezione.'
      ),
      task: line(
        'Introduce yourself to a new classmate.',
        'Представьтесь новому однокурснику.',
        'Présentez-vous à un nouveau camarade de classe.',
        'Stell dich einem neuen Mitschüler vor.',
        'Preséntate a un nuevo compañero de clase.',
        'Apresenta-te a um novo colega de turma.',
        'Presentati a un nuovo compagno di corso.'
      ),
      distractors: ['Good night', 'Goodbye'],
      turns: [
        line(
          '[Good morning]! I’m Ana.',
          'Доброе утро! Я Ана.',
          'Bonjour ! Je suis Ana.',
          'Guten Morgen! Ich bin Ana.',
          '¡Buenos días! Soy Ana.',
          'Bom dia! Sou a Ana.',
          'Buongiorno! Sono Ana.'
        ),
        line(
          'Hello, Ana! I’m Tom.',
          'Привет, Ана! Я Том.',
          'Bonjour, Ana ! Je suis Tom.',
          'Hallo, Ana! Ich bin Tom.',
          '¡Hola, Ana! Soy Tom.',
          'Olá, Ana! Sou o Tom.',
          'Ciao, Ana! Sono Tom.'
        ),
        line(
          'Nice to meet you, Tom.',
          'Приятно познакомиться, Том.',
          'Enchantée, Tom.',
          'Freut mich, Tom.',
          'Mucho gusto, Tom.',
          'Muito prazer, Tom.',
          'Piacere, Tom.'
        ),
        line(
          'Nice to meet you, too!',
          'Мне тоже приятно познакомиться!',
          'Enchanté, moi aussi !',
          'Freut mich auch!',
          '¡Igualmente!',
          'Igualmente!',
          'Piacere mio!'
        ),
      ],
    },
    {
      title: 'At reception',
      context: line(
        'A receptionist asks a visitor for their name.',
        'Администратор спрашивает имя посетителя.',
        'La réceptionniste demande le nom d’un visiteur.',
        'Die Rezeptionistin fragt einen Besucher nach seinem Namen.',
        'La recepcionista pregunta el nombre a un visitante.',
        'A rececionista pergunta o nome a um visitante.',
        'La receptionist chiede a un visitatore il suo nome.'
      ),
      task: line(
        'Give your own name and confirm it when asked.',
        'Назовите своё имя и подтвердите его, когда вас переспросили.',
        'Donnez votre nom et confirmez-le si on vous le redemande.',
        'Sag deinen Namen und bestätige ihn bei einer Rückfrage.',
        'Di tu nombre y confírmalo si te lo vuelven a preguntar.',
        'Diz o teu nome e confirma-o se te perguntarem novamente.',
        'Di’ il tuo nome e confermalo se te lo richiedono.'
      ),
      distractors: ['tomorrow', 'night'],
      turns: [
        line(
          'Hello! What’s your [name]?',
          'Здравствуйте! Как вас зовут?',
          'Bonjour ! Comment vous appelez-vous ?',
          'Hallo! Wie heißen Sie?',
          '¡Hola! ¿Cómo se llama?',
          'Olá! Como se chama?',
          'Buongiorno! Come si chiama?'
        ),
        line(
          'I’m Sam.',
          'Я Сэм.',
          'Je suis Sam.',
          'Ich bin Sam.',
          'Soy Sam.',
          'Sou o Sam.',
          'Sono Sam.'
        ),
        line('Sam?', 'Сэм?', 'Sam ?', 'Sam?', '¿Sam?', 'Sam?', 'Sam?'),
        line('Yes, Sam.', 'Да, Сэм.', 'Oui, Sam.', 'Ja, Sam.', 'Sí, Sam.', 'Sim, Sam.', 'Sì, Sam.'),
        line(
          'Nice to meet you, Sam.',
          'Приятно познакомиться, Сэм.',
          'Enchantée, Sam.',
          'Freut mich, Sam.',
          'Mucho gusto, Sam.',
          'Muito prazer, Sam.',
          'Piacere, Sam.'
        ),
        line(
          'Nice to meet you, too.',
          'Мне тоже приятно познакомиться.',
          'Enchanté, moi aussi.',
          'Freut mich auch.',
          'Igualmente.',
          'Igualmente.',
          'Piacere mio.'
        ),
      ],
    },
    {
      title: 'Leaving class',
      context: line(
        'Two classmates say goodbye after their lesson.',
        'Два однокурсника прощаются после урока.',
        'Deux camarades se disent au revoir après le cours.',
        'Zwei Mitschüler verabschieden sich nach der Stunde.',
        'Dos compañeros se despiden después de clase.',
        'Dois colegas despedem-se depois da aula.',
        'Due compagni si salutano dopo la lezione.'
      ),
      task: line(
        'Say goodbye and agree to see your partner tomorrow.',
        'Попрощайтесь и договоритесь увидеться завтра.',
        'Dites au revoir et convenez de vous revoir demain.',
        'Verabschiede dich und verabrede dich für morgen.',
        'Despídete y queda con tu compañero para mañana.',
        'Despede-te e combina ver o teu colega amanhã.',
        'Saluta il tuo compagno e accordati per rivederlo domani.'
      ),
      distractors: ['morning', 'meet'],
      turns: [
        line(
          'Goodbye, Mia!',
          'До свидания, Мия!',
          'Au revoir, Mia !',
          'Auf Wiedersehen, Mia!',
          '¡Adiós, Mia!',
          'Adeus, Mia!',
          'Arrivederci, Mia!'
        ),
        line(
          'Bye, Ana! See you [tomorrow]?',
          'Пока, Ана! До завтра?',
          'Salut, Ana ! À demain ?',
          'Tschüss, Ana! Bis morgen?',
          '¡Chao, Ana! ¿Hasta mañana?',
          'Tchau, Ana! Até amanhã?',
          'Ciao, Ana! A domani?'
        ),
        line(
          'Yes, see you tomorrow!',
          'Да, до завтра!',
          'Oui, à demain !',
          'Ja, bis morgen!',
          '¡Sí, hasta mañana!',
          'Sim, até amanhã!',
          'Sì, a domani!'
        ),
        line(
          'See you!',
          'Увидимся!',
          'À bientôt !',
          'Bis dann!',
          '¡Nos vemos!',
          'Até logo!',
          'Ci vediamo!'
        ),
      ],
    },
    {
      title: 'Before bed',
      context: line(
        'Two friends are ending a conversation late in the evening.',
        'Двое друзей заканчивают разговор поздно вечером.',
        'Deux amis terminent une conversation tard le soir.',
        'Zwei Freunde beenden spätabends ein Gespräch.',
        'Dos amigos terminan una conversación a última hora de la noche.',
        'Dois amigos terminam uma conversa ao fim da noite.',
        'Due amici concludono una conversazione a tarda sera.'
      ),
      task: line(
        'Say good night and tell your partner when you will see them.',
        'Пожелайте спокойной ночи и скажите, когда увидитесь.',
        'Souhaitez bonne nuit et dites quand vous vous reverrez.',
        'Wünsche gute Nacht und sage, wann ihr euch wiederseht.',
        'Da las buenas noches y di cuándo volveréis a veros.',
        'Deseja boa noite e diz quando se voltam a ver.',
        'Augura la buonanotte e di’ quando vi rivedrete.'
      ),
      distractors: ['morning', 'meet'],
      turns: [
        line(
          'See you tomorrow, Tom.',
          'До завтра, Том.',
          'À demain, Tom.',
          'Bis morgen, Tom.',
          'Hasta mañana, Tom.',
          'Até amanhã, Tom.',
          'A domani, Tom.'
        ),
        line(
          'Yes, see you [tomorrow], Mia.',
          'Да, до завтра, Мия.',
          'Oui, à demain, Mia.',
          'Ja, bis morgen, Mia.',
          'Sí, hasta mañana, Mia.',
          'Sim, até amanhã, Mia.',
          'Sì, a domani, Mia.'
        ),
        line(
          'Good [night]!',
          'Спокойной ночи!',
          'Bonne nuit !',
          'Gute Nacht!',
          '¡Buenas noches!',
          'Boa noite!',
          'Buonanotte!'
        ),
        line(
          'Good night!',
          'Спокойной ночи!',
          'Bonne nuit !',
          'Gute Nacht!',
          '¡Buenas noches!',
          'Boa noite!',
          'Buonanotte!'
        ),
      ],
    },
  ],
  choiceExercise: [
    {
      prompt: '“Nice to meet you.”',
      options: ['Good night.', 'Nice to meet you, too.', 'See you tomorrow.'],
      answerIndex: 1,
      completed: 'Nice to meet you, too.',
      explanation: line(
        'Reply to a first introduction with “Nice to meet you, too.”',
        'При знакомстве ответьте: «Nice to meet you, too.»',
        'Lors d’une première rencontre, répondez : « Nice to meet you, too. »',
        'Antworte beim Kennenlernen: „Nice to meet you, too.“',
        'Al conocer a alguien, responde: «Nice to meet you, too.»',
        'Ao conhecer alguém, responde: «Nice to meet you, too.»',
        'Quando conosci qualcuno, rispondi: «Nice to meet you, too.»'
      ),
    },
    {
      prompt: '“What’s your name?”',
      options: ['I’m Mia.', 'Good night.', 'See you.'],
      answerIndex: 0,
      completed: 'I’m Mia.',
      explanation: line(
        'Use “I’m” followed by your name.',
        'Назовите своё имя после «I’m».',
        'Utilisez « I’m » suivi de votre prénom.',
        'Nenne nach „I’m“ deinen Namen.',
        'Usa «I’m» seguido de tu nombre.',
        'Usa «I’m» seguido do teu nome.',
        'Usa «I’m» seguito dal tuo nome.'
      ),
    },
    {
      prompt: '“Good night!”',
      options: ['Good morning!', 'Nice to meet you!', 'Good night!'],
      answerIndex: 2,
      completed: 'Good night!',
      explanation: line(
        'Say “Good night” when someone is going to bed.',
        'Когда кто-то идёт спать, скажите «Good night».',
        'Dites « Good night » quand quelqu’un va se coucher.',
        'Sage „Good night“, wenn jemand schlafen geht.',
        'Di «Good night» cuando alguien se va a dormir.',
        'Diz «Good night» quando alguém vai dormir.',
        'Di’ «Good night» quando qualcuno va a dormire.'
      ),
    },
    {
      prompt: '“See you tomorrow!”',
      options: ['I’m Ana.', 'See you tomorrow!', 'Good morning, Sam.'],
      answerIndex: 1,
      completed: 'See you tomorrow!',
      explanation: line(
        'You can return the same farewell.',
        'Можно ответить тем же прощанием.',
        'Vous pouvez répondre par la même formule d’au revoir.',
        'Du kannst dich mit derselben Grußformel verabschieden.',
        'Puedes responder con la misma despedida.',
        'Podes responder com a mesma despedida.',
        'Puoi rispondere con lo stesso saluto.'
      ),
    },
  ],
  sentenceExercise: [],
  spotFixExercise: [],
});
