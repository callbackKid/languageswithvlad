import { buildLesson, line } from './buildLesson';

export default buildLesson(
  'possessives',
  line(
    'Use my, your, his, her, its, our or their before a noun. Choose the word for the owner. Tom has a sister. His sister is Mia.',
    'Перед существительным поставьте my, your, his, her, its, our или their. Выбор зависит от того, о ком речь. У Тома есть сестра. Его сестру зовут Мия.',
    'Placez my, your, his, her, its, our ou their devant un nom. Choisissez le mot en fonction de la personne à qui appartient la chose. Tom a une sœur. Sa sœur s’appelle Mia.',
    'Setze my, your, his, her, its, our oder their vor ein Nomen. Wähle das Wort danach aus, wem etwas gehört. Tom hat eine Schwester. Seine Schwester heißt Mia.',
    'Pon my, your, his, her, its, our o their delante de un sustantivo. Elige el posesivo según de quién sea algo. Tom tiene una hermana. Su hermana se llama Mia.',
    'Use my, your, his, her, its, our ou their antes de um nome. Escolha o possessivo de acordo com o possuidor. O Tom tem uma irmã. A irmã dele chama-se Mia.',
    'Usa my, your, his, her, its, our o their prima di un nome. Scegli il possessivo in base a chi possiede qualcosa. Tom ha una sorella. Sua sorella si chiama Mia.'
  ),
  [
    {
      title: 'A first meeting',
      term: line(
        'my name',
        'моё имя',
        'mon prénom',
        'mein Name',
        'mi nombre',
        'o meu nome',
        'il mio nome'
      ),
      turns: [
        line(
          'What’s your name?',
          'Как вас зовут?',
          'Comment vous appelez-vous ?',
          'Wie heißt du?',
          '¿Cómo te llamas?',
          'Como se chama?',
          'Come ti chiami?'
        ),
        line(
          '[My] name is Ali.',
          'Меня зовут Али.',
          'Je m’appelle Ali.',
          'Ich heiße Ali.',
          'Me llamo Ali.',
          'Chamo-me Ali.',
          'Mi chiamo Ali.'
        ),
        line(
          'Hello, Ali!',
          'Здравствуйте, Али!',
          'Bonjour, Ali !',
          'Hallo, Ali!',
          '¡Hola, Ali!',
          'Olá, Ali!',
          'Ciao, Ali!'
        ),
      ],
      alternatives: ['His', 'Their'],
    },
    {
      title: 'On the bus',
      term: line(
        'your seat',
        'ваше место',
        'votre place',
        'dein Platz',
        'tu asiento',
        'o seu lugar',
        'il tuo posto'
      ),
      turns: [
        line(
          'Where do I sit?',
          'Куда мне сесть?',
          'Où dois-je m’asseoir ?',
          'Wo soll ich sitzen?',
          '¿Dónde me siento?',
          'Onde me sento?',
          'Dove mi siedo?'
        ),
        line(
          'This is [your] seat.',
          'Вот ваше место.',
          'Voici votre place.',
          'Das ist dein Platz.',
          'Este es tu asiento.',
          'Este é o seu lugar.',
          'Questo è il tuo posto.'
        ),
        line(
          'Thanks. I’ll sit here.',
          'Спасибо. Я сяду здесь.',
          'Merci. Je vais m’asseoir ici.',
          'Danke. Ich setze mich hierhin.',
          'Gracias. Me sentaré aquí.',
          'Obrigado. Vou sentar-me aqui.',
          'Grazie. Mi siedo qui.'
        ),
      ],
      alternatives: ['his', 'their'],
    },
    {
      title: 'A boy at the door',
      term: line(
        'his coat',
        'его пальто',
        'son manteau à lui',
        'sein Mantel',
        'su abrigo (de él)',
        'o casaco dele',
        'il suo cappotto (di lui)'
      ),
      turns: [
        line(
          'Is this Tom’s coat?',
          'Это пальто Тома?',
          'C’est le manteau de Tom ?',
          'Ist das Toms Mantel?',
          '¿Es este el abrigo de Tom?',
          'Este é o casaco do Tom?',
          'È il cappotto di Tom?'
        ),
        line(
          'Yes, it’s [his] coat.',
          'Да, это его пальто.',
          'Oui, c’est son manteau.',
          'Ja, das ist sein Mantel.',
          'Sí, es su abrigo.',
          'Sim, é o casaco dele.',
          'Sì, è il suo cappotto.'
        ),
        line(
          'I’ll give it to Tom.',
          'Я отдам его Тому.',
          'Je vais le donner à Tom.',
          'Ich gebe ihn Tom.',
          'Se lo daré a Tom.',
          'Vou dá-lo ao Tom.',
          'Lo darò a Tom.'
        ),
      ],
      alternatives: ['her', 'our'],
    },
    {
      title: 'A girl at school',
      term: line(
        'her bag',
        'её сумка',
        'son sac à elle',
        'ihre Tasche',
        'su bolso (de ella)',
        'a mala dela',
        'la sua borsa (di lei)'
      ),
      turns: [
        line(
          'Is that Mia’s bag?',
          'Это сумка Мии?',
          'C’est le sac de Mia ?',
          'Ist das Mias Tasche?',
          '¿Es ese el bolso de Mia?',
          'Aquela é a mala da Mia?',
          'Quella è la borsa di Mia?'
        ),
        line(
          'Yes, it’s [her] bag.',
          'Да, это её сумка.',
          'Oui, c’est son sac.',
          'Ja, das ist ihre Tasche.',
          'Sí, es su bolso.',
          'Sim, é a mala dela.',
          'Sì, è la sua borsa.'
        ),
        line(
          'I’ll take it to Mia.',
          'Я отнесу её Мие.',
          'Je vais l’apporter à Mia.',
          'Ich bringe sie Mia.',
          'Se lo llevaré a Mia.',
          'Vou levá-la à Mia.',
          'La porto a Mia.'
        ),
      ],
      alternatives: ['his', 'their'],
    },
    {
      title: 'A little dog',
      term: line(
        'its tail',
        'его или её хвост (о животном)',
        'sa queue (animal)',
        'sein Schwanz (Tier)',
        'su cola (de un animal)',
        'a sua cauda (de um animal)',
        'la sua coda (di un animale)'
      ),
      turns: [
        line(
          'Look at that dog!',
          'Посмотрите на эту собаку!',
          'Regardez ce chien !',
          'Schau dir den Hund da an!',
          '¡Mira ese perro!',
          'Olhe para aquele cão!',
          'Guarda quel cane!'
        ),
        line(
          'Wow! [Its] tail is so long.',
          'Ух ты! У неё такой длинный хвост.',
          'Oh ! Sa queue est si longue.',
          'Wow! Sein Schwanz ist so lang.',
          '¡Hala! ¡Qué cola tan larga tiene!',
          'Uau! Tem uma cauda tão comprida!',
          'Wow! Ha una coda lunghissima.'
        ),
        line(
          'And its ears are so small!',
          'А уши такие маленькие!',
          'Et ses oreilles sont si petites !',
          'Und seine Ohren sind so klein!',
          '¡Y qué orejas tan pequeñas!',
          'E tem umas orelhas tão pequenas!',
          'E ha le orecchie così piccole!'
        ),
      ],
      alternatives: ['Our', 'Your'],
    },
    {
      title: 'Home',
      term: line(
        'our house',
        'наш дом',
        'notre maison',
        'unser Haus',
        'nuestra casa',
        'a nossa casa',
        'la nostra casa'
      ),
      turns: [
        line(
          'Do you and I live here now?',
          'Мы с вами теперь здесь живём?',
          'Vous et moi, on habite ici maintenant ?',
          'Wohnen wir beide jetzt hier?',
          '¿Ahora vivimos aquí tú y yo?',
          'Agora vivemos aqui os dois?',
          'Adesso io e te abitiamo qui?'
        ),
        line(
          'Yes, this is [our] house.',
          'Да, это наш дом.',
          'Oui, c’est notre maison.',
          'Ja, das ist unser Haus.',
          'Sí, esta es nuestra casa.',
          'Sim, esta é a nossa casa.',
          'Sì, questa è casa nostra.'
        ),
        line(
          'I love our new home!',
          'Мне так нравится наш новый дом!',
          'J’adore notre nouvelle maison !',
          'Ich liebe unser neues Zuhause!',
          '¡Me encanta nuestra nueva casa!',
          'Adoro a nossa casa nova!',
          'Adoro la nostra nuova casa!'
        ),
      ],
      alternatives: ['his', 'their'],
    },
    {
      title: 'At the park',
      term: line(
        'their bikes',
        'их велосипеды',
        'leurs vélos',
        'ihre Fahrräder',
        'sus bicis (de ellos)',
        'as bicicletas deles',
        'le loro biciclette'
      ),
      turns: [
        line(
          'Are these Ben and Anna’s bikes?',
          'Это велосипеды Бена и Анны?',
          'Ce sont les vélos de Ben et d’Anna ?',
          'Sind das die Fahrräder von Ben und Anna?',
          '¿Son estas las bicis de Ben y Anna?',
          'Estas são as bicicletas do Ben e da Anna?',
          'Queste sono le biciclette di Ben e Anna?'
        ),
        line(
          'Yes, these are [their] bikes.',
          'Да, это их велосипеды.',
          'Oui, ce sont leurs vélos.',
          'Ja, das sind ihre Fahrräder.',
          'Sí, son sus bicis.',
          'Sim, são as bicicletas deles.',
          'Sì, sono le loro biciclette.'
        ),
        line(
          'Let’s wait for them here.',
          'Давайте подождём их здесь.',
          'Attendons-les ici.',
          'Warten wir hier auf sie.',
          'Vamos a esperarlos aquí.',
          'Vamos esperar por eles aqui.',
          'Aspettiamoli qui.'
        ),
      ],
      alternatives: ['his', 'her'],
    },
    {
      title: 'Family',
      term: line(
        'my sister',
        'моя сестра',
        'ma sœur',
        'meine Schwester',
        'mi hermana',
        'a minha irmã',
        'mia sorella'
      ),
      turns: [
        line(
          'Do you have a sister?',
          'У вас есть сестра?',
          'Vous avez une sœur ?',
          'Hast du eine Schwester?',
          '¿Tienes hermana?',
          'Tem alguma irmã?',
          'Hai una sorella?'
        ),
        line(
          'Yes, [my] sister is six.',
          'Да, моей сестре шесть лет.',
          'Oui, ma sœur a six ans.',
          'Ja, meine Schwester ist sechs.',
          'Sí, mi hermana tiene seis años.',
          'Sim, a minha irmã tem seis anos.',
          'Sì, mia sorella ha sei anni.'
        ),
        line(
          'What’s her name?',
          'Как её зовут?',
          'Comment s’appelle-t-elle ?',
          'Wie heißt sie?',
          '¿Cómo se llama?',
          'Como se chama ela?',
          'Come si chiama?'
        ),
      ],
      alternatives: ['your', 'his'],
    },
    {
      title: 'A desk',
      term: line(
        'your book',
        'ваша книга',
        'votre livre',
        'dein Buch',
        'tu libro',
        'o seu livro',
        'il tuo libro'
      ),
      turns: [
        line(
          'Is this book for me?',
          'Эта книга для меня?',
          'Ce livre est pour moi ?',
          'Ist dieses Buch für mich?',
          '¿Este libro es para mí?',
          'Este livro é para mim?',
          'Questo libro è per me?'
        ),
        line(
          'Yes, it’s [your] book.',
          'Да, это ваша книга.',
          'Oui, c’est votre livre.',
          'Ja, das ist dein Buch.',
          'Sí, es tu libro.',
          'Sim, é o seu livro.',
          'Sì, è il tuo libro.'
        ),
        line(
          'Thank you. I love it!',
          'Спасибо. Она мне очень нравится!',
          'Merci. Je l’adore !',
          'Danke. Ich finde es toll!',
          'Gracias. ¡Me encanta!',
          'Obrigado. Adoro o livro!',
          'Grazie. Mi piace tantissimo!'
        ),
      ],
      alternatives: ['her', 'their'],
    },
    {
      title: 'A new class',
      term: line(
        'our teacher',
        'наш учитель',
        'notre professeur',
        'unser Lehrer',
        'nuestro profesor',
        'o nosso professor',
        'il nostro insegnante'
      ),
      turns: [
        line(
          'Are we in Mr Lee’s class?',
          'Мы в классе мистера Ли?',
          'On est dans la classe de M. Lee ?',
          'Sind wir in der Klasse von Herrn Lee?',
          '¿Estamos en la clase del señor Lee?',
          'Estamos na turma do professor Lee?',
          'Siamo nella classe del signor Lee?'
        ),
        line(
          'Yes, he’s [our] teacher.',
          'Да, он наш учитель.',
          'Oui, c’est notre professeur.',
          'Ja, er ist unser Lehrer.',
          'Sí, es nuestro profesor.',
          'Sim, é o nosso professor.',
          'Sì, è il nostro insegnante.'
        ),
        line(
          'Let’s say hello to him.',
          'Давайте с ним поздороваемся.',
          'Allons lui dire bonjour.',
          'Gehen wir zu ihm und sagen Hallo.',
          'Vamos a saludarlo.',
          'Vamos cumprimentá-lo.',
          'Andiamo a salutarlo.'
        ),
      ],
      alternatives: ['their', 'her'],
    },
  ]
);
