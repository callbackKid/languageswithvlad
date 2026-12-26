import { buildLesson, line } from './buildLesson';

export default buildLesson(
  'questions',
  line(
    'Put am, is or are before the person in a question. Use “Do you have…?” or “Does she have…?” Start with what, who, where, when, why or how to ask for details.',
    'В вопросе ставьте am, is или are перед подлежащим. Чтобы спросить, есть ли у кого-то что-то, используйте «Do you have…?» или «Does she have…?». Чтобы узнать подробности, начните с what, who, where, when, why или how.',
    'Dans une question, placez am, is ou are avant le sujet. Utilisez « Do you have…? » ou « Does she have…? » pour demander si quelqu’un a quelque chose. Pour plus de précisions, commencez par what, who, where, when, why ou how.',
    'Stell am, is oder are in Fragen vor das Subjekt. Frag mit „Do you have…?“ oder „Does she have…?“, ob jemand etwas hat. Für genauere Informationen beginnst du mit what, who, where, when, why oder how.',
    'En las preguntas, pon am, is o are delante del sujeto. Usa «Do you have…?» o «Does she have…?» para preguntar si alguien tiene algo. Para pedir más detalles, empieza con what, who, where, when, why o how.',
    'Nas perguntas, coloque am, is ou are antes do sujeito. Use «Do you have…?» ou «Does she have…?» para perguntar se alguém tem alguma coisa. Para saber mais, comece com what, who, where, when, why ou how.',
    'Nelle domande metti am, is o are prima del soggetto. Usa «Do you have…?» o «Does she have…?» per chiedere se qualcuno ha qualcosa. Per chiedere dettagli, inizia con what, who, where, when, why o how.'
  ),
  [
    {
      title: 'Leaving home',
      term: line(
        'Are you ready?',
        'Вы готовы?',
        'Vous êtes prêt ?',
        'Bist du bereit?',
        '¿Estás listo?',
        'Está pronto?',
        'Sei pronto?'
      ),
      turns: [
        line(
          '[Are] you ready?',
          'Вы готовы?',
          'Vous êtes prêt ?',
          'Bist du bereit?',
          '¿Estás listo?',
          'Está pronto?',
          'Sei pronto?'
        ),
        line(
          'Yes, I am.',
          'Да, готов.',
          'Oui, je suis prêt.',
          'Ja, bin ich.',
          'Sí, estoy listo.',
          'Sim, estou.',
          'Sì, sono pronto.'
        ),
        line(
          'Good. Let’s go!',
          'Хорошо. Пойдёмте!',
          'Bien. Allons-y !',
          'Gut. Los geht’s!',
          'Bien. ¡Vamos!',
          'Muito bem. Vamos!',
          'Bene. Andiamo!'
        ),
      ],
      alternatives: ['Is', 'Am'],
    },
    {
      title: 'A visitor',
      term: line(
        'Is she here?',
        'Она здесь?',
        'Elle est là ?',
        'Ist sie hier?',
        '¿Ella está aquí?',
        'Ela está cá?',
        'Lei è qui?'
      ),
      turns: [
        line(
          '[Is] Eva here?',
          'Ева здесь?',
          'Eva est là ?',
          'Ist Eva hier?',
          '¿Está Eva aquí?',
          'A Eva está cá?',
          'Eva è qui?'
        ),
        line(
          'Yes, she’s upstairs.',
          'Да, она наверху.',
          'Oui, elle est à l’étage.',
          'Ja, sie ist oben.',
          'Sí, está arriba.',
          'Sim, está lá em cima.',
          'Sì, è di sopra.'
        ),
        line(
          'Can you call her, please?',
          'Можете её позвать, пожалуйста?',
          'Vous pouvez l’appeler, s’il vous plaît ?',
          'Kannst du sie bitte rufen?',
          '¿Puedes llamarla, por favor?',
          'Pode chamá-la, por favor?',
          'Puoi chiamarla, per favore?'
        ),
      ],
      alternatives: ['Are', 'Do'],
    },
    {
      title: 'Writing',
      term: line(
        'Do you have a pen?',
        'У вас есть ручка?',
        'Vous avez un stylo ?',
        'Hast du einen Stift?',
        '¿Tienes un boli?',
        'Tem uma caneta?',
        'Hai una penna?'
      ),
      turns: [
        line(
          '[Do] you have a pen?',
          'У вас есть ручка?',
          'Vous avez un stylo ?',
          'Hast du einen Stift?',
          '¿Tienes un boli?',
          'Tem uma caneta?',
          'Hai una penna?'
        ),
        line(
          'Yes, here you are.',
          'Да, держите.',
          'Oui, tenez.',
          'Ja, hier, bitte.',
          'Sí, toma.',
          'Sim, aqui tem.',
          'Sì, ecco a te.'
        ),
        line(
          'Thanks for the pen.',
          'Спасибо за ручку.',
          'Merci pour le stylo.',
          'Danke für den Stift.',
          'Gracias por el boli.',
          'Obrigado pela caneta.',
          'Grazie per la penna.'
        ),
      ],
      alternatives: ['Does', 'Are'],
    },
    {
      title: 'A lift',
      term: line(
        'Does he have a car?',
        'У него есть машина?',
        'Il a une voiture ?',
        'Hat er ein Auto?',
        '¿Él tiene coche?',
        'Ele tem carro?',
        'Lui ha la macchina?'
      ),
      turns: [
        line(
          '[Does] Leo have a car?',
          'У Лео есть машина?',
          'Léo a une voiture ?',
          'Hat Leo ein Auto?',
          '¿Tiene coche Leo?',
          'O Leo tem carro?',
          'Leo ha la macchina?'
        ),
        line(
          'Yes, he does.',
          'Да, есть.',
          'Oui, il en a une.',
          'Ja, hat er.',
          'Sí, tiene.',
          'Sim, tem.',
          'Sì, ce l’ha.'
        ),
        line(
          'Can he drive us home?',
          'Он может отвезти нас домой?',
          'Il peut nous ramener à la maison ?',
          'Kann er uns nach Hause fahren?',
          '¿Puede llevarnos a casa en coche?',
          'Pode levar-nos a casa de carro?',
          'Può accompagnarci a casa in macchina?'
        ),
      ],
      alternatives: ['Do', 'Is'],
    },
    {
      title: 'A name',
      term: line('what', 'что', 'que / quoi', 'was', 'qué', 'o que', 'che cosa'),
      turns: [
        line(
          '[What] is your name?',
          'Как вас зовут?',
          'Comment vous appelez-vous ?',
          'Wie heißt du?',
          '¿Cómo te llamas?',
          'Como se chama?',
          'Come ti chiami?'
        ),
        line(
          'My name is Jo.',
          'Меня зовут Джо.',
          'Je m’appelle Jo.',
          'Ich heiße Jo.',
          'Me llamo Jo.',
          'Chamo-me Jo.',
          'Mi chiamo Jo.'
        ),
        line(
          'Nice to meet you, Jo.',
          'Приятно познакомиться, Джо.',
          'Enchanté, Jo.',
          'Freut mich, Jo.',
          'Encantado, Jo.',
          'Muito prazer, Jo.',
          'Piacere, Jo.'
        ),
      ],
      alternatives: ['Where', 'When'],
    },
    {
      title: 'A friend',
      term: line('who', 'кто', 'qui', 'wer', 'quién', 'quem', 'chi'),
      turns: [
        line(
          '[Who] is that girl?',
          'Кто эта девочка?',
          'Qui est cette fille ?',
          'Wer ist das Mädchen da?',
          '¿Quién es esa chica?',
          'Quem é aquela rapariga?',
          'Chi è quella ragazza?'
        ),
        line(
          'She’s my friend Kim.',
          'Это моя подруга Ким.',
          'C’est mon amie Kim.',
          'Das ist meine Freundin Kim.',
          'Es mi amiga Kim.',
          'É a minha amiga Kim.',
          'È la mia amica Kim.'
        ),
        line(
          'How old is Kim?',
          'Сколько лет Ким?',
          'Quel âge a Kim ?',
          'Wie alt ist Kim?',
          '¿Cuántos años tiene Kim?',
          'Quantos anos tem a Kim?',
          'Quanti anni ha Kim?'
        ),
      ],
      alternatives: ['When', 'Why'],
    },
    {
      title: 'A lost bag',
      term: line('where', 'где', 'où', 'wo', 'dónde', 'onde', 'dove'),
      turns: [
        line(
          '[Where] is my bag?',
          'Где моя сумка?',
          'Où est mon sac ?',
          'Wo ist meine Tasche?',
          '¿Dónde está mi bolso?',
          'Onde está a minha mala?',
          'Dov’è la mia borsa?'
        ),
        line(
          'It’s under the chair.',
          'Она под стулом.',
          'Il est sous la chaise.',
          'Sie ist unter dem Stuhl.',
          'Está debajo de la silla.',
          'Está debaixo da cadeira.',
          'È sotto la sedia.'
        ),
        line(
          'Oh, there it is!',
          'А, вот она!',
          'Ah, le voilà !',
          'Ach, da ist sie ja!',
          '¡Ah, ahí está!',
          'Ah, ali está ela!',
          'Ah, eccola!'
        ),
      ],
      alternatives: ['Who', 'When'],
    },
    {
      title: 'A date',
      term: line('when', 'когда', 'quand', 'wann', 'cuándo', 'quando', 'quando'),
      turns: [
        line(
          '[When] is your birthday?',
          'Когда у вас день рождения?',
          'Quand est votre anniversaire ?',
          'Wann hast du Geburtstag?',
          '¿Cuándo es tu cumpleaños?',
          'Quando faz anos?',
          'Quando è il tuo compleanno?'
        ),
        line(
          'It’s in May.',
          'В мае.',
          'C’est en mai.',
          'Im Mai.',
          'En mayo.',
          'Em maio.',
          'A maggio.'
        ),
        line(
          'Mine is in May too!',
          'У меня тоже в мае!',
          'Le mien aussi est en mai !',
          'Ich habe auch im Mai Geburtstag!',
          '¡El mío también es en mayo!',
          'Também faço anos em maio!',
          'Anche il mio è a maggio!'
        ),
      ],
      alternatives: ['Where', 'Who'],
    },
    {
      title: 'A smile',
      term: line('why', 'почему', 'pourquoi', 'warum', 'por qué', 'porquê', 'perché'),
      turns: [
        line(
          '[Why] are you happy?',
          'Почему вы так рады?',
          'Pourquoi êtes-vous si content ?',
          'Warum bist du so glücklich?',
          '¿Por qué estás tan contento?',
          'Porque é que está tão contente?',
          'Perché sei così felice?'
        ),
        line(
          'Because it’s my birthday.',
          'Потому что у меня день рождения.',
          'Parce que c’est mon anniversaire.',
          'Weil ich Geburtstag habe.',
          'Porque es mi cumpleaños.',
          'Porque faço anos.',
          'Perché è il mio compleanno.'
        ),
        line(
          'Happy birthday!',
          'С днём рождения!',
          'Joyeux anniversaire !',
          'Alles Gute zum Geburtstag!',
          '¡Feliz cumpleaños!',
          'Parabéns!',
          'Buon compleanno!'
        ),
      ],
      alternatives: ['Who', 'Where'],
    },
    {
      title: 'Age',
      term: line('how', 'как', 'comment', 'wie', 'cómo', 'como', 'come'),
      turns: [
        line(
          '[How] old are you?',
          'Сколько вам лет?',
          'Quel âge avez-vous ?',
          'Wie alt bist du?',
          '¿Cuántos años tienes?',
          'Quantos anos tem?',
          'Quanti anni hai?'
        ),
        line(
          'I’m nine.',
          'Мне девять.',
          'J’ai neuf ans.',
          'Ich bin neun.',
          'Tengo nueve años.',
          'Tenho nove anos.',
          'Ho nove anni.'
        ),
        line(
          'I’m nine too!',
          'Мне тоже девять!',
          'Moi aussi, j’ai neuf ans !',
          'Ich bin auch neun!',
          '¡Yo también tengo nueve años!',
          'Também tenho nove anos!',
          'Anch’io ho nove anni!'
        ),
      ],
      alternatives: ['What', 'Who'],
    },
  ]
);
