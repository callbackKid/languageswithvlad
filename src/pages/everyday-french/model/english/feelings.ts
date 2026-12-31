import { buildLesson, line } from './buildLesson';

// Lesson 9 new vocabulary (ONLY 15 new words on top of Lessons 1–8):
// happy, sad, angry, thirsty, hot, hungry, tired, stressed, cold, bored, worried, frightened,
// feel, today, water.
export default buildLesson(
  'feelings',
  line(
    'Learn twelve feelings with pictures. Say “I am happy”, “She is tired”, “Are you hungry?” and “We are not cold.”',
    'Выучите двенадцать чувств с картинками. Говорите «I am happy», «She is tired», «Are you hungry?» и «We are not cold.»',
    'Apprenez douze émotions en images. Dites « I am happy », « She is tired », « Are you hungry? » et « We are not cold. »',
    'Lerne zwölf Gefühle mit Bildern. Sage „I am happy“, „She is tired“, „Are you hungry?“ und „We are not cold.“',
    'Aprende doce sentimientos con imágenes. Di «I am happy», «She is tired», «Are you hungry?» y «We are not cold.»',
    'Aprenda doze sentimentos com imagens. Diga «I am happy», «She is tired», «Are you hungry?» e «We are not cold.»',
    'Impara dodici emozioni con le immagini. Di’ «I am happy», «She is tired», «Are you hungry?» e «We are not cold.»'
  ),
  [
    {
      title: 'Happy',
      term: line(
        'happy',
        'счастливый / радостный',
        'heureux',
        'glücklich',
        'feliz',
        'feliz',
        'felice'
      ),
      example: 'I am happy today!',
      picture: 'happy',
      turns: [
        line(
          'Hi, Ana! How do you feel today?',
          'Привет, Ана! Как ты себя чувствуешь сегодня?',
          'Salut, Ana ! Comment te sens-tu aujourd’hui ?',
          'Hi, Ana! Wie fühlst du dich heute?',
          '¡Hola, Ana! ¿Cómo te sientes hoy?',
          'Olá, Ana! Como te sentes hoje?',
          'Ciao, Ana! Come ti senti oggi?'
        ),
        line(
          'I am [happy] today!',
          'Сегодня я счастлива!',
          'Je suis heureuse aujourd’hui !',
          'Ich bin heute glücklich!',
          '¡Estoy feliz hoy!',
          'Estou feliz hoje!',
          'Oggi sono felice!'
        ),
        line(
          'Why are you happy?',
          'Почему ты счастлива?',
          'Pourquoi es-tu heureuse ?',
          'Warum bist du glücklich?',
          '¿Por qué estás feliz?',
          'Porque estás feliz?',
          'Perché sei felice?'
        ),
        line(
          'It is a good day, and my sister is here!',
          'Хороший день, и моя сестра здесь!',
          'C’est une bonne journée, et ma sœur est ici !',
          'Es ist ein guter Tag und meine Schwester ist hier!',
          '¡Es un buen día y mi hermana está aquí!',
          'É um bom dia e a minha irmã está aqui!',
          'È una bella giornata e mia sorella è qui!'
        ),
      ],
      alternatives: ['sad', 'angry'],
    },
    {
      title: 'Sad',
      term: line('sad', 'грустный', 'triste', 'traurig', 'triste', 'triste', 'triste'),
      example: 'He is sad today.',
      picture: 'sad',
      turns: [
        line(
          'Is Sam happy today?',
          'Сэм сегодня весёлый?',
          'Sam est-il heureux aujourd’hui ?',
          'Ist Sam heute glücklich?',
          '¿Sam está feliz hoy?',
          'O Sam está feliz hoje?',
          'Sam è felice oggi?'
        ),
        line(
          'No, he is [sad].',
          'Нет, он грустный.',
          'Non, il est triste.',
          'Nein, er ist traurig.',
          'No, está triste.',
          'Não, ele está triste.',
          'No, è triste.'
        ),
        line(
          'Why is he sad?',
          'Почему он грустный?',
          'Pourquoi est-il triste ?',
          'Warum ist er traurig?',
          '¿Por qué está triste?',
          'Porque está triste?',
          'Perché è triste?'
        ),
        line(
          'His sister is in Spain, not here.',
          'Его сестра в Испании, а не здесь.',
          'Sa sœur est en Espagne, pas ici.',
          'Seine Schwester ist in Spanien, nicht hier.',
          'Su hermana está en España, no aquí.',
          'A irmã dele está em Espanha, não aqui.',
          'Sua sorella è in Spagna, non qui.'
        ),
      ],
      alternatives: ['happy', 'hot'],
    },
    {
      title: 'Angry',
      term: line(
        'angry',
        'злой / сердитый',
        'en colère',
        'wütend',
        'enfadado',
        'zangado',
        'arrabbiato'
      ),
      example: 'He is angry.',
      picture: 'angry',
      turns: [
        line(
          'Why is Sam [angry]?',
          'Почему Сэм злится?',
          'Pourquoi Sam est-il en colère ?',
          'Warum ist Sam wütend?',
          '¿Por qué está enfadado Sam?',
          'Porque está o Sam zangado?',
          'Perché Sam è arrabbiato?'
        ),
        line(
          'Our cat is on his new book!',
          'Наш кот на его новой книге!',
          'Notre chat est sur son nouveau livre !',
          'Unsere Katze liegt auf seinem neuen Buch!',
          '¡Nuestro gato está sobre su libro nuevo!',
          'O nosso gato está em cima do livro novo dele!',
          'Il nostro gatto è sul suo libro nuovo!'
        ),
        line(
          'Is the book bad?',
          'Книга испорчена?',
          'Le livre est-il abîmé ?',
          'Ist das Buch kaputt?',
          '¿Está estropeado el libro?',
          'O livro está estragado?',
          'Il libro è rovinato?'
        ),
        line(
          'No, the book is fine!',
          'Нет, с книгой всё хорошо!',
          'Non, le livre n’a rien !',
          'Nein, das Buch ist in Ordnung!',
          '¡No, el libro está bien!',
          'Não, o livro não tem nada!',
          'No, il libro è a posto!'
        ),
      ],
      alternatives: ['happy', 'bored'],
    },
    {
      title: 'Thirsty',
      term: line(
        'thirsty',
        'хочется пить',
        'avoir soif',
        'durstig',
        'sediento',
        'com sede',
        'assetato'
      ),
      example: 'I am thirsty. Do you have water?',
      picture: 'thirsty',
      turns: [
        line(
          'I am [thirsty], Ana.',
          'Я хочу пить, Ана.',
          'J’ai soif, Ana.',
          'Ich bin durstig, Ana.',
          'Tengo sed, Ana.',
          'Estou com sede, Ana.',
          'Ho sete, Ana.'
        ),
        line(
          'Do you have a cup?',
          'У тебя есть чашка?',
          'As-tu une tasse ?',
          'Hast du eine Tasse?',
          '¿Tienes una taza?',
          'Tens uma chávena?',
          'Hai una tazza?'
        ),
        line(
          'Yes, my white cup is on the table.',
          'Да, моя белая чашка на столе.',
          'Oui, ma tasse blanche est sur la table.',
          'Ja, meine weiße Tasse steht auf dem Tisch.',
          'Sí, mi taza blanca está sobre la mesa.',
          'Sim, a minha chávena branca está na mesa.',
          'Sì, la mia tazza bianca è sul tavolo.'
        ),
        line(
          'Here is water, Sam! Thanks!',
          'Вот вода, Сэм! Спасибо!',
          'Voici de l’eau, Sam ! Merci !',
          'Hier ist Wasser, Sam! Danke!',
          '¡Aquí tienes agua, Sam! ¡Gracias!',
          'Aqui tens água, Sam! Obrigado!',
          'Ecco l’acqua, Sam! Grazie!'
        ),
      ],
      alternatives: ['hungry', 'cold'],
    },
    {
      title: 'Hot',
      term: line('hot', 'жарко', 'avoir chaud', 'heiß', 'con calor', 'com calor', 'accaldato'),
      example: 'Are you hot today?',
      picture: 'hot',
      turns: [
        line(
          'Are you [hot] today, Sam?',
          'Тебе сегодня жарко, Сэм?',
          'As-tu chaud aujourd’hui, Sam ?',
          'Ist dir heute heiß, Sam?',
          '¿Tienes calor hoy, Sam?',
          'Estás com calor hoje, Sam?',
          'Hai caldo oggi, Sam?'
        ),
        line(
          'Yes, I am hot and thirsty!',
          'Да, мне жарко и хочется пить!',
          'Oui, j’ai chaud et soif !',
          'Ja, mir ist heiß und ich bin durstig!',
          '¡Sí, tengo calor y sed!',
          'Sim, estou com calor e com sede!',
          'Sì, ho caldo e sete!'
        ),
        line(
          'Here is cold water!',
          'Вот холодная вода!',
          'Voici de l’eau fraîche !',
          'Hier ist kaltes Wasser!',
          '¡Aquí tienes agua fría!',
          'Aqui tens água fria!',
          'Ecco dell’acqua fredda!'
        ),
        line(
          'Thanks, Ana! It is good!',
          'Спасибо, Ана! Отлично!',
          'Merci, Ana ! C’est bon !',
          'Danke, Ana! Das tut gut!',
          '¡Gracias, Ana! ¡Está buena!',
          'Obrigado, Ana! Está boa!',
          'Grazie, Ana! È buona!'
        ),
      ],
      alternatives: ['cold', 'sad'],
    },
    {
      title: 'Hungry',
      term: line(
        'hungry',
        'голодный',
        'avoir faim',
        'hungrig',
        'hambriento',
        'com fome',
        'affamato'
      ),
      example: 'We are hungry!',
      picture: 'hungry',
      turns: [
        line(
          'Are you [hungry], Ana?',
          'Ты голодна, Ана?',
          'As-tu faim, Ana ?',
          'Bist du hungrig, Ana?',
          '¿Tienes hambre, Ana?',
          'Estás com fome, Ana?',
          'Hai fame, Ana?'
        ),
        line(
          'Yes, I am hungry!',
          'Да, я голодна!',
          'Oui, j’ai faim !',
          'Ja, ich bin hungrig!',
          '¡Sí, tengo hambre!',
          'Sim, estou com fome!',
          'Sì, ho fame!'
        ),
        line(
          'Is your cat hungry, too?',
          'А твой кот тоже голодный?',
          'Ton chat a-t-il faim aussi ?',
          'Ist deine Katze auch hungrig?',
          '¿Tu gato también tiene hambre?',
          'O teu gato também tem fome?',
          'Anche il tuo gatto ha fame?'
        ),
        line(
          'Yes, we are hungry!',
          'Да, мы голодны!',
          'Oui, nous avons faim !',
          'Ja, wir sind hungrig!',
          '¡Sí, tenemos hambre!',
          'Sim, estamos com fome!',
          'Sì, abbiamo fame!'
        ),
      ],
      alternatives: ['thirsty', 'tired'],
    },
    {
      title: 'Tired',
      term: line('tired', 'уставший', 'fatigué', 'müde', 'cansado', 'cansado', 'stanco'),
      example: 'She is tired at night.',
      picture: 'tired',
      turns: [
        line(
          'How do you feel, Sam?',
          'Как ты себя чувствуешь, Сэм?',
          'Comment te sens-tu, Sam ?',
          'Wie fühlst du dich, Sam?',
          '¿Cómo te sientes, Sam?',
          'Como te sentes, Sam?',
          'Come ti senti, Sam?'
        ),
        line(
          'I am [tired]. It is a long day.',
          'Я устал. Длинный день.',
          'Je suis fatigué. C’est une longue journée.',
          'Ich bin müde. Es ist ein langer Tag.',
          'Estoy cansado. Es un día largo.',
          'Estou cansado. É um dia longo.',
          'Sono stanco. È una giornata lunga.'
        ),
        line(
          'Is your bed ready?',
          'Твоя кровать готова?',
          'Ton lit est-il prêt ?',
          'Ist dein Bett fertig?',
          '¿Tu cama está lista?',
          'A tua cama está pronta?',
          'Il tuo letto è pronto?'
        ),
        line(
          'Yes! Good night, Ana!',
          'Да! Спокойной ночи, Ана!',
          'Oui ! Bonne nuit, Ana !',
          'Ja! Gute Nacht, Ana!',
          '¡Sí! ¡Buenas noches, Ana!',
          'Sim! Boa noite, Ana!',
          'Sì! Buonanotte, Ana!'
        ),
      ],
      alternatives: ['happy', 'hot'],
    },
    {
      title: 'Stressed',
      term: line(
        'stressed',
        'в стрессе',
        'stressé',
        'gestresst',
        'estresado',
        'stressado',
        'stressato'
      ),
      example: 'He is stressed today.',
      picture: 'stressed',
      turns: [
        line(
          'Are you fine, Sam?',
          'С тобой всё в порядке, Сэм?',
          'Tu vas bien, Sam ?',
          'Geht es dir gut, Sam?',
          '¿Estás bien, Sam?',
          'Estás bem, Sam?',
          'Stai bene, Sam?'
        ),
        line(
          'No, I am [stressed] today.',
          'Нет, у меня сегодня стресс.',
          'Non, je suis stressé aujourd’hui.',
          'Nein, ich bin heute gestresst.',
          'No, estoy estresado hoy.',
          'Não, estou stressado hoje.',
          'No, oggi sono stressato.'
        ),
        line(
          'Sit down here! Here is water.',
          'Садись сюда! Вот вода.',
          'Assieds-toi ici ! Voici de l’eau.',
          'Setz dich hierhin! Hier ist Wasser.',
          '¡Siéntate aquí! Aquí tienes agua.',
          'Senta-te aqui! Aqui tens água.',
          'Siediti qui! Ecco dell’acqua.'
        ),
        line(
          'Thanks, Ana. You are nice.',
          'Спасибо, Ана. Ты очень добрая.',
          'Merci, Ana. Tu es gentille.',
          'Danke, Ana. Du bist lieb.',
          'Gracias, Ana. Eres muy amable.',
          'Obrigado, Ana. És muito simpática.',
          'Grazie, Ana. Sei molto gentile.'
        ),
      ],
      alternatives: ['bored', 'cold'],
    },
    {
      title: 'Cold',
      term: line(
        'cold',
        'холодно / замёрзший',
        'avoir froid',
        'kalt',
        'con frío',
        'com frio',
        'infreddolito'
      ),
      example: 'We are not cold in our house.',
      picture: 'cold',
      turns: [
        line(
          'Are you [cold], Ana?',
          'Тебе холодно, Ана?',
          'As-tu froid, Ana ?',
          'Ist dir kalt, Ana?',
          '¿Tienes frío, Ana?',
          'Estás com frio, Ana?',
          'Hai freddo, Ana?'
        ),
        line(
          'Yes, I am cold! Where is my coat?',
          'Да, мне холодно! Где моё пальто?',
          'Oui, j’ai froid ! Où est mon manteau ?',
          'Ja, mir ist kalt! Wo ist mein Mantel?',
          '¡Sí, tengo frío! ¿Dónde está mi abrigo?',
          'Sim, estou com frio! Onde está o meu casaco?',
          'Sì, ho freddo! Dov’è il mio cappotto?'
        ),
        line(
          'Your coat is on the chair.',
          'Твоё пальто на стуле.',
          'Ton manteau est sur la chaise.',
          'Dein Mantel liegt auf dem Stuhl.',
          'Tu abrigo está en la silla.',
          'O teu casaco está na cadeira.',
          'Il tuo cappotto è sulla sedia.'
        ),
        line(
          'Thanks! And I have my boots!',
          'Спасибо! И у меня есть ботинки!',
          'Merci ! Et j’ai mes bottes !',
          'Danke! Und ich habe meine Stiefel!',
          '¡Gracias! ¡Y tengo mis botas!',
          'Obrigada! E tenho as minhas botas!',
          'Grazie! E ho i miei stivali!'
        ),
      ],
      alternatives: ['hot', 'angry'],
    },
    {
      title: 'Bored',
      term: line(
        'bored',
        'скучно / скучающий',
        's’ennuyer',
        'gelangweilt',
        'aburrido',
        'aborrecido',
        'annoiato'
      ),
      example: 'They are bored at home.',
      picture: 'bored',
      turns: [
        line(
          'Are you [bored], Sam?',
          'Тебе скучно, Сэм?',
          'Tu t’ennuies, Sam ?',
          'Ist dir langweilig, Sam?',
          '¿Estás aburrido, Sam?',
          'Estás aborrecido, Sam?',
          'Sei annoiato, Sam?'
        ),
        line(
          'Yes, I am at home and I am bored.',
          'Да, я дома, и мне скучно.',
          'Oui, je suis à la maison et je m’ennuie.',
          'Ja, ich bin zu Hause und mir ist langweilig.',
          'Sí, estoy en casa y estoy aburrido.',
          'Sim, estou em casa e estou aborrecido.',
          'Sì, sono a casa e sono annoiato.'
        ),
        line(
          'Do you have a good book?',
          'У тебя есть хорошая книга?',
          'As-tu un bon livre ?',
          'Hast du ein gutes Buch?',
          '¿Tienes un buen libro?',
          'Tens um bom livro?',
          'Hai un bel libro?'
        ),
        line(
          'Yes, I have a short story!',
          'Да, у меня есть короткий рассказ!',
          'Oui, j’ai une histoire courte !',
          'Ja, ich habe eine kurze Geschichte!',
          '¡Sí, tengo una historia corta!',
          'Sim, tenho uma história curta!',
          'Sì, ho una storia breve!'
        ),
      ],
      alternatives: ['hungry', 'stressed'],
    },
    {
      title: 'Worried',
      term: line(
        'worried',
        'обеспокоенный',
        'inquiet',
        'besorgt',
        'preocupado',
        'preocupado',
        'preoccupato'
      ),
      example: 'She is worried today.',
      picture: 'worried',
      turns: [
        line(
          'Why are you [worried], Ana?',
          'Почему ты волнуешься, Ана?',
          'Pourquoi es-tu inquiète, Ana ?',
          'Warum bist du besorgt, Ana?',
          '¿Por qué estás preocupada, Ana?',
          'Porque estás preocupada, Ana?',
          'Perché sei preoccupata, Ana?'
        ),
        line(
          'Where is my cat? It is not on the bed!',
          'Где мой кот? Его нет на кровати!',
          'Où est mon chat ? Il n’est pas sur le lit !',
          'Wo ist meine Katze? Sie ist nicht auf dem Bett!',
          '¿Dónde está mi gato? ¡No está en la cama!',
          'Onde está o meu gato? Não está na cama!',
          'Dov’è il mio gatto? Non è sul letto!'
        ),
        line(
          'Look! It is under the table!',
          'Посмотри! Он под столом!',
          'Regarde ! Il est sous la table !',
          'Schau! Sie ist unter dem Tisch!',
          '¡Mira! ¡Está debajo de la mesa!',
          'Olha! Está debaixo da mesa!',
          'Guarda! È sotto il tavolo!'
        ),
        line(
          'Good! I am happy!',
          'Отлично! Я рада!',
          'Bien ! Je suis heureuse !',
          'Gut! Ich bin froh!',
          '¡Bien! ¡Estoy feliz!',
          'Que bom! Estou feliz!',
          'Bene! Sono felice!'
        ),
      ],
      alternatives: ['happy', 'bored'],
    },
    {
      title: 'Frightened',
      term: line(
        'frightened',
        'испуганный',
        'effrayé',
        'verängstigt',
        'asustado',
        'assustado',
        'spaventato'
      ),
      example: 'The cat is frightened in the dark room.',
      picture: 'frightened',
      turns: [
        line(
          'Is your cat [frightened]?',
          'Твой кот испугался?',
          'Ton chat est-il effrayé ?',
          'Hat deine Katze Angst?',
          '¿Tu gato está asustado?',
          'O teu gato está assustado?',
          'Il tuo gatto è spaventato?'
        ),
        line(
          'Yes, the room is dark at night.',
          'Да, ночью в комнате темно.',
          'Oui, la pièce est sombre la nuit.',
          'Ja, das Zimmer ist nachts dunkel.',
          'Sí, la habitación está oscura por la noche.',
          'Sim, o quarto fica escuro à noite.',
          'Sì, la stanza è buia di notte.'
        ),
        line(
          'Is it under the bed?',
          'Он под кроватью?',
          'Est-il sous le lit ?',
          'Ist sie unter dem Bett?',
          '¿Está debajo de la cama?',
          'Está debaixo da cama?',
          'È sotto il letto?'
        ),
        line(
          'Yes, it is fine there!',
          'Да, там ему спокойно!',
          'Oui, il est bien là !',
          'Ja, dort geht es ihr gut!',
          '¡Sí, allí está bien!',
          'Sim, lá está bem!',
          'Sì, lì sta bene!'
        ),
      ],
      alternatives: ['tired', 'hot'],
    },
  ]
);
