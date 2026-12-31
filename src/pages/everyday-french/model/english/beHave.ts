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
          'Good morning! You [are] Ana.',
          'Доброе утро! Ты Ана.',
          'Bonjour ! Tu es Ana.',
          'Guten Morgen! Du bist Ana.',
          '¡Buenos días! Tú eres Ana.',
          'Bom dia! Tu és a Ana.',
          'Buongiorno! Tu sei Ana.'
        ),
        line(
          'Yes, I am Ana!',
          'Да, я Ана!',
          'Oui, je suis Ana !',
          'Ja, ich bin Ana!',
          '¡Sí, soy Ana!',
          'Sim, eu sou a Ana!',
          'Sì, sono Ana!'
        ),
        line(
          'You are at home.',
          'Ты дома.',
          'Tu es à la maison.',
          'Du bist zu Hause.',
          'Estás en casa.',
          'Estás em casa.',
          'Sei a casa.'
        ),
        line(
          'Yes! See you tomorrow!',
          'Да! Увидимся завтра!',
          'Oui ! À demain !',
          'Ja! Bis morgen!',
          '¡Sí! ¡Hasta mañana!',
          'Sim! Até amanhã!',
          'Sì! A domani!'
        ),
      ],
      alternatives: ['am', 'is'],
    },
    {
      title: 'He is Sam',
      group: 'Verb to be',
      term: line('he is', 'он (есть)', 'il est', 'er ist', 'él es / está', 'ele é / está', 'lui è'),
      example: 'He is at home.',
      turns: [
        line(
          'Hi, Ana! He [is] Sam.',
          'Привет, Ана! Это Сэм.',
          'Salut, Ana ! C’est Sam.',
          'Hi, Ana! Das ist Sam.',
          '¡Hola, Ana! Él es Sam.',
          'Olá, Ana! Ele é o Sam.',
          'Ciao, Ana! Lui è Sam.'
        ),
        line(
          'Hello, Sam! Nice to meet you.',
          'Привет, Сэм! Приятно познакомиться.',
          'Bonjour, Sam ! Ravie de te rencontrer.',
          'Hallo, Sam! Freut mich.',
          '¡Hola, Sam! Mucho gusto.',
          'Olá, Sam! Muito prazer.',
          'Ciao, Sam! Piacere.'
        ),
        line(
          'He is at home.',
          'Он дома.',
          'Il est à la maison.',
          'Er ist zu Hause.',
          'Él está en casa.',
          'Ele está em casa.',
          'Lui è a casa.'
        ),
        line(
          'Good! Goodbye!',
          'Отлично! До свидания!',
          'Bien ! Au revoir !',
          'Gut! Auf Wiedersehen!',
          '¡Bien! ¡Adiós!',
          'Ótimo! Adeus!',
          'Bene! Arrivederci!'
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
          'Good morning! We [are] at home.',
          'Доброе утро! Мы дома.',
          'Bonjour ! Nous sommes à la maison.',
          'Guten Morgen! Wir sind zu Hause.',
          '¡Buenos días! Estamos en casa.',
          'Bom dia! Estamos em casa.',
          'Buongiorno! Siamo a casa.'
        ),
        line(
          'Yes, Sam and I are at home.',
          'Да, мы с Сэмом дома.',
          'Oui, Sam et moi, nous sommes à la maison.',
          'Ja, Sam und ich sind zu Hause.',
          'Sí, Sam y yo estamos en casa.',
          'Sim, o Sam e eu estamos em casa.',
          'Sì, Sam e io siamo a casa.'
        ),
        line(
          'Good! See you!',
          'Отлично! Увидимся!',
          'Bien ! À plus !',
          'Gut! Bis dann!',
          '¡Bien! ¡Nos vemos!',
          'Ótimo! Até logo!',
          'Bene! Ci vediamo!'
        ),
        line('Bye!', 'Пока!', 'Salut !', 'Tschüss!', '¡Chao!', 'Tchau!', 'Ciao!'),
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
          'Nice! It is a good cat.',
          'Здорово! Это хороший кот.',
          'Chouette ! C’est un gentil chat.',
          'Schön! Das ist eine liebe Katze.',
          '¡Qué bien! Es un buen gato.',
          'Que bom! É um bom gato.',
          'Bello! È un bravo gatto.'
        ),
        line(
          'Yes! It is at home.',
          'Да! Он дома.',
          'Oui ! Il est à la maison.',
          'Ja! Sie ist zu Hause.',
          '¡Sí! Está en casa.',
          'Sim! Está em casa.',
          'Sì! È a casa.'
        ),
        line(
          'I have a cat and a ball!',
          'У меня есть кот и мяч!',
          'J’ai un chat et un ballon !',
          'Ich habe eine Katze und einen Ball!',
          '¡Tengo un gato y una pelota!',
          'Tenho um gato e uma bola!',
          'Ho un gatto e una palla!'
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
          'Hello, Ana! Sam is at home.',
          'Привет, Ана! Сэм дома.',
          'Bonjour, Ana ! Sam est à la maison.',
          'Hallo, Ana! Sam ist zu Hause.',
          '¡Hola, Ana! Sam está en casa.',
          'Olá, Ana! O Sam está em casa.',
          'Ciao, Ana! Sam è a casa.'
        ),
        line(
          'He [has] a ball!',
          'У него есть мяч!',
          'Il a un ballon !',
          'Er hat einen Ball!',
          '¡Él tiene una pelota!',
          'Ele tem uma bola!',
          'Lui ha una palla!'
        ),
        line(
          'No, he has a bag and a ball.',
          'Нет, у него есть сумка и мяч.',
          'Non, il a un sac et un ballon.',
          'Nein, er hat eine Tasche und einen Ball.',
          'No, tiene una bolsa y una pelota.',
          'Não, ele tem um saco e uma bola.',
          'No, ha una borsa e una palla.'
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
          'Hi, Sam! She [has] a bag.',
          'Привет, Сэм! У неё есть сумка.',
          'Salut, Sam ! Elle a un sac.',
          'Hi, Sam! Sie hat eine Tasche.',
          '¡Hola, Sam! Ella tiene una bolsa.',
          'Olá, Sam! Ela tem um saco.',
          'Ciao, Sam! Lei ha una borsa.'
        ),
        line(
          'Nice! It is a good bag.',
          'Здорово! Это хорошая сумка.',
          'Chouette ! C’est un bon sac.',
          'Schön! Das ist eine gute Tasche.',
          '¡Qué bien! Es una buena bolsa.',
          'Que bom! É um bom saco.',
          'Bello! È una buona borsa.'
        ),
        line(
          'And she has a cat at home.',
          'И дома у неё есть кот.',
          'Et elle a un chat à la maison.',
          'Und sie hat eine Katze zu Hause.',
          'Y tiene un gato en casa.',
          'E tem um gato em casa.',
          'E ha un gatto a casa.'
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
          'Hello, Ana! We [have] a ball.',
          'Привет, Ана! У нас есть мяч.',
          'Bonjour, Ana ! Nous avons un ballon.',
          'Hallo, Ana! Wir haben einen Ball.',
          '¡Hola, Ana! Tenemos una pelota.',
          'Olá, Ana! Temos uma bola.',
          'Ciao, Ana! Abbiamo una palla.'
        ),
        line(
          'Yes, and we have a cat!',
          'Да, и у нас есть кот!',
          'Oui, et nous avons un chat !',
          'Ja, und wir haben eine Katze!',
          '¡Sí, y tenemos un gato!',
          'Sim, e temos um gato!',
          'Sì, e abbiamo un gatto!'
        ),
        line(
          'It is a nice cat.',
          'Это милый кот.',
          'C’est un gentil chat.',
          'Das ist eine liebe Katze.',
          'Es un gato simpático.',
          'É um gato simpático.',
          'È un gatto simpatico.'
        ),
        line(
          'Goodbye, Sam!',
          'До свидания, Сэм!',
          'Au revoir, Sam !',
          'Auf Wiedersehen, Sam!',
          '¡Adiós, Sam!',
          'Adeus, Sam!',
          'Arrivederci, Sam!'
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
