import { buildLesson, line } from './buildLesson';

// Lesson 4 new vocabulary (16 new words on top of Lessons 1–3):
// do, does, ready, here, pen, book, car, pet, what, the, who, when, why, how, fine, thanks.
export default buildLesson(
  'questions',
  line(
    'Ask yes/no questions with Are/Is or Do/Does, and use the six question words: what, who, where, when, why and how.',
    'Задавайте общие вопросы с Are/Is или Do/Does и используйте шесть вопросительных слов: what, who, where, when, why и how.',
    'Posez des questions fermées avec Are/Is ou Do/Does et utilisez les six mots interrogatifs : what, who, where, when, why et how.',
    'Stelle Ja/Nein-Fragen mit Are/Is oder Do/Does und nutze die sechs Fragewörter: what, who, where, when, why und how.',
    'Haz preguntas de sí o no con Are/Is o Do/Does y usa las seis palabras interrogativas: what, who, where, when, why y how.',
    'Faça perguntas de sim ou não com Are/Is ou Do/Does e use as seis palavras interrogativas: what, who, where, when, why e how.',
    'Fai domande sì/no con Are/Is o Do/Does e usa le sei parole interrogative: what, who, where, when, why e how.'
  ),
  [
    {
      group: 'Yes / No questions',
      term: line(
        'Are you ready?',
        'Ты готов?',
        'Tu es prêt ?',
        'Bist du bereit?',
        '¿Estás listo?',
        'Estás pronto?',
        'Sei pronto?'
      ),
      example: 'Are you ready, Sam?',
    },
    {
      group: 'Yes / No questions',
      term: line(
        'Is she here?',
        'Она здесь?',
        'Elle est là ?',
        'Ist sie hier?',
        '¿Ella está aquí?',
        'Ela está aqui?',
        'Lei è qui?'
      ),
      example: 'Is she here?',
    },
    {
      group: 'Yes / No questions',
      term: line(
        'Do you have a pen?',
        'У тебя есть ручка?',
        'Tu as un stylo ?',
        'Hast du einen Stift?',
        '¿Tienes un bolígrafo?',
        'Tens uma caneta?',
        'Hai una penna?'
      ),
      example: 'Do you have a pen?',
    },
    {
      group: 'Yes / No questions',
      term: line(
        'Does he have a car?',
        'У него есть машина?',
        'Il a une voiture ?',
        'Hat er ein Auto?',
        '¿Él tiene coche?',
        'Ele tem carro?',
        'Lui ha la macchina?'
      ),
      example: 'Does he have a car?',
    },
    {
      group: 'Question words',
      term: line('what', 'что / какой', 'quoi / quel', 'was', 'qué', 'o quê / qual', 'che cosa'),
      example: 'What is in the bag?',
    },
    {
      group: 'Question words',
      term: line('who', 'кто', 'qui', 'wer', 'quién', 'quem', 'chi'),
      example: 'Who is he?',
    },
    {
      group: 'Question words',
      term: line('where', 'где / куда', 'où', 'wo', 'dónde', 'onde', 'dove'),
      example: 'Where is the bag?',
    },
    {
      group: 'Question words',
      term: line('when', 'когда', 'quand', 'wann', 'cuándo', 'quando', 'quando'),
      example: 'When are you here?',
    },
    {
      group: 'Question words',
      term: line('why', 'почему', 'pourquoi', 'warum', 'por qué', 'porquê', 'perché'),
      example: 'Why is he at home?',
    },
    {
      group: 'Question words',
      term: line('how', 'как', 'comment', 'wie', 'cómo', 'como', 'come'),
      example: 'How are you?',
    },
  ],
  [
    {
      title: 'Before class',
      context: line(
        'Two students are about to start class.',
        'Два ученика готовятся к уроку.',
        'Deux élèves vont commencer le cours.',
        'Zwei Schüler beginnen gleich den Unterricht.',
        'Dos alumnos van a empezar la clase.',
        'Dois alunos vão começar a aula.',
        'Due studenti stanno per iniziare la lezione.'
      ),
      task: line(
        'Check if your classmate is ready.',
        'Узнайте, готов ли однокурсник.',
        'Vérifiez si votre camarade est prêt.',
        'Frage, ob dein Mitschüler bereit ist.',
        'Comprueba si tu compañero está listo.',
        'Vê se o teu colega está pronto.',
        'Chiedi se il compagno è pronto.'
      ),
      distractors: ['Do', 'Does'],
      turns: [
        line(
          '[Are] you ready?',
          'Ты готов?',
          'Tu es prêt ?',
          'Bist du bereit?',
          '¿Estás listo?',
          'Estás pronto?',
          'Sei pronto?'
        ),
        line(
          'No, I don’t have a pen.',
          'Нет, у меня нет ручки.',
          'Non, je n’ai pas de stylo.',
          'Nein, ich habe keinen Stift.',
          'No, no tengo bolígrafo.',
          'Não, não tenho caneta.',
          'No, non ho una penna.'
        ),
        line(
          'Here is a pen.',
          'Вот ручка.',
          'Voici un stylo.',
          'Hier ist ein Stift.',
          'Aquí tienes un bolígrafo.',
          'Aqui tens uma caneta.',
          'Ecco una penna.'
        ),
        line(
          'Thanks! I am ready.',
          'Спасибо! Я готов.',
          'Merci ! Je suis prêt.',
          'Danke! Ich bin bereit.',
          '¡Gracias! Estoy listo.',
          'Obrigado! Estou pronto.',
          'Grazie! Sono pronto.'
        ),
      ],
    },
    {
      title: 'Looking for Ana',
      context: line(
        'Sam cannot find Ana.',
        'Сэм ищет Ану.',
        'Sam cherche Ana.',
        'Sam sucht Ana.',
        'Sam busca a Ana.',
        'O Sam procura a Ana.',
        'Sam cerca Ana.'
      ),
      task: line(
        'Ask where someone is.',
        'Спросите, где находится человек.',
        'Demandez où est quelqu’un.',
        'Frage, wo jemand ist.',
        'Pregunta dónde está alguien.',
        'Pergunta onde está alguém.',
        'Chiedi dove si trova qualcuno.'
      ),
      distractors: ['Who', 'What'],
      turns: [
        line(
          'Is Ana here?',
          'Ана здесь?',
          'Ana est là ?',
          'Ist Ana hier?',
          '¿Está Ana aquí?',
          'A Ana está aqui?',
          'Ana è qui?'
        ),
        line(
          'No, she is not.',
          'Нет.',
          'Non, elle n’est pas là.',
          'Nein, ist sie nicht.',
          'No, no está.',
          'Não, não está.',
          'No, non c’è.'
        ),
        line(
          '[Where] is she?',
          'Где она?',
          'Où est-elle ?',
          'Wo ist sie?',
          '¿Dónde está?',
          'Onde está?',
          'Dov’è?'
        ),
        line(
          'She is at home.',
          'Она дома.',
          'Elle est chez elle.',
          'Sie ist zu Hause.',
          'Está en casa.',
          'Está em casa.',
          'È a casa.'
        ),
      ],
    },
    {
      title: 'A lost bag',
      context: line(
        'A student looks for a bag.',
        'Ученик ищет сумку.',
        'Un élève cherche un sac.',
        'Ein Schüler sucht eine Tasche.',
        'Un alumno busca un bolso.',
        'Um aluno procura uma mala.',
        'Uno studente cerca una borsa.'
      ),
      task: line(
        'Ask what is inside a bag to identify it.',
        'Уточните, что в сумке, чтобы опознать её.',
        'Demandez ce qu’il y a dans le sac pour l’identifier.',
        'Frage, was in der Tasche ist, um sie zu erkennen.',
        'Pregunta qué hay en el bolso para identificarlo.',
        'Pergunta o que está na mala para a identificar.',
        'Chiedi cosa c’è nella borsa per riconoscerla.'
      ),
      distractors: ['When', 'Who'],
      turns: [
        line(
          'Is this your bag?',
          'Это твоя сумка?',
          'C’est ton sac ?',
          'Ist das deine Tasche?',
          '¿Es tu bolso?',
          'É a tua mala?',
          'È la tua borsa?'
        ),
        line(
          '[What] is in the bag?',
          'Что в сумке?',
          'Qu’y a-t-il dans le sac ?',
          'Was ist in der Tasche?',
          '¿Qué hay en el bolso?',
          'O que está na mala?',
          'Cosa c’è nella borsa?'
        ),
        line(
          'A book and a pen.',
          'Книга и ручка.',
          'Un livre et un stylo.',
          'Ein Buch und ein Stift.',
          'Un libro y un bolígrafo.',
          'Um livro e uma caneta.',
          'Un libro e una penna.'
        ),
        line(
          'Yes, thanks!',
          'Да, спасибо!',
          'Oui, merci !',
          'Ja, danke!',
          '¡Sí, gracias!',
          'Sim, obrigado!',
          'Sì, grazie!'
        ),
      ],
    },
    {
      title: 'A ride home',
      context: line(
        'Friends need a car to go home.',
        'Друзьям нужна машина, чтобы ехать домой.',
        'Des amis ont besoin d’une voiture pour rentrer.',
        'Freunde brauchen ein Auto, um nach Hause zu fahren.',
        'Unos amigos necesitan un coche para volver a casa.',
        'Uns amigos precisam de um carro para ir para casa.',
        'Gli amici hanno bisogno di un’auto per tornare a casa.'
      ),
      task: line(
        'Ask whether someone has a car.',
        'Узнайте, есть ли у кого-то машина.',
        'Demandez si quelqu’un a une voiture.',
        'Frage, ob jemand ein Auto hat.',
        'Pregunta si alguien tiene coche.',
        'Pergunta se alguém tem carro.',
        'Chiedi se qualcuno ha un’auto.'
      ),
      distractors: ['Do', 'Is'],
      turns: [
        line(
          'Do you have a car?',
          'У тебя есть машина?',
          'Tu as une voiture ?',
          'Hast du ein Auto?',
          '¿Tienes coche?',
          'Tens carro?',
          'Hai una macchina?'
        ),
        line('No, I don’t.', 'Нет.', 'Non.', 'Nein.', 'No.', 'Não.', 'No.'),
        line(
          '[Does] Sam have a car?',
          'У Сэма есть машина?',
          'Sam a une voiture ?',
          'Hat Sam ein Auto?',
          '¿Tiene Sam coche?',
          'O Sam tem carro?',
          'Sam ha una macchina?'
        ),
        line('Yes, he does.', 'Да, есть.', 'Oui.', 'Ja.', 'Sí.', 'Sim.', 'Sì.'),
      ],
    },
  ],
  [
    {
      prompt: 'What is in the bag?',
      options: ['A book and a pen.', 'At home.', 'She is Ana.'],
      answerIndex: 0,
      completed: 'A book and a pen.',
      explanation: line(
        'Name what is inside the bag.',
        'Назовите содержимое сумки.',
        'Nommez le contenu du sac.',
        'Nenne den Inhalt der Tasche.',
        'Nombra el contenido del bolso.',
        'Diz o que está na mala.',
        'Indica il contenuto della borsa.'
      ),
    },
    {
      prompt: 'Are you ready to write? (You need a pen but don’t have one.)',
      options: ['Yes, he is.', 'No, I don’t have a pen.', 'I am from Japan.'],
      answerIndex: 1,
      completed: 'No, I don’t have a pen.',
      explanation: line(
        'Give the reason you are not ready.',
        'Назовите причину, почему не готовы.',
        'Expliquez pourquoi vous n’êtes pas prêt.',
        'Nenne den Grund, warum du nicht bereit bist.',
        'Di por qué no estás listo.',
        'Diz por que não estás pronto.',
        'Spiega perché non sei pronto.'
      ),
    },
  ]
);
