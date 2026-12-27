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
      example: 'I’m from France. I’m French.',
      turns: [
        line(
          'Hi! Welcome to our language club. Where are you from?',
          'Привет! Добро пожаловать в наш языковой клуб. Ты откуда?',
          'Salut ! Bienvenue dans notre club de langues. Tu viens d’où ?',
          'Hi! Willkommen in unserem Sprachclub. Woher kommst du?',
          '¡Hola! Bienvenido a nuestro club de idiomas. ¿De dónde eres?',
          'Olá! Bem-vindo ao nosso clube de línguas. De onde és?',
          'Ciao! Benvenuto nel nostro club di lingue. Da dove vieni?'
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
          'Oh, you’re French! Do you live in Paris?',
          'А, ты француз! Ты живёшь в Париже?',
          'Ah, tu es français ! Tu habites à Paris ?',
          'Ach, du bist Franzose! Wohnst du in Paris?',
          '¡Ah, eres francés! ¿Vives en París?',
          'Ah, és francês! Moras em Paris?',
          'Ah, sei francese! Abiti a Parigi?'
        ),
        line(
          'Yes, near the Seine. Do you speak any French?',
          'Да, рядом с Сеной. Ты немного говоришь по-французски?',
          'Oui, près de la Seine. Tu parles un peu français ?',
          'Ja, in der Nähe der Seine. Sprichst du ein bisschen Französisch?',
          'Sí, cerca del Sena. ¿Hablas algo de francés?',
          'Sim, perto do Sena. Falas um pouco de francês?',
          'Sì, vicino alla Senna. Parli un po’ di francese?'
        ),
        line(
          'Just “bonjour” and “merci” — maybe you can teach me more!',
          'Только «bonjour» и «merci» — может, ты научишь меня ещё чему-нибудь!',
          'Juste « bonjour » et « merci » — tu pourras peut-être m’en apprendre plus !',
          'Nur „bonjour“ und „merci“ — vielleicht kannst du mir noch mehr beibringen!',
          'Solo «bonjour» y «merci», ¡a lo mejor puedes enseñarme más!',
          'Só «bonjour» e «merci» — talvez possas ensinar-me mais!',
          'Solo «bonjour» e «merci» — magari puoi insegnarmene di più!'
        ),
      ],
      alternatives: ['French', 'Italy'],
      picture: '🇫🇷',
    },
    {
      title: 'Rome',
      term: line('Italy', 'Италия', 'Italie', 'Italien', 'Italia', 'Itália', 'Italia'),
      example: 'I’m from Italy. I’m Italian.',
      turns: [
        line(
          'Your surname sounds Italian! Are you from Italy?',
          'У тебя итальянская фамилия! Ты из Италии?',
          'Ton nom de famille sonne italien ! Tu viens d’Italie ?',
          'Dein Nachname klingt italienisch! Kommst du aus Italien?',
          '¡Tu apellido suena italiano! ¿Eres de Italia?',
          'O teu apelido soa a italiano! És de Itália?',
          'Il tuo cognome sembra italiano! Vieni dall’Italia?'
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
        line(
          'I’m from Rome. It’s very sunny and warm there.',
          'Я из Рима. Там очень солнечно и тепло.',
          'Je viens de Rome. Il y fait très chaud et ensoleillé.',
          'Ich komme aus Rom. Dort ist es sehr sonnig und warm.',
          'Soy de Roma. Allí hace mucho sol y calor.',
          'Sou de Roma. Lá faz muito sol e calor.',
          'Sono di Roma. Lì c’è tanto sole e fa caldo.'
        ),
        line(
          'I love Rome! Especially Italian pizza and gelato.',
          'Я обожаю Рим! Особенно итальянскую пиццу и мороженое.',
          'J’adore Rome ! Surtout la pizza et les glaces italiennes.',
          'Ich liebe Rom! Besonders italienische Pizza und Eis.',
          '¡Me encanta Roma! Sobre todo la pizza y el helado italianos.',
          'Adoro Roma! Sobretudo a pizza e os gelados italianos.',
          'Adoro Roma! Soprattutto la pizza e il gelato italiani.'
        ),
      ],
      alternatives: ['Italy', 'Spanish'],
      picture: '🇮🇹',
    },
    {
      title: 'Madrid',
      term: line('Spain', 'Испания', 'Espagne', 'Spanien', 'España', 'Espanha', 'Spagna'),
      example: 'I’m from Spain. I’m Spanish.',
      turns: [
        line(
          'Excuse me, are you Italian?',
          'Извини, ты итальянец?',
          'Excuse-moi, tu es italien ?',
          'Entschuldigung, bist du Italiener?',
          'Perdona, ¿eres italiano?',
          'Desculpa, és italiano?',
          'Scusa, sei italiano?'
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
          'Oh, so you’re Spanish! Do you live in Madrid?',
          'А, значит, ты испанец! Ты живёшь в Мадриде?',
          'Ah, alors tu es espagnol ! Tu habites à Madrid ?',
          'Ach, dann bist du also Spanier! Wohnst du in Madrid?',
          '¡Ah, entonces eres español! ¿Vives en Madrid?',
          'Ah, então és espanhol! Moras em Madrid?',
          'Ah, allora sei spagnolo! Abiti a Madrid?'
        ),
        line(
          'Yes, right in the centre of Madrid.',
          'Да, прямо в центре Мадрида.',
          'Oui, en plein centre de Madrid.',
          'Ja, mitten im Zentrum von Madrid.',
          'Sí, justo en el centro de Madrid.',
          'Sim, mesmo no centro de Madrid.',
          'Sì, proprio nel centro di Madrid.'
        ),
        line(
          'I’m learning Spanish too! It’s a lovely language.',
          'Я тоже учу испанский! Очень красивый язык.',
          'Moi aussi, j’apprends l’espagnol ! C’est une belle langue.',
          'Ich lerne auch Spanisch! Es ist eine schöne Sprache.',
          '¡Yo también estoy aprendiendo español! Es un idioma precioso.',
          'Eu também estou a aprender espanhol! É uma língua muito bonita.',
          'Anch’io studio lo spagnolo! È una lingua bellissima.'
        ),
      ],
      alternatives: ['Spanish', 'Portugal'],
      picture: '🇪🇸',
    },
    {
      title: 'Rio',
      term: line('Brazil', 'Бразилия', 'Brésil', 'Brasilien', 'Brasil', 'Brasil', 'Brasile'),
      example: 'She’s from Brazil. She’s Brazilian.',
      turns: [
        line(
          'Who is the new student in our group? Where is Ana from?',
          'Кто новая ученица в нашей группе? Откуда Ана?',
          'Qui est la nouvelle élève dans notre groupe ? D’où vient Ana ?',
          'Wer ist die neue Schülerin in unserer Gruppe? Woher kommt Ana?',
          '¿Quién es la nueva alumna de nuestro grupo? ¿De dónde es Ana?',
          'Quem é a nova aluna do nosso grupo? De onde é a Ana?',
          'Chi è la nuova studentessa del nostro gruppo? Da dove viene Ana?'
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
          'Does she speak Portuguese?',
          'Она говорит по-португальски?',
          'Elle parle portugais ?',
          'Spricht sie Portugiesisch?',
          '¿Habla portugués?',
          'Ela fala português?',
          'Parla portoghese?'
        ),
        line(
          'Yes, Portuguese and English!',
          'Да, по-португальски и по-английски!',
          'Oui, portugais et anglais !',
          'Ja, Portugiesisch und Englisch!',
          '¡Sí, portugués e inglés!',
          'Sim, português e inglês!',
          'Sì, portoghese e inglese!'
        ),
        line(
          'Is she from Rio? Let’s go and say hello to her.',
          'Она из Рио? Давай подойдём и поздороваемся с ней.',
          'Elle vient de Rio ? Allons lui dire bonjour.',
          'Kommt sie aus Rio? Gehen wir hin und sagen ihr Hallo.',
          '¿Es de Río? Vamos a saludarla.',
          'É do Rio? Vamos cumprimentá-la.',
          'Viene da Rio? Andiamo a salutarla.'
        ),
      ],
      alternatives: ['Brazil', 'Mexican'],
      picture: '🇧🇷',
    },
    {
      title: 'Tokyo',
      term: line('Japan', 'Япония', 'Japon', 'Japan', 'Japón', 'Japão', 'Giappone'),
      example: 'They’re from Japan. They’re Japanese.',
      turns: [
        line(
          'Are your new friends Ken and Yuki Japanese?',
          'Твои новые друзья Кен и Юки — японцы?',
          'Tes nouveaux amis Ken et Yuki sont japonais ?',
          'Sind deine neuen Freunde Ken und Yuki Japaner?',
          '¿Tus nuevos amigos Ken y Yuki son japoneses?',
          'Os teus novos amigos Ken e Yuki são japoneses?',
          'I tuoi nuovi amici Ken e Yuki sono giapponesi?'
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
        line(
          'Yes, they live in Tokyo, and they are visiting London this week.',
          'Да, они живут в Токио, а на этой неделе приехали в Лондон.',
          'Oui, ils habitent à Tokyo, et ils visitent Londres cette semaine.',
          'Ja, sie wohnen in Tokio und besuchen diese Woche London.',
          'Sí, viven en Tokio y están visitando Londres esta semana.',
          'Sim, moram em Tóquio e estão a visitar Londres esta semana.',
          'Sì, abitano a Tokyo e questa settimana sono in visita a Londra.'
        ),
        line(
          'How exciting! Show them the museums and parks.',
          'Как здорово! Покажи им музеи и парки.',
          'Comme c’est chouette ! Montre-leur les musées et les parcs.',
          'Wie spannend! Zeig ihnen die Museen und Parks.',
          '¡Qué genial! Enséñales los museos y los parques.',
          'Que giro! Mostra-lhes os museus e os parques.',
          'Che bello! Fai vedere loro i musei e i parchi.'
        ),
      ],
      alternatives: ['Japanese', 'China'],
      picture: '🇯🇵',
    },
    {
      title: 'Beijing',
      term: line('China', 'Китай', 'Chine', 'China', 'China', 'China', 'Cina'),
      example: 'He’s from China. He’s Chinese.',
      turns: [
        line(
          'Where is Li from? He plays ping-pong so well!',
          'Откуда Ли? Он так здорово играет в настольный теннис!',
          'D’où vient Li ? Il joue tellement bien au ping-pong !',
          'Woher kommt Li? Er spielt so gut Tischtennis!',
          '¿De dónde es Li? ¡Juega genial al ping-pong!',
          'De onde é o Li? Ele joga ténis de mesa tão bem!',
          'Da dove viene Li? Gioca benissimo a ping-pong!'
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
        line(
          'Yes, his family lives in Beijing.',
          'Да, его семья живёт в Пекине.',
          'Oui, sa famille habite à Pékin.',
          'Ja, seine Familie wohnt in Peking.',
          'Sí, su familia vive en Pekín.',
          'Sim, a família dele mora em Pequim.',
          'Sì, la sua famiglia abita a Pechino.'
        ),
        line(
          'Ask him if he wants to play a match with us!',
          'Спроси, не хочет ли он сыграть с нами партию!',
          'Demande-lui s’il veut faire une partie avec nous !',
          'Frag ihn, ob er ein Spiel mit uns spielen möchte!',
          '¡Pregúntale si quiere echar una partida con nosotros!',
          'Pergunta-lhe se quer jogar uma partida connosco!',
          'Chiedigli se vuole fare una partita con noi!'
        ),
      ],
      alternatives: ['China', 'Japanese'],
      picture: '🇨🇳',
    },
    {
      title: 'Toronto',
      term: line('Canada', 'Канада', 'Canada', 'Kanada', 'Canadá', 'Canadá', 'Canada'),
      example: 'I’m from Canada. I’m Canadian.',
      turns: [
        line(
          'I see a red leaf on your backpack! Are you Canadian?',
          'Я вижу красный лист на твоём рюкзаке! Ты канадец?',
          'Je vois une feuille rouge sur ton sac à dos ! Tu es canadien ?',
          'Ich sehe ein rotes Blatt auf deinem Rucksack! Bist du Kanadier?',
          '¡Veo una hoja roja en tu mochila! ¿Eres canadiense?',
          'Vejo uma folha vermelha na tua mochila! És canadiano?',
          'Vedo una foglia rossa sul tuo zaino! Sei canadese?'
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
          'Where in Canada are you from?',
          'А откуда именно в Канаде?',
          'D’où viens-tu au Canada ?',
          'Woher genau in Kanada kommst du?',
          '¿De qué parte de Canadá eres?',
          'De que parte do Canadá és?',
          'Di che parte del Canada sei?'
        ),
        line(
          'I’m from Toronto. It’s very cold in winter, with lots of snow!',
          'Я из Торонто. Зимой там очень холодно и много снега!',
          'Je viens de Toronto. Il fait très froid en hiver, avec beaucoup de neige !',
          'Ich komme aus Toronto. Im Winter ist es dort sehr kalt, mit viel Schnee!',
          'Soy de Toronto. En invierno hace mucho frío y nieva muchísimo.',
          'Sou de Toronto. No inverno faz muito frio e há muita neve!',
          'Sono di Toronto. D’inverno fa molto freddo e c’è tanta neve!'
        ),
        line(
          'That sounds amazing! I love snowy winters.',
          'Звучит здорово! Я люблю снежные зимы.',
          'Ça a l’air génial ! J’adore les hivers enneigés.',
          'Das klingt toll! Ich liebe schneereiche Winter.',
          '¡Suena increíble! Me encantan los inviernos con nieve.',
          'Parece incrível! Adoro invernos com neve.',
          'Sembra fantastico! Adoro gli inverni con la neve.'
        ),
      ],
      alternatives: ['Canadian', 'France'],
      picture: '🇨🇦',
    },
    {
      title: 'Mexico City',
      term: line('Mexico', 'Мексика', 'Mexique', 'Mexiko', 'México', 'México', 'Messico'),
      example: 'He’s from Mexico. He’s Mexican.',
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
        line(
          'Yes, he says it’s a huge, lively city with great food.',
          'Да, он говорит, что это огромный, оживлённый город с вкусной едой.',
          'Oui, il dit que c’est une ville immense et animée où l’on mange très bien.',
          'Ja, er sagt, es ist eine riesige, lebendige Stadt mit tollem Essen.',
          'Sí, dice que es una ciudad enorme y muy animada con comida buenísima.',
          'Sim, ele diz que é uma cidade enorme e animada com comida ótima.',
          'Sì, dice che è una città enorme e vivace dove si mangia benissimo.'
        ),
        line(
          'I’d love to try Mexican tacos one day!',
          'Очень хочу однажды попробовать настоящие мексиканские тако!',
          'J’aimerais beaucoup goûter de vrais tacos mexicains un jour !',
          'Ich würde gern einmal mexikanische Tacos probieren!',
          '¡Me encantaría probar unos tacos mexicanos algún día!',
          'Adorava experimentar tacos mexicanos um dia!',
          'Mi piacerebbe molto assaggiare i tacos messicani un giorno!'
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
      example: 'We’re from Portugal. We’re Portuguese.',
      turns: [
        line(
          'Hello! Are you two from Lisbon?',
          'Здравствуйте! Вы двое из Лиссабона?',
          'Bonjour ! Vous venez tous les deux de Lisbonne ?',
          'Hallo! Kommt ihr beide aus Lissabon?',
          '¡Hola! ¿Sois los dos de Lisboa?',
          'Olá! Vocês os dois são de Lisboa?',
          'Ciao! Siete entrambi di Lisbona?'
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
          'I love Portugal! I visited Lisbon last summer.',
          'Я обожаю Португалию! Прошлым летом я был в Лиссабоне.',
          'J’adore le Portugal ! J’ai visité Lisbonne l’été dernier.',
          'Ich liebe Portugal! Letzten Sommer war ich in Lissabon.',
          '¡Me encanta Portugal! Visité Lisboa el verano pasado.',
          'Adoro Portugal! Visitei Lisboa no verão passado.',
          'Adoro il Portogallo! Ho visitato Lisbona l’estate scorsa.'
        ),
        line(
          'Did you ride the yellow trams?',
          'Вы катались на жёлтых трамваях?',
          'Vous avez pris les tramways jaunes ?',
          'Bist du mit den gelben Straßenbahnen gefahren?',
          '¿Subiste a los tranvías amarillos?',
          'Andou nos elétricos amarelos?',
          'Hai preso i tram gialli?'
        ),
        line(
          'Yes, and I ate warm pastries every morning!',
          'Да, и каждое утро ел тёплые пирожные!',
          'Oui, et j’ai mangé des pâtisseries chaudes tous les matins !',
          'Ja, und jeden Morgen habe ich warmes Gebäck gegessen!',
          '¡Sí, y comí pastelitos calientes todas las mañanas!',
          'Sim, e comi pastéis quentes todas as manhãs!',
          'Sì, e ogni mattina mangiavo pasticcini caldi!'
        ),
      ],
      alternatives: ['Portugal', 'Brazilian'],
      picture: '🇵🇹',
    },
    {
      title: 'Delhi',
      term: line('India', 'Индия', 'Inde', 'Indien', 'India', 'Índia', 'India'),
      example: 'She’s from India. She’s Indian.',
      turns: [
        line(
          'Is Priya Indian? I heard her speaking Hindi on the phone.',
          'Прия индианка? Я слышал, как она говорила на хинди по телефону.',
          'Priya est indienne ? Je l’ai entendue parler hindi au téléphone.',
          'Ist Priya Inderin? Ich habe gehört, wie sie am Telefon Hindi sprach.',
          '¿Priya es india? La oí hablar en hindi por teléfono.',
          'A Priya é indiana? Ouvi-a falar hindi ao telefone.',
          'Priya è indiana? L’ho sentita parlare hindi al telefono.'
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
        line(
          'Her parents live in Delhi, and she studies here in England.',
          'Её родители живут в Дели, а сама она учится здесь, в Англии.',
          'Ses parents habitent à Delhi, et elle étudie ici, en Angleterre.',
          'Ihre Eltern wohnen in Delhi, und sie studiert hier in England.',
          'Sus padres viven en Delhi y ella estudia aquí, en Inglaterra.',
          'Os pais dela moram em Deli e ela estuda aqui, em Inglaterra.',
          'I suoi genitori abitano a Delhi e lei studia qui, in Inghilterra.'
        ),
        line(
          'She’s very kind — she shared spiced tea with us yesterday!',
          'Она очень добрая — вчера она угостила нас чаем со специями!',
          'Elle est très gentille — elle a partagé du thé aux épices avec nous hier !',
          'Sie ist sehr nett — gestern hat sie Gewürztee mit uns geteilt!',
          'Es muy amable: ¡ayer compartió té con especias con nosotros!',
          'Ela é muito simpática — ontem partilhou chá com especiarias connosco!',
          'È gentilissima: ieri ha condiviso del tè speziato con noi!'
        ),
      ],
      alternatives: ['Indian', 'Japan'],
      picture: '🇮🇳',
    },
  ]
);
