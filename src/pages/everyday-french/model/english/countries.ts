import { buildLesson, line } from './buildLesson';

export default buildLesson(
  'countries',
  line(
    'Use “I’m from” with a country and “I’m” with a nationality. Start both with a capital letter. “I’m from Brazil. I’m Brazilian.”',
    'Перед названием страны ставьте «I’m from», а перед словом, обозначающим национальность, — «I’m». В английском и то и другое пишется с заглавной буквы. «I’m from Brazil. I’m Brazilian.»',
    'Utilisez « I’m from » devant un nom de pays et « I’m » devant un adjectif de nationalité. En anglais, les deux prennent une majuscule. « I’m from Brazil. I’m Brazilian. »',
    'Sag „I’m from“ vor einem Land und „I’m“ vor einer Nationalität. Im Englischen schreibst du beides groß. „I’m from Brazil. I’m Brazilian.“',
    'Usa «I’m from» con un país e «I’m» con una nacionalidad. En inglés, ambos se escriben con mayúscula inicial. «I’m from Brazil. I’m Brazilian.»',
    'Use «I’m from» com o nome do país e «I’m» com a nacionalidade. Em inglês, ambos se escrevem com maiúscula inicial. «I’m from Brazil. I’m Brazilian.»',
    'Usa «I’m from» prima del nome di un Paese e «I’m» prima di un aggettivo di nazionalità. In inglese entrambi si scrivono con l’iniziale maiuscola. «I’m from Brazil. I’m Brazilian.»'
  ),
  [
    {
      title: 'Paris',
      term: line('France', 'Франция', 'France', 'Frankreich', 'Francia', 'França', 'Francia'),
      turns: [
        line(
          'Where are you from?',
          'Ты откуда?',
          'Tu viens d’où ?',
          'Woher kommst du?',
          '¿De dónde eres?',
          'De onde és?',
          'Da dove vieni?'
        ),
        line(
          'I’m from [France].',
          'Я из Франции.',
          'Je viens de France.',
          'Ich komme aus Frankreich.',
          'Soy de Francia.',
          'Sou de França.',
          'Vengo dalla Francia.'
        ),
        line(
          'Oh, you’re French!',
          'А, ты француз!',
          'Ah, tu es français !',
          'Ach, du bist Franzose!',
          '¡Ah, eres francés!',
          'Ah, és francês!',
          'Ah, sei francese!'
        ),
      ],
      alternatives: ['French', 'Italy'],
      picture: '🇫🇷',
    },
    {
      title: 'Rome',
      term: line('Italy', 'Италия', 'Italie', 'Italien', 'Italia', 'Itália', 'Italia'),
      turns: [
        line(
          'Are you from Italy?',
          'Ты из Италии?',
          'Tu viens d’Italie ?',
          'Kommst du aus Italien?',
          '¿Eres de Italia?',
          'És de Itália?',
          'Vieni dall’Italia?'
        ),
        line(
          'Yes, I’m [Italian].',
          'Да, я итальянец.',
          'Oui, je suis italien.',
          'Ja, ich bin Italiener.',
          'Sí, soy italiano.',
          'Sim, sou italiano.',
          'Sì, sono italiano.'
        ),
        line(
          'Which city in Italy are you from?',
          'Из какого города в Италии ты родом?',
          'De quelle ville d’Italie viens-tu ?',
          'Aus welcher Stadt in Italien kommst du?',
          '¿De qué ciudad de Italia eres?',
          'De que cidade de Itália és?',
          'Di quale città italiana sei?'
        ),
      ],
      alternatives: ['Italy', 'Spanish'],
      picture: '🇮🇹',
    },
    {
      title: 'Madrid',
      term: line('Spain', 'Испания', 'Espagne', 'Spanien', 'España', 'Espanha', 'Spagna'),
      turns: [
        line(
          'Are you Italian?',
          'Ты итальянец?',
          'Tu es italien ?',
          'Bist du Italiener?',
          '¿Eres italiano?',
          'És italiano?',
          'Sei italiano?'
        ),
        line(
          'No, I’m from [Spain].',
          'Нет, я из Испании.',
          'Non, je viens d’Espagne.',
          'Nein, ich komme aus Spanien.',
          'No, soy de España.',
          'Não, sou de Espanha.',
          'No, vengo dalla Spagna.'
        ),
        line(
          'So you’re Spanish!',
          'Значит, ты испанец!',
          'Alors tu es espagnol !',
          'Dann bist du also Spanier!',
          '¡Entonces eres español!',
          'Então és espanhol!',
          'Allora sei spagnolo!'
        ),
      ],
      alternatives: ['Spanish', 'Portugal'],
      picture: '🇪🇸',
    },
    {
      title: 'Rio',
      term: line('Brazil', 'Бразилия', 'Brésil', 'Brasilien', 'Brasil', 'Brasil', 'Brasile'),
      turns: [
        line(
          'Where is Ana from?',
          'Откуда Ана?',
          'D’où vient Ana ?',
          'Woher kommt Ana?',
          '¿De dónde es Ana?',
          'De onde é a Ana?',
          'Da dove viene Ana?'
        ),
        line(
          'She’s from Brazil. She’s [Brazilian].',
          'Она из Бразилии. Она бразильянка.',
          'Elle vient du Brésil. Elle est brésilienne.',
          'Sie kommt aus Brasilien. Sie ist Brasilianerin.',
          'Es de Brasil. Es brasileña.',
          'É do Brasil. É brasileira.',
          'Viene dal Brasile. È brasiliana.'
        ),
        line(
          'Is she from Rio?',
          'Она из Рио?',
          'Elle vient de Rio ?',
          'Kommt sie aus Rio?',
          '¿Es de Río?',
          'É do Rio?',
          'Viene da Rio?'
        ),
      ],
      alternatives: ['Brazil', 'Mexican'],
      picture: '🇧🇷',
    },
    {
      title: 'Tokyo',
      term: line('Japan', 'Япония', 'Japon', 'Japan', 'Japón', 'Japão', 'Giappone'),
      turns: [
        line(
          'Are your friends Japanese?',
          'Твои друзья японцы?',
          'Tes amis sont japonais ?',
          'Sind deine Freunde Japaner?',
          '¿Tus amigos son japoneses?',
          'Os teus amigos são japoneses?',
          'I tuoi amici sono giapponesi?'
        ),
        line(
          'Yes, they’re from [Japan].',
          'Да, они из Японии.',
          'Oui, ils viennent du Japon.',
          'Ja, sie kommen aus Japan.',
          'Sí, son de Japón.',
          'Sim, são do Japão.',
          'Sì, vengono dal Giappone.'
        ),
        line(
          'Do they live in Tokyo?',
          'Они живут в Токио?',
          'Ils habitent à Tokyo ?',
          'Wohnen sie in Tokio?',
          '¿Viven en Tokio?',
          'Moram em Tóquio?',
          'Abitano a Tokyo?'
        ),
      ],
      alternatives: ['Japanese', 'China'],
      picture: '🇯🇵',
    },
    {
      title: 'Beijing',
      term: line('China', 'Китай', 'Chine', 'China', 'China', 'China', 'Cina'),
      turns: [
        line(
          'Where is Li from?',
          'Откуда Ли?',
          'D’où vient Li ?',
          'Woher kommt Li?',
          '¿De dónde es Li?',
          'De onde é o Li?',
          'Da dove viene Li?'
        ),
        line(
          'He’s from China. He’s [Chinese].',
          'Он из Китая. Он китаец.',
          'Il vient de Chine. Il est chinois.',
          'Er kommt aus China. Er ist Chinese.',
          'Es de China. Es chino.',
          'É da China. É chinês.',
          'Viene dalla Cina. È cinese.'
        ),
        line(
          'Is he from Beijing?',
          'Он из Пекина?',
          'Il vient de Pékin ?',
          'Kommt er aus Peking?',
          '¿Es de Pekín?',
          'É de Pequim?',
          'Viene da Pechino?'
        ),
      ],
      alternatives: ['China', 'Japanese'],
      picture: '🇨🇳',
    },
    {
      title: 'Toronto',
      term: line('Canada', 'Канада', 'Canada', 'Kanada', 'Canadá', 'Canadá', 'Canada'),
      turns: [
        line(
          'Are you Canadian?',
          'Ты канадец?',
          'Tu es canadien ?',
          'Bist du Kanadier?',
          '¿Eres canadiense?',
          'És canadiano?',
          'Sei canadese?'
        ),
        line(
          'Yes, I’m from [Canada].',
          'Да, я из Канады.',
          'Oui, je viens du Canada.',
          'Ja, ich komme aus Kanada.',
          'Sí, soy de Canadá.',
          'Sim, sou do Canadá.',
          'Sì, vengo dal Canada.'
        ),
        line(
          'Where in Canada?',
          'А откуда именно?',
          'D’où au Canada ?',
          'Woher genau in Kanada?',
          '¿De qué parte de Canadá?',
          'De que parte do Canadá?',
          'Di che parte del Canada?'
        ),
      ],
      alternatives: ['Canadian', 'France'],
      picture: '🇨🇦',
    },
    {
      title: 'Mexico City',
      term: line('Mexico', 'Мексика', 'Mexique', 'Mexiko', 'México', 'México', 'Messico'),
      turns: [
        line(
          'Is Luis from Mexico?',
          'Луис из Мексики?',
          'Luis vient du Mexique ?',
          'Kommt Luis aus Mexiko?',
          '¿Luis es de México?',
          'O Luis é do México?',
          'Luis viene dal Messico?'
        ),
        line(
          'Yes, he’s [Mexican].',
          'Да, он мексиканец.',
          'Oui, il est mexicain.',
          'Ja, er ist Mexikaner.',
          'Sí, es mexicano.',
          'Sim, é mexicano.',
          'Sì, è messicano.'
        ),
        line(
          'Does he live in Mexico City?',
          'Он живёт в Мехико?',
          'Il habite à Mexico ?',
          'Wohnt er in Mexiko-Stadt?',
          '¿Vive en Ciudad de México?',
          'Mora na Cidade do México?',
          'Abita a Città del Messico?'
        ),
      ],
      alternatives: ['Mexico', 'Canadian'],
      picture: '🇲🇽',
    },
    {
      title: 'Lisbon',
      term: line(
        'Portugal',
        'Португалия',
        'Portugal',
        'Portugal',
        'Portugal',
        'Portugal',
        'Portogallo'
      ),
      turns: [
        line(
          'Are you from Lisbon?',
          'Вы из Лиссабона?',
          'Vous venez de Lisbonne ?',
          'Kommt ihr aus Lissabon?',
          '¿Sois de Lisboa?',
          'São de Lisboa?',
          'Venite da Lisbona?'
        ),
        line(
          'Yes, we’re [Portuguese].',
          'Да, мы португальцы.',
          'Oui, nous sommes portugais.',
          'Ja, wir sind Portugiesen.',
          'Sí, somos portugueses.',
          'Sim, somos portugueses.',
          'Sì, siamo portoghesi.'
        ),
        line(
          'I love Portugal!',
          'Я люблю Португалию!',
          'J’adore le Portugal !',
          'Ich liebe Portugal!',
          '¡Me encanta Portugal!',
          'Adoro Portugal!',
          'Adoro il Portogallo!'
        ),
      ],
      alternatives: ['Portugal', 'Brazilian'],
      picture: '🇵🇹',
    },
    {
      title: 'Delhi',
      term: line('India', 'Индия', 'Inde', 'Indien', 'India', 'Índia', 'India'),
      turns: [
        line(
          'Is Priya Indian?',
          'Прия индианка?',
          'Priya est indienne ?',
          'Ist Priya Inderin?',
          '¿Priya es india?',
          'A Priya é indiana?',
          'Priya è indiana?'
        ),
        line(
          'Yes, she’s from [India].',
          'Да, она из Индии.',
          'Oui, elle vient d’Inde.',
          'Ja, sie kommt aus Indien.',
          'Sí, es de la India.',
          'Sim, é da Índia.',
          'Sì, viene dall’India.'
        ),
        line(
          'Does she live in Delhi?',
          'Она живёт в Дели?',
          'Elle habite à Delhi ?',
          'Wohnt sie in Delhi?',
          '¿Vive en Delhi?',
          'Mora em Deli?',
          'Abita a Delhi?'
        ),
      ],
      alternatives: ['Indian', 'Japan'],
      picture: '🇮🇳',
    },
  ]
);
