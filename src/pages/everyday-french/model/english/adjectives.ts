import { buildLesson, line } from './buildLesson';

export default buildLesson(
  'adjectives',
  line(
    'Put an adjective before a noun. Say “a big bag” or “a black bag”. With two adjectives, put size before colour, as in “a big black bag”.',
    'Ставьте прилагательное перед существительным, например «a big bag» или «a black bag». Если прилагательных два, сначала укажите размер, а затем цвет, как в «a big black bag».',
    'Placez l’adjectif avant le nom, comme dans « a big bag » ou « a black bag ». Avec deux adjectifs, indiquez la taille avant la couleur, comme dans « a big black bag ».',
    'Setze das Adjektiv vor das Nomen, wie in „a big bag“ oder „a black bag“. Bei zwei Adjektiven nennst du zuerst die Größe und dann die Farbe, wie in „a big black bag“.',
    'Pon el adjetivo antes del sustantivo, como en «a big bag» o «a black bag». Si hay dos adjetivos, indica primero el tamaño y luego el color, como en «a big black bag».',
    'Coloque o adjetivo antes do nome, como em «a big bag» ou «a black bag». Se houver dois adjetivos, indique primeiro o tamanho e depois a cor, como em «a big black bag».',
    'Metti l’aggettivo prima del nome, come in «a big bag» o «a black bag». Con due aggettivi, indica prima la dimensione e poi il colore, come in «a big black bag».'
  ),
  [
    {
      title: 'Bags',
      term: line(
        'a big bag',
        'большая сумка',
        'un grand sac',
        'eine große Tasche',
        'una bolsa grande',
        'um saco grande',
        'una borsa grande'
      ),
      turns: [
        line(
          'Which bag do you need?',
          'Какая сумка тебе нужна?',
          'De quel sac as-tu besoin ?',
          'Welche Tasche brauchst du?',
          '¿Qué bolsa necesitas?',
          'De que saco precisas?',
          'Quale borsa ti serve?'
        ),
        line(
          'The [big] bag. I have ten books.',
          'Большая. У меня десять книг.',
          'Le grand sac. J’ai dix livres.',
          'Die große Tasche. Ich habe zehn Bücher.',
          'La grande. Tengo diez libros.',
          'O grande. Tenho dez livros.',
          'Quella grande. Ho dieci libri.'
        ),
        line(
          'Here’s the large one.',
          'Вот большая.',
          'Voilà le grand.',
          'Hier ist die große.',
          'Aquí tienes la grande.',
          'Aqui tens o grande.',
          'Ecco quella grande.'
        ),
      ],
      alternatives: ['small', 'short'],
      picture: 'big',
    },
    {
      title: 'Books',
      term: line(
        'a black book',
        'чёрная книга',
        'un livre noir',
        'ein schwarzes Buch',
        'un libro negro',
        'um livro preto',
        'un libro nero'
      ),
      turns: [
        line(
          'Is your book white?',
          'Твоя книга белая?',
          'Ton livre est blanc ?',
          'Ist dein Buch weiß?',
          '¿Tu libro es blanco?',
          'O teu livro é branco?',
          'Il tuo libro è bianco?'
        ),
        line(
          'No, it’s [black].',
          'Нет, она чёрная.',
          'Non, il est noir.',
          'Nein, es ist schwarz.',
          'No, es negro.',
          'Não, é preto.',
          'No, è nero.'
        ),
        line(
          'Here’s the black one.',
          'Вот чёрная.',
          'Voilà le noir.',
          'Hier ist das schwarze.',
          'Aquí tienes el negro.',
          'Aqui tens o preto.',
          'Ecco quello nero.'
        ),
      ],
      alternatives: ['white', 'red'],
      picture: 'black',
    },
    {
      title: 'At the shop',
      term: line(
        'cheap boots',
        'недорогие сапоги',
        'des bottes bon marché',
        'günstige Stiefel',
        'unas botas baratas',
        'umas botas baratas',
        'degli stivali economici'
      ),
      turns: [
        line(
          'How much are these boots?',
          'Сколько стоят эти сапоги?',
          'Combien coûtent ces bottes ?',
          'Wie viel kosten diese Stiefel?',
          '¿Cuánto cuestan estas botas?',
          'Quanto custam estas botas?',
          'Quanto costano questi stivali?'
        ),
        line(
          'Only £5. They’re [cheap]!',
          'Всего 5 фунтов. Совсем недорого!',
          'Seulement 5 livres. Elles ne sont pas chères !',
          'Nur 5 Pfund. Die sind günstig!',
          'Solo 5 libras. ¡Son baratas!',
          'Só 5 libras. São baratas!',
          'Solo 5 sterline. Costano poco!'
        ),
        line(
          'I’ll take them.',
          'Беру.',
          'Je les prends.',
          'Ich nehme sie.',
          'Me las llevo.',
          'Levo-as.',
          'Li prendo.'
        ),
      ],
      alternatives: ['expensive', 'blue'],
      picture: 'cheap',
    },
    {
      title: 'At night',
      term: line(
        'a dark city',
        'тёмный город',
        'une ville sombre',
        'eine dunkle Stadt',
        'una ciudad oscura',
        'uma cidade escura',
        'una città buia'
      ),
      turns: [
        line(
          'Can you see the city?',
          'Видишь город?',
          'Tu vois la ville ?',
          'Siehst du die Stadt?',
          '¿Ves la ciudad?',
          'Consegues ver a cidade?',
          'Vedi la città?'
        ),
        line(
          'No, it’s very [dark].',
          'Нет, очень темно.',
          'Non, il fait très sombre.',
          'Nein, es ist sehr dunkel.',
          'No, está muy oscuro.',
          'Não, está muito escuro.',
          'No, è molto buio.'
        ),
        line(
          'Let’s wait for the sun.',
          'Давай подождём, пока взойдёт солнце.',
          'Attendons que le soleil se lève.',
          'Warten wir, bis die Sonne aufgeht.',
          'Esperemos a que salga el sol.',
          'Vamos esperar que o sol nasça.',
          'Aspettiamo che sorga il sole.'
        ),
      ],
      alternatives: ['bright', 'short'],
      picture: 'dark',
    },
    {
      title: 'In the park',
      term: line(
        'a good day',
        'хороший день',
        'une bonne journée',
        'ein guter Tag',
        'un buen día',
        'um bom dia',
        'una bella giornata'
      ),
      turns: [
        line(
          'How is your day?',
          'Как проходит твой день?',
          'Comment se passe ta journée ?',
          'Wie läuft dein Tag?',
          '¿Qué tal va el día?',
          'Como está a correr o teu dia?',
          'Come va la giornata?'
        ),
        line(
          'It’s a [good] day. I’m happy!',
          'Сегодня хороший день. Я счастлив!',
          'C’est une bonne journée. Je suis heureux !',
          'Heute ist ein guter Tag. Ich bin glücklich!',
          'Es un buen día. ¡Estoy feliz!',
          'É um bom dia. Estou feliz!',
          'È una bella giornata. Sono felice!'
        ),
        line(
          'I’m happy too!',
          'Я тоже счастлив!',
          'Moi aussi, je suis heureux !',
          'Ich bin auch glücklich!',
          '¡Yo también estoy feliz!',
          'Eu também estou feliz!',
          'Anch’io sono felice!'
        ),
      ],
      alternatives: ['bad', 'grey'],
      picture: 'good',
    },
    {
      title: 'Glasses',
      term: line(
        'grey glasses',
        'серые очки',
        'des lunettes grises',
        'eine graue Brille',
        'unas gafas grises',
        'uns óculos cinzentos',
        'degli occhiali grigi'
      ),
      turns: [
        line(
          'Which glasses are yours?',
          'Какие очки твои?',
          'Quelles sont tes lunettes ?',
          'Welche Brille gehört dir?',
          '¿Cuáles son tus gafas?',
          'Quais são os teus óculos?',
          'Quali sono i tuoi occhiali?'
        ),
        line(
          'The [grey] ones.',
          'Серые.',
          'Les grises.',
          'Die graue.',
          'Las grises.',
          'Os cinzentos.',
          'Quelli grigi.'
        ),
        line(
          'Here are your grey glasses.',
          'Вот твои серые очки.',
          'Voilà tes lunettes grises.',
          'Hier ist deine graue Brille.',
          'Aquí tienes tus gafas grises.',
          'Aqui tens os teus óculos cinzentos.',
          'Ecco i tuoi occhiali grigi.'
        ),
      ],
      alternatives: ['red', 'green'],
      picture: 'grey',
    },
    {
      title: 'Clothes',
      term: line(
        'new jeans',
        'новые джинсы',
        'un jean neuf',
        'eine neue Jeans',
        'unos vaqueros nuevos',
        'umas calças de ganga novas',
        'dei jeans nuovi'
      ),
      turns: [
        line(
          'Are those jeans old?',
          'Эти джинсы старые?',
          'Ce jean est vieux ?',
          'Ist die Jeans alt?',
          '¿Son viejos esos vaqueros?',
          'Essas calças de ganga são velhas?',
          'Quei jeans sono vecchi?'
        ),
        line(
          'No, they’re [new].',
          'Нет, они новые.',
          'Non, il est neuf.',
          'Nein, sie ist neu.',
          'No, son nuevos.',
          'Não, são novas.',
          'No, sono nuovi.'
        ),
        line(
          'They look great!',
          'Отлично смотрятся!',
          'Il est super beau !',
          'Die sieht toll aus!',
          '¡Son muy bonitos!',
          'São muito bonitas!',
          'Sono bellissimi!'
        ),
      ],
      alternatives: ['old', 'black'],
      picture: 'new',
    },
    {
      title: 'Family album',
      term: line(
        'an old photo',
        'старая фотография',
        'une vieille photo',
        'ein altes Foto',
        'una foto antigua',
        'uma fotografia antiga',
        'una vecchia foto'
      ),
      turns: [
        line(
          'Is this a photo of Mum as a baby?',
          'Это мама на фото, когда она была совсем маленькой?',
          'C’est une photo de maman quand elle était bébé ?',
          'Ist das ein Foto von Mama als Baby?',
          '¿Es una foto de mamá de bebé?',
          'É uma fotografia da mãe em bebé?',
          'È una foto della mamma da neonata?'
        ),
        line(
          'Yes, it’s an [old] photo.',
          'Да, это старая фотография.',
          'Oui, c’est une vieille photo.',
          'Ja, das ist ein altes Foto.',
          'Sí, es una foto antigua.',
          'Sim, é uma fotografia antiga.',
          'Sì, è una vecchia foto.'
        ),
        line(
          'She was so small!',
          'Она была такая маленькая!',
          'Elle était si petite !',
          'Sie war so klein!',
          '¡Era tan pequeña!',
          'Era tão pequenina!',
          'Era così piccola!'
        ),
      ],
      alternatives: ['orange', 'expensive'],
      picture: 'old',
    },
    {
      title: 'Reading',
      term: line(
        'a short story',
        'короткий рассказ',
        'une histoire courte',
        'eine kurze Geschichte',
        'un cuento corto',
        'uma história curta',
        'una storia breve'
      ),
      turns: [
        line(
          'Is the story long?',
          'Рассказ длинный?',
          'L’histoire est longue ?',
          'Ist die Geschichte lang?',
          '¿Es largo el cuento?',
          'A história é longa?',
          'La storia è lunga?'
        ),
        line(
          'No, it’s [short]. Just one page.',
          'Нет, короткий. Всего одна страница.',
          'Non, elle est courte. Une seule page.',
          'Nein, sie ist kurz. Nur eine Seite.',
          'No, es corto. Solo una página.',
          'Não, é curta. Só uma página.',
          'No, è breve. Solo una pagina.'
        ),
        line(
          'Let’s read it now.',
          'Давай прочитаем его сейчас.',
          'Lisons-la maintenant.',
          'Lass sie uns jetzt lesen.',
          'Vamos a leerlo ahora.',
          'Vamos lê-la agora.',
          'Leggiamola adesso.'
        ),
      ],
      alternatives: ['long', 'dark'],
      picture: 'short',
    },
    {
      title: 'Lost property',
      term: line(
        'a red bag',
        'красная сумка',
        'un sac rouge',
        'eine rote Tasche',
        'una bolsa roja',
        'um saco vermelho',
        'una borsa rossa'
      ),
      turns: [
        line(
          'What colour is your bag?',
          'Какого цвета твоя сумка?',
          'De quelle couleur est ton sac ?',
          'Welche Farbe hat deine Tasche?',
          '¿De qué color es tu bolsa?',
          'De que cor é o teu saco?',
          'Di che colore è la tua borsa?'
        ),
        line(
          'It’s [red], like an apple.',
          'Красная, как яблоко.',
          'Il est rouge comme une pomme.',
          'Sie ist rot wie ein Apfel.',
          'Es roja como una manzana.',
          'É vermelho como uma maçã.',
          'È rossa come una mela.'
        ),
        line(
          'Is this red bag yours?',
          'Эта красная сумка твоя?',
          'Ce sac rouge est à toi ?',
          'Gehört diese rote Tasche dir?',
          '¿Es tuya esta bolsa roja?',
          'Este saco vermelho é teu?',
          'Questa borsa rossa è tua?'
        ),
      ],
      alternatives: ['blue', 'green'],
      picture: 'red',
    },
  ]
);
