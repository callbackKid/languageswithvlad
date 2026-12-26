import { buildLesson, line } from './buildLesson';

export default buildLesson(
  'classroom',
  line(
    'Listen for classroom instructions. Use “please” when you ask for something. If you don’t understand, ask your teacher to repeat it.',
    'Слушайте указания учителя. Когда о чём-то просите, добавляйте «please». Если что-то непонятно, попросите учителя повторить.',
    'Écoutez les consignes en classe. Dites « please » quand vous demandez quelque chose. Si vous ne comprenez pas, demandez à votre professeur de répéter.',
    'Achte auf die Anweisungen im Unterricht. Sag „please“, wenn du um etwas bittest. Wenn du etwas nicht verstehst, bitte deine Lehrkraft, es zu wiederholen.',
    'Escucha las instrucciones en clase. Di «please» cuando pidas algo. Si no entiendes algo, pídele al profesor que lo repita.',
    'Ouça as instruções na aula. Diga «please» quando pedir alguma coisa. Se não perceber, peça ao professor que repita.',
    'Ascolta le istruzioni in classe. Di’ «please» quando chiedi qualcosa. Se non capisci, chiedi all’insegnante di ripetere.'
  ),
  [
    {
      title: 'Drawing',
      term: line(
        'a pencil',
        'карандаш',
        'un crayon',
        'ein Bleistift',
        'un lápiz',
        'um lápis',
        'una matita'
      ),
      turns: [
        line(
          'Can I draw a cat?',
          'Можно нарисовать кошку?',
          'Je peux dessiner un chat ?',
          'Darf ich eine Katze malen?',
          '¿Puedo dibujar un gato?',
          'Posso desenhar um gato?',
          'Posso disegnare un gatto?'
        ),
        line(
          'Yes, use a [pencil].',
          'Да, рисуй карандашом.',
          'Oui, prends un crayon.',
          'Ja, nimm einen Bleistift.',
          'Sí, usa un lápiz.',
          'Sim, usa um lápis.',
          'Sì, usa una matita.'
        ),
        line(
          'Can I borrow your pencil?',
          'Можно взять ваш карандаш?',
          'Vous pouvez me prêter votre crayon ?',
          'Kann ich mir Ihren Bleistift ausleihen?',
          '¿Me prestas tu lápiz?',
          'Pode emprestar-me o seu lápis?',
          'Mi presta la sua matita?'
        ),
      ],
      alternatives: ['desk', 'door'],
      picture: '✏️',
    },
    {
      title: 'Reading',
      term: line('a book', 'книга', 'un livre', 'ein Buch', 'un libro', 'um livro', 'un libro'),
      turns: [
        line(
          'What do we read today?',
          'Что мы сегодня читаем?',
          'Qu’est-ce qu’on lit aujourd’hui ?',
          'Was lesen wir heute?',
          '¿Qué leemos hoy?',
          'O que vamos ler hoje?',
          'Che cosa leggiamo oggi?'
        ),
        line(
          'Open your [book] to page ten.',
          'Открой книгу на десятой странице.',
          'Ouvre ton livre à la page dix.',
          'Schlag dein Buch auf Seite zehn auf.',
          'Abre el libro por la página diez.',
          'Abre o livro na página dez.',
          'Apri il libro a pagina dieci.'
        ),
        line(
          'I’m on page ten now.',
          'Я уже на десятой странице.',
          'Je suis à la page dix maintenant.',
          'Ich bin jetzt auf Seite zehn.',
          'Ya estoy en la página diez.',
          'Já estou na página dez.',
          'Ora sono a pagina dieci.'
        ),
      ],
      alternatives: ['chair', 'window'],
      picture: '📖',
    },
    {
      title: 'Writing',
      term: line(
        'a pen',
        'ручка',
        'un stylo',
        'ein Kugelschreiber',
        'un bolígrafo',
        'uma caneta',
        'una penna'
      ),
      turns: [
        line(
          'Can I write in pencil?',
          'Можно писать карандашом?',
          'Je peux écrire au crayon ?',
          'Darf ich mit Bleistift schreiben?',
          '¿Puedo escribir a lápiz?',
          'Posso escrever a lápis?',
          'Posso scrivere a matita?'
        ),
        line(
          'No, use a blue [pen], please.',
          'Нет, пиши синей ручкой, пожалуйста.',
          'Non, utilise un stylo bleu, s’il te plaît.',
          'Nein, nimm bitte einen blauen Kugelschreiber.',
          'No, usa un bolígrafo azul, por favor.',
          'Não, usa uma caneta azul, por favor.',
          'No, usa una penna blu, per favore.'
        ),
        line(
          'Here’s my blue pen.',
          'Вот моя синяя ручка.',
          'Voilà mon stylo bleu.',
          'Hier ist mein blauer Kugelschreiber.',
          'Aquí está mi bolígrafo azul.',
          'Aqui está a minha caneta azul.',
          'Ecco la mia penna blu.'
        ),
      ],
      alternatives: ['board', 'bag'],
      picture: '🖊️',
    },
    {
      title: 'Before class',
      term: line(
        'a desk',
        'парта',
        'une table d’élève',
        'ein Schultisch',
        'un pupitre',
        'uma carteira',
        'un banco'
      ),
      turns: [
        line(
          'Where do I put my book?',
          'Куда мне положить книгу?',
          'Où est-ce que je pose mon livre ?',
          'Wohin soll ich mein Buch legen?',
          '¿Dónde pongo el libro?',
          'Onde ponho o livro?',
          'Dove metto il libro?'
        ),
        line(
          'Put it on your [desk].',
          'Положи её на парту.',
          'Pose-le sur ta table.',
          'Leg es auf deinen Tisch.',
          'Ponlo en tu pupitre.',
          'Põe-no em cima da tua carteira.',
          'Mettilo sul tuo banco.'
        ),
        line(
          'OK, it’s next to my pen.',
          'Хорошо, она рядом с ручкой.',
          'D’accord, il est à côté de mon stylo.',
          'Okay, es liegt neben meinem Stift.',
          'Vale, está al lado de mi bolígrafo.',
          'Está bem, está ao lado da minha caneta.',
          'Va bene, è accanto alla mia penna.'
        ),
      ],
      alternatives: ['door', 'wall'],
    },
    {
      title: 'A seat',
      term: line(
        'a chair',
        'стул',
        'une chaise',
        'ein Stuhl',
        'una silla',
        'uma cadeira',
        'una sedia'
      ),
      turns: [
        line(
          'Can I sit down?',
          'Можно сесть?',
          'Je peux m’asseoir ?',
          'Darf ich mich hinsetzen?',
          '¿Me puedo sentar?',
          'Posso sentar-me?',
          'Posso sedermi?'
        ),
        line(
          'Yes, take a [chair].',
          'Да, возьми стул.',
          'Oui, prends une chaise.',
          'Ja, nimm dir einen Stuhl.',
          'Sí, coge una silla.',
          'Sim, pega numa cadeira.',
          'Sì, prendi una sedia.'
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
      alternatives: ['window', 'ruler'],
      picture: '🪑',
    },
    {
      title: 'A straight line',
      term: line(
        'a ruler',
        'линейка',
        'une règle',
        'ein Lineal',
        'una regla',
        'uma régua',
        'un righello'
      ),
      turns: [
        line(
          'How do I draw a straight line?',
          'Как провести прямую линию?',
          'Comment tracer une ligne droite ?',
          'Wie zeichne ich eine gerade Linie?',
          '¿Cómo trazo una línea recta?',
          'Como faço uma linha reta?',
          'Come faccio a tracciare una linea retta?'
        ),
        line(
          'Use a [ruler].',
          'Воспользуйся линейкой.',
          'Utilise une règle.',
          'Nimm ein Lineal.',
          'Usa una regla.',
          'Usa uma régua.',
          'Usa un righello.'
        ),
        line(
          'Can I borrow yours?',
          'Можно взять вашу?',
          'Vous pouvez me prêter la vôtre ?',
          'Kann ich mir Ihres ausleihen?',
          '¿Me prestas la tuya?',
          'Pode emprestar-me a sua?',
          'Mi presta il suo?'
        ),
      ],
      alternatives: ['bag', 'chair'],
      picture: '📏',
    },
    {
      title: 'At the front',
      term: line(
        'the board',
        'классная доска',
        'le tableau',
        'die Tafel',
        'la pizarra',
        'o quadro',
        'la lavagna'
      ),
      turns: [
        line(
          'Where is the new word?',
          'Где новое слово?',
          'Où est le nouveau mot ?',
          'Wo steht das neue Wort?',
          '¿Dónde está la palabra nueva?',
          'Onde está a palavra nova?',
          'Dov’è la parola nuova?'
        ),
        line(
          'Look at the [board].',
          'Посмотри на доску.',
          'Regarde le tableau.',
          'Schau an die Tafel.',
          'Mira la pizarra.',
          'Olha para o quadro.',
          'Guarda la lavagna.'
        ),
        line(
          'I see it now, thanks!',
          'Теперь вижу, спасибо!',
          'Je le vois maintenant, merci !',
          'Jetzt sehe ich es, danke!',
          '¡Ya la veo, gracias!',
          'Já a vejo, obrigado!',
          'Ora la vedo, grazie!'
        ),
      ],
      alternatives: ['shoe', 'ceiling'],
    },
    {
      title: 'An audio lesson',
      term: line('Listen.', 'Слушайте.', 'Écoutez.', 'Hör zu.', 'Escucha.', 'Ouça.', 'Ascolta.'),
      turns: [
        line(
          'What do we do first?',
          'Что мы делаем сначала?',
          'Qu’est-ce qu’on fait d’abord ?',
          'Was machen wir zuerst?',
          '¿Qué hacemos primero?',
          'O que fazemos primeiro?',
          'Che cosa facciamo per prima cosa?'
        ),
        line(
          '[Listen] to the recording.',
          'Послушайте запись.',
          'Écoutez l’enregistrement.',
          'Hört euch die Aufnahme an.',
          'Escuchad la grabación.',
          'Ouçam a gravação.',
          'Ascoltate la registrazione.'
        ),
        line(
          'Can we hear it twice?',
          'Можно послушать её два раза?',
          'On peut l’écouter deux fois ?',
          'Können wir sie zweimal hören?',
          '¿Podemos escucharla dos veces?',
          'Podemos ouvi-la duas vezes?',
          'Possiamo ascoltarla due volte?'
        ),
      ],
      alternatives: ['Read', 'Write'],
      picture: '🎧',
    },
    {
      title: 'A question',
      term: line(
        'Can you repeat that?',
        'Можете повторить?',
        'Pouvez-vous répéter ?',
        'Können Sie das wiederholen?',
        '¿Puedes repetirlo?',
        'Pode repetir?',
        'Può ripetere?'
      ),
      turns: [
        line(
          'Open your books to page twelve.',
          'Откройте книги на двенадцатой странице.',
          'Ouvrez vos livres à la page douze.',
          'Schlagt eure Bücher auf Seite zwölf auf.',
          'Abrid los libros por la página doce.',
          'Abram os livros na página doze.',
          'Aprite i libri a pagina dodici.'
        ),
        line(
          'Can you [repeat] that, please?',
          'Можете повторить, пожалуйста?',
          'Pouvez-vous répéter, s’il vous plaît ?',
          'Können Sie das bitte wiederholen?',
          '¿Puedes repetirlo, por favor?',
          'Pode repetir, por favor?',
          'Può ripetere, per favore?'
        ),
        line(
          'Yes. Page twelve.',
          'Да. Страница двенадцать.',
          'Oui. Page douze.',
          'Ja. Seite zwölf.',
          'Sí. Página doce.',
          'Sim. Página doze.',
          'Sì. Pagina dodici.'
        ),
      ],
      alternatives: ['listen', 'sit'],
    },
    {
      title: 'Spelling',
      term: line(
        'How do you spell it?',
        'Как это пишется?',
        'Comment ça s’écrit ?',
        'Wie schreibt man das?',
        '¿Cómo se deletrea?',
        'Como se soletra?',
        'Come si scrive?'
      ),
      turns: [
        line(
          'Write the word “desk”.',
          'Напишите слово «desk».',
          'Écrivez le mot « desk ».',
          'Schreibt das Wort „desk“.',
          'Escribid la palabra «desk».',
          'Escrevam a palavra «desk».',
          'Scrivete la parola «desk».'
        ),
        line(
          'How do you [spell] it?',
          'Как оно пишется?',
          'Comment ça s’écrit ?',
          'Wie schreibt man das?',
          '¿Cómo se deletrea?',
          'Como se soletra?',
          'Come si scrive?'
        ),
        line(
          'D, E, S, K.',
          'D, E, S, K.',
          'D, E, S, K.',
          'D, E, S, K.',
          'D, E, S, K.',
          'D, E, S, K.',
          'D, E, S, K.'
        ),
      ],
      alternatives: ['sit', 'listen'],
    },
  ]
);
