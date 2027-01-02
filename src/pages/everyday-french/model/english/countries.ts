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
      term: line('France', 'Франция', 'France', 'Frankreich', 'Francia', 'França', 'Francia'),
      example: 'I am from France. I am French.',
      picture: '🇫🇷',
    },
    {
      term: line('Italy', 'Италия', 'Italie', 'Italien', 'Italia', 'Itália', 'Italia'),
      example: 'She is from Italy. She is Italian.',
      picture: '🇮🇹',
    },
    {
      term: line('Spain', 'Испания', 'Espagne', 'Spanien', 'España', 'Espanha', 'Spagna'),
      example: 'He is from Spain. He is Spanish.',
      picture: '🇪🇸',
    },
    {
      term: line('Brazil', 'Бразилия', 'Brésil', 'Brasilien', 'Brasil', 'Brasil', 'Brasile'),
      example: 'We are from Brazil. We are Brazilian.',
      picture: '🇧🇷',
    },
    {
      term: line('Japan', 'Япония', 'Japon', 'Japan', 'Japón', 'Japão', 'Giappone'),
      example: 'He is from Japan. He is Japanese.',
      picture: '🇯🇵',
    },
    {
      term: line('China', 'Китай', 'Chine', 'China', 'China', 'China', 'Cina'),
      example: 'They are from China. They are Chinese.',
      picture: '🇨🇳',
    },
    {
      term: line('Canada', 'Канада', 'Canada', 'Kanada', 'Canadá', 'Canadá', 'Canada'),
      example: 'I am from Canada. I am Canadian.',
      picture: '🇨🇦',
    },
    {
      term: line('Mexico', 'Мексика', 'Mexique', 'Mexiko', 'México', 'México', 'Messico'),
      example: 'She is from Mexico. She is Mexican.',
      picture: '🇲🇽',
    },
    {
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
    },
    {
      term: line('India', 'Индия', 'Inde', 'Indien', 'India', 'Índia', 'India'),
      example: 'He is from India. He is Indian.',
      picture: '🇮🇳',
    },
  ],
  [
    {
      title: 'First class',
      context: line(
        'New classmates introduce themselves.',
        'Новые однокурсники знакомятся.',
        'De nouveaux camarades se présentent.',
        'Neue Mitschüler stellen sich vor.',
        'Unos compañeros nuevos se presentan.',
        'Novos colegas apresentam-se.',
        'Nuovi compagni si presentano.'
      ),
      task: line(
        'Ask someone where they are from.',
        'Узнайте, откуда собеседник.',
        'Demandez à quelqu’un d’où il vient.',
        'Frage jemanden, woher er kommt.',
        'Pregunta a alguien de dónde es.',
        'Pergunta a alguém de onde é.',
        'Chiedi a qualcuno da dove viene.'
      ),
      distractors: ['in', 'at'],
      turns: [
        line(
          'Hi! Where are you [from]?',
          'Привет! Откуда ты?',
          'Salut ! Tu viens d’où ?',
          'Hallo! Woher kommst du?',
          '¡Hola! ¿De dónde eres?',
          'Olá! De onde és?',
          'Ciao! Di dove sei?'
        ),
        line(
          'I am from Brazil. And you?',
          'Я из Бразилии. А ты?',
          'Je viens du Brésil. Et toi ?',
          'Ich komme aus Brasilien. Und du?',
          'Soy de Brasil. ¿Y tú?',
          'Sou do Brasil. E tu?',
          'Vengo dal Brasile. E tu?'
        ),
        line(
          'I am from Japan.',
          'Я из Японии.',
          'Je viens du Japon.',
          'Ich komme aus Japan.',
          'Soy de Japón.',
          'Sou do Japão.',
          'Vengo dal Giappone.'
        ),
        line(
          'Nice to meet you!',
          'Приятно познакомиться!',
          'Enchanté !',
          'Freut mich!',
          '¡Mucho gusto!',
          'Muito prazer!',
          'Piacere!'
        ),
      ],
    },
    {
      title: 'A guess',
      context: line(
        'Two people meet at an event.',
        'Двое знакомятся на мероприятии.',
        'Deux personnes se rencontrent à un événement.',
        'Zwei Leute treffen sich bei einer Veranstaltung.',
        'Dos personas se conocen en un evento.',
        'Duas pessoas conhecem-se num evento.',
        'Due persone si incontrano a un evento.'
      ),
      task: line(
        'Correct a nationality someone guesses.',
        'Поправьте собеседника, если он ошибся с национальностью.',
        'Corrigez une nationalité mal devinée.',
        'Korrigiere eine falsch geratene Nationalität.',
        'Corrige una nacionalidad mal adivinada.',
        'Corrige uma nacionalidade mal adivinhada.',
        'Correggi una nazionalità indovinata male.'
      ),
      distractors: ['France', 'Portugal'],
      turns: [
        line(
          'Are you French?',
          'Ты француз?',
          'Tu es français ?',
          'Bist du Franzose?',
          '¿Eres francés?',
          'És francês?',
          'Sei francese?'
        ),
        line(
          'No, I am [Italian].',
          'Нет, я итальянец.',
          'Non, je suis italien.',
          'Nein, ich bin Italiener.',
          'No, soy italiano.',
          'Não, sou italiano.',
          'No, sono italiano.'
        ),
        line(
          'Oh! From Italy?',
          'О! Из Италии?',
          'Ah ! D’Italie ?',
          'Oh! Aus Italien?',
          '¡Ah! ¿De Italia?',
          'Ah! De Itália?',
          'Ah! Dall’Italia?'
        ),
        line(
          'Yes, that’s right.',
          'Да, верно.',
          'Oui, c’est ça.',
          'Ja, genau.',
          'Sí, eso es.',
          'Sim, é isso.',
          'Sì, esatto.'
        ),
      ],
    },
    {
      title: 'A friend’s photo',
      context: line(
        'Ana shows a photo of a friend.',
        'Ана показывает фото друга.',
        'Ana montre une photo d’un ami.',
        'Ana zeigt ein Foto von einem Freund.',
        'Ana enseña una foto de un amigo.',
        'A Ana mostra uma fotografia de um amigo.',
        'Ana mostra la foto di un amico.'
      ),
      task: line(
        'Introduce a friend and say their country.',
        'Представьте друга и назовите его страну.',
        'Présentez un ami et son pays.',
        'Stelle einen Freund vor und nenne sein Land.',
        'Presenta a un amigo y di su país.',
        'Apresenta um amigo e diz o seu país.',
        'Presenta un amico e indica il suo paese.'
      ),
      distractors: ['am', 'are'],
      turns: [
        line(
          'This is my friend Sam.',
          'Это мой друг Сэм.',
          'C’est mon ami Sam.',
          'Das ist mein Freund Sam.',
          'Es mi amigo Sam.',
          'Este é o meu amigo Sam.',
          'Questo è il mio amico Sam.'
        ),
        line(
          'Oh, where is Sam from?',
          'О, откуда Сэм?',
          'Ah, d’où vient Sam ?',
          'Oh, woher kommt Sam?',
          'Ah, ¿de dónde es Sam?',
          'Ah, de onde é o Sam?',
          'Oh, di dov’è Sam?'
        ),
        line(
          'He [is] from Canada.',
          'Он из Канады.',
          'Il vient du Canada.',
          'Er kommt aus Kanada.',
          'Es de Canadá.',
          'É do Canadá.',
          'Viene dal Canada.'
        ),
        line(
          'I’m from Canada, too!',
          'Я тоже из Канады!',
          'Moi aussi, je viens du Canada !',
          'Ich komme auch aus Kanada!',
          '¡Yo también soy de Canadá!',
          'Também sou do Canadá!',
          'Anch’io vengo dal Canada!'
        ),
      ],
    },
    {
      title: 'Two countries',
      context: line(
        'Two visitors compare where they come from.',
        'Два туриста говорят, откуда они.',
        'Deux visiteurs comparent leurs origines.',
        'Zwei Besucher sprechen über ihre Herkunft.',
        'Dos visitantes hablan de su origen.',
        'Dois visitantes falam da sua origem.',
        'Due visitatori parlano delle proprie origini.'
      ),
      task: line(
        'Say your country and nationality.',
        'Назовите страну и национальность.',
        'Dites votre pays et votre nationalité.',
        'Nenne dein Land und deine Nationalität.',
        'Di tu país y tu nacionalidad.',
        'Diz o teu país e a tua nacionalidade.',
        'Di’ il tuo paese e la tua nazionalità.'
      ),
      distractors: ['China', 'Chinese'],
      turns: [
        line(
          'Are you from China?',
          'Ты из Китая?',
          'Tu viens de Chine ?',
          'Kommst du aus China?',
          '¿Eres de China?',
          'És da China?',
          'Vieni dalla Cina?'
        ),
        line(
          'No, I am from India.',
          'Нет, я из Индии.',
          'Non, je viens d’Inde.',
          'Nein, ich komme aus Indien.',
          'No, soy de la India.',
          'Não, sou da Índia.',
          'No, vengo dall’India.'
        ),
        line(
          'So you are [Indian]?',
          'Значит, ты индиец?',
          'Donc tu es indien ?',
          'Dann bist du Inder?',
          'Entonces, ¿eres indio?',
          'Então és indiano?',
          'Quindi sei indiano?'
        ),
        line(
          'Yes. Where are you from?',
          'Да. А ты откуда?',
          'Oui. Tu viens d’où ?',
          'Ja. Woher kommst du?',
          'Sí. ¿De dónde eres tú?',
          'Sim. De onde és tu?',
          'Sì. E tu di dove sei?'
        ),
      ],
    },
  ],
  [
    {
      prompt: 'Where are you from?',
      options: ['I am fine.', 'I am from Spain.', 'I have a bag.'],
      answerIndex: 1,
      completed: 'I am from Spain.',
      explanation: line(
        'Give the name of a country.',
        'Назовите страну.',
        'Donnez le nom d’un pays.',
        'Nenne ein Land.',
        'Di el nombre de un país.',
        'Diz o nome de um país.',
        'Di’ il nome di un paese.'
      ),
    },
    {
      prompt: 'Are you Canadian? (You are Indian, not Canadian.)',
      options: ['Yes, I am.', 'I am Canadian.', 'No, I am Indian.'],
      answerIndex: 2,
      completed: 'No, I am Indian.',
      explanation: line(
        'Correct the guess with your nationality.',
        'Исправьте предположение, назвав национальность.',
        'Corrigez en donnant votre nationalité.',
        'Korrigiere die Vermutung mit deiner Nationalität.',
        'Corrige la suposición con tu nacionalidad.',
        'Corrige a suposição com a tua nacionalidade.',
        'Correggi l’ipotesi indicando la nazionalità.'
      ),
    },
  ]
);
