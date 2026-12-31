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
      title: 'Are you ready?',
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
      turns: [
        line(
          'Good morning, Ana! [Are] you ready?',
          'Доброе утро, Ана! Ты готова?',
          'Bonjour, Ana ! Es-tu prête ?',
          'Guten Morgen, Ana! Bist du bereit?',
          '¡Buenos días, Ana! ¿Estás lista?',
          'Bom dia, Ana! Estás pronta?',
          'Buongiorno, Ana! Sei pronta?'
        ),
        line(
          'Yes, I am ready!',
          'Да, я готова!',
          'Oui, je suis prête !',
          'Ja, ich bin bereit!',
          '¡Sí, estoy lista!',
          'Sim, estou pronta!',
          'Sì, sono pronta!'
        ),
        line(
          'Do you have the bag and the book?',
          'У тебя с собой сумка и книга?',
          'As-tu le sac et le livre ?',
          'Hast du die Tasche und das Buch?',
          '¿Tienes la bolsa y el libro?',
          'Tens o saco e o livro?',
          'Hai la borsa e il libro?'
        ),
        line(
          'Yes, I have the bag and the book!',
          'Да, у меня с собой сумка и книга!',
          'Oui, j’ai le sac et le livre !',
          'Ja, ich habe die Tasche und das Buch!',
          '¡Sí, tengo la bolsa y el libro!',
          'Sim, tenho o saco e o livro!',
          'Sì, ho la borsa e il libro!'
        ),
      ],
      alternatives: ['Is', 'Do'],
    },
    {
      title: 'Is she here?',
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
      turns: [
        line(
          'Hello, Sam! [Is] she here?',
          'Привет, Сэм! Она здесь?',
          'Bonjour, Sam ! Est-elle ici ?',
          'Hallo, Sam! Ist sie hier?',
          '¡Hola, Sam! ¿Está ella aquí?',
          'Olá, Sam! Ela está aqui?',
          'Ciao, Sam! Lei è qui?'
        ),
        line(
          'No, Ana is at home.',
          'Нет, Ана дома.',
          'Non, Ana est à la maison.',
          'Nein, Ana ist zu Hause.',
          'No, Ana está en casa.',
          'Não, a Ana está em casa.',
          'No, Ana è a casa.'
        ),
        line(
          'Is she fine?',
          'С ней всё хорошо?',
          'Elle va bien ?',
          'Geht es ihr gut?',
          '¿Está bien?',
          'Ela está bem?',
          'Sta bene?'
        ),
        line(
          'Yes, she is fine, thanks.',
          'Да, с ней всё хорошо, спасибо.',
          'Oui, elle va bien, merci.',
          'Ja, es geht ihr gut, danke.',
          'Sí, está bien, gracias.',
          'Sim, está bem, obrigado.',
          'Sì, sta bene, grazie.'
        ),
      ],
      alternatives: ['Are', 'Does'],
    },
    {
      title: 'Do you have a pen?',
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
      turns: [
        line(
          '[Do] you have a pen?',
          'У тебя есть ручка?',
          'As-tu un stylo ?',
          'Hast du einen Stift?',
          '¿Tienes un bolígrafo?',
          'Tens uma caneta?',
          'Hai una penna?'
        ),
        line(
          'Yes, I have a pen in the bag.',
          'Да, у меня в сумке есть ручка.',
          'Oui, j’ai un stylo dans le sac.',
          'Ja, ich habe einen Stift in der Tasche.',
          'Sí, tengo un bolígrafo en la bolsa.',
          'Sim, tenho uma caneta no saco.',
          'Sì, ho una penna nella borsa.'
        ),
        line(
          'Good! And do you have a book?',
          'Отлично! А книга у тебя есть?',
          'Bien ! Et as-tu un livre ?',
          'Gut! Und hast du ein Buch?',
          '¡Bien! ¿Y tienes un libro?',
          'Ótimo! E tens um livro?',
          'Bene! E hai un libro?'
        ),
        line(
          'Yes, here is the book!',
          'Да, вот книга!',
          'Oui, voici le livre !',
          'Ja, hier ist das Buch!',
          '¡Sí, aquí está el libro!',
          'Sim, aqui está o livro!',
          'Sì, ecco il libro!'
        ),
      ],
      alternatives: ['Does', 'Are'],
    },
    {
      title: 'Does he have a car?',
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
      turns: [
        line(
          '[Does] he have a car?',
          'У него есть машина?',
          'A-t-il une voiture ?',
          'Hat er ein Auto?',
          '¿Él tiene coche?',
          'Ele tem carro?',
          'Lui ha la macchina?'
        ),
        line(
          'No, he does not!',
          'Нет, у него нет машины.',
          'Non, il n’en a pas.',
          'Nein, er hat keins.',
          'No, no tiene.',
          'Não, não tem.',
          'No, non ce l’ha.'
        ),
        line(
          'Does he have a pet?',
          'У него есть питомец?',
          'A-t-il un animal de compagnie ?',
          'Hat er ein Haustier?',
          '¿Tiene mascota?',
          'Ele tem um animal de estimação?',
          'Ha un animale domestico?'
        ),
        line(
          'Yes, he has a cat at home.',
          'Да, дома у него есть кот.',
          'Oui, il a un chat à la maison.',
          'Ja, er hat zu Hause eine Katze.',
          'Sí, tiene un gato en casa.',
          'Sim, tem um gato em casa.',
          'Sì, ha un gatto a casa.'
        ),
      ],
      alternatives: ['Do', 'Is'],
    },
    {
      title: 'What is in the bag?',
      group: 'Question words',
      term: line('what', 'что / какой', 'quoi / quel', 'was', 'qué', 'o quê / qual', 'che cosa'),
      example: 'What is in the bag?',
      turns: [
        line(
          'Hi, Sam! [What] is in the bag?',
          'Привет, Сэм! Что в сумке?',
          'Salut, Sam ! Qu’y a-t-il dans le sac ?',
          'Hi, Sam! Was ist in der Tasche?',
          '¡Hola, Sam! ¿Qué hay en la bolsa?',
          'Olá, Sam! O que está no saco?',
          'Ciao, Sam! Cosa c’è nella borsa?'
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
          'And what does Ana have?',
          'А что есть у Аны?',
          'Et qu’est-ce qu’Ana a ?',
          'Und was hat Ana?',
          '¿Y qué tiene Ana?',
          'E o que tem a Ana?',
          'E che cosa ha Ana?'
        ),
        line(
          'She has a ball!',
          'У неё есть мяч!',
          'Elle a un ballon !',
          'Sie hat einen Ball!',
          '¡Tiene una pelota!',
          'Ela tem uma bola!',
          'Ha una palla!'
        ),
      ],
      alternatives: ['Who', 'Where'],
    },
    {
      title: 'Who is he?',
      group: 'Question words',
      term: line('who', 'кто', 'qui', 'wer', 'quién', 'quem', 'chi'),
      example: 'Who is he?',
      turns: [
        line(
          '[Who] is he?',
          'Кто он?',
          'Qui est-il ?',
          'Wer ist er?',
          '¿Quién es él?',
          'Quem é ele?',
          'Chi è lui?'
        ),
        line(
          'He is Sam. He is from Canada.',
          'Это Сэм. Он из Канады.',
          'C’est Sam. Il vient du Canada.',
          'Das ist Sam. Er kommt aus Kanada.',
          'Es Sam. Es de Canadá.',
          'É o Sam. Ele é do Canadá.',
          'È Sam. Viene dal Canada.'
        ),
        line(
          'And who is she?',
          'А кто она?',
          'Et qui est-elle ?',
          'Und wer ist sie?',
          '¿Y quién es ella?',
          'E quem é ela?',
          'E chi è lei?'
        ),
        line(
          'She is Ana. She is from Spain.',
          'Это Ана. Она из Испании.',
          'C’est Ana. Elle vient d’Espagne.',
          'Das ist Ana. Sie kommt aus Spanien.',
          'Es Ana. Es de España.',
          'É a Ana. Ela é de Espanha.',
          'È Ana. Viene dalla Spagna.'
        ),
      ],
      alternatives: ['What', 'When'],
    },
    {
      title: 'Where is the bag?',
      group: 'Question words',
      term: line('where', 'где / куда', 'où', 'wo', 'dónde', 'onde', 'dove'),
      example: 'Where is the bag?',
      turns: [
        line(
          '[Where] is the bag?',
          'Где сумка?',
          'Où est le sac ?',
          'Wo ist die Tasche?',
          '¿Dónde está la bolsa?',
          'Onde está o saco?',
          'Dov’è la borsa?'
        ),
        line(
          'It is here, in the car.',
          'Она здесь, в машине.',
          'Il est ici, dans la voiture.',
          'Sie ist hier, im Auto.',
          'Está aquí, en el coche.',
          'Está aqui, no carro.',
          'È qui, in macchina.'
        ),
        line(
          'Thanks! Where is the pen?',
          'Спасибо! Где ручка?',
          'Merci ! Où est le stylo ?',
          'Danke! Wo ist der Stift?',
          '¡Gracias! ¿Dónde está el bolígrafo?',
          'Obrigado! Onde está a caneta?',
          'Grazie! Dov’è la penna?'
        ),
        line(
          'It is in the bag.',
          'Она в сумке.',
          'Il est dans le sac.',
          'Er ist in der Tasche.',
          'Está en la bolsa.',
          'Está no saco.',
          'È nella borsa.'
        ),
      ],
      alternatives: ['Who', 'How'],
    },
    {
      title: 'When are you here?',
      group: 'Question words',
      term: line('when', 'когда', 'quand', 'wann', 'cuándo', 'quando', 'quando'),
      example: 'When are you here?',
      turns: [
        line(
          '[When] are you here, Sam?',
          'Когда ты будешь здесь, Сэм?',
          'Quand es-tu ici, Sam ?',
          'Wann bist du hier, Sam?',
          '¿Cuándo estás aquí, Sam?',
          'Quando estás aqui, Sam?',
          'Quando sei qui, Sam?'
        ),
        line(
          'Tomorrow morning!',
          'Завтра утром!',
          'Demain matin !',
          'Morgen früh!',
          '¡Mañana por la mañana!',
          'Amanhã de manhã!',
          'Domani mattina!'
        ),
        line(
          'Is Ana here tomorrow?',
          'Ана будет здесь завтра?',
          'Ana est-elle ici demain ?',
          'Ist Ana morgen hier?',
          '¿Está Ana aquí mañana?',
          'A Ana está aqui amanhã?',
          'Ana è qui domani?'
        ),
        line(
          'Yes, we are here tomorrow!',
          'Да, мы будем здесь завтра!',
          'Oui, nous sommes ici demain !',
          'Ja, wir sind morgen hier!',
          '¡Sí, estamos aquí mañana!',
          'Sim, estamos aqui amanhã!',
          'Sì, siamo qui domani!'
        ),
      ],
      alternatives: ['Where', 'Who'],
    },
    {
      title: 'Why is he at home?',
      group: 'Question words',
      term: line('why', 'почему', 'pourquoi', 'warum', 'por qué', 'porquê', 'perché'),
      example: 'Why is he at home?',
      turns: [
        line(
          'Hi, Ana! [Why] is Sam at home?',
          'Привет, Ана! Почему Сэм дома?',
          'Salut, Ana ! Pourquoi Sam est-il à la maison ?',
          'Hi, Ana! Warum ist Sam zu Hause?',
          '¡Hola, Ana! ¿Por qué está Sam en casa?',
          'Olá, Ana! Porque está o Sam em casa?',
          'Ciao, Ana! Perché Sam è a casa?'
        ),
        line(
          'He has a pet at home.',
          'У него дома питомец.',
          'Il a un animal de compagnie à la maison.',
          'Er hat zu Hause ein Haustier.',
          'Tiene una mascota en casa.',
          'Tem um animal de estimação em casa.',
          'Ha un animale domestico a casa.'
        ),
        line(
          'Is it a cat?',
          'Это кот?',
          'Est-ce un chat ?',
          'Ist es eine Katze?',
          '¿Es un gato?',
          'É um gato?',
          'È un gatto?'
        ),
        line(
          'Yes, it is a nice cat!',
          'Да, это милый кот!',
          'Oui, c’est un gentil chat !',
          'Ja, es ist eine liebe Katze!',
          '¡Sí, es un gato simpático!',
          'Sim, é um gato simpático!',
          'Sì, è un gatto simpatico!'
        ),
      ],
      alternatives: ['Who', 'What'],
    },
    {
      title: 'How are you?',
      group: 'Question words',
      term: line('how', 'как', 'comment', 'wie', 'cómo', 'como', 'come'),
      example: 'How are you?',
      turns: [
        line(
          'Hello, Ana! [How] are you?',
          'Привет, Ана! Как ты?',
          'Bonjour, Ana ! Comment vas-tu ?',
          'Hallo, Ana! Wie geht es dir?',
          '¡Hola, Ana! ¿Cómo estás?',
          'Olá, Ana! Como estás?',
          'Ciao, Ana! Come stai?'
        ),
        line(
          'I am fine, thanks! And you?',
          'Хорошо, спасибо! А ты?',
          'Je vais bien, merci ! Et toi ?',
          'Mir geht es gut, danke! Und dir?',
          '¡Estoy bien, gracias! ¿Y tú?',
          'Estou bem, obrigada! E tu?',
          'Sto bene, grazie! E tu?'
        ),
        line(
          'I am fine, thanks!',
          'У меня всё хорошо, спасибо!',
          'Je vais bien, merci !',
          'Mir geht es gut, danke!',
          '¡Estoy bien, gracias!',
          'Estou bem, obrigado!',
          'Sto bene, grazie!'
        ),
        line(
          'Good! See you tomorrow!',
          'Отлично! Увидимся завтра!',
          'Bien ! À demain !',
          'Gut! Bis morgen!',
          '¡Bien! ¡Hasta mañana!',
          'Ótimo! Até amanhã!',
          'Bene! A domani!'
        ),
      ],
      alternatives: ['Who', 'When'],
    },
  ]
);
