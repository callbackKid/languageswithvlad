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
      title: 'A big bag',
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
      turns: [
        line(
          'Is your bag small, Sam?',
          'Твоя сумка маленькая, Сэм?',
          'Ton sac est-il petit, Sam ?',
          'Ist deine Tasche klein, Sam?',
          '¿Tu bolsa es pequeña, Sam?',
          'O teu saco é pequeno, Sam?',
          'La tua borsa è piccola, Sam?'
        ),
        line(
          'No, I have a [big] bag.',
          'Нет, у меня большая сумка.',
          'Non, j’ai un grand sac.',
          'Nein, ich habe eine große Tasche.',
          'No, tengo una bolsa grande.',
          'Não, tenho um saco grande.',
          'No, ho una borsa grande.'
        ),
        line(
          'What is in your big bag?',
          'Что в твоей большой сумке?',
          'Qu’y a-t-il dans ton grand sac ?',
          'Was ist in deiner großen Tasche?',
          '¿Qué hay en tu bolsa grande?',
          'O que está no teu saco grande?',
          'Cosa c’è nella tua borsa grande?'
        ),
        line(
          'My green book and my yellow pencil.',
          'Моя зелёная книга и мой жёлтый карандаш.',
          'Mon livre vert et mon crayon jaune.',
          'Mein grünes Buch und mein gelber Bleistift.',
          'Mi libro verde y mi lápiz amarillo.',
          'O meu livro verde e o meu lápis amarelo.',
          'Il mio libro verde e la mia matita gialla.'
        ),
      ],
      alternatives: ['small', 'short'],
    },
    {
      title: 'A black book',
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
      turns: [
        line(
          'Do you have a [black] book, Ana?',
          'У тебя есть чёрная книга, Ана?',
          'As-tu un livre noir, Ana ?',
          'Hast du ein schwarzes Buch, Ana?',
          '¿Tienes un libro negro, Ana?',
          'Tens um livro preto, Ana?',
          'Hai un libro nero, Ana?'
        ),
        line(
          'Yes, my black book is here.',
          'Да, моя чёрная книга здесь.',
          'Oui, mon livre noir est ici.',
          'Ja, mein schwarzes Buch ist hier.',
          'Sí, mi libro negro está aquí.',
          'Sim, o meu livro preto está aqui.',
          'Sì, il mio libro nero è qui.'
        ),
        line(
          'Is it a new book?',
          'Это новая книга?',
          'Est-ce un nouveau livre ?',
          'Ist es ein neues Buch?',
          '¿Es un libro nuevo?',
          'É um livro novo?',
          'È un libro nuovo?'
        ),
        line(
          'Yes, it is new and good!',
          'Да, она новая и хорошая!',
          'Oui, il est neuf et bien !',
          'Ja, es ist neu und gut!',
          '¡Sí, es nuevo y bueno!',
          'Sim, é novo e bom!',
          'Sì, è nuovo e bello!'
        ),
      ],
      alternatives: ['white', 'yellow'],
    },
    {
      title: 'Cheap boots',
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
      turns: [
        line(
          'Are your white boots expensive?',
          'Твои белые ботинки дорогие?',
          'Tes bottes blanches sont-elles chères ?',
          'Sind deine weißen Stiefel teuer?',
          '¿Tus botas blancas son caras?',
          'As tuas botas brancas são caras?',
          'I tuoi stivali bianchi sono cari?'
        ),
        line(
          'No, they are [cheap] boots!',
          'Нет, это недорогие ботинки!',
          'Non, ce sont des bottes pas chères !',
          'Nein, das sind günstige Stiefel!',
          '¡No, son botas baratas!',
          'Não, são botas baratas!',
          'No, sono stivali economici!'
        ),
        line(
          'They are nice and light.',
          'Они красивые и лёгкие.',
          'Elles sont jolies et légères.',
          'Sie sind schön und leicht.',
          'Son bonitas y ligeras.',
          'São bonitas e leves.',
          'Sono belli e leggeri.'
        ),
        line(
          'Thanks, Ana!',
          'Спасибо, Ана!',
          'Merci, Ana !',
          'Danke, Ana!',
          '¡Gracias, Ana!',
          'Obrigado, Ana!',
          'Grazie, Ana!'
        ),
      ],
      alternatives: ['expensive', 'dark'],
    },
    {
      title: 'A dark city',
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
      turns: [
        line(
          'Where is your house?',
          'Где твой дом?',
          'Où est ta maison ?',
          'Wo ist dein Haus?',
          '¿Dónde está tu casa?',
          'Onde fica a tua casa?',
          'Dov’è casa tua?'
        ),
        line(
          'In a big, [dark] city.',
          'В большом тёмном городе.',
          'Dans une grande ville sombre.',
          'In einer großen, dunklen Stadt.',
          'En una ciudad grande y oscura.',
          'Numa cidade grande e escura.',
          'In una grande città buia.'
        ),
        line(
          'Is it dark in the morning?',
          'Утром там темно?',
          'Fait-il sombre le matin ?',
          'Ist es morgens dunkel?',
          '¿Está oscuro por la mañana?',
          'Está escuro de manhã?',
          'È buio al mattino?'
        ),
        line(
          'No, it is light in the morning!',
          'Нет, утром там светло!',
          'Non, il fait clair le matin !',
          'Nein, morgens ist es hell!',
          '¡No, por la mañana hay luz!',
          'Não, de manhã está claro!',
          'No, la mattina c’è luce!'
        ),
      ],
      alternatives: ['light', 'cheap'],
    },
    {
      title: 'A good day',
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
      turns: [
        line(
          'Good morning, Sam! Is it a bad day?',
          'Доброе утро, Сэм! Плохой день?',
          'Bonjour, Sam ! C’est une mauvaise journée ?',
          'Guten Morgen, Sam! Ist es ein schlechter Tag?',
          '¡Buenos días, Sam! ¿Es un mal día?',
          'Bom dia, Sam! É um mau dia?',
          'Buongiorno, Sam! È una brutta giornata?'
        ),
        line(
          'No, it is a [good] day!',
          'Нет, это хороший день!',
          'Non, c’est une bonne journée !',
          'Nein, es ist ein guter Tag!',
          '¡No, es un buen día!',
          'Não, é um bom dia!',
          'No, è una bella giornata!'
        ),
        line(
          'Is your bag ready?',
          'Твоя сумка собрана?',
          'Ton sac est-il prêt ?',
          'Ist deine Tasche fertig?',
          '¿Tu bolsa está lista?',
          'O teu saco está pronto?',
          'La tua borsa è pronta?'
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
      alternatives: ['bad', 'old'],
    },
    {
      title: 'Grey glasses',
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
      turns: [
        line(
          'Where are my [grey] glasses?',
          'Где мои серые очки?',
          'Où sont mes lunettes grises ?',
          'Wo ist meine graue Brille?',
          '¿Dónde están mis gafas grises?',
          'Onde estão os meus óculos cinzentos?',
          'Dove sono i miei occhiali grigi?'
        ),
        line(
          'Your grey glasses are here! Are they new?',
          'Твои серые очки здесь! Они новые?',
          'Tes lunettes grises sont ici ! Sont-elles neuves ?',
          'Deine graue Brille ist hier! Ist sie neu?',
          '¡Tus gafas grises están aquí! ¿Son nuevas?',
          'Os teus óculos cinzentos estão aqui! São novos?',
          'I tuoi occhiali grigi sono qui! Sono nuovi?'
        ),
        line(
          'Yes, they are new glasses!',
          'Да, это новые очки!',
          'Oui, ce sont de nouvelles lunettes !',
          'Ja, es ist eine neue Brille!',
          '¡Sí, son gafas nuevas!',
          'Sim, são óculos novos!',
          'Sì, sono occhiali nuovi!'
        ),
        line(
          'Nice! They are good glasses.',
          'Здорово! Хорошие очки.',
          'Chouette ! Ce sont de bonnes lunettes.',
          'Schön! Das ist eine gute Brille.',
          '¡Qué bien! Son unas buenas gafas.',
          'Que bom! São uns bons óculos.',
          'Bello! Sono dei buoni occhiali.'
        ),
      ],
      alternatives: ['green', 'red'],
    },
    {
      title: 'New jeans',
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
      turns: [
        line(
          'Are your blue jeans old, Ana?',
          'Твои синие джинсы старые, Ана?',
          'Ton jean bleu est-il vieux, Ana ?',
          'Ist deine blaue Jeans alt, Ana?',
          '¿Tus vaqueros azules son viejos, Ana?',
          'As tuas calças de ganga azuis são velhas, Ana?',
          'I tuoi jeans blu sono vecchi, Ana?'
        ),
        line(
          'No, they are [new] jeans!',
          'Нет, это новые джинсы!',
          'Non, c’est un jean neuf !',
          'Nein, das ist eine neue Jeans!',
          '¡No, son vaqueros nuevos!',
          'Não, são calças de ganga novas!',
          'No, sono jeans nuovi!'
        ),
        line(
          'Are they short?',
          'Они короткие?',
          'Il est court ?',
          'Ist sie kurz?',
          '¿Son cortos?',
          'São curtas?',
          'Sono corti?'
        ),
        line(
          'No, they are long, and cheap!',
          'Нет, они длинные и недорогие!',
          'Non, il est long et pas cher !',
          'Nein, sie ist lang und günstig!',
          '¡No, son largos y baratos!',
          'Não, são compridas e baratas!',
          'No, sono lunghi ed economici!'
        ),
      ],
      alternatives: ['old', 'bad'],
    },
    {
      title: 'Old photo',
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
      turns: [
        line(
          'What is that, Sam?',
          'Что это, Сэм?',
          'Qu’est-ce que c’est, Sam ?',
          'Was ist das, Sam?',
          '¿Qué es eso, Sam?',
          'O que é isso, Sam?',
          'Che cos’è quello, Sam?'
        ),
        line(
          'It is my [old] photo.',
          'Это моё старое фото.',
          'C’est ma vieille photo.',
          'Das ist mein altes Foto.',
          'Es mi foto vieja.',
          'É a minha foto antiga.',
          'È la mia vecchia foto.'
        ),
        line(
          'Who is in the photo?',
          'Кто на фото?',
          'Qui est sur la photo ?',
          'Wer ist auf dem Foto?',
          '¿Quién está en la foto?',
          'Quem está na foto?',
          'Chi c’è nella foto?'
        ),
        line(
          'My sister and our cat!',
          'Моя сестра и наш кот!',
          'Ma sœur et notre chat !',
          'Meine Schwester und unsere Katze!',
          '¡Mi hermana y nuestro gato!',
          'A minha irmã e o nosso gato!',
          'Mia sorella e il nostro gatto!'
        ),
      ],
      alternatives: ['new', 'big'],
    },
    {
      title: 'A short story',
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
      turns: [
        line(
          'Is your book long, Ana?',
          'Твоя книга длинная, Ана?',
          'Ton livre est-il long, Ana ?',
          'Ist dein Buch lang, Ana?',
          '¿Tu libro es largo, Ana?',
          'O teu livro é longo, Ana?',
          'Il tuo libro è lungo, Ana?'
        ),
        line(
          'No, it is a [short] story.',
          'Нет, это короткий рассказ.',
          'Non, c’est une histoire courte.',
          'Nein, es ist eine kurze Geschichte.',
          'No, es una historia corta.',
          'Não, é uma história curta.',
          'No, è una storia breve.'
        ),
        line(
          'Is it a good story?',
          'Это хороший рассказ?',
          'C’est une bonne histoire ?',
          'Ist es eine gute Geschichte?',
          '¿Es una buena historia?',
          'É uma boa história?',
          'È una bella storia?'
        ),
        line(
          'Yes, it is a nice, short story!',
          'Да, это хороший короткий рассказ!',
          'Oui, c’est une jolie histoire courte !',
          'Ja, eine schöne kurze Geschichte!',
          '¡Sí, es una bonita historia corta!',
          'Sim, é uma história curta e bonita!',
          'Sì, è una bella storia breve!'
        ),
      ],
      alternatives: ['long', 'dark'],
    },
    {
      title: 'A red bag',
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
      turns: [
        line(
          'Is your bag [red]?',
          'Твоя сумка красная?',
          'Ton sac est-il rouge ?',
          'Ist deine Tasche rot?',
          '¿Tu bolsa es roja?',
          'O teu saco é vermelho?',
          'La tua borsa è rossa?'
        ),
        line(
          'Yes, it is a red bag!',
          'Да, это красная сумка!',
          'Oui, c’est un sac rouge !',
          'Ja, es ist eine rote Tasche!',
          '¡Sí, es una bolsa roja!',
          'Sim, é um saco vermelho!',
          'Sì, è una borsa rossa!'
        ),
        line(
          'Is it a big bag?',
          'Это большая сумка?',
          'C’est un grand sac ?',
          'Ist es eine große Tasche?',
          '¿Es una bolsa grande?',
          'É um saco grande?',
          'È una borsa grande?'
        ),
        line(
          'Yes, it is big and light!',
          'Да, она большая и лёгкая!',
          'Oui, il est grand et léger !',
          'Ja, sie ist groß und leicht!',
          '¡Sí, es grande y ligera!',
          'Sim, é grande e leve!',
          'Sì, è grande e leggera!'
        ),
      ],
      alternatives: ['grey', 'green'],
    },
  ]
);
