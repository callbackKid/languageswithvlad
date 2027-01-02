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
    },
    {
      term: line('a book', 'книга', 'un livre', 'ein Buch', 'un libro', 'um livro', 'un libro'),
      example: 'Open your book, please.',
      picture: '📖',
    },
    {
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
    },
    {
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
    },
    {
      term: line(
        'a chair',
        'стул',
        'une chaise',
        'ein Stuhl',
        'una silla',
        'uma cadeira',
        'una sedia'
      ),
      example: 'Sit on your chair, please.',
      picture: '🪑',
    },
    {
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
    },
    {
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
    },
    {
      term: line('Listen.', 'Слушайте.', 'Écoutez.', 'Hör zu.', 'Escucha.', 'Ouve.', 'Ascolta.'),
      example: 'Close your book and listen.',
      picture: '🎧',
    },
    {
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
    },
    {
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
    },
  ],
  [
    {
      title: 'An extra pencil',
      context: line(
        'A classmate has no pencil.',
        'У однокурсника нет карандаша.',
        'Un camarade n’a pas de crayon.',
        'Ein Mitschüler hat keinen Bleistift.',
        'Un compañero no tiene lápiz.',
        'Um colega não tem lápis.',
        'Un compagno non ha una matita.'
      ),
      task: line(
        'Borrow a pencil politely.',
        'Вежливо попросите карандаш.',
        'Empruntez un crayon poliment.',
        'Bitte höflich um einen Bleistift.',
        'Pide prestado un lápiz con cortesía.',
        'Pede um lápis emprestado com educação.',
        'Chiedi in prestito una matita.'
      ),
      distractors: ['chair', 'listen'],
      turns: [
        line(
          'Can I have a [pencil], please?',
          'Можно карандаш, пожалуйста?',
          'Je peux avoir un crayon, s’il te plaît ?',
          'Kann ich bitte einen Bleistift haben?',
          '¿Me prestas un lápiz, por favor?',
          'Podes emprestar-me um lápis, por favor?',
          'Posso avere una matita, per favore?'
        ),
        line(
          'Yes. Here you are.',
          'Да. Вот, держи.',
          'Oui. Tiens.',
          'Ja. Bitte schön.',
          'Sí. Aquí tienes.',
          'Sim. Aqui tens.',
          'Sì. Tieni.'
        ),
        line('Thanks!', 'Спасибо!', 'Merci !', 'Danke!', '¡Gracias!', 'Obrigado!', 'Grazie!'),
        line(
          'You’re welcome.',
          'Пожалуйста.',
          'De rien.',
          'Gern geschehen.',
          'De nada.',
          'De nada.',
          'Prego.'
        ),
      ],
    },
    {
      title: 'Teacher instructions',
      context: line(
        'The teacher starts a reading activity.',
        'Учитель начинает чтение.',
        'Le professeur commence une activité de lecture.',
        'Die Lehrkraft beginnt eine Leseübung.',
        'El profesor empieza una actividad de lectura.',
        'O professor começa uma atividade de leitura.',
        'L’insegnante inizia un’attività di lettura.'
      ),
      task: line(
        'Give your partner two classroom instructions.',
        'Дайте партнёру два указания для урока.',
        'Donnez deux consignes de classe à votre partenaire.',
        'Gib deinem Partner zwei Anweisungen für den Unterricht.',
        'Da dos instrucciones de clase a tu compañero.',
        'Dá duas instruções de aula ao teu colega.',
        'Dai due istruzioni di classe al compagno.'
      ),
      distractors: ['Stand', 'Listen'],
      turns: [
        line(
          '[Open] your book, please.',
          'Открой книгу, пожалуйста.',
          'Ouvre ton livre, s’il te plaît.',
          'Öffne bitte dein Buch.',
          'Abre tu libro, por favor.',
          'Abre o teu livro, por favor.',
          'Apri il libro, per favore.'
        ),
        line(
          'What page, please?',
          'На какой странице, пожалуйста?',
          'À quelle page, s’il vous plaît ?',
          'Welche Seite, bitte?',
          '¿Qué página, por favor?',
          'Que página, por favor?',
          'A che pagina, per favore?'
        ),
        line(
          'Page ten. Look at the board.',
          'Десятая страница. Посмотри на доску.',
          'Page dix. Regarde le tableau.',
          'Seite zehn. Schau an die Tafel.',
          'Página diez. Mira la pizarra.',
          'Página dez. Olha para o quadro.',
          'Pagina dieci. Guarda la lavagna.'
        ),
        line(
          'OK, thank you.',
          'Хорошо, спасибо.',
          'D’accord, merci.',
          'Okay, danke.',
          'Vale, gracias.',
          'Está bem, obrigado.',
          'Va bene, grazie.'
        ),
      ],
    },
    {
      title: 'A name on the board',
      context: line(
        'A student needs to write a name.',
        'Ученику нужно написать имя.',
        'Un élève doit écrire un prénom.',
        'Ein Schüler muss einen Namen schreiben.',
        'Un alumno debe escribir un nombre.',
        'Um aluno precisa de escrever um nome.',
        'Uno studente deve scrivere un nome.'
      ),
      task: line(
        'Ask how to spell a different name.',
        'Спросите, как пишется другое имя.',
        'Demandez comment épeler un autre prénom.',
        'Frage, wie ein anderer Name buchstabiert wird.',
        'Pregunta cómo se deletrea otro nombre.',
        'Pergunta como se soletra outro nome.',
        'Chiedi come si scrive un altro nome.'
      ),
      distractors: ['repeat', 'open'],
      turns: [
        line(
          'My name is Ana.',
          'Меня зовут Ана.',
          'Je m’appelle Ana.',
          'Ich heiße Ana.',
          'Me llamo Ana.',
          'Chamo-me Ana.',
          'Mi chiamo Ana.'
        ),
        line(
          'How do you [spell] it?',
          'Как это пишется по буквам?',
          'Comment ça s’épelle ?',
          'Wie buchstabiert man das?',
          '¿Cómo se deletrea?',
          'Como se soletra?',
          'Come si scrive?'
        ),
        line('A-N-A.', 'А-Н-А.', 'A-N-A.', 'A-N-A.', 'A-N-A.', 'A-N-A.', 'A-N-A.'),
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
    },
    {
      title: 'I didn’t hear',
      context: line(
        'The student misses an instruction.',
        'Ученик не расслышал указание.',
        'L’élève n’a pas entendu une consigne.',
        'Der Schüler hat eine Anweisung nicht gehört.',
        'El alumno no ha oído una instrucción.',
        'O aluno não ouviu uma instrução.',
        'Lo studente non ha sentito un’istruzione.'
      ),
      task: line(
        'Ask a teacher to repeat an instruction.',
        'Попросите учителя повторить указание.',
        'Demandez au professeur de répéter une consigne.',
        'Bitte die Lehrkraft, eine Anweisung zu wiederholen.',
        'Pide al profesor que repita una instrucción.',
        'Pede ao professor para repetir uma instrução.',
        'Chiedi all’insegnante di ripetere un’istruzione.'
      ),
      distractors: ['does', 'are'],
      turns: [
        line(
          'Close your book, please.',
          'Закрой книгу, пожалуйста.',
          'Ferme ton livre, s’il te plaît.',
          'Schließ bitte dein Buch.',
          'Cierra tu libro, por favor.',
          'Fecha o teu livro, por favor.',
          'Chiudi il libro, per favore.'
        ),
        line(
          'Sorry, [can] you repeat that?',
          'Извините, можете повторить?',
          'Pardon, pouvez-vous répéter ?',
          'Entschuldigung, können Sie das wiederholen?',
          'Perdón, ¿puede repetir?',
          'Desculpe, pode repetir?',
          'Scusi, può ripetere?'
        ),
        line(
          'Close your book and listen.',
          'Закрой книгу и слушай.',
          'Ferme ton livre et écoute.',
          'Schließ dein Buch und hör zu.',
          'Cierra tu libro y escucha.',
          'Fecha o teu livro e ouve.',
          'Chiudi il libro e ascolta.'
        ),
        line(
          'OK, thanks.',
          'Хорошо, спасибо.',
          'D’accord, merci.',
          'Okay, danke.',
          'Vale, gracias.',
          'Está bem, obrigado.',
          'Va bene, grazie.'
        ),
      ],
    },
  ],
  [
    {
      prompt: 'You did not hear the teacher.',
      options: ['Stand up, please.', 'Can you repeat that, please?', 'Here is my pencil.'],
      answerIndex: 1,
      completed: 'Can you repeat that, please?',
      explanation: line(
        'Ask the teacher to repeat the instruction.',
        'Попросите учителя повторить указание.',
        'Demandez au professeur de répéter la consigne.',
        'Bitte die Lehrkraft, die Anweisung zu wiederholen.',
        'Pide al profesor que repita la instrucción.',
        'Pede ao professor para repetir a instrução.',
        'Chiedi all’insegnante di ripetere l’istruzione.'
      ),
    },
    {
      prompt: 'You need to write a new name.',
      options: ['How do you spell it?', 'Where is my chair?', 'Good night.'],
      answerIndex: 0,
      completed: 'How do you spell it?',
      explanation: line(
        'Ask how to write the name letter by letter.',
        'Узнайте, как пишется имя по буквам.',
        'Demandez comment épeler le prénom.',
        'Frage, wie man den Namen buchstabiert.',
        'Pregunta cómo se deletrea el nombre.',
        'Pergunta como se soletra o nome.',
        'Chiedi come si scrive il nome lettera per lettera.'
      ),
    },
  ]
);
