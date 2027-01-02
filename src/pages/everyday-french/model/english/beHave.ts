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
    },
    {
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
    },
    {
      group: 'Verb to be',
      term: line('he is', 'он (есть)', 'il est', 'er ist', 'él es / está', 'ele é / está', 'lui è'),
      example: 'He is at home.',
    },
    {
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
    },
    {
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
    },
    {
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
    },
    {
      group: 'Verb to have',
      term: line('I have', 'у меня есть', 'j’ai', 'ich habe', 'yo tengo', 'eu tenho', 'io ho'),
      example: 'I have a cat.',
    },
    {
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
    },
    {
      group: 'Verb to have',
      term: line('he has', 'у него есть', 'il a', 'er hat', 'él tiene', 'ele tem', 'lui ha'),
      example: 'He has a ball.',
    },
    {
      group: 'Verb to have',
      term: line('she has', 'у неё есть', 'elle a', 'sie hat', 'ella tiene', 'ela tem', 'lei ha'),
      example: 'She has a bag.',
    },
    {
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
    },
    {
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
    },
  ],
  [
    {
      title: 'At the door',
      context: line(
        'A visitor asks for Sam.',
        'Гость ищет Сэма.',
        'Un visiteur cherche Sam.',
        'Ein Besucher sucht Sam.',
        'Un visitante busca a Sam.',
        'Um visitante procura o Sam.',
        'Un visitatore cerca Sam.'
      ),
      task: line(
        'Find out if a friend is at home.',
        'Узнайте, дома ли друг.',
        'Demandez si un ami est chez lui.',
        'Frage, ob ein Freund zu Hause ist.',
        'Averigua si un amigo está en casa.',
        'Descobre se um amigo está em casa.',
        'Chiedi se un amico è a casa.'
      ),
      distractors: ['am', 'are'],
      turns: [
        line(
          'Hello! Is Sam here?',
          'Привет! Сэм здесь?',
          'Bonjour ! Sam est là ?',
          'Hallo! Ist Sam hier?',
          '¡Hola! ¿Está Sam aquí?',
          'Olá! O Sam está aqui?',
          'Ciao! Sam è qui?'
        ),
        line(
          'No, he [is] at home.',
          'Нет, он дома.',
          'Non, il est chez lui.',
          'Nein, er ist zu Hause.',
          'No, está en casa.',
          'Não, está em casa.',
          'No, è a casa.'
        ),
        line('And Ana?', 'А Ана?', 'Et Ana ?', 'Und Ana?', '¿Y Ana?', 'E a Ana?', 'E Ana?'),
        line(
          'She is here.',
          'Она здесь.',
          'Elle est là.',
          'Sie ist hier.',
          'Está aquí.',
          'Está aqui.',
          'È qui.'
        ),
      ],
    },
    {
      title: 'A pet photo',
      context: line(
        'Two friends look at a photo.',
        'Друзья смотрят фото.',
        'Deux amis regardent une photo.',
        'Zwei Freunde sehen ein Foto an.',
        'Dos amigos miran una foto.',
        'Dois amigos veem uma fotografia.',
        'Due amici guardano una foto.'
      ),
      task: line(
        'Talk about a pet you have.',
        'Расскажите о своём питомце.',
        'Parlez de votre animal.',
        'Erzähle von deinem Haustier.',
        'Habla de tu mascota.',
        'Fala do teu animal.',
        'Parla del tuo animale.'
      ),
      distractors: ['has', 'are'],
      turns: [
        line(
          'Is it your cat?',
          'Это твой кот?',
          'C’est ton chat ?',
          'Ist das deine Katze?',
          '¿Es tu gato?',
          'É o teu gato?',
          'È il tuo gatto?'
        ),
        line(
          'Yes, it is. I [have] two cats.',
          'Да, мой. У меня два кота.',
          'Oui, c’est mon chat. J’ai deux chats.',
          'Ja, das ist meine Katze. Ich habe zwei Katzen.',
          'Sí, es mi gato. Tengo dos gatos.',
          'Sim, é o meu gato. Tenho dois gatos.',
          'Sì, è il mio gatto. Ho due gatti.'
        ),
        line(
          'Is that your bag?',
          'Это твоя сумка?',
          'C’est ton sac ?',
          'Ist das deine Tasche?',
          '¿Es tu bolso?',
          'É a tua mala?',
          'È la tua borsa?'
        ),
        line(
          'No, it is Ana’s bag.',
          'Нет, это сумка Аны.',
          'Non, c’est le sac d’Ana.',
          'Nein, das ist Anas Tasche.',
          'No, es el bolso de Ana.',
          'Não, é a mala da Ana.',
          'No, è la borsa di Ana.'
        ),
      ],
    },
    {
      title: 'Ready to play',
      context: line(
        'Two children want to play ball.',
        'Дети хотят поиграть в мяч.',
        'Deux enfants veulent jouer au ballon.',
        'Zwei Kinder wollen Ball spielen.',
        'Dos niños quieren jugar a la pelota.',
        'Duas crianças querem jogar à bola.',
        'Due bambini vogliono giocare a palla.'
      ),
      task: line(
        'Find out who has the ball.',
        'Узнайте, у кого мяч.',
        'Demandez qui a le ballon.',
        'Finde heraus, wer den Ball hat.',
        'Averigua quién tiene la pelota.',
        'Descobre quem tem a bola.',
        'Scopri chi ha la palla.'
      ),
      distractors: ['have', 'am'],
      turns: [
        line(
          'I have a bag, but no ball.',
          'У меня сумка, но нет мяча.',
          'J’ai un sac, mais pas de ballon.',
          'Ich habe eine Tasche, aber keinen Ball.',
          'Tengo un bolso, pero no una pelota.',
          'Tenho uma mala, mas não tenho bola.',
          'Ho una borsa, ma non una palla.'
        ),
        line(
          'Sam [has] a ball.',
          'У Сэма есть мяч.',
          'Sam a un ballon.',
          'Sam hat einen Ball.',
          'Sam tiene una pelota.',
          'O Sam tem uma bola.',
          'Sam ha una palla.'
        ),
        line(
          'Is he here?',
          'Он здесь?',
          'Il est là ?',
          'Ist er hier?',
          '¿Está aquí?',
          'Está aqui?',
          'È qui?'
        ),
        line(
          'Yes, look!',
          'Да, смотри!',
          'Oui, regarde !',
          'Ja, schau!',
          '¡Sí, mira!',
          'Sim, olha!',
          'Sì, guarda!'
        ),
      ],
    },
    {
      title: 'On the phone',
      context: line(
        'A friend calls from home.',
        'Друг звонит из дома.',
        'Un ami appelle de chez lui.',
        'Ein Freund ruft von zu Hause an.',
        'Un amigo llama desde casa.',
        'Um amigo liga de casa.',
        'Un amico chiama da casa.'
      ),
      task: line(
        'Say where you and your friends are.',
        'Скажите, где вы и ваши друзья.',
        'Dites où vous êtes, vous et vos amis.',
        'Sage, wo du und deine Freunde seid.',
        'Di dónde estáis tú y tus amigos.',
        'Diz onde estão os teus amigos e tu.',
        'Di’ dove siete tu e i tuoi amici.'
      ),
      distractors: ['is', 'am'],
      turns: [
        line(
          'Hello! Are you at home?',
          'Привет! Ты дома?',
          'Salut ! Tu es chez toi ?',
          'Hallo! Bist du zu Hause?',
          '¡Hola! ¿Estás en casa?',
          'Olá! Estás em casa?',
          'Ciao! Sei a casa?'
        ),
        line(
          'Yes, we [are] at home.',
          'Да, мы дома.',
          'Oui, nous sommes chez nous.',
          'Ja, wir sind zu Hause.',
          'Sí, estamos en casa.',
          'Sim, estamos em casa.',
          'Sì, siamo a casa.'
        ),
        line(
          'Are Sam and Ana there?',
          'Сэм и Ана там?',
          'Sam et Ana sont là ?',
          'Sind Sam und Ana dort?',
          '¿Están Sam y Ana allí?',
          'O Sam e a Ana estão aí?',
          'Sam e Ana sono lì?'
        ),
        line(
          'No, they are not here.',
          'Нет, их здесь нет.',
          'Non, ils ne sont pas là.',
          'Nein, sie sind nicht hier.',
          'No, no están aquí.',
          'Não, não estão aqui.',
          'No, non sono qui.'
        ),
      ],
    },
  ],
  [
    {
      prompt: 'Is Ana at home?',
      options: ['Yes, she is.', 'Yes, I am.', 'Yes, they are.'],
      answerIndex: 0,
      completed: 'Yes, she is.',
      explanation: line(
        'Answer about Ana with she.',
        'Отвечайте об Ане с she.',
        'Répondez à propos d’Ana avec she.',
        'Antworte über Ana mit she.',
        'Responde sobre Ana con she.',
        'Responde sobre a Ana com she.',
        'Rispondi su Ana con she.'
      ),
    },
    {
      prompt: 'Who has a ball?',
      options: ['I am at home.', 'Sam has a ball.', 'Good night.'],
      answerIndex: 1,
      completed: 'Sam has a ball.',
      explanation: line(
        'Name the person who has the ball.',
        'Назовите того, у кого мяч.',
        'Nommez la personne qui a le ballon.',
        'Nenne die Person, die den Ball hat.',
        'Nombra a quien tiene la pelota.',
        'Diz quem tem a bola.',
        'Indica chi ha la palla.'
      ),
    },
  ]
);
