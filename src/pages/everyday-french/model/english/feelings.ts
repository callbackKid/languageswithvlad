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
    },
    {
      term: line('sad', 'грустный', 'triste', 'traurig', 'triste', 'triste', 'triste'),
      example: 'He is sad today.',
      picture: 'sad',
    },
    {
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
    },
    {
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
    },
    {
      term: line('hot', 'жарко', 'avoir chaud', 'heiß', 'con calor', 'com calor', 'accaldato'),
      example: 'Are you hot today?',
      picture: 'hot',
    },
    {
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
    },
    {
      term: line('tired', 'уставший', 'fatigué', 'müde', 'cansado', 'cansado', 'stanco'),
      example: 'She is tired at night.',
      picture: 'tired',
    },
    {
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
    },
    {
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
    },
    {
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
    },
    {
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
    },
    {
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
    },
  ],
  [
    {
      title: 'A hot day',
      context: line(
        'Two friends are outside on a hot day.',
        'Друзья на улице в жаркий день.',
        'Deux amis sont dehors par une journée chaude.',
        'Zwei Freunde sind an einem heißen Tag draußen.',
        'Dos amigos están fuera en un día caluroso.',
        'Dois amigos estão na rua num dia quente.',
        'Due amici sono fuori in una giornata calda.'
      ),
      task: line(
        'Say you are thirsty and ask for water.',
        'Скажите, что хотите пить, и попросите воды.',
        'Dites que vous avez soif et demandez de l’eau.',
        'Sage, dass du Durst hast, und bitte um Wasser.',
        'Di que tienes sed y pide agua.',
        'Diz que tens sede e pede água.',
        'Di’ che hai sete e chiedi acqua.'
      ),
      distractors: ['hungry', 'bored'],
      turns: [
        line(
          'Are you hot?',
          'Тебе жарко?',
          'Tu as chaud ?',
          'Ist dir heiß?',
          '¿Tienes calor?',
          'Tens calor?',
          'Hai caldo?'
        ),
        line(
          'Yes, and I am [thirsty]. Do you have water?',
          'Да, и я хочу пить. У тебя есть вода?',
          'Oui, et j’ai soif. Tu as de l’eau ?',
          'Ja, und ich habe Durst. Hast du Wasser?',
          'Sí, y tengo sed. ¿Tienes agua?',
          'Sim, e tenho sede. Tens água?',
          'Sì, e ho sete. Hai dell’acqua?'
        ),
        line(
          'Yes, here you are.',
          'Да, держи.',
          'Oui, tiens.',
          'Ja, bitte schön.',
          'Sí, aquí tienes.',
          'Sim, aqui tens.',
          'Sì, tieni.'
        ),
        line('Thank you!', 'Спасибо!', 'Merci !', 'Danke!', '¡Gracias!', 'Obrigado!', 'Grazie!'),
      ],
    },
    {
      title: 'Before the lesson',
      context: line(
        'A friend asks Ana how she feels before class.',
        'Друг спрашивает Ану о её самочувствии перед уроком.',
        'Un ami demande à Ana comment elle se sent avant le cours.',
        'Ein Freund fragt Ana, wie es ihr vor dem Unterricht geht.',
        'Un amigo le pregunta a Ana cómo se siente antes de clase.',
        'Um amigo pergunta à Ana como se sente antes da aula.',
        'Un amico chiede ad Ana come si sente prima della lezione.'
      ),
      task: line(
        'Ask a friend how they feel and offer reassurance.',
        'Спросите друга о самочувствии и поддержите его.',
        'Demandez à un ami comment il se sent et rassurez-le.',
        'Frage einen Freund, wie es ihm geht, und beruhige ihn.',
        'Pregunta a un amigo cómo se siente y tranquilízalo.',
        'Pergunta a um amigo como se sente e tranquiliza-o.',
        'Chiedi a un amico come si sente e rassicuralo.'
      ),
      distractors: ['am', 'are'],
      turns: [
        line(
          'How are you, Ana?',
          'Как ты, Ана?',
          'Comment vas-tu, Ana ?',
          'Wie geht es dir, Ana?',
          '¿Cómo estás, Ana?',
          'Como estás, Ana?',
          'Come stai, Ana?'
        ),
        line(
          'I am stressed.',
          'Я напряжена.',
          'Je suis stressée.',
          'Ich bin gestresst.',
          'Estoy estresada.',
          'Estou nervosa.',
          'Sono stressata.'
        ),
        line(
          'Sam [is] worried, too.',
          'Сэм тоже волнуется.',
          'Sam est inquiet aussi.',
          'Sam ist auch besorgt.',
          'Sam también está preocupado.',
          'O Sam também está preocupado.',
          'Anche Sam è preoccupato.'
        ),
        line(
          'Oh, OK. Thanks.',
          'А, понятно. Спасибо.',
          'Ah, d’accord. Merci.',
          'Ach so. Danke.',
          'Ah, vale. Gracias.',
          'Ah, está bem. Obrigada.',
          'Ah, capisco. Grazie.'
        ),
      ],
    },
    {
      title: 'After a long day',
      context: line(
        'Two friends meet at home after a busy day.',
        'Друзья встречаются дома после тяжёлого дня.',
        'Deux amis se retrouvent après une journée chargée.',
        'Zwei Freunde treffen sich nach einem anstrengenden Tag zu Hause.',
        'Dos amigos se encuentran en casa tras un día ajetreado.',
        'Dois amigos encontram-se em casa depois de um dia atarefado.',
        'Due amici si ritrovano a casa dopo una giornata intensa.'
      ),
      task: line(
        'Say how you feel and whether you want food.',
        'Скажите, как себя чувствуете и хотите ли есть.',
        'Dites comment vous vous sentez et si vous avez faim.',
        'Sage, wie du dich fühlst und ob du Hunger hast.',
        'Di cómo te sientes y si tienes hambre.',
        'Diz como te sentes e se tens fome.',
        'Di’ come ti senti e se hai fame.'
      ),
      distractors: ['Is', 'Do'],
      turns: [
        line(
          'Are you tired?',
          'Ты устал?',
          'Tu es fatigué ?',
          'Bist du müde?',
          '¿Estás cansado?',
          'Estás cansado?',
          'Sei stanco?'
        ),
        line(
          'Yes, very tired.',
          'Да, очень устал.',
          'Oui, très fatigué.',
          'Ja, sehr müde.',
          'Sí, muy cansado.',
          'Sim, muito cansado.',
          'Sì, molto stanco.'
        ),
        line(
          '[Are] you hungry, too?',
          'Ты ещё и голоден?',
          'Tu as faim aussi ?',
          'Hast du auch Hunger?',
          '¿Tienes hambre también?',
          'Também tens fome?',
          'Hai anche fame?'
        ),
        line('Yes, I am!', 'Да!', 'Oui !', 'Ja!', '¡Sí!', 'Sim!', 'Sì!'),
      ],
    },
    {
      title: 'A frightened cat',
      context: line(
        'A cat hides in a dark room.',
        'Кот прячется в тёмной комнате.',
        'Un chat se cache dans une pièce sombre.',
        'Eine Katze versteckt sich in einem dunklen Zimmer.',
        'Un gato se esconde en una habitación oscura.',
        'Um gato esconde-se num quarto escuro.',
        'Un gatto si nasconde in una stanza buia.'
      ),
      task: line(
        'Describe how a pet feels.',
        'Опишите, что чувствует питомец.',
        'Décrivez ce que ressent un animal.',
        'Beschreibe, wie sich ein Haustier fühlt.',
        'Describe cómo se siente una mascota.',
        'Descreve como se sente um animal.',
        'Descrivi come si sente un animale.'
      ),
      distractors: ['am', 'are'],
      turns: [
        line(
          'Where is your cat?',
          'Где твой кот?',
          'Où est ton chat ?',
          'Wo ist deine Katze?',
          '¿Dónde está tu gato?',
          'Onde está o teu gato?',
          'Dov’è il tuo gatto?'
        ),
        line(
          'It is under the bed.',
          'Он под кроватью.',
          'Il est sous le lit.',
          'Sie ist unter dem Bett.',
          'Está debajo de la cama.',
          'Está debaixo da cama.',
          'È sotto il letto.'
        ),
        line(
          '[Is] it frightened?',
          'Он испуган?',
          'Il a peur ?',
          'Hat sie Angst?',
          '¿Tiene miedo?',
          'Tem medo?',
          'Ha paura?'
        ),
        line(
          'Yes. It is very dark in the room.',
          'Да. В комнате очень темно.',
          'Oui. Il fait très sombre dans la pièce.',
          'Ja. Es ist sehr dunkel im Zimmer.',
          'Sí. Está muy oscuro en la habitación.',
          'Sim. Está muito escuro no quarto.',
          'Sì. È molto buio nella stanza.'
        ),
      ],
    },
  ],
  [
    {
      prompt: 'You are thirsty.',
      options: ['I am bored.', 'I have a red bag.', 'Do you have water?'],
      answerIndex: 2,
      completed: 'Do you have water?',
      explanation: line(
        'Ask for water when you are thirsty.',
        'Попросите воды, если хотите пить.',
        'Demandez de l’eau si vous avez soif.',
        'Bitte um Wasser, wenn du Durst hast.',
        'Pide agua si tienes sed.',
        'Pede água se tens sede.',
        'Chiedi acqua se hai sete.'
      ),
    },
    {
      prompt: 'Your friend says: “I am tired.”',
      options: ['Are you OK?', 'Where is the ball?', 'Good morning, teacher.'],
      answerIndex: 0,
      completed: 'Are you OK?',
      explanation: line(
        'Show concern for your friend.',
        'Проявите заботу о друге.',
        'Montrez que vous vous souciez de votre ami.',
        'Zeige deinem Freund, dass du dich um ihn sorgst.',
        'Muestra interés por tu amigo.',
        'Mostra preocupação pelo teu amigo.',
        'Mostra interesse per il tuo amico.'
      ),
    },
  ]
);
