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
      example: 'I have a big blue bag.',
      turns: [
        line(
          'We’re packing for school. Which bag do you need?',
          'Мы собираемся в школу. Какая сумка тебе нужна?',
          'On prépare les affaires d’école. De quel sac as-tu besoin ?',
          'Wir packen für die Schule. Welche Tasche brauchst du?',
          'Estamos preparando las cosas del cole. ¿Qué bolsa necesitas?',
          'Estamos a preparar as coisas para a escola. De que saco precisas?',
          'Prepariamo le cose per la scuola. Quale borsa ti serve?'
        ),
        line(
          'The [big] bag. I have ten books today.',
          'Большая сумка. У меня сегодня десять книг.',
          'Le grand sac. J’ai dix livres aujourd’hui.',
          'Die große Tasche. Ich habe heute zehn Bücher.',
          'La bolsa grande. Hoy llevo diez libros.',
          'O saco grande. Hoje levo dez livros.',
          'La borsa grande. Oggi ho dieci libri.'
        ),
        line(
          'Do you want the blue one or the small green one?',
          'Тебе дать синюю или маленькую зелёную?',
          'Tu veux le bleu ou le petit vert ?',
          'Möchtest du die blaue oder die kleine grüne?',
          '¿Quieres la azul o la pequeña verde?',
          'Queres o azul ou o verde pequeno?',
          'Vuoi quella blu o quella verde piccola?'
        ),
        line(
          'The blue one, please. The green one is too small.',
          'Синюю, пожалуйста. Зелёная слишком маленькая.',
          'Le bleu, s’il te plaît. Le vert est trop petit.',
          'Die blaue, bitte. Die grüne ist zu klein.',
          'La azul, por favor. La verde es demasiado pequeña.',
          'O azul, por favor. O verde é pequeno demais.',
          'Quella blu, per favore. Quella verde è troppo piccola.'
        ),
        line(
          'Here you are! Now all your books fit inside.',
          'Держи! Теперь все твои книги поместятся.',
          'Tiens ! Maintenant tous tes livres rentrent dedans.',
          'Bitte sehr! Jetzt passen alle deine Bücher rein.',
          '¡Toma! Ahora te caben todos los libros dentro.',
          'Aqui tens! Agora cabem todos os teus livros lá dentro.',
          'Ecco a te! Adesso ci stanno tutti i tuoi libri.'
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
      example: 'This is a black book.',
      turns: [
        line(
          'There are two notebooks on the shelf. Is yours white?',
          'На полке две тетради. Твоя белая?',
          'Il y a deux livres sur l’étagère. Le tien est blanc ?',
          'Auf dem Regal liegen zwei Bücher. Ist deins weiß?',
          'Hay dos libros en el estante. ¿El tuyo es blanco?',
          'Há dois livros na prateleira. O teu é branco?',
          'Ci sono due libri sullo scaffale. Il tuo è bianco?'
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
          'Does it have a white label on the cover?',
          'На обложке есть белая наклейка?',
          'Il a une étiquette blanche sur la couverture ?',
          'Hat es ein weißes Etikett auf dem Einband?',
          '¿Tiene una etiqueta blanca en la portada?',
          'Tem uma etiqueta branca na capa?',
          'Ha un’etichetta bianca sulla copertina?'
        ),
        line(
          'Yes, with my name written on it.',
          'Да, и на ней написано моё имя.',
          'Oui, avec mon prénom écrit dessus.',
          'Ja, da steht mein Name drauf.',
          'Sí, con mi nombre escrito.',
          'Sim, com o meu nome escrito.',
          'Sì, con il mio nome scritto sopra.'
        ),
        line(
          'Found it! Here’s your black book.',
          'Нашёл! Вот твоя чёрная книга.',
          'Trouvé ! Voilà ton livre noir.',
          'Gefunden! Hier ist dein schwarzes Buch.',
          '¡Encontrado! Aquí tienes tu libro negro.',
          'Encontrei! Aqui tens o teu livro preto.',
          'Trovato! Ecco il tuo libro nero.'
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
      example: 'These brown boots are cheap.',
      turns: [
        line(
          'Look at those brown boots in the window!',
          'Посмотри на те коричневые сапоги на витрине!',
          'Regarde ces bottes marron dans la vitrine !',
          'Schau dir die braunen Stiefel im Schaufenster an!',
          '¡Mira esas botas marrones en el escaparate!',
          'Olha para aquelas botas castanhas na montra!',
          'Guarda quegli stivali marroni in vetrina!'
        ),
        line(
          'How much are they?',
          'Сколько они стоят?',
          'Combien coûtent-elles ?',
          'Wie viel kosten sie?',
          '¿Cuánto cuestan?',
          'Quanto custam?',
          'Quanto costano?'
        ),
        line(
          'Only £5! They’re very [cheap].',
          'Всего 5 фунтов! Они совсем недорогие.',
          'Seulement 5 livres ! Elles sont vraiment bon marché.',
          'Nur 5 Pfund! Die sind sehr günstig.',
          '¡Solo 5 libras! Son muy baratas.',
          'Só 5 libras! São muito baratas.',
          'Solo 5 sterline! Sono davvero economiche.'
        ),
        line(
          'Do they have your size?',
          'У них есть твой размер?',
          'Ils ont ta pointure ?',
          'Haben sie deine Größe?',
          '¿Tienen tu talla?',
          'Têm o teu número?',
          'Hanno la tua misura?'
        ),
        line(
          'Yes, size 38! I’ll try them on and take them.',
          'Да, 38-й! Я примерю и возьму их.',
          'Oui, du 38 ! Je vais les essayer et les prendre.',
          'Ja, Größe 38! Ich probiere sie an und nehme sie.',
          '¡Sí, la 38! Me las pruebo y me las llevo.',
          'Sim, o 38! Vou experimentá-las e levá-las.',
          'Sì, il 38! Li provo e li prendo.'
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
      example: 'The city is dark at night.',
      turns: [
        line(
          'Look out of the train window. Can you see the city?',
          'Посмотри в окно поезда. Видишь город?',
          'Regarde par la fenêtre du train. Tu vois la ville ?',
          'Schau aus dem Zugfenster. Siehst du die Stadt?',
          'Mira por la ventanilla del tren. ¿Ves la ciudad?',
          'Olha pela janela do comboio. Consegues ver a cidade?',
          'Guarda dal finestrino del treno. Vedi la città?'
        ),
        line(
          'No, it’s very [dark] outside.',
          'Нет, на улице очень темно.',
          'Non, il fait très sombre dehors.',
          'Nein, draußen ist es sehr dunkel.',
          'No, está muy oscuro fuera.',
          'Não, está muito escuro lá fora.',
          'No, fuori è molto buio.'
        ),
        line(
          'Can you see the yellow lights in the buildings?',
          'А жёлтые огни в домах видишь?',
          'Tu vois les lumières jaunes dans les immeubles ?',
          'Siehst du die gelben Lichter in den Häusern?',
          '¿Ves las luces amarillas en los edificios?',
          'Vês as luzes amarelas nos prédios?',
          'Vedi le luci gialle nei palazzi?'
        ),
        line(
          'Yes! And the moon and stars look so bright.',
          'Да! И луна со звёздами такие яркие.',
          'Oui ! Et la lune et les étoiles brillent tellement.',
          'Ja! Und der Mond und die Sterne leuchten so hell.',
          '¡Sí! Y la luna y las estrellas brillan muchísimo.',
          'Sim! E a lua e as estrelas brilham tanto.',
          'Sì! E la luna e le stelle splendono tantissimo.'
        ),
        line(
          'Let’s explore the city tomorrow morning in the sun.',
          'Давай погуляем по городу завтра утром, при солнце.',
          'Allons explorer la ville demain matin au soleil.',
          'Erkunden wir die Stadt morgen früh in der Sonne.',
          'Exploremos la ciudad mañana por la mañana con el sol.',
          'Vamos explorar a cidade amanhã de manhã, ao sol.',
          'Esploriamo la città domani mattina con il sole.'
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
      example: 'Today is a good day.',
      turns: [
        line(
          'Hi! How is your day going?',
          'Привет! Как проходит твой день?',
          'Salut ! Comment se passe ta journée ?',
          'Hi! Wie läuft dein Tag?',
          '¡Hola! ¿Qué tal va el día?',
          'Olá! Como está a correr o teu dia?',
          'Ciao! Come va la giornata?'
        ),
        line(
          'It’s a [good] day! The sun is shining and I’m happy.',
          'Сегодня хороший день! Светит солнце, и я счастлив.',
          'C’est une bonne journée ! Le soleil brille et je suis heureux.',
          'Heute ist ein guter Tag! Die Sonne scheint und ich bin glücklich.',
          '¡Es un buen día! Hace sol y estoy feliz.',
          'É um bom dia! O sol está a brilhar e estou feliz.',
          'È una bella giornata! C’è il sole e sono felice.'
        ),
        line(
          'Did you finish your homework already?',
          'Ты уже сделал домашнее задание?',
          'Tu as déjà fini tes devoirs ?',
          'Hast du deine Hausaufgaben schon fertig?',
          '¿Ya has terminado los deberes?',
          'Já terminaste os trabalhos de casa?',
          'Hai già finito i compiti?'
        ),
        line(
          'Yes, so now I have the whole afternoon free!',
          'Да, так что теперь у меня свободен весь день!',
          'Oui, alors j’ai tout l’après-midi de libre !',
          'Ja, deshalb habe ich den ganzen Nachmittag frei!',
          '¡Sí, así que tengo toda la tarde libre!',
          'Sim, por isso tenho a tarde toda livre!',
          'Sì, così ora ho tutto il pomeriggio libero!'
        ),
        line(
          'Me too! Let’s walk in the park and get ice cream.',
          'Я тоже! Пойдём погуляем в парке и купим мороженое.',
          'Moi aussi ! Allons marcher dans le parc et manger une glace.',
          'Ich auch! Gehen wir in den Park und essen ein Eis.',
          '¡Yo también! Vamos a pasear por el parque y tomar un helado.',
          'Eu também! Vamos passear no parque e comer um gelado.',
          'Anch’io! Facciamo una passeggiata al parco e prendiamo un gelato.'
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
      example: 'She wears grey glasses.',
      turns: [
        line(
          'There are two pairs of glasses on the desk. Which ones are yours?',
          'На парте две пары очков. Какие из них твои?',
          'Il y a deux paires de lunettes sur le bureau. Lesquelles sont les tiennes ?',
          'Auf dem Tisch liegen zwei Brillen. Welche gehört dir?',
          'Hay dos pares de gafas en el escritorio. ¿Cuáles son las tuyas?',
          'Há dois pares de óculos na secretária. Quais são os teus?',
          'Ci sono due paia di occhiali sulla scrivania. Quali sono i tuoi?'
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
          'Are the black ones Mia’s?',
          'А чёрные — Мии?',
          'Et les noires, ce sont celles de Mia ?',
          'Und gehört die schwarze Mia?',
          '¿Las negras son de Mia?',
          'E os pretos são da Mia?',
          'E quelli neri sono di Mia?'
        ),
        line(
          'Yes, she left them here during class.',
          'Да, она оставила их здесь на уроке.',
          'Oui, elle les a laissées ici pendant le cours.',
          'Ja, sie hat sie im Unterricht hier liegen lassen.',
          'Sí, se las dejó aquí durante la clase.',
          'Sim, ela deixou-os aqui durante a aula.',
          'Sì, li ha lasciati qui durante la lezione.'
        ),
        line(
          'Here are your grey glasses. I’ll keep Mia’s safe for her.',
          'Вот твои серые очки. А очки Мии я приберегу для неё.',
          'Voilà tes lunettes grises. Je garde celles de Mia en lieu sûr.',
          'Hier ist deine graue Brille. Ich hebe Mias Brille für sie auf.',
          'Aquí tienes tus gafas grises. Guardaré bien las de Mia para dárselas.',
          'Aqui tens os teus óculos cinzentos. Vou guardar os da Mia em segurança.',
          'Ecco i tuoi occhiali grigi. Tengo al sicuro quelli di Mia.'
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
      example: 'He has new blue jeans.',
      turns: [
        line(
          'I like your blue jeans! Are they old?',
          'Мне нравятся твои синие джинсы! Они старые?',
          'J’aime bien ton jean bleu ! Il est vieux ?',
          'Mir gefällt deine blaue Jeans! Ist sie alt?',
          '¡Me gustan tus vaqueros azules! ¿Son viejos?',
          'Gosto das tuas calças de ganga azuis! São velhas?',
          'Mi piacciono i tuoi jeans blu! Sono vecchi?'
        ),
        line(
          'No, they’re [new]. I bought them yesterday.',
          'Нет, они новые. Я купил их вчера.',
          'Non, il est neuf. Je l’ai acheté hier.',
          'Nein, sie ist neu. Ich habe sie gestern gekauft.',
          'No, son nuevos. Los compré ayer.',
          'Não, são novas. Comprei-as ontem.',
          'No, sono nuovi. Li ho comprati ieri.'
        ),
        line(
          'Where did you find them?',
          'Где ты их нашёл?',
          'Tu l’as trouvé où ?',
          'Wo hast du sie gefunden?',
          '¿Dónde los encontraste?',
          'Onde os encontraste?',
          'Dove li hai trovati?'
        ),
        line(
          'At the little shop near the station. They were cheap too!',
          'В маленьком магазине у вокзала. И стоили недорого!',
          'Dans la petite boutique près de la gare. Et il n’était pas cher !',
          'In dem kleinen Laden am Bahnhof. Sie war auch günstig!',
          'En la tienda pequeña cerca de la estación. ¡Además eran baratos!',
          'Na lojinha perto da estação. E também foram baratas!',
          'Nel negozietto vicino alla stazione. E costavano anche poco!'
        ),
        line(
          'They look great on you!',
          'Они на тебе отлично смотрятся!',
          'Il te va super bien !',
          'Sie steht dir richtig gut!',
          '¡Te quedan genial!',
          'Ficam-te lindamente!',
          'Ti stanno benissimo!'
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
      example: 'This is an old family photo.',
      turns: [
        line(
          'Look what I found in this album! Is that Mum as a baby?',
          'Смотри, что я нашёл в этом альбоме! Это мама, когда она была малышкой?',
          'Regarde ce que j’ai trouvé dans cet album ! C’est maman bébé ?',
          'Schau mal, was ich in diesem Album gefunden habe! Ist das Mama als Baby?',
          '¡Mira qué encontré en este álbum! ¿Es mamá de bebé?',
          'Olha o que encontrei neste álbum! É a mãe em bebé?',
          'Guarda cosa ho trovato in questo album! È la mamma da neonata?'
        ),
        line(
          'Yes, it’s an [old] photo from 1950.',
          'Да, это старая фотография 1950 года.',
          'Oui, c’est une vieille photo de 1950.',
          'Ja, das ist ein altes Foto von 1950.',
          'Sí, es una foto antigua de 1950.',
          'Sim, é uma fotografia antiga de 1950.',
          'Sì, è una vecchia foto del 1950.'
        ),
        line(
          'Wait — that must be Grandma, not Mum!',
          'Подожди — тогда это бабушка, а не мама!',
          'Attends — alors c’est grand-mère, pas maman !',
          'Warte — dann ist das Oma, nicht Mama!',
          '¡Espera, entonces es la abuela, no mamá!',
          'Espera — então é a avó, não é a mãe!',
          'Aspetta — allora è la nonna, non la mamma!'
        ),
        line(
          'You’re right! Look at the date written at the bottom.',
          'Ты прав! Посмотри на дату, написанную внизу.',
          'Tu as raison ! Regarde la date écrite en bas.',
          'Du hast recht! Schau auf das Datum unten.',
          '¡Tienes razón! Mira la fecha escrita abajo.',
          'Tens razão! Olha para a data escrita em baixo.',
          'Hai ragione! Guarda la data scritta in basso.'
        ),
        line(
          'She was so small and cute! Let’s show Grandma.',
          'Она была такая маленькая и милая! Давай покажем бабушке.',
          'Elle était si petite et mignonne ! Montrons-la à grand-mère.',
          'Sie war so klein und süß! Zeigen wir es Oma.',
          '¡Era tan pequeña y mona! Vamos a enseñársela a la abuela.',
          'Era tão pequenina e querida! Vamos mostrar à avó.',
          'Era così piccola e carina! Facciamola vedere alla nonna.'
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
      example: 'This story is short — just one page.',
      turns: [
        line(
          'What are you reading for English class?',
          'Что ты читаешь к уроку английского?',
          'Qu’est-ce que tu lis pour le cours d’anglais ?',
          'Was liest du für den Englischunterricht?',
          '¿Qué estás leyendo para la clase de inglés?',
          'O que estás a ler para a aula de inglês?',
          'Cosa stai leggendo per la lezione di inglese?'
        ),
        line(
          'A story about a clever cat in London.',
          'Рассказ про умного кота в Лондоне.',
          'Une histoire sur un chat malin à Londres.',
          'Eine Geschichte über eine kluge Katze in London.',
          'Un cuento sobre un gato listo en Londres.',
          'Uma história sobre um gato esperto em Londres.',
          'Una storia su un gatto furbo a Londra.'
        ),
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
          'Let’s read it aloud together right now!',
          'Давай прочитаем его вместе вслух прямо сейчас!',
          'Lisons-la ensemble à voix haute maintenant !',
          'Lesen wir sie jetzt zusammen laut vor!',
          '¡Vamos a leerlo juntos en voz alta ahora mismo!',
          'Vamos lê-la juntos em voz alta agora!',
          'Leggiamola insieme ad alta voce adesso!'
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
      example: 'My bag is red, like an apple.',
      turns: [
        line(
          'Excuse me, I lost my bag on the bus.',
          'Извините, я потерял сумку в автобусе.',
          'Excusez-moi, j’ai perdu mon sac dans le bus.',
          'Entschuldigung, ich habe meine Tasche im Bus vergessen.',
          'Disculpa, he perdido mi bolsa en el autobús.',
          'Desculpe, perdi o meu saco no autocarro.',
          'Scusi, ho perso la mia borsa sull’autobus.'
        ),
        line(
          'We have a few bags here. What colour is yours?',
          'У нас здесь несколько сумок. Какого цвета ваша?',
          'Nous avons plusieurs sacs ici. De quelle couleur est le vôtre ?',
          'Wir haben hier einige Taschen. Welche Farbe hat deine?',
          'Tenemos varias bolsas aquí. ¿De qué color es la tuya?',
          'Temos vários sacos aqui. De que cor é o seu?',
          'Abbiamo alcune borse qui. Di che colore è la sua?'
        ),
        line(
          'It’s [red], like an apple.',
          'Она красная, как яблоко.',
          'Il est rouge, comme une pomme.',
          'Sie ist rot wie ein Apfel.',
          'Es roja, como una manzana.',
          'É vermelho, como uma maçã.',
          'È rossa, come una mela.'
        ),
        line(
          'Does it have a white pocket on the front?',
          'У неё спереди есть белый карман?',
          'Il a une poche blanche sur le devant ?',
          'Hat sie vorne eine weiße Tasche?',
          '¿Tiene un bolsillo blanco delante?',
          'Tem um bolso branco à frente?',
          'Ha una tasca bianca davanti?'
        ),
        line(
          'Yes, that’s my red bag! Thank you so much.',
          'Да, это моя красная сумка! Большое спасибо.',
          'Oui, c’est bien mon sac rouge ! Merci beaucoup.',
          'Ja, das ist meine rote Tasche! Vielen Dank.',
          '¡Sí, esa es mi bolsa roja! Muchas gracias.',
          'Sim, esse é o meu saco vermelho! Muito obrigado.',
          'Sì, è proprio la mia borsa rossa! Grazie mille.'
        ),
      ],
      alternatives: ['blue', 'green'],
      picture: 'red',
    },
  ]
);
