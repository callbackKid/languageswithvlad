import { buildLesson, line } from './buildLesson';

// Lesson 7 new vocabulary (25 exact new words — strictly the 10 SVG pictures, opposites & 7 colours):
// big, small, cheap, expensive, dark, light, bad, new, old, short, long, red, blue, green,
// yellow, black, grey, white, boots, city, day, glasses, jeans, photo, story.
export default buildLesson(
  'adjectives',
  line(
    'Put adjectives and colours before the noun: a big bag, a black book, grey glasses. Adjectives never change for plural nouns.',
    'Ставьте прилагательные и цвета перед существительным: a big bag, a black book, grey glasses. Во множественном числе прилагательные не меняются.',
    'Placez les adjectifs et les couleurs avant le nom : a big bag, a black book, grey glasses. Les adjectifs restent invariables au pluriel.',
    'Stelle Adjektive und Farben vor das Nomen: a big bag, a black book, grey glasses. Im Plural ändern sich Adjektive nicht.',
    'Coloca adjetivos y colores antes del sustantivo: a big bag, a black book, grey glasses. Los adjetivos nunca cambian en plural.',
    'Coloque adjetivos e cores antes do nome: a big bag, a black book, grey glasses. Os adjetivos nunca mudam no plural.',
    'Metti aggettivi e colori prima del nome: a big bag, a black book, grey glasses. Gli aggettivi non cambiano mai al plurale.'
  ),
  [
    {
      term: line(
        'a big bag',
        'большая сумка',
        'un grand sac',
        'eine große Tasche',
        'una bolsa grande',
        'um saco grande',
        'una borsa grande'
      ),
      example: 'I have a big bag.',
      picture: 'big',
    },
    {
      term: line(
        'a black book',
        'чёрная книга',
        'un livre noir',
        'ein schwarzes Buch',
        'un libro negro',
        'um livro preto',
        'un libro nero'
      ),
      example: 'She has a black book.',
      picture: 'black',
    },
    {
      term: line(
        'cheap boots',
        'недорогие ботинки',
        'des bottes pas chères',
        'günstige Stiefel',
        'botas baratas',
        'botas baratas',
        'stivali economici'
      ),
      example: 'My white boots are cheap.',
      picture: 'cheap',
    },
    {
      term: line(
        'a dark city',
        'тёмный город',
        'une ville sombre',
        'eine dunkle Stadt',
        'una ciudad oscura',
        'uma cidade escura',
        'una città buia'
      ),
      example: 'At night, it is a dark city.',
      picture: 'dark',
    },
    {
      term: line(
        'a good day',
        'хороший день',
        'une bonne journée',
        'ein guter Tag',
        'un buen día',
        'um bom dia',
        'una bella giornata'
      ),
      example: 'It is a good day!',
      picture: 'good',
    },
    {
      term: line(
        'grey glasses',
        'серые очки',
        'des lunettes grises',
        'eine graue Brille',
        'gafas grises',
        'óculos cinzentos',
        'occhiali grigi'
      ),
      example: 'He has grey glasses.',
      picture: 'grey',
    },
    {
      term: line(
        'new jeans',
        'новые джинсы',
        'un jean neuf',
        'neue Jeans',
        'vaqueros nuevos',
        'calças de ganga novas',
        'jeans nuovi'
      ),
      example: 'She has new blue jeans.',
      picture: 'new',
    },
    {
      term: line(
        'old photo',
        'старое фото',
        'vieille photo',
        'altes Foto',
        'foto vieja',
        'foto antiga',
        'vecchia foto'
      ),
      example: 'My old photo is here.',
      picture: 'old',
    },
    {
      term: line(
        'a short story',
        'короткий рассказ',
        'une histoire courte',
        'eine kurze Geschichte',
        'una historia corta',
        'uma história curta',
        'una storia breve'
      ),
      example: 'It is a short story.',
      picture: 'short',
    },
    {
      term: line(
        'a red bag',
        'красная сумка',
        'un sac rouge',
        'eine rote Tasche',
        'una bolsa roja',
        'um saco vermelho',
        'una borsa rossa'
      ),
      example: 'I have a red bag and a blue pen.',
      picture: 'red',
    },
  ],
  [
    {
      title: 'Which bag?',
      context: line(
        'A customer compares two bags.',
        'Покупатель сравнивает две сумки.',
        'Un client compare deux sacs.',
        'Ein Kunde vergleicht zwei Taschen.',
        'Un cliente compara dos bolsos.',
        'Um cliente compara duas malas.',
        'Un cliente confronta due borse.'
      ),
      task: line(
        'Describe which bag you want by size and colour.',
        'Опишите нужную сумку по размеру и цвету.',
        'Décrivez le sac voulu par sa taille et sa couleur.',
        'Beschreibe die gewünschte Tasche nach Größe und Farbe.',
        'Describe el bolso que quieres por tamaño y color.',
        'Descreve a mala que queres pelo tamanho e pela cor.',
        'Descrivi la borsa che vuoi per misura e colore.'
      ),
      distractors: ['bag', 'pen'],
      turns: [
        line(
          'The red bag or the black bag?',
          'Красная или чёрная сумка?',
          'Le sac rouge ou le sac noir ?',
          'Die rote oder die schwarze Tasche?',
          '¿El bolso rojo o el negro?',
          'A mala vermelha ou a preta?',
          'La borsa rossa o quella nera?'
        ),
        line(
          'The red bag, please.',
          'Красную, пожалуйста.',
          'Le rouge, s’il vous plaît.',
          'Die rote, bitte.',
          'El rojo, por favor.',
          'A vermelha, por favor.',
          'Quella rossa, per favore.'
        ),
        line(
          'It is a [small] bag.',
          'Это маленькая сумка.',
          'C’est un petit sac.',
          'Das ist eine kleine Tasche.',
          'Es un bolso pequeño.',
          'É uma mala pequena.',
          'È una borsa piccola.'
        ),
        line(
          'Yes, that’s good.',
          'Да, отлично.',
          'Oui, c’est bien.',
          'Ja, das ist gut.',
          'Sí, está bien.',
          'Sim, está bem.',
          'Sì, va bene.'
        ),
      ],
    },
    {
      title: 'At the clothes shop',
      context: line(
        'A shopper compares prices.',
        'Покупатель сравнивает цены.',
        'Un client compare les prix.',
        'Ein Kunde vergleicht Preise.',
        'Un cliente compara precios.',
        'Um cliente compara preços.',
        'Un cliente confronta i prezzi.'
      ),
      task: line(
        'Compare two pairs of shoes or jeans.',
        'Сравните две пары обуви или джинсов.',
        'Comparez deux paires de chaussures ou de jeans.',
        'Vergleiche zwei Paar Schuhe oder Jeans.',
        'Compara dos pares de zapatos o vaqueros.',
        'Compara dois pares de sapatos ou calças de ganga.',
        'Confronta due paia di scarpe o jeans.'
      ),
      distractors: ['boot', 'cheap'],
      turns: [
        line(
          'Are the black boots expensive?',
          'Чёрные ботинки дорогие?',
          'Les bottes noires sont chères ?',
          'Sind die schwarzen Stiefel teuer?',
          '¿Son caras las botas negras?',
          'As botas pretas são caras?',
          'Gli stivali neri sono cari?'
        ),
        line(
          'Yes, very expensive.',
          'Да, очень дорогие.',
          'Oui, très chères.',
          'Ja, sehr teuer.',
          'Sí, muy caras.',
          'Sim, muito caras.',
          'Sì, molto cari.'
        ),
        line(
          'And the white [boots]?',
          'А белые ботинки?',
          'Et les bottes blanches ?',
          'Und die weißen Stiefel?',
          '¿Y las botas blancas?',
          'E as botas brancas?',
          'E gli stivali bianchi?'
        ),
        line(
          'They are cheap.',
          'Они дешёвые.',
          'Elles sont bon marché.',
          'Sie sind günstig.',
          'Son baratas.',
          'São baratas.',
          'Sono economici.'
        ),
      ],
    },
    {
      title: 'A photo of the city',
      context: line(
        'Two friends look at a city photo.',
        'Друзья смотрят фото города.',
        'Deux amis regardent une photo de ville.',
        'Zwei Freunde betrachten ein Stadtfoto.',
        'Dos amigos miran una foto de una ciudad.',
        'Dois amigos veem uma fotografia de uma cidade.',
        'Due amici guardano una foto della città.'
      ),
      task: line(
        'Describe a photo using two adjectives.',
        'Опишите фото двумя прилагательными.',
        'Décrivez une photo avec deux adjectifs.',
        'Beschreibe ein Foto mit zwei Adjektiven.',
        'Describe una foto con dos adjetivos.',
        'Descreve uma fotografia com dois adjetivos.',
        'Descrivi una foto con due aggettivi.'
      ),
      distractors: ['a', 'are'],
      turns: [
        line(
          'Is that your city?',
          'Это твой город?',
          'C’est ta ville ?',
          'Ist das deine Stadt?',
          '¿Es tu ciudad?',
          'É a tua cidade?',
          'È la tua città?'
        ),
        line(
          'Yes, it is a big city.',
          'Да, это большой город.',
          'Oui, c’est une grande ville.',
          'Ja, es ist eine große Stadt.',
          'Sí, es una ciudad grande.',
          'Sim, é uma cidade grande.',
          'Sì, è una città grande.'
        ),
        line(
          'Is it a new photo?',
          'Это новое фото?',
          'C’est une photo récente ?',
          'Ist das ein neues Foto?',
          '¿Es una foto nueva?',
          'É uma fotografia recente?',
          'È una foto nuova?'
        ),
        line(
          'No, it is [an] old photo.',
          'Нет, это старое фото.',
          'Non, c’est une vieille photo.',
          'Nein, das ist ein altes Foto.',
          'No, es una foto antigua.',
          'Não, é uma fotografia antiga.',
          'No, è una vecchia foto.'
        ),
      ],
    },
    {
      title: 'The book for class',
      context: line(
        'A teacher chooses an easy reading text.',
        'Учитель выбирает простой текст для чтения.',
        'Un professeur choisit un texte facile à lire.',
        'Eine Lehrkraft wählt einen einfachen Lesetext.',
        'Un profesor elige un texto fácil de leer.',
        'Um professor escolhe um texto fácil de ler.',
        'Un insegnante sceglie un testo facile da leggere.'
      ),
      task: line(
        'Ask about a book and describe its length.',
        'Спросите о книге и опишите её длину.',
        'Posez une question sur un livre et décrivez sa longueur.',
        'Frage nach einem Buch und beschreibe seine Länge.',
        'Pregunta por un libro y describe su extensión.',
        'Pergunta por um livro e descreve a sua extensão.',
        'Chiedi informazioni su un libro e descrivi la sua lunghezza.'
      ),
      distractors: ['are', 'am'],
      turns: [
        line(
          'Is this a long story?',
          'Это длинная история?',
          'C’est une longue histoire ?',
          'Ist das eine lange Geschichte?',
          '¿Es una historia larga?',
          'É uma história longa?',
          'È una storia lunga?'
        ),
        line(
          'No, it [is] short.',
          'Нет, короткая.',
          'Non, elle est courte.',
          'Nein, sie ist kurz.',
          'No, es corta.',
          'Não, é curta.',
          'No, è breve.'
        ),
        line(
          'Is it in the green book?',
          'Она в зелёной книге?',
          'Elle est dans le livre vert ?',
          'Steht sie im grünen Buch?',
          '¿Está en el libro verde?',
          'Está no livro verde?',
          'È nel libro verde?'
        ),
        line(
          'Yes, open your book.',
          'Да, открой книгу.',
          'Oui, ouvre ton livre.',
          'Ja, öffne dein Buch.',
          'Sí, abre tu libro.',
          'Sim, abre o teu livro.',
          'Sì, apri il libro.'
        ),
      ],
    },
  ],
  [
    {
      prompt: 'The black boots cost too much. Ask about the price of the white pair.',
      options: ['They are old.', 'Are the white boots cheap?', 'It is a short story.'],
      answerIndex: 1,
      completed: 'Are the white boots cheap?',
      explanation: line(
        'Ask whether another pair costs less.',
        'Узнайте, дешевле ли другая пара.',
        'Demandez si une autre paire coûte moins cher.',
        'Frage, ob ein anderes Paar günstiger ist.',
        'Pregunta si otro par cuesta menos.',
        'Pergunta se outro par é mais barato.',
        'Chiedi se un altro paio costa meno.'
      ),
    },
    {
      prompt: 'Is it a new photo? (It was taken years ago.)',
      options: ['It is a big bag.', 'Yes, it is new.', 'No, it is an old photo.'],
      answerIndex: 2,
      completed: 'No, it is an old photo.',
      explanation: line(
        'Use old to describe something from the past.',
        'Используйте old для чего-то давнего.',
        'Utilisez old pour quelque chose d’ancien.',
        'Benutze old für etwas aus der Vergangenheit.',
        'Usa old para algo de hace tiempo.',
        'Usa old para algo antigo.',
        'Usa old per qualcosa del passato.'
      ),
    },
  ]
);
