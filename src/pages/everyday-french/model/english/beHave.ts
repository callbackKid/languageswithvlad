import { buildLesson, line } from './buildLesson';

// Lesson 2 new vocabulary (17 new words on top of Lesson 1):
// are, is, he, she, it, we, they, have, has, a, yes, no, at, home, cat, bag, ball.
export default buildLesson(
  'beHave',
  line(
    'Use am, is or are to say who people are and where they are. Use have or has for things people own.',
    'Используйте am, is или are, чтобы сказать, кто человек и где он находится. Используйте have или has, чтобы сказать, что у кого-то есть.',
    'Utilisez am, is ou are pour dire qui sont les personnes et où elles sont. Utilisez have ou has pour ce que l’on possède.',
    'Verwende am, is oder are, um zu sagen, wer jemand ist und wo er ist. Verwende have oder has für Dinge, die jemand hat.',
    'Usa am, is o are para decir quién es alguien y dónde está. Usa have o has para lo que alguien tiene.',
    'Use am, is ou are para dizer quem alguém é e onde está. Use have ou has para dizer o que alguém tem.',
    'Usa am, is o are per dire chi è qualcuno e dov’è. Usa have o has per le cose che qualcuno possiede.'
  ),
  [
    {
      title: 'I am Sam',
      group: 'Verb to be',
      term: line(
        'I am',
        'я (есть)',
        'je suis',
        'ich bin',
        'yo soy / estoy',
        'eu sou / estou',
        'io sono'
      ),
      example: 'I am Sam.',
      turns: [
        line(
          'Hello! I [am] Sam.',
          'Привет! Я Сэм.',
          'Bonjour ! Je suis Sam.',
          'Hallo! Ich bin Sam.',
          '¡Hola! Soy Sam.',
          'Olá! Eu sou o Sam.',
          'Ciao! Sono Sam.'
        ),
        line(
          'Hi, Sam! I am Ana.',
          'Привет, Сэм! Я Ана.',
          'Salut, Sam ! Je suis Ana.',
          'Hi, Sam! Ich bin Ana.',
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
          'Nice to meet you, Sam!',
          'Приятно познакомиться, Сэм!',
          'Ravie de te rencontrer, Sam !',
          'Freut mich, Sam!',
          '¡Mucho gusto, Sam!',
          'Muito prazer, Sam!',
          'Piacere, Sam!'
        ),
      ],
      alternatives: ['is', 'are'],
    },
    {
      title: 'You are Ana',
      group: 'Verb to be',
      term: line(
        'you are',
        'ты / вы (есть)',
        'tu es / vous êtes',
        'du bist',
        'tú eres / estás',
        'tu és / estás',
        'tu sei'
      ),
      example: 'You are at home.',
      turns: [
        line(
          'Hi! You [are] Ana, and I am Sam.',
          'Привет! Ты Ана, а я Сэм.',
          'Salut ! Tu es Ana, et moi je suis Sam.',
          'Hi! Du bist Ana, und ich bin Sam.',
          '¡Hola! Tú eres Ana y yo soy Sam.',
          'Olá! Tu és a Ana e eu sou o Sam.',
          'Ciao! Tu sei Ana e io sono Sam.'
        ),
        line(
          'Yes, I am Ana! Nice to meet you, Sam!',
          'Да, я Ана! Приятно познакомиться, Сэм!',
          'Oui, je suis Ana ! Ravie de te rencontrer, Sam !',
          'Ja, ich bin Ana! Freut mich, Sam!',
          '¡Sí, soy Ana! ¡Mucho gusto, Sam!',
          'Sim, eu sou a Ana! Muito prazer, Sam!',
          'Sì, sono Ana! Piacere, Sam!'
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
      alternatives: ['am', 'is'],
    },
    {
      title: 'He is at home',
      group: 'Verb to be',
      term: line('he is', 'он (есть)', 'il est', 'er ist', 'él es / está', 'ele é / está', 'lui è'),
      example: 'He is at home.',
      turns: [
        line(
          'Good morning, Mia! Is Tom at home?',
          'Доброе утро, Мия! Том дома?',
          'Bonjour, Mia ! Tom est-il à la maison ?',
          'Guten Morgen, Mia! Ist Tom zu Hause?',
          '¡Buenos días, Mia! ¿Tom está en casa?',
          'Bom dia, Mia! O Tom está em casa?',
          'Buongiorno, Mia! Tom è a casa?'
        ),
        line(
          'Yes, he [is] at home.',
          'Да, он дома.',
          'Oui, il est à la maison.',
          'Ja, er ist zu Hause.',
          'Sí, está en casa.',
          'Sim, ele está em casa.',
          'Sì, è a casa.'
        ),
        line(
          'Good! Nice to see you, Mia!',
          'Отлично! Рад тебя видеть, Мия!',
          'Bien ! Content de te voir, Mia !',
          'Gut! Schön, dich zu sehen, Mia!',
          '¡Bien! ¡Qué alegría verte, Mia!',
          'Ótimo! Que bom ver-te, Mia!',
          'Bene! Che piacere vederti, Mia!'
        ),
        line(
          'Nice to see you, too! Goodbye!',
          'Я тоже рада тебя видеть! До свидания!',
          'Moi aussi, contente de te voir ! Au revoir !',
          'Freut mich auch, dich zu sehen! Auf Wiedersehen!',
          '¡Igualmente! ¡Adiós!',
          'Igualmente! Adeus!',
          'Anche per me! Arrivederci!'
        ),
      ],
      alternatives: ['are', 'am'],
    },
    {
      title: 'She is at home',
      group: 'Verb to be',
      term: line(
        'she is',
        'она (есть)',
        'elle est',
        'sie ist',
        'ella es / está',
        'ela é / está',
        'lei è'
      ),
      example: 'She is at home.',
      turns: [
        line(
          'Hello, Sam! Is Ana at home?',
          'Привет, Сэм! Ана дома?',
          'Bonjour, Sam ! Ana est-elle à la maison ?',
          'Hallo, Sam! Ist Ana zu Hause?',
          '¡Hola, Sam! ¿Ana está en casa?',
          'Olá, Sam! A Ana está em casa?',
          'Ciao, Sam! Ana è a casa?'
        ),
        line(
          'Yes, she [is] at home.',
          'Да, она дома.',
          'Oui, elle est à la maison.',
          'Ja, sie ist zu Hause.',
          'Sí, está en casa.',
          'Sim, ela está em casa.',
          'Sì, è a casa.'
        ),
        line(
          'Good! See you tomorrow!',
          'Отлично! Увидимся завтра!',
          'Bien ! À demain !',
          'Gut! Bis morgen!',
          '¡Bien! ¡Hasta mañana!',
          'Ótimo! Até amanhã!',
          'Bene! A domani!'
        ),
        line('Bye!', 'Пока!', 'Salut !', 'Tschüss!', '¡Chao!', 'Tchau!', 'Ciao!'),
      ],
      alternatives: ['are', 'am'],
    },
    {
      title: 'We are at home',
      group: 'Verb to be',
      term: line(
        'we are',
        'мы (есть)',
        'nous sommes',
        'wir sind',
        'nosotros somos / estamos',
        'nós somos / estamos',
        'noi siamo'
      ),
      example: 'We are at home.',
      turns: [
        line(
          'Hello, Ana! Are you and Sam at home?',
          'Привет, Ана! Вы с Сэмом дома?',
          'Bonjour, Ana ! Sam et toi, vous êtes à la maison ?',
          'Hallo, Ana! Seid ihr zu Hause, du und Sam?',
          '¡Hola, Ana! ¿Sam y tú estáis en casa?',
          'Olá, Ana! Tu e o Sam estão em casa?',
          'Ciao, Ana! Tu e Sam siete a casa?'
        ),
        line(
          'Yes, we [are] at home!',
          'Да, мы дома!',
          'Oui, nous sommes à la maison !',
          'Ja, wir sind zu Hause!',
          '¡Sí, estamos en casa!',
          'Sim, estamos em casa!',
          'Sì, siamo a casa!'
        ),
        line(
          'Good! See you tomorrow, Ana!',
          'Отлично! Увидимся завтра, Ана!',
          'Bien ! À demain, Ana !',
          'Gut! Bis morgen, Ana!',
          '¡Bien! ¡Hasta mañana, Ana!',
          'Ótimo! Até amanhã, Ana!',
          'Bene! A domani, Ana!'
        ),
        line(
          'See you tomorrow, Tom! Bye!',
          'Увидимся завтра, Том! Пока!',
          'À demain, Tom ! Salut !',
          'Bis morgen, Tom! Tschüss!',
          '¡Hasta mañana, Tom! ¡Chao!',
          'Até amanhã, Tom! Tchau!',
          'A domani, Tom! Ciao!'
        ),
      ],
      alternatives: ['is', 'am'],
    },
    {
      title: 'They are at home',
      group: 'Verb to be',
      term: line(
        'they are',
        'они (есть)',
        'ils / elles sont',
        'sie sind',
        'ellos son / están',
        'eles são / estão',
        'loro sono'
      ),
      example: 'They are at home.',
      turns: [
        line(
          'Hi! Are Sam and Ana at home?',
          'Привет! Сэм и Ана дома?',
          'Salut ! Sam et Ana sont-ils à la maison ?',
          'Hi! Sind Sam und Ana zu Hause?',
          '¡Hola! ¿Sam y Ana están en casa?',
          'Olá! O Sam e a Ana estão em casa?',
          'Ciao! Sam e Ana sono a casa?'
        ),
        line(
          'Yes, they [are] at home.',
          'Да, они дома.',
          'Oui, ils sont à la maison.',
          'Ja, sie sind zu Hause.',
          'Sí, están en casa.',
          'Sim, estão em casa.',
          'Sì, sono a casa.'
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
        line(
          'Good night! See you tomorrow!',
          'Спокойной ночи! Увидимся завтра!',
          'Bonne nuit ! À demain !',
          'Gute Nacht! Bis morgen!',
          '¡Buenas noches! ¡Hasta mañana!',
          'Boa noite! Até amanhã!',
          'Buonanotte! A domani!'
        ),
      ],
      alternatives: ['is', 'am'],
    },
    {
      title: 'I have a cat',
      group: 'Verb to have',
      term: line('I have', 'у меня есть', 'j’ai', 'ich habe', 'yo tengo', 'eu tenho', 'io ho'),
      example: 'I have a cat.',
      turns: [
        line(
          'Hi, Ana! I [have] a cat.',
          'Привет, Ана! У меня есть кот.',
          'Salut, Ana ! J’ai un chat.',
          'Hi, Ana! Ich habe eine Katze.',
          '¡Hola, Ana! Tengo un gato.',
          'Olá, Ana! Tenho um gato.',
          'Ciao, Ana! Ho un gatto.'
        ),
        line(
          'Nice! Is it at home?',
          'Здорово! Он дома?',
          'Chouette ! Il est à la maison ?',
          'Schön! Ist sie zu Hause?',
          '¡Qué bien! ¿Está en casa?',
          'Que bom! Está em casa?',
          'Bello! È a casa?'
        ),
        line(
          'Yes, it is at home, and it has a ball.',
          'Да, он дома, и у него есть мяч.',
          'Oui, il est à la maison et il a un ballon.',
          'Ja, sie ist zu Hause und hat einen Ball.',
          'Sí, está en casa y tiene una pelota.',
          'Sim, está em casa e tem uma bola.',
          'Sì, è a casa e ha una palla.'
        ),
        line(
          'Good! See you tomorrow, Sam!',
          'Отлично! Увидимся завтра, Сэм!',
          'Bien ! À demain, Sam !',
          'Gut! Bis morgen, Sam!',
          '¡Bien! ¡Hasta mañana, Sam!',
          'Ótimo! Até amanhã, Sam!',
          'Bene! A domani, Sam!'
        ),
      ],
      alternatives: ['has', 'am'],
    },
    {
      title: 'You have a bag',
      group: 'Verb to have',
      term: line(
        'you have',
        'у тебя / у вас есть',
        'tu as / vous avez',
        'du hast',
        'tú tienes',
        'tu tens',
        'tu hai'
      ),
      example: 'You have a bag.',
      turns: [
        line(
          'Hi, Ana! You [have] a nice bag.',
          'Привет, Ана! У тебя красивая сумка.',
          'Salut, Ana ! Tu as un joli sac.',
          'Hi, Ana! Du hast eine schöne Tasche.',
          '¡Hola, Ana! Tienes una bolsa bonita.',
          'Olá, Ana! Tens um saco bonito.',
          'Ciao, Ana! Hai una bella borsa.'
        ),
        line(
          'Yes, it is a good bag!',
          'Да, это хорошая сумка!',
          'Oui, c’est un bon sac !',
          'Ja, das ist eine gute Tasche!',
          '¡Sí, es una buena bolsa!',
          'Sim, é um bom saco!',
          'Sì, è una buona borsa!'
        ),
        line(
          'And you have a ball, too.',
          'И мяч у тебя тоже есть.',
          'Et tu as aussi un ballon.',
          'Und du hast auch einen Ball.',
          'Y también tienes una pelota.',
          'E também tens uma bola.',
          'E hai anche una palla.'
        ),
        line(
          'Yes! See you tomorrow, Sam!',
          'Да! Увидимся завтра, Сэм!',
          'Oui ! À demain, Sam !',
          'Ja! Bis morgen, Sam!',
          '¡Sí! ¡Hasta mañana, Sam!',
          'Sim! Até amanhã, Sam!',
          'Sì! A domani, Sam!'
        ),
      ],
      alternatives: ['has', 'are'],
    },
    {
      title: 'He has a ball',
      group: 'Verb to have',
      term: line('he has', 'у него есть', 'il a', 'er hat', 'él tiene', 'ele tem', 'lui ha'),
      example: 'He has a ball.',
      turns: [
        line(
          'Hi, Ana! Is Tom at home?',
          'Привет, Ана! Том дома?',
          'Salut, Ana ! Tom est-il à la maison ?',
          'Hi, Ana! Ist Tom zu Hause?',
          '¡Hola, Ana! ¿Tom está en casa?',
          'Olá, Ana! O Tom está em casa?',
          'Ciao, Ana! Tom è a casa?'
        ),
        line(
          'No, Sam is at home, and he [has] a ball!',
          'Нет, дома Сэм, и у него есть мяч!',
          'Non, c’est Sam qui est à la maison, et il a un ballon !',
          'Nein, Sam ist zu Hause, und er hat einen Ball!',
          'No, Sam está en casa, ¡y tiene una pelota!',
          'Não, o Sam está em casa e tem uma bola!',
          'No, c’è Sam a casa, e ha una palla!'
        ),
        line(
          'Nice! Is it a good ball?',
          'Здорово! Это хороший мяч?',
          'Chouette ! C’est un bon ballon ?',
          'Schön! Ist das ein guter Ball?',
          '¡Qué bien! ¿Es una buena pelota?',
          'Que bom! É uma boa bola?',
          'Bello! È una bella palla?'
        ),
        line(
          'Yes, it is a good ball! See you tomorrow!',
          'Да, это хороший мяч! Увидимся завтра!',
          'Oui, c’est un bon ballon ! À demain !',
          'Ja, das ist ein guter Ball! Bis morgen!',
          '¡Sí, es una buena pelota! ¡Hasta mañana!',
          'Sim, é uma boa bola! Até amanhã!',
          'Sì, è una bella palla! A domani!'
        ),
      ],
      alternatives: ['have', 'is'],
    },
    {
      title: 'She has a bag',
      group: 'Verb to have',
      term: line('she has', 'у неё есть', 'elle a', 'sie hat', 'ella tiene', 'ela tem', 'lei ha'),
      example: 'She has a bag.',
      turns: [
        line(
          'Hi, Sam! Mia is at home. She [has] a nice bag.',
          'Привет, Сэм! Мия дома. У неё красивая сумка.',
          'Salut, Sam ! Mia est à la maison. Elle a un joli sac.',
          'Hi, Sam! Mia ist zu Hause. Sie hat eine schöne Tasche.',
          '¡Hola, Sam! Mia está en casa. Tiene una bolsa bonita.',
          'Olá, Sam! A Mia está em casa. Ela tem um saco bonito.',
          'Ciao, Sam! Mia è a casa. Ha una bella borsa.'
        ),
        line(
          'Yes, it is a good bag!',
          'Да, это хорошая сумка!',
          'Oui, c’est un bon sac !',
          'Ja, das ist eine gute Tasche!',
          '¡Sí, es una buena bolsa!',
          'Sim, é um bom saco!',
          'Sì, è una buona borsa!'
        ),
        line(
          'And she has a cat at home, too.',
          'И дома у неё тоже есть кот.',
          'Et elle a aussi un chat à la maison.',
          'Und sie hat auch eine Katze zu Hause.',
          'Y también tiene un gato en casa.',
          'E também tem um gato em casa.',
          'E ha anche un gatto a casa.'
        ),
        line(
          'Nice! See you tomorrow, Ana!',
          'Здорово! Увидимся завтра, Ана!',
          'Chouette ! À demain, Ana !',
          'Schön! Bis morgen, Ana!',
          '¡Qué bien! ¡Hasta mañana, Ana!',
          'Que bom! Até amanhã, Ana!',
          'Bello! A domani, Ana!'
        ),
      ],
      alternatives: ['have', 'is'],
    },
    {
      title: 'We have a ball',
      group: 'Verb to have',
      term: line(
        'we have',
        'у нас есть',
        'nous avons',
        'wir haben',
        'nosotros tenemos',
        'nós temos',
        'noi abbiamo'
      ),
      example: 'We have a ball.',
      turns: [
        line(
          'Good morning, Ana! We [have] a ball.',
          'Доброе утро, Ана! У нас есть мяч.',
          'Bonjour, Ana ! Nous avons un ballon.',
          'Guten Morgen, Ana! Wir haben einen Ball.',
          '¡Buenos días, Ana! Tenemos una pelota.',
          'Bom dia, Ana! Temos uma bola.',
          'Buongiorno, Ana! Abbiamo una palla.'
        ),
        line(
          'Nice! And we have a bag, too.',
          'Здорово! И сумка у нас тоже есть.',
          'Chouette ! Et nous avons aussi un sac.',
          'Schön! Und wir haben auch eine Tasche.',
          '¡Qué bien! Y también tenemos una bolsa.',
          'Que bom! E também temos um saco.',
          'Bello! E abbiamo anche una borsa.'
        ),
        line(
          'Yes, it is a good bag!',
          'Да, это хорошая сумка!',
          'Oui, c’est un bon sac !',
          'Ja, das ist eine gute Tasche!',
          '¡Sí, es una buena bolsa!',
          'Sim, é um bom saco!',
          'Sì, è una buona borsa!'
        ),
        line(
          'Good! See you tomorrow, Sam!',
          'Отлично! Увидимся завтра, Сэм!',
          'Bien ! À demain, Sam !',
          'Gut! Bis morgen, Sam!',
          '¡Bien! ¡Hasta mañana, Sam!',
          'Ótimo! Até amanhã, Sam!',
          'Bene! A domani, Sam!'
        ),
      ],
      alternatives: ['has', 'are'],
    },
    {
      title: 'They have a ball',
      group: 'Verb to have',
      term: line(
        'they have',
        'у них есть',
        'ils / elles ont',
        'sie haben',
        'ellos / ellas tienen',
        'eles / elas têm',
        'loro hanno'
      ),
      example: 'They have a ball.',
      turns: [
        line(
          'Hello, Sam! Tom and Mia have a ball.',
          'Привет, Сэм! У Тома и Мии есть мяч.',
          'Bonjour, Sam ! Tom et Mia ont un ballon.',
          'Hallo, Sam! Tom und Mia haben einen Ball.',
          '¡Hola, Sam! Tom y Mia tienen una pelota.',
          'Olá, Sam! O Tom e a Mia têm uma bola.',
          'Ciao, Sam! Tom e Mia hanno una palla.'
        ),
        line(
          'Nice! They [have] a cat, too.',
          'Здорово! А ещё у них есть кот.',
          'Chouette ! Ils ont aussi un chat.',
          'Schön! Sie haben auch eine Katze.',
          '¡Qué bien! También tienen un gato.',
          'Que bom! Também têm um gato.',
          'Bello! Hanno anche un gatto.'
        ),
        line(
          'Yes, they have a cat and a ball.',
          'Да, у них есть кот и мяч.',
          'Oui, ils ont un chat et un ballon.',
          'Ja, sie haben eine Katze und einen Ball.',
          'Sí, tienen un gato y una pelota.',
          'Sim, têm um gato e uma bola.',
          'Sì, hanno un gatto e una palla.'
        ),
        line(
          'Good! See you tomorrow, Ana!',
          'Отлично! Увидимся завтра, Ана!',
          'Bien ! À demain, Ana !',
          'Gut! Bis morgen, Ana!',
          '¡Bien! ¡Hasta mañana, Ana!',
          'Ótimo! Até amanhã, Ana!',
          'Bene! A domani, Ana!'
        ),
      ],
      alternatives: ['has', 'are'],
    },
  ]
);
