import { buildLesson, line } from './buildLesson';

// Lesson 6 new vocabulary (17 new words on top of Lessons 1–5, plus letter N when spelling Ana):
// pencil, desk, chair, ruler, board, listen, can, repeat, that, spell, stand, up, sit, down,
// open, close, please.
export default buildLesson(
  'classroom',
  line(
    'Name classroom objects, follow simple teacher instructions and ask your teacher to repeat or spell a word.',
    'Называйте предметы в классе, выполняйте простые указания учителя и просите повторить или продиктовать слово по буквам.',
    'Nommez les objets de la classe, suivez les consignes simples et demandez au professeur de répéter ou d’épeler un mot.',
    'Benenne Gegenstände im Klassenzimmer, folge einfachen Anweisungen und bitte darum, ein Wort zu wiederholen oder zu buchstabieren.',
    'Nombra los objetos de clase, sigue instrucciones sencillas y pide al profesor que repita o deletree una palabra.',
    'Nomeie objetos da sala de aula, siga instruções simples e peça ao professor para repetir ou soletrar uma palavra.',
    'Nomina gli oggetti della classe, segui istruzioni semplici e chiedi all’insegnante di ripetere o fare lo spelling di una parola.'
  ),
  [
    {
      title: 'A pencil',
      term: line(
        'a pencil',
        'карандаш',
        'un crayon',
        'ein Bleistift',
        'un lápiz',
        'um lápis',
        'una matita'
      ),
      example: 'I have a pencil.',
      picture: '✏️',
      turns: [
        line(
          'Do you have a [pencil], please?',
          'Скажи, пожалуйста, у тебя есть карандаш?',
          'As-tu un crayon, s’il te plaît ?',
          'Hast du bitte einen Bleistift?',
          '¿Tienes un lápiz, por favor?',
          'Tens um lápis, por favor?',
          'Hai una matita, per favore?'
        ),
        line(
          'Yes, here is a pencil!',
          'Да, вот карандаш!',
          'Oui, voici un crayon !',
          'Ja, hier ist ein Bleistift!',
          '¡Sí, aquí tienes un lápiz!',
          'Sim, aqui tens um lápis!',
          'Sì, ecco una matita!'
        ),
        line(
          'Thanks, Sam! I am ready.',
          'Спасибо, Сэм! Я готова.',
          'Merci, Sam ! Je suis prête.',
          'Danke, Sam! Ich bin bereit.',
          '¡Gracias, Sam! Estoy lista.',
          'Obrigada, Sam! Estou pronta.',
          'Grazie, Sam! Sono pronta.'
        ),
        line(
          'Good! Open your book!',
          'Отлично! Открывай книгу!',
          'Bien ! Ouvre ton livre !',
          'Gut! Schlag dein Buch auf!',
          '¡Bien! ¡Abre tu libro!',
          'Ótimo! Abre o teu livro!',
          'Bene! Apri il libro!'
        ),
      ],
      alternatives: ['chair', 'board'],
    },
    {
      title: 'A book',
      term: line('a book', 'книга', 'un livre', 'ein Buch', 'un libro', 'um livro', 'un libro'),
      example: 'Open your book, please.',
      picture: '📖',
      turns: [
        line(
          'Good morning! Open your [book], please.',
          'Доброе утро! Открой книгу, пожалуйста.',
          'Bonjour ! Ouvre ton livre, s’il te plaît.',
          'Guten Morgen! Öffne bitte dein Buch.',
          '¡Buenos días! Abre tu libro, por favor.',
          'Bom dia! Abre o teu livro, por favor.',
          'Buongiorno! Apri il tuo libro, per favore.'
        ),
        line(
          'My book is open.',
          'Моя книга открыта.',
          'Mon livre est ouvert.',
          'Mein Buch ist offen.',
          'Mi libro está abierto.',
          'O meu livro está aberto.',
          'Il mio libro è aperto.'
        ),
        line(
          'Good! Listen, please.',
          'Хорошо! Слушай, пожалуйста.',
          'Bien ! Écoute, s’il te plaît.',
          'Gut! Hör bitte zu.',
          '¡Bien! Escucha, por favor.',
          'Muito bem! Ouve, por favor.',
          'Bene! Ascolta, per favore.'
        ),
        line(
          'Yes, teacher!',
          'Да, учитель!',
          'Oui, professeur !',
          'Ja, Lehrer!',
          '¡Sí, profesor!',
          'Sim, professor!',
          'Sì, insegnante!'
        ),
      ],
      alternatives: ['desk', 'ruler'],
    },
    {
      title: 'A pen',
      term: line(
        'a pen',
        'ручка',
        'un stylo',
        'ein Stift',
        'un bolígrafo',
        'uma caneta',
        'una penna'
      ),
      example: 'She has a pen.',
      picture: '🖊️',
      turns: [
        line(
          'Where is my [pen]?',
          'Где моя ручка?',
          'Où est mon stylo ?',
          'Wo ist mein Stift?',
          '¿Dónde está mi bolígrafo?',
          'Onde está a minha caneta?',
          'Dov’è la mia penna?'
        ),
        line(
          'Your pen is here, Ana.',
          'Твоя ручка здесь, Ана.',
          'Ton stylo est ici, Ana.',
          'Dein Stift ist hier, Ana.',
          'Tu bolígrafo está aquí, Ana.',
          'A tua caneta está aqui, Ana.',
          'La tua penna è qui, Ana.'
        ),
        line(
          'Thanks! Do you have a pencil?',
          'Спасибо! А карандаш у тебя есть?',
          'Merci ! As-tu un crayon ?',
          'Danke! Hast du einen Bleistift?',
          '¡Gracias! ¿Tienes un lápiz?',
          'Obrigada! Tens um lápis?',
          'Grazie! Hai una matita?'
        ),
        line(
          'Yes, I have a pen and a pencil.',
          'Да, у меня есть ручка и карандаш.',
          'Oui, j’ai un stylo et un crayon.',
          'Ja, ich habe einen Stift und einen Bleistift.',
          'Sí, tengo un bolígrafo y un lápiz.',
          'Sim, tenho uma caneta e um lápis.',
          'Sì, ho una penna e una matita.'
        ),
      ],
      alternatives: ['coat', 'cat'],
    },
    {
      title: 'A desk',
      term: line(
        'a desk',
        'парта / письменный стол',
        'un bureau',
        'ein Schreibtisch',
        'un pupitre',
        'uma secretária',
        'un banco'
      ),
      example: 'That is my desk.',
      turns: [
        line(
          'Where is your [desk], Sam?',
          'Где твоя парта, Сэм?',
          'Où est ton bureau, Sam ?',
          'Wo ist dein Schreibtisch, Sam?',
          '¿Dónde está tu pupitre, Sam?',
          'Onde está a tua secretária, Sam?',
          'Dov’è il tuo banco, Sam?'
        ),
        line(
          'My desk is here.',
          'Моя парта здесь.',
          'Mon bureau est ici.',
          'Mein Schreibtisch ist hier.',
          'Mi pupitre está aquí.',
          'A minha secretária está aqui.',
          'Il mio banco è qui.'
        ),
        line(
          'Sit down, please, and open your book.',
          'Садись, пожалуйста, и открой книгу.',
          'Assieds-toi, s’il te plaît, et ouvre ton livre.',
          'Setz dich bitte und öffne dein Buch.',
          'Siéntate, por favor, y abre tu libro.',
          'Senta-te, por favor, e abre o teu livro.',
          'Siediti, per favore, e apri il tuo libro.'
        ),
        line(
          'Yes, I am ready!',
          'Да, я готов!',
          'Oui, je suis prêt !',
          'Ja, ich bin bereit!',
          '¡Sí, estoy listo!',
          'Sim, estou pronto!',
          'Sì, sono pronto!'
        ),
      ],
      alternatives: ['ruler', 'bag'],
    },
    {
      title: 'A chair',
      term: line(
        'a chair',
        'стул',
        'une chaise',
        'ein Stuhl',
        'una silla',
        'uma cadeira',
        'una sedia'
      ),
      example: 'Stand up and sit down.',
      picture: '🪑',
      turns: [
        line(
          'Is that your [chair]?',
          'Это твой стул?',
          'Est-ce ta chaise ?',
          'Ist das dein Stuhl?',
          '¿Es esa tu silla?',
          'Essa é a tua cadeira?',
          'È quella la tua sedia?'
        ),
        line(
          'Yes, that is my chair and my desk.',
          'Да, это мой стул и моя парта.',
          'Oui, c’est ma chaise et mon bureau.',
          'Ja, das sind mein Stuhl und mein Schreibtisch.',
          'Sí, esa es mi silla y ese es mi pupitre.',
          'Sim, essa é a minha cadeira e essa é a minha secretária.',
          'Sì, quella è la mia sedia e quello è il mio banco.'
        ),
        line(
          'Sit down, please!',
          'Садись, пожалуйста!',
          'Assieds-toi, s’il te plaît !',
          'Setz dich bitte!',
          '¡Siéntate, por favor!',
          'Senta-te, por favor!',
          'Siediti, per favore!'
        ),
        line('Thanks!', 'Спасибо!', 'Merci !', 'Danke!', '¡Gracias!', 'Obrigado!', 'Grazie!'),
      ],
      alternatives: ['pencil', 'board'],
    },
    {
      title: 'A ruler',
      term: line(
        'a ruler',
        'линейка',
        'une règle',
        'ein Lineal',
        'una regla',
        'uma régua',
        'un righello'
      ),
      example: 'Does she have a ruler?',
      picture: '📏',
      turns: [
        line(
          'Do you have a [ruler], Ana?',
          'У тебя есть линейка, Ана?',
          'As-tu une règle, Ana ?',
          'Hast du ein Lineal, Ana?',
          '¿Tienes una regla, Ana?',
          'Tens uma régua, Ana?',
          'Hai un righello, Ana?'
        ),
        line(
          'No, I do not have a ruler.',
          'Нет, у меня нет линейки.',
          'Non, je n’ai pas de règle.',
          'Nein, ich habe kein Lineal.',
          'No, no tengo regla.',
          'Não, não tenho régua.',
          'No, non ho un righello.'
        ),
        line(
          'Does Sam have a ruler?',
          'У Сэма есть линейка?',
          'Sam a-t-il une règle ?',
          'Hat Sam ein Lineal?',
          '¿Sam tiene una regla?',
          'O Sam tem uma régua?',
          'Sam ha un righello?'
        ),
        line(
          'Yes, he has a ruler in his bag.',
          'Да, у него в сумке есть линейка.',
          'Oui, il a une règle dans son sac.',
          'Ja, er hat ein Lineal in seiner Tasche.',
          'Sí, tiene una regla en su bolsa.',
          'Sim, tem uma régua no saco.',
          'Sì, ha un righello nella borsa.'
        ),
      ],
      alternatives: ['chair', 'book'],
    },
    {
      title: 'The board',
      term: line(
        'the board',
        'доска',
        'le tableau',
        'die Tafel',
        'la pizarra',
        'o quadro',
        'la lavagna'
      ),
      example: 'Where is the board?',
      turns: [
        line(
          'Good morning! Is the [board] ready?',
          'Доброе утро! Доска готова?',
          'Bonjour ! Le tableau est-il prêt ?',
          'Guten Morgen! Ist die Tafel bereit?',
          '¡Buenos días! ¿Está lista la pizarra?',
          'Bom dia! O quadro está pronto?',
          'Buongiorno! La lavagna è pronta?'
        ),
        line(
          'Yes, teacher! The board is ready.',
          'Да, учитель! Доска готова.',
          'Oui, professeur ! Le tableau est prêt.',
          'Ja, Lehrer! Die Tafel ist bereit.',
          '¡Sí, profesor! La pizarra está lista.',
          'Sim, professor! O quadro está pronto.',
          'Sì, insegnante! La lavagna è pronta.'
        ),
        line(
          'Good! Stand up, please, Sam.',
          'Хорошо! Встань, пожалуйста, Сэм.',
          'Bien ! Lève-toi, s’il te plaît, Sam.',
          'Gut! Steh bitte auf, Sam.',
          '¡Bien! Levántate, por favor, Sam.',
          'Ótimo! Levanta-te, por favor, Sam.',
          'Bene! Alzati, per favore, Sam.'
        ),
        line(
          'Yes, teacher! I am ready.',
          'Да, учитель! Я готов.',
          'Oui, professeur ! Je suis prêt.',
          'Ja, Lehrer! Ich bin bereit.',
          '¡Sí, profesor! Estoy listo.',
          'Sim, professor! Estou pronto.',
          'Sì, insegnante! Sono pronto.'
        ),
      ],
      alternatives: ['chair', 'pencil'],
    },
    {
      title: 'Listen',
      term: line('Listen.', 'Слушайте.', 'Écoutez.', 'Hör zu.', 'Escucha.', 'Ouve.', 'Ascolta.'),
      example: 'Close your book and listen.',
      picture: '🎧',
      turns: [
        line(
          'Close your book and [listen], please.',
          'Закройте книги и слушайте, пожалуйста.',
          'Fermez vos livres et écoutez, s’il vous plaît.',
          'Schließt bitte eure Bücher und hört zu.',
          'Cerrad el libro y escuchad, por favor.',
          'Fechem o livro e ouçam, por favor.',
          'Chiudete il libro e ascoltate, per favore.'
        ),
        line(
          'Yes, teacher! We are ready.',
          'Да, учитель! Мы готовы.',
          'Oui, professeur ! Nous sommes prêts.',
          'Ja, Lehrer! Wir sind bereit.',
          '¡Sí, profesor! Estamos listos.',
          'Sim, professor! Estamos prontos.',
          'Sì, insegnante! Siamo pronti.'
        ),
        line(
          'Good morning! Repeat that, please.',
          'Доброе утро! Повторите это, пожалуйста.',
          'Bonjour ! Répétez cela, s’il vous plaît.',
          'Guten Morgen! Wiederholt das bitte.',
          '¡Buenos días! Repetid eso, por favor.',
          'Bom dia! Repitam isso, por favor.',
          'Buongiorno! Ripetetelo, per favore.'
        ),
        line(
          'Good morning!',
          'Доброе утро!',
          'Bonjour !',
          'Guten Morgen!',
          '¡Buenos días!',
          'Bom dia!',
          'Buongiorno!'
        ),
      ],
      alternatives: ['open', 'spell'],
    },
    {
      title: 'Repeat that',
      term: line(
        'Can you repeat that?',
        'Можете это повторить?',
        'Pouvez-vous répéter ?',
        'Kannst du das wiederholen?',
        '¿Puedes repetir eso?',
        'Podes repetir isso?',
        'Puoi ripeterlo?'
      ),
      example: 'Can you repeat that, please?',
      turns: [
        line(
          'Our teacher is from Portugal.',
          'Наш учитель из Португалии.',
          'Notre professeur vient du Portugal.',
          'Unser Lehrer kommt aus Portugal.',
          'Nuestro profesor es de Portugal.',
          'O nosso professor é de Portugal.',
          'Il nostro insegnante viene dal Portogallo.'
        ),
        line(
          'Can you [repeat] that, please?',
          'Можешь повторить это, пожалуйста?',
          'Peux-tu répéter cela, s’il te plaît ?',
          'Kannst du das bitte wiederholen?',
          '¿Puedes repetir eso, por favor?',
          'Podes repetir isso, por favor?',
          'Puoi ripeterlo, per favore?'
        ),
        line(
          'Yes! Our teacher is from Portugal.',
          'Да! Наш учитель из Португалии.',
          'Oui ! Notre professeur vient du Portugal.',
          'Ja! Unser Lehrer kommt aus Portugal.',
          '¡Sí! Nuestro profesor es de Portugal.',
          'Sim! O nosso professor é de Portugal.',
          'Sì! Il nostro insegnante viene dal Portogallo.'
        ),
        line('Thanks!', 'Спасибо!', 'Merci !', 'Danke!', '¡Gracias!', 'Obrigado!', 'Grazie!'),
      ],
      alternatives: ['close', 'stand'],
    },
    {
      title: 'Spell it',
      term: line(
        'How do you spell it?',
        'Как это пишется по буквам?',
        'Comment ça s’épelle ?',
        'Wie buchstabiert man das?',
        '¿Cómo se deletrea?',
        'Como se soletra?',
        'Come si scrive?'
      ),
      example: 'How do you spell your name?',
      turns: [
        line(
          'My name is Ana.',
          'Меня зовут Ана.',
          'Je m’appelle Ana.',
          'Mein Name ist Ana.',
          'Mi nombre es Ana.',
          'O meu nome é Ana.',
          'Il mio nome è Ana.'
        ),
        line(
          'How do you [spell] it, please?',
          'Скажи, пожалуйста, как это пишется по буквам?',
          'Comment ça s’épelle, s’il te plaît ?',
          'Wie buchstabiert man das, bitte?',
          '¿Cómo se deletrea, por favor?',
          'Como se soletra, por favor?',
          'Come si scrive, per favore?'
        ),
        line(
          'A — N — A.',
          'A — N — A.',
          'A — N — A.',
          'A — N — A.',
          'A — N — A.',
          'A — N — A.',
          'A — N — A.'
        ),
        line(
          'Thanks, Ana! Sit down, please.',
          'Спасибо, Ана! Садись, пожалуйста.',
          'Merci, Ana ! Assieds-toi, s’il te plaît.',
          'Danke, Ana! Setz dich bitte.',
          '¡Gracias, Ana! Siéntate, por favor.',
          'Obrigado, Ana! Senta-te, por favor.',
          'Grazie, Ana! Siediti, per favore.'
        ),
      ],
      alternatives: ['open', 'sit'],
    },
  ]
);
