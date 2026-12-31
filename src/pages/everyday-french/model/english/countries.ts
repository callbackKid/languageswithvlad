import { buildLesson, line } from './buildLesson';

// Lesson 3 new vocabulary (strictly the 10 countries + 10 nationalities + from, where, in, not = 24):
export default buildLesson(
  'countries',
  line(
    'Learn ten countries and nationalities. Say “I am from Brazil. I am Brazilian.” and ask “Where are you from?”',
    'Выучите названия десяти стран и национальностей. Говорите «I am from Brazil. I am Brazilian.» и спрашивайте «Where are you from?»',
    'Apprenez dix pays et nationalités. Dites « I am from Brazil. I am Brazilian. » et demandez « Where are you from? »',
    'Lerne zehn Länder und Nationalitäten. Sage „I am from Brazil. I am Brazilian.“ und frage „Where are you from?“',
    'Aprende diez países y nacionalidades. Di «I am from Brazil. I am Brazilian.» y pregunta «Where are you from?»',
    'Aprenda dez países e nacionalidades. Diga «I am from Brazil. I am Brazilian.» e pergunte «Where are you from?»',
    'Impara dieci paesi e nazionalità. Di’ «I am from Brazil. I am Brazilian.» e chiedi «Where are you from?»'
  ),
  [
    {
      title: 'France',
      term: line('France', 'Франция', 'France', 'Frankreich', 'Francia', 'França', 'Francia'),
      example: 'I am from France. I am French.',
      picture: '🇫🇷',
      turns: [
        line(
          'Hello! Where are you from?',
          'Привет! Откуда ты?',
          'Bonjour ! D’où viens-tu ?',
          'Hallo! Woher kommst du?',
          '¡Hola! ¿De dónde eres?',
          'Olá! De onde és?',
          'Ciao! Di dove sei?'
        ),
        line(
          'I am from [France]. I am French.',
          'Я из Франции. Я француз.',
          'Je viens de France. Je suis français.',
          'Ich komme aus Frankreich. Ich bin Franzose.',
          'Soy de Francia. Soy francés.',
          'Sou de França. Sou francês.',
          'Vengo dalla Francia. Sono francese.'
        ),
        line(
          'Nice to meet you! I am Sam.',
          'Приятно познакомиться! Я Сэм.',
          'Ravi de te rencontrer ! Je suis Sam.',
          'Freut mich! Ich bin Sam.',
          '¡Mucho gusto! Soy Sam.',
          'Muito prazer! Eu sou o Sam.',
          'Piacere! Sono Sam.'
        ),
        line(
          'Nice to meet you, Sam!',
          'Приятно познакомиться, Сэм!',
          'Ravi de te rencontrer, Sam !',
          'Freut mich, Sam!',
          '¡Mucho gusto, Sam!',
          'Muito prazer, Sam!',
          'Piacere, Sam!'
        ),
      ],
      alternatives: ['Spain', 'Italy'],
    },
    {
      title: 'Italy',
      term: line('Italy', 'Италия', 'Italie', 'Italien', 'Italia', 'Itália', 'Italia'),
      example: 'She is from Italy. She is Italian.',
      picture: '🇮🇹',
      turns: [
        line(
          'Hi, Sam! Is Ana from France?',
          'Привет, Сэм! Ана из Франции?',
          'Salut, Sam ! Ana vient-elle de France ?',
          'Hi, Sam! Kommt Ana aus Frankreich?',
          '¡Hola, Sam! ¿Ana es de Francia?',
          'Olá, Sam! A Ana é de França?',
          'Ciao, Sam! Ana viene dalla Francia?'
        ),
        line(
          'No, she is not from France. She is from [Italy].',
          'Нет, она не из Франции. Она из Италии.',
          'Non, elle ne vient pas de France. Elle vient d’Italie.',
          'Nein, sie kommt nicht aus Frankreich. Sie kommt aus Italien.',
          'No, no es de Francia. Es de Italia.',
          'Não, ela não é de França. É de Itália.',
          'No, non viene dalla Francia. Viene dall’Italia.'
        ),
        line(
          'She is Italian!',
          'Она итальянка!',
          'Elle est italienne !',
          'Sie ist Italienerin!',
          '¡Es italiana!',
          'Ela é italiana!',
          'È italiana!'
        ),
        line(
          'Yes, she is in Italy.',
          'Да, она в Италии.',
          'Oui, elle est en Italie.',
          'Ja, sie ist in Italien.',
          'Sí, está en Italia.',
          'Sim, está em Itália.',
          'Sì, è in Italia.'
        ),
      ],
      alternatives: ['Japan', 'India'],
    },
    {
      title: 'Spain',
      term: line('Spain', 'Испания', 'Espagne', 'Spanien', 'España', 'Espanha', 'Spagna'),
      example: 'He is from Spain. He is Spanish.',
      picture: '🇪🇸',
      turns: [
        line(
          'Good morning! Where are you from?',
          'Доброе утро! Откуда ты?',
          'Bonjour ! D’où viens-tu ?',
          'Guten Morgen! Woher kommst du?',
          '¡Buenos días! ¿De dónde eres?',
          'Bom dia! De onde és?',
          'Buongiorno! Di dove sei?'
        ),
        line(
          'I am from [Spain]. I am Spanish.',
          'Я из Испании. Я испанец.',
          'Je viens d’Espagne. Je suis espagnol.',
          'Ich komme aus Spanien. Ich bin Spanier.',
          'Soy de España. Soy español.',
          'Sou de Espanha. Sou espanhol.',
          'Vengo dalla Spagna. Sono spagnolo.'
        ),
        line(
          'Nice! I am Ana.',
          'Здорово! Я Ана.',
          'Chouette ! Je suis Ana.',
          'Schön! Ich bin Ana.',
          '¡Qué bien! Soy Ana.',
          'Que bom! Eu sou a Ana.',
          'Bello! Sono Ana.'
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
      alternatives: ['Brazil', 'China'],
    },
    {
      title: 'Brazil',
      term: line('Brazil', 'Бразилия', 'Brésil', 'Brasilien', 'Brasil', 'Brasil', 'Brasile'),
      example: 'We are from Brazil. We are Brazilian.',
      picture: '🇧🇷',
      turns: [
        line(
          'Hi! Are you from Portugal?',
          'Привет! Вы из Португалии?',
          'Salut ! Venez-vous du Portugal ?',
          'Hi! Kommt ihr aus Portugal?',
          '¡Hola! ¿Sois de Portugal?',
          'Olá! São de Portugal?',
          'Ciao! Venite dal Portogallo?'
        ),
        line(
          'No, we are from [Brazil]. We are Brazilian.',
          'Нет, мы из Бразилии. Мы бразильцы.',
          'Non, nous venons du Brésil. Nous sommes brésiliens.',
          'Nein, wir kommen aus Brasilien. Wir sind Brasilianer.',
          'No, somos de Brasil. Somos brasileños.',
          'Não, somos do Brasil. Somos brasileiros.',
          'No, veniamo dal Brasile. Siamo brasiliani.'
        ),
        line(
          'Nice! I am in Brazil.',
          'Здорово! Я в Бразилии.',
          'Chouette ! Je suis au Brésil.',
          'Schön! Ich bin in Brasilien.',
          '¡Qué bien! Estoy en Brasil.',
          'Que bom! Estou no Brasil.',
          'Bello! Sono in Brasile.'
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
      alternatives: ['Mexico', 'Canada'],
    },
    {
      title: 'Japan',
      term: line('Japan', 'Япония', 'Japon', 'Japan', 'Japón', 'Japão', 'Giappone'),
      example: 'He is from Japan. He is Japanese.',
      picture: '🇯🇵',
      turns: [
        line(
          'Hello, Ana! Where is he from?',
          'Привет, Ана! Откуда он?',
          'Bonjour, Ana ! D’où vient-il ?',
          'Hallo, Ana! Woher kommt er?',
          '¡Hola, Ana! ¿De dónde es él?',
          'Olá, Ana! De onde é ele?',
          'Ciao, Ana! Di dove è lui?'
        ),
        line(
          'He is from [Japan]. He is Japanese.',
          'Он из Японии. Он японец.',
          'Il vient du Japon. Il est japonais.',
          'Er kommt aus Japan. Er ist Japaner.',
          'Es de Japón. Es japonés.',
          'Ele é do Japão. É japonês.',
          'Viene dal Giappone. È giapponese.'
        ),
        line(
          'Is he in Japan?',
          'Он в Японии?',
          'Est-il au Japon ?',
          'Ist er in Japan?',
          '¿Está en Japón?',
          'Ele está no Japão?',
          'È in Giappone?'
        ),
        line(
          'Yes, he is in Japan.',
          'Да, он в Японии.',
          'Oui, il est au Japon.',
          'Ja, er ist in Japan.',
          'Sí, está en Japón.',
          'Sim, está no Japão.',
          'Sì, è in Giappone.'
        ),
      ],
      alternatives: ['China', 'India'],
    },
    {
      title: 'China',
      term: line('China', 'Китай', 'Chine', 'China', 'China', 'China', 'Cina'),
      example: 'They are from China. They are Chinese.',
      picture: '🇨🇳',
      turns: [
        line(
          'Hello! Where are they from?',
          'Привет! Откуда они?',
          'Bonjour ! D’où viennent-ils ?',
          'Hallo! Woher kommen sie?',
          '¡Hola! ¿De dónde son?',
          'Olá! De onde são eles?',
          'Ciao! Di dove sono?'
        ),
        line(
          'They are from [China]. They are Chinese.',
          'Они из Китая. Они китайцы.',
          'Ils viennent de Chine. Ils sont chinois.',
          'Sie kommen aus China. Sie sind Chinesen.',
          'Son de China. Son chinos.',
          'Eles são da China. São chineses.',
          'Vengono dalla Cina. Sono cinesi.'
        ),
        line(
          'Are they in China?',
          'Они в Китае?',
          'Sont-ils en Chine ?',
          'Sind sie in China?',
          '¿Están en China?',
          'Estão na China?',
          'Sono in Cina?'
        ),
        line(
          'No, they are in Canada.',
          'Нет, они в Канаде.',
          'Non, ils sont au Canada.',
          'Nein, sie sind in Kanada.',
          'No, están en Canadá.',
          'Não, estão no Canadá.',
          'No, sono in Canada.'
        ),
      ],
      alternatives: ['Japan', 'France'],
    },
    {
      title: 'Canada',
      term: line('Canada', 'Канада', 'Canada', 'Kanada', 'Canadá', 'Canadá', 'Canada'),
      example: 'I am from Canada. I am Canadian.',
      picture: '🇨🇦',
      turns: [
        line(
          'Hi! I am Sam. I am from [Canada].',
          'Привет! Я Сэм. Я из Канады.',
          'Salut ! Je suis Sam. Je viens du Canada.',
          'Hi! Ich bin Sam. Ich komme aus Kanada.',
          '¡Hola! Soy Sam. Soy de Canadá.',
          'Olá! Eu sou o Sam. Sou do Canadá.',
          'Ciao! Sono Sam. Vengo dal Canada.'
        ),
        line(
          'You are Canadian! Nice to meet you!',
          'Ты канадец! Приятно познакомиться!',
          'Tu es canadien ! Ravie de te rencontrer !',
          'Du bist Kanadier! Freut mich!',
          '¡Eres canadiense! ¡Mucho gusto!',
          'És canadiano! Muito prazer!',
          'Sei canadese! Piacere!'
        ),
        line(
          'And Ana is in Canada.',
          'А Ана в Канаде.',
          'Et Ana est au Canada.',
          'Und Ana ist in Kanada.',
          'Y Ana está en Canadá.',
          'E a Ana está no Canadá.',
          'E Ana è in Canada.'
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
      alternatives: ['Brazil', 'Mexico'],
    },
    {
      title: 'Mexico',
      term: line('Mexico', 'Мексика', 'Mexique', 'Mexiko', 'México', 'México', 'Messico'),
      example: 'She is from Mexico. She is Mexican.',
      picture: '🇲🇽',
      turns: [
        line(
          'Hello, Ana! Are you Spanish?',
          'Привет, Ана! Ты испанка?',
          'Bonjour, Ana ! Es-tu espagnole ?',
          'Hallo, Ana! Bist du Spanierin?',
          '¡Hola, Ana! ¿Eres española?',
          'Olá, Ana! És espanhola?',
          'Ciao, Ana! Sei spagnola?'
        ),
        line(
          'No, I am not Spanish. I am from [Mexico].',
          'Нет, я не испанка. Я из Мексики.',
          'Non, je ne suis pas espagnole. Je viens du Mexique.',
          'Nein, ich bin keine Spanierin. Ich komme aus Mexiko.',
          'No, no soy española. Soy de México.',
          'Não, não sou espanhola. Sou do México.',
          'No, non sono spagnola. Vengo dal Messico.'
        ),
        line(
          'You are Mexican!',
          'Ты мексиканка!',
          'Tu es mexicaine !',
          'Du bist Mexikanerin!',
          '¡Eres mexicana!',
          'És mexicana!',
          'Sei messicana!'
        ),
        line(
          'Yes, and I am in Spain.',
          'Да, и я в Испании.',
          'Oui, et je suis en Espagne.',
          'Ja, und ich bin in Spanien.',
          'Sí, y estoy en España.',
          'Sim, e estou em Espanha.',
          'Sì, e sono in Spagna.'
        ),
      ],
      alternatives: ['Spain', 'Portugal'],
    },
    {
      title: 'Portugal',
      term: line(
        'Portugal',
        'Португалия',
        'Portugal',
        'Portugal',
        'Portugal',
        'Portugal',
        'Portogallo'
      ),
      example: 'We are from Portugal. We are Portuguese.',
      picture: '🇵🇹',
      turns: [
        line(
          'Hello! Where are you from?',
          'Привет! Откуда вы?',
          'Bonjour ! D’où venez-vous ?',
          'Hallo! Woher kommt ihr?',
          '¡Hola! ¿De dónde sois?',
          'Olá! De onde são?',
          'Ciao! Di dove siete?'
        ),
        line(
          'We are from [Portugal]. We are Portuguese.',
          'Мы из Португалии. Мы португальцы.',
          'Nous venons du Portugal. Nous sommes portugais.',
          'Wir kommen aus Portugal. Wir sind Portugiesen.',
          'Somos de Portugal. Somos portugueses.',
          'Somos de Portugal. Somos portugueses.',
          'Veniamo dal Portogallo. Siamo portoghesi.'
        ),
        line(
          'Nice! I am in Portugal.',
          'Здорово! Я в Португалии.',
          'Chouette ! Je suis au Portugal.',
          'Schön! Ich bin in Portugal.',
          '¡Qué bien! Estoy en Portugal.',
          'Que bom! Estou em Portugal.',
          'Bello! Sono in Portogallo.'
        ),
        line(
          'Goodbye!',
          'До свидания!',
          'Au revoir !',
          'Auf Wiedersehen!',
          '¡Adiós!',
          'Adeus!',
          'Arrivederci!'
        ),
      ],
      alternatives: ['Brazil', 'Italy'],
    },
    {
      title: 'India',
      term: line('India', 'Индия', 'Inde', 'Indien', 'India', 'Índia', 'India'),
      example: 'He is from India. He is Indian.',
      picture: '🇮🇳',
      turns: [
        line(
          'Hi, Ana! Where is Sam from?',
          'Привет, Ана! Откуда Сэм?',
          'Salut, Ana ! D’où vient Sam ?',
          'Hi, Ana! Woher kommt Sam?',
          '¡Hola, Ana! ¿De dónde es Sam?',
          'Olá, Ana! De onde é o Sam?',
          'Ciao, Ana! Di dove è Sam?'
        ),
        line(
          'He is from [India]. He is Indian.',
          'Он из Индии. Он индиец.',
          'Il vient d’Inde. Il est indien.',
          'Er kommt aus Indien. Er ist Inder.',
          'Es de India. Es indio.',
          'Ele é da Índia. É indiano.',
          'Viene dall’India. È indiano.'
        ),
        line(
          'Is he in India?',
          'Он в Индии?',
          'Est-il en Inde ?',
          'Ist er in Indien?',
          '¿Está en India?',
          'Ele está na Índia?',
          'È in India?'
        ),
        line(
          'No, he is in France.',
          'Нет, он во Франции.',
          'Non, il est en France.',
          'Nein, er ist in Frankreich.',
          'No, está en Francia.',
          'Não, está em França.',
          'No, è in Francia.'
        ),
      ],
      alternatives: ['Italy', 'China'],
    },
  ]
);
