import { line } from './buildLesson';
import { buildRichLesson } from './buildRichLesson';

// Lesson 10 new vocabulary (≤ 25 exact new tokens on top of Lessons 1–9):
// work, works, live, lives, study, studies, read, reads, drink, drinks, cook, cooks,
// watch, watches, eat, eats, like, likes, don’t, doesn’t, tea, coffee, food, music, every.
export default buildRichLesson({
  id: 'presentSimple',
  intro: line(
    'Use the Present Simple for daily habits and facts. Add -s or -es with he, she and it, and use don’t or doesn’t for negatives.',
    'Используйте Present Simple для повседневных привычек и фактов. С he, she и it добавляйте -s или -es, а в отрицаниях ставьте don’t или doesn’t.',
    'Utilisez le Present Simple pour les habitudes quotidiennes et les faits. Ajoutez -s ou -es avec he, she et it, et employez don’t ou doesn’t à la forme négative.',
    'Verwende das Present Simple für tägliche Gewohnheiten und Fakten. Hänge bei he, she und it -s oder -es an und verneine mit don’t oder doesn’t.',
    'Usa el Present Simple para hábitos diarios y hechos. Añade -s o -es con he, she e it, y usa don’t o doesn’t para negar.',
    'Use o Present Simple para hábitos diários e factos. Acrescente -s ou -es com he, she e it, e use don’t ou doesn’t na negativa.',
    'Usa il Present Simple per abitudini quotidiane e fatti. Aggiungi -s o -es con he, she e it, e usa don’t o doesn’t per negare.'
  ),
  grammarRules: [
    {
      title: 'I / you / we / they + base verb',
      pattern: 'I work · We live',
      explanation: line(
        'With I, you, we and they, use the base form of the verb without any ending.',
        'С I, you, we и they используйте начальную форму глагола без окончаний.',
        'Avec I, you, we et they, on emploie la base verbale sans terminaison.',
        'Bei I, you, we und they steht die Grundform des Verbs ohne Endung.',
        'Con I, you, we y they se usa la forma base del verbo sin terminación.',
        'Com I, you, we e they usa-se a forma base do verbo sem terminação.',
        'Con I, you, we e they si usa la forma base del verbo senza desinenze.'
      ),
      examples: [
        {
          sentence: 'I work at home.',
          translation: line(
            'My workplace is at home.',
            'Я работаю дома.',
            'Je travaille à la maison.',
            'Ich arbeite zu Hause.',
            'Trabajo en casa.',
            'Trabalho em casa.',
            'Lavoro da casa.'
          ),
        },
        {
          sentence: 'They live in a big city.',
          translation: line(
            'Their home is in a big city.',
            'Они живут в большом городе.',
            'Ils habitent dans une grande ville.',
            'Sie wohnen in einer großen Stadt.',
            'Viven en una ciudad grande.',
            'Eles vivem numa cidade grande.',
            'Abitano in una grande città.'
          ),
        },
        {
          sentence: 'We drink coffee every morning.',
          translation: line(
            'Coffee is part of our morning.',
            'Мы пьём кофе каждое утро.',
            'Nous buvons du café chaque matin.',
            'Wir trinken jeden Morgen Kaffee.',
            'Tomamos café todas las mañanas.',
            'Bebemos café todas as manhãs.',
            'Beviamo caffè ogni mattina.'
          ),
        },
      ],
    },
    {
      title: 'he / she / it + -s, -es or -ies',
      pattern: 'works · watches · studies',
      explanation: line(
        'Add -s to most verbs. Add -es after -ch, -sh, -s, -x, -o (watches). Change consonant + y to -ies (studies). Have becomes has.',
        'К большинству глаголов добавляйте -s. После -ch, -sh, -s, -x, -o добавляйте -es (watches). После согласной y меняется на -ies (studies). У have особая форма — has.',
        'Ajoutez -s à la plupart des verbes, -es après -ch, -sh, -s, -x, -o (watches), et remplacez y par -ies après une consonne (studies). Have devient has.',
        'Hänge meistens -s an, nach -ch, -sh, -s, -x, -o kommt -es (watches), und nach Konsonant wird y zu -ies (studies). Have wird zu has.',
        'Añade -s a la mayoría de los verbos, -es tras -ch, -sh, -s, -x, -o (watches) y cambia y por -ies tras consonante (studies). Have pasa a has.',
        'Acrescente -s à maioria dos verbos, -es após -ch, -sh, -s, -x, -o (watches) e mude y para -ies após consoante (studies). Have passa a has.',
        'Aggiungi -s alla maggior parte dei verbi, -es dopo -ch, -sh, -s, -x, -o (watches) e cambia y in -ies dopo consonante (studies). Have diventa has.'
      ),
      examples: [
        {
          sentence: 'She works in Canada.',
          translation: line(
            'Her job is in Canada.',
            'Она работает в Канаде.',
            'Elle travaille au Canada.',
            'Sie arbeitet in Kanada.',
            'Ella trabaja en Canadá.',
            'Ela trabalha no Canadá.',
            'Lei lavora in Canada.'
          ),
        },
        {
          sentence: 'He watches his cat.',
          translation: line(
            'He looks at his cat.',
            'Он наблюдает за своим котом.',
            'Il regarde son chat.',
            'Er beobachtet seine Katze.',
            'Él mira a su gato.',
            'Ele observa o seu gato.',
            'Lui guarda il suo gatto.'
          ),
        },
        {
          sentence: 'Ana studies French every day.',
          translation: line(
            'Ana practises French daily.',
            'Ана учит французский каждый день.',
            'Ana étudie le français tous les jours.',
            'Ana lernt jeden Tag Französisch.',
            'Ana estudia francés todos los días.',
            'A Ana estuda francês todos os dias.',
            'Ana studia francese ogni giorno.'
          ),
        },
      ],
    },
    {
      title: 'Negatives: don’t and doesn’t',
      pattern: 'don’t / doesn’t + base verb',
      explanation: line(
        'Use don’t with I, you, we, they and doesn’t with he, she, it. After doesn’t, the main verb goes back to its base form (no -s).',
        'Используйте don’t с I, you, we, they и doesn’t с he, she, it. После doesn’t основной глагол возвращается в начальную форму (без -s).',
        'Utilisez don’t avec I, you, we, they et doesn’t avec he, she, it. Après doesn’t, le verbe principal revient à la base verbale (sans -s).',
        'Nutze don’t bei I, you, we, they und doesn’t bei he, she, it. Nach doesn’t steht das Hauptverb in der Grundform (ohne -s).',
        'Usa don’t con I, you, we, they y doesn’t con he, she, it. Después de doesn’t, el verbo principal vuelve a su forma base (sin -s).',
        'Use don’t com I, you, we, they e doesn’t com he, she, it. Depois de doesn’t, o verbo principal volta à forma base (sem -s).',
        'Usa don’t con I, you, we, they e doesn’t con he, she, it. Dopo doesn’t il verbo principale torna alla forma base (senza -s).'
      ),
      examples: [
        {
          sentence: 'I don’t drink coffee at night.',
          translation: line(
            'No coffee for me at night.',
            'Я не пью кофе на ночь.',
            'Je ne bois pas de café le soir.',
            'Ich trinke abends keinen Kaffee.',
            'No tomo café por la noche.',
            'Não bebo café à noite.',
            'Non bevo caffè la sera.'
          ),
        },
        {
          sentence: 'He doesn’t like cold tea.',
          translation: line(
            'Cold tea is not for him.',
            'Он не любит холодный чай.',
            'Il n’aime pas le thé froid.',
            'Er mag keinen kalten Tee.',
            'A él no le gusta el té frío.',
            'Ele não gosta de chá frio.',
            'A lui non piace il tè freddo.'
          ),
        },
        {
          sentence: 'She doesn’t cook every day.',
          translation: line(
            'She cooks only on some days.',
            'Она не готовит каждый день.',
            'Elle ne cuisine pas tous les jours.',
            'Sie kocht nicht jeden Tag.',
            'Ella no cocina todos los días.',
            'Ela não cozinha todos os dias.',
            'Lei non cucina ogni giorno.'
          ),
        },
      ],
    },
  ],
  contrasts: [
    {
      first: 'She works in France.',
      second: 'She work in France.',
      wrong: 'second',
      note: line(
        'Always add -s to the verb with he, she or it in positive statements.',
        'В утвердительных предложениях с he, she и it всегда добавляйте -s к глаголу.',
        'Ajoutez toujours -s au verbe avec he, she ou it à la forme affirmative.',
        'Hänge bei he, she oder it im positiven Satz immer ein -s an das Verb.',
        'Añade siempre -s al verbo con he, she o it en frases afirmativas.',
        'Acrescente sempre -s ao verbo com he, she ou it em frases afirmativas.',
        'Aggiungi sempre -s al verbo con he, she o it nelle frasi affermative.'
      ),
    },
    {
      first: 'He doesn’t like tea.',
      second: 'He doesn’t likes tea.',
      wrong: 'second',
      note: line(
        'The -s already lives in doesn’t, so the main verb stays in its base form: like.',
        'Окончание -s уже есть в doesn’t, поэтому основной глагол остаётся без -s: like.',
        'Le -s est déjà porté par doesn’t : le verbe principal reste donc à la base verbale (like).',
        'Das -s steckt schon in doesn’t, deshalb bleibt das Hauptverb in der Grundform: like.',
        'La -s ya está en doesn’t, así que el verbo principal va en forma base: like.',
        'O -s já está em doesn’t, por isso o verbo principal fica na forma base: like.',
        'La -s è già in doesn’t, quindi il verbo principale resta alla forma base: like.'
      ),
    },
    {
      first: 'Sam doesn’t live here.',
      second: 'Sam don’t live here.',
      wrong: 'second',
      note: line(
        'Sam = he, so use doesn’t (never don’t) for one person or thing.',
        'Sam = he, поэтому с одним человеком или предметом используйте doesn’t, а не don’t.',
        'Sam = he : utilisez donc doesn’t (et non don’t) pour une seule personne ou chose.',
        'Sam = he, deshalb brauchst du doesn’t statt don’t bei einer einzelnen Person oder Sache.',
        'Sam = he, así que usa doesn’t (nunca don’t) para una sola persona o cosa.',
        'Sam = he, por isso use doesn’t (nunca don’t) para uma só pessoa ou coisa.',
        'Sam = he, quindi usa doesn’t (non don’t) per una sola persona o cosa.'
      ),
    },
  ],
  words: [
    {
      word: 'work',
      example: 'She works at home.',
      meaning: line(
        'do a job',
        'работать',
        'travailler',
        'arbeiten',
        'trabajar',
        'trabalhar',
        'lavorare'
      ),
    },
    {
      word: 'live',
      example: 'We live in a big city.',
      meaning: line(
        'have your home in a place',
        'жить',
        'habiter',
        'wohnen',
        'vivir',
        'viver / morar',
        'abitare'
      ),
    },
    {
      word: 'study',
      example: 'Ana studies French every day.',
      meaning: line(
        'learn a subject',
        'учиться / изучать',
        'étudier',
        'lernen',
        'estudiar',
        'estudar',
        'studiare'
      ),
    },
    {
      word: 'read',
      example: 'He reads a short story.',
      meaning: line('look at written words', 'читать', 'lire', 'lesen', 'leer', 'ler', 'leggere'),
    },
    {
      word: 'drink',
      example: 'I drink hot tea.',
      meaning: line('take in a liquid', 'пить', 'boire', 'trinken', 'beber', 'beber', 'bere'),
    },
    {
      word: 'eat',
      example: 'They eat good food.',
      meaning: line('have food', 'есть', 'manger', 'essen', 'comer', 'comer', 'mangiare'),
    },
    {
      word: 'cook',
      example: 'Sam cooks at home.',
      meaning: line(
        'prepare hot food',
        'готовить еду',
        'cuisiner',
        'kochen',
        'cocinar',
        'cozinhar',
        'cucinare'
      ),
    },
    {
      word: 'watch',
      example: 'She watches the cat.',
      meaning: line(
        'look at closely',
        'смотреть / наблюдать',
        'regarder',
        'anschauen',
        'mirar / ver',
        'ver / observar',
        'guardare'
      ),
    },
    {
      word: 'like',
      example: 'I like this music.',
      meaning: line(
        'enjoy something',
        'любить / нравиться',
        'aimer',
        'mögen',
        'gustar',
        'gostar',
        'piacere'
      ),
    },
    {
      word: 'every day',
      example: 'We read every day.',
      meaning: line(
        'on all days',
        'каждый день',
        'tous les jours',
        'jeden Tag',
        'todos los días',
        'todos os dias',
        'ogni giorno'
      ),
    },
  ],
  phrases: [
    {
      title: 'Habits and facts',
      phrases: [
        'I live in Spain.',
        'She works at home.',
        'He studies every morning.',
        'We cook good food at home.',
      ],
    },
    {
      title: 'Saying what you don’t do',
      phrases: [
        'I don’t drink coffee at night.',
        'We don’t live in a big city.',
        'She doesn’t like cold tea.',
        'He doesn’t cook every day.',
      ],
    },
  ],
  dialogues: [
    {
      title: 'Home and work',
      distractors: ['work', 'doesn’t'],
      turns: [
        line(
          'Hi, Ana! Where is Sam?',
          'Привет, Ана! Где Сэм?',
          'Salut, Ana ! Où est Sam ?',
          'Hi, Ana! Wo ist Sam?',
          '¡Hola, Ana! ¿Dónde está Sam?',
          'Olá, Ana! Onde está o Sam?',
          'Ciao, Ana! Dov’è Sam?'
        ),
        line(
          'He [works] at home today.',
          'Сегодня он работает дома.',
          'Il travaille à la maison aujourd’hui.',
          'Er arbeitet heute zu Hause.',
          'Hoy trabaja en casa.',
          'Hoje ele trabalha em casa.',
          'Oggi lavora da casa.'
        ),
        line(
          'Do you work at home, too?',
          'Ты тоже работаешь дома?',
          'Travailles-tu à la maison aussi ?',
          'Arbeitest du auch zu Hause?',
          '¿Tú también trabajas en casa?',
          'Também trabalhas em casa?',
          'Lavori da casa anche tu?'
        ),
        line(
          'No, I [don’t] work at home.',
          'Нет, я не работаю дома.',
          'Non, je ne travaille pas à la maison.',
          'Nein, ich arbeite nicht zu Hause.',
          'No, no trabajo en casa.',
          'Não, não trabalho em casa.',
          'No, non lavoro da casa.'
        ),
      ],
    },
    {
      title: 'Coffee or tea?',
      distractors: ['likes', 'don’t'],
      turns: [
        line(
          'Do you like coffee, Sam?',
          'Ты любишь кофе, Сэм?',
          'Aimes-tu le café, Sam ?',
          'Magst du Kaffee, Sam?',
          '¿Te gusta el café, Sam?',
          'Gostas de café, Sam?',
          'Ti piace il caffè, Sam?'
        ),
        line(
          'No, I [don’t] drink coffee at night.',
          'Нет, я не пью кофе на ночь.',
          'Non, je ne bois pas de café le soir.',
          'Nein, ich trinke abends keinen Kaffee.',
          'No, no tomo café por la noche.',
          'Não, não bebo café à noite.',
          'No, non bevo caffè la sera.'
        ),
        line(
          'And Ana? She [doesn’t] like tea.',
          'А Ана? Она не любит чай.',
          'Et Ana ? Elle n’aime pas le thé.',
          'Und Ana? Sie mag keinen Tee.',
          '¿Y Ana? A ella no le gusta el té.',
          'E a Ana? Ela não gosta de chá.',
          'E Ana? A lei non piace il tè.'
        ),
        line(
          'She drinks hot coffee every morning.',
          'Она пьёт горячий кофе каждое утро.',
          'Elle boit du café chaud chaque matin.',
          'Sie trinkt jeden Morgen heißen Kaffee.',
          'Ella toma café caliente todas las mañanas.',
          'Ela bebe café quente todas as manhãs.',
          'Beve caffè caldo ogni mattina.'
        ),
      ],
    },
    {
      title: 'Living in Spain',
      distractors: ['live', 'doesn’t'],
      turns: [
        line(
          'Where does your sister live?',
          'Где живёт твоя сестра?',
          'Où habite ta sœur ?',
          'Wo wohnt deine Schwester?',
          '¿Dónde vive tu hermana?',
          'Onde vive a tua irmã?',
          'Dove abita tua sorella?'
        ),
        line(
          'She [lives] in Spain, in a big city.',
          'Она живёт в Испании, в большом городе.',
          'Elle habite en Espagne, dans une grande ville.',
          'Sie wohnt in Spanien, in einer großen Stadt.',
          'Vive en España, en una ciudad grande.',
          'Vive em Espanha, numa cidade grande.',
          'Abita in Spagna, in una grande città.'
        ),
        line(
          'Does she like it there?',
          'Ей там нравится?',
          'Ça lui plaît là-bas ?',
          'Gefällt es ihr dort?',
          '¿Le gusta vivir allí?',
          'Ela gosta de viver lá?',
          'Le piace lì?'
        ),
        line(
          'Yes, she [likes] the food and the city!',
          'Да, ей нравятся еда и город!',
          'Oui, elle aime la nourriture et la ville !',
          'Ja, sie mag das Essen und die Stadt!',
          '¡Sí, le gustan la comida y la ciudad!',
          'Sim, ela gosta da comida e da cidade!',
          'Sì, le piacciono il cibo e la città!'
        ),
      ],
    },
    {
      title: 'Reading every day',
      distractors: ['read', 'watches'],
      turns: [
        line(
          'What is in your bag, Sam?',
          'Что в твоей сумке, Сэм?',
          'Qu’y a-t-il dans ton sac, Sam ?',
          'Was ist in deiner Tasche, Sam?',
          '¿Qué hay en tu bolsa, Sam?',
          'O que está no teu saco, Sam?',
          'Cosa c’è nella tua borsa, Sam?'
        ),
        line(
          'A new book! I [read] every night.',
          'Новая книга! Я читаю каждый вечер.',
          'Un nouveau livre ! Je lis tous les soirs.',
          'Ein neues Buch! Ich lese jeden Abend.',
          '¡Un libro nuevo! Leo todas las noches.',
          'Um livro novo! Leio todas as noites.',
          'Un libro nuovo! Leggo ogni sera.'
        ),
        line(
          'Does Ana read at night?',
          'Ана читает по вечерам?',
          'Ana lit-elle le soir ?',
          'Liest Ana abends?',
          '¿Ana lee por la noche?',
          'A Ana lê à noite?',
          'Ana legge la sera?'
        ),
        line(
          'Yes, she [reads] a short story every night.',
          'Да, она читает короткий рассказ каждый вечер.',
          'Oui, elle lit une histoire courte tous les soirs.',
          'Ja, sie liest jeden Abend eine kurze Geschichte.',
          'Sí, lee una historia corta cada noche.',
          'Sim, lê uma história curta todas as noites.',
          'Sì, legge una storia breve ogni sera.'
        ),
      ],
    },
    {
      title: 'Studying languages',
      distractors: ['study', 'don’t'],
      turns: [
        line(
          'Do you study French, Ana?',
          'Ты учишь французский, Ана?',
          'Étudies-tu le français, Ana ?',
          'Lernst du Französisch, Ana?',
          '¿Estudias francés, Ana?',
          'Estudas francês, Ana?',
          'Studi francese, Ana?'
        ),
        line(
          'Yes, I [study] French every day.',
          'Да, я учу французский каждый день.',
          'Oui, j’étudie le français tous les jours.',
          'Ja, ich lerne jeden Tag Französisch.',
          'Sí, estudio francés todos los días.',
          'Sim, estudo francês todos os dias.',
          'Sì, studio francese ogni giorno.'
        ),
        line('And Sam?', 'А Сэм?', 'Et Sam ?', 'Und Sam?', '¿Y Sam?', 'E o Sam?', 'E Sam?'),
        line(
          'He [studies] Spanish and Italian.',
          'Он учит испанский и итальянский.',
          'Il étudie l’espagnol et l’italien.',
          'Er lernt Spanisch und Italienisch.',
          'Él estudia español e italiano.',
          'Ele estuda espanhol e italiano.',
          'Lui studia spagnolo e italiano.'
        ),
      ],
    },
    {
      title: 'Cooking at home',
      distractors: ['cook', 'don’t'],
      turns: [
        line(
          'I am hungry, Sam!',
          'Я голодна, Сэм!',
          'J’ai faim, Sam !',
          'Ich habe Hunger, Sam!',
          '¡Tengo hambre, Sam!',
          'Estou com fome, Sam!',
          'Ho fame, Sam!'
        ),
        line(
          'My sister [cooks] good food at home.',
          'Моя сестра вкусно готовит дома.',
          'Ma sœur cuisine de bons plats à la maison.',
          'Meine Schwester kocht zu Hause gut.',
          'Mi hermana cocina muy bien en casa.',
          'A minha irmã cozinha muito bem em casa.',
          'Mia sorella cucina molto bene a casa.'
        ),
        line(
          'Does she cook every day?',
          'Она готовит каждый день?',
          'Cuisine-t-elle tous les jours ?',
          'Kocht sie jeden Tag?',
          '¿Cocina todos los días?',
          'Ela cozinha todos os dias?',
          'Cucina ogni giorno?'
        ),
        line(
          'No, she [doesn’t] cook every day.',
          'Нет, она не готовит каждый день.',
          'Non, elle ne cuisine pas tous les jours.',
          'Nein, sie kocht nicht jeden Tag.',
          'No, no cocina todos los días.',
          'Não, ela não cozinha todos os dias.',
          'No, non cucina ogni giorno.'
        ),
      ],
    },
    {
      title: 'Good music',
      distractors: ['like', 'doesn’t'],
      turns: [
        line(
          'Listen! Do you [like] this music?',
          'Послушай! Тебе нравится эта музыка?',
          'Écoute ! Aimes-tu cette musique ?',
          'Hör zu! Magst du diese Musik?',
          '¡Escucha! ¿Te gusta esta música?',
          'Ouve! Gostas desta música?',
          'Ascolta! Ti piace questa musica?'
        ),
        line(
          'Yes, I like Brazilian music!',
          'Да, мне нравится бразильская музыка!',
          'Oui, j’aime la musique brésilienne !',
          'Ja, ich mag brasilianische Musik!',
          '¡Sí, me gusta la música brasileña!',
          'Sim, gosto de música brasileira!',
          'Sì, mi piace la musica brasiliana!'
        ),
        line(
          'Does your sister like it?',
          'Твоей сестре она нравится?',
          'Ta sœur aime cette musique ?',
          'Gefällt sie deiner Schwester?',
          '¿A tu hermana le gusta?',
          'A tua irmã gosta?',
          'A tua sorella piace?'
        ),
        line(
          'Yes, she [likes] it, too!',
          'Да, ей тоже нравится!',
          'Oui, elle l’aime aussi !',
          'Ja, sie mag sie auch!',
          '¡Sí, a ella también le gusta!',
          'Sim, ela também gosta!',
          'Sì, piace anche a lei!'
        ),
      ],
    },
    {
      title: 'Our cat',
      distractors: ['watch', 'eat'],
      turns: [
        line(
          'Look at our cat!',
          'Посмотри на нашего кота!',
          'Regarde notre chat !',
          'Schau dir unsere Katze an!',
          '¡Mira a nuestro gato!',
          'Olha para o nosso gato!',
          'Guarda il nostro gatto!'
        ),
        line(
          'It [watches] the red ball every morning.',
          'Он смотрит на красный мяч каждое утро.',
          'Il regarde le ballon rouge chaque matin.',
          'Sie beobachtet jeden Morgen den roten Ball.',
          'Mira la pelota roja todas las mañanas.',
          'Ele observa a bola vermelha todas as manhãs.',
          'Guarda la palla rossa ogni mattina.'
        ),
        line(
          'Is it hungry today?',
          'Он сегодня голодный?',
          'A-t-il faim aujourd’hui ?',
          'Hat sie heute Hunger?',
          '¿Tiene hambre hoy?',
          'Tem fome hoje?',
          'Ha fame oggi?'
        ),
        line(
          'Yes, it [eats] in the morning and at night.',
          'Да, он ест утром и вечером.',
          'Oui, il mange le matin et le soir.',
          'Ja, sie frisst morgens und abends.',
          'Sí, come por la mañana y por la noche.',
          'Sim, come de manhã e à noite.',
          'Sì, mangia la mattina e la sera.'
        ),
      ],
    },
    {
      title: 'Cold water',
      distractors: ['drinks', 'eats'],
      turns: [
        line(
          'I am hot and thirsty!',
          'Мне жарко и хочется пить!',
          'J’ai chaud et soif !',
          'Mir ist heiß und ich bin durstig!',
          '¡Tengo calor y sed!',
          'Estou com calor e com sede!',
          'Ho caldo e sete!'
        ),
        line(
          'I [drink] cold water every day.',
          'Я пью холодную воду каждый день.',
          'Je bois de l’eau fraîche tous les jours.',
          'Ich trinke jeden Tag kaltes Wasser.',
          'Bebo agua fría todos los días.',
          'Bebo água fria todos os dias.',
          'Bevo acqua fredda ogni giorno.'
        ),
        line(
          'Does Sam drink tea when it is hot?',
          'Сэм пьёт чай, когда жарко?',
          'Sam boit-il du thé quand il fait chaud ?',
          'Trinkt Sam Tee, wenn es heiß ist?',
          '¿Sam bebe té cuando hace calor?',
          'O Sam bebe chá quando está calor?',
          'Sam beve il tè quando fa caldo?'
        ),
        line(
          'No, he [drinks] cold water, too!',
          'Нет, он тоже пьёт холодную воду!',
          'Non, il boit de l’eau fraîche aussi !',
          'Nein, er trinkt auch kaltes Wasser!',
          '¡No, él también bebe agua fría!',
          'Não, ele também bebe água fria!',
          'No, beve acqua fredda anche lui!'
        ),
      ],
    },
    {
      title: 'Eating together',
      distractors: ['cook', 'doesn’t'],
      turns: [
        line(
          'Do you [eat] at home every day?',
          'Вы едите дома каждый день?',
          'Mangez-vous à la maison tous les jours ?',
          'Esst ihr jeden Tag zu Hause?',
          '¿Coméis en casa todos los días?',
          'Comem em casa todos os dias?',
          'Mangiate a casa ogni giorno?'
        ),
        line(
          'Yes, we cook and eat in our house.',
          'Да, мы готовим и едим у себя дома.',
          'Oui, nous cuisinons et mangeons chez nous.',
          'Ja, wir kochen und essen in unserem Haus.',
          'Sí, cocinamos y comemos en nuestra casa.',
          'Sim, cozinhamos e comemos em nossa casa.',
          'Sì, cuciniamo e mangiamo a casa nostra.'
        ),
        line(
          'Do Tom and Mia live in our city?',
          'Том и Мия живут в нашем городе?',
          'Tom et Mia habitent-ils dans notre ville ?',
          'Wohnen Tom und Mia in unserer Stadt?',
          '¿Tom y Mia viven en nuestra ciudad?',
          'O Tom e a Mia vivem na nossa cidade?',
          'Tom e Mia abitano nella nostra città?'
        ),
        line(
          'No, they [don’t] live here. They live in Italy.',
          'Нет, они здесь не живут. Они живут в Италии.',
          'Non, ils n’habitent pas ici. Ils habitent en Italie.',
          'Nein, sie wohnen nicht hier. Sie wohnen in Italien.',
          'No, no viven aquí. Viven en Italia.',
          'Não, não vivem aqui. Vivem em Itália.',
          'No, non abitano qui. Abitano in Italia.'
        ),
      ],
    },
  ],
  choiceExercise: [
    {
      prompt: 'My sister ___ in Canada.',
      options: ['work', 'works', 'don’t work'],
      answerIndex: 1,
      completed: 'My sister works in Canada.',
      explanation: line(
        'My sister = she, so add -s to the verb: works.',
        'My sister = she, поэтому к глаголу добавляется -s: works.',
        'My sister = she : on ajoute -s au verbe (works).',
        'My sister = she, daher bekommt das Verb ein -s: works.',
        'My sister = she, así que añadimos -s al verbo: works.',
        'My sister = she, por isso acrescentamos -s ao verbo: works.',
        'My sister = she, quindi aggiungiamo -s al verbo: works.'
      ),
    },
    {
      prompt: 'We ___ coffee at night.',
      options: ['doesn’t drink', 'don’t drink', 'not drink'],
      answerIndex: 1,
      completed: 'We don’t drink coffee at night.',
      explanation: line(
        'With we, form the negative with don’t + base verb.',
        'С we отрицание строится через don’t + начальная форма глагола.',
        'Avec we, la négation se forme avec don’t + base verbale.',
        'Bei we bildet man die Verneinung mit don’t + Grundform.',
        'Con we, la negativa se forma con don’t + forma base del verbo.',
        'Com we, a negativa forma-se com don’t + forma base do verbo.',
        'Con we la negativa si forma con don’t + forma base.'
      ),
    },
    {
      prompt: 'Ana ___ French every day.',
      options: ['study', 'studies', 'don’t study'],
      answerIndex: 1,
      completed: 'Ana studies French every day.',
      explanation: line(
        'When a verb ends in consonant + y (study), change -y to -ies with he/she/it.',
        'Если глагол оканчивается на согласную + y (study), с he/she/it буква y меняется на -ies.',
        'Quand un verbe finit par consonne + y (study), le y devient -ies avec he/she/it.',
        'Endet ein Verb auf Konsonant + y (study), wird y bei he/she/it zu -ies.',
        'Si un verbo termina en consonante + y (study), la y cambia a -ies con he/she/it.',
        'Quando um verbo termina em consoante + y (study), o y muda para -ies com he/she/it.',
        'Quando un verbo finisce in consonante + y (study), la y diventa -ies con he/she/it.'
      ),
    },
    {
      prompt: 'Sam ___ a car.',
      options: ['doesn’t have', 'doesn’t has', 'don’t have'],
      answerIndex: 0,
      completed: 'Sam doesn’t have a car.',
      explanation: line(
        'Use doesn’t with he/she/it, followed by the base form have.',
        'С he/she/it используйте doesn’t и начальную форму have.',
        'Utilisez doesn’t avec he/she/it, suivi de la base verbale have.',
        'Nutze doesn’t bei he/she/it und danach die Grundform have.',
        'Usa doesn’t con he/she/it, seguido de la forma base have.',
        'Use doesn’t com he/she/it, seguido da forma base have.',
        'Usa doesn’t con he/she/it, seguito dalla forma base have.'
      ),
    },
    {
      prompt: 'Our cat ___ the red ball every morning.',
      options: ['watch', 'watches', 'don’t watch'],
      answerIndex: 1,
      completed: 'Our cat watches the red ball every morning.',
      explanation: line(
        'Verbs ending in -ch add -es with he/she/it: watches.',
        'К глаголам на -ch с he/she/it добавляется -es: watches.',
        'Les verbes en -ch prennent -es avec he/she/it : watches.',
        'Verben auf -ch erhalten bei he/she/it die Endung -es: watches.',
        'Los verbos terminados en -ch añaden -es con he/she/it: watches.',
        'Os verbos terminados em -ch recebem -es com he/she/it: watches.',
        'I verbi in -ch aggiungono -es con he/she/it: watches.'
      ),
    },
    {
      prompt: 'He ___ hot tea every morning.',
      options: ['drink', 'drinks', 'don’t drink'],
      answerIndex: 1,
      completed: 'He drinks hot tea every morning.',
      explanation: line(
        'With he, add -s to the verb: drinks.',
        'С he к глаголу добавляется -s: drinks.',
        'Avec he, ajoutez -s au verbe : drinks.',
        'Bei he hängst du -s an das Verb: drinks.',
        'Con he, añade -s al verbo: drinks.',
        'Com he, acrescente -s ao verbo: drinks.',
        'Con he aggiungi -s al verbo: drinks.'
      ),
    },
  ],
  sentenceExercise: [
    {
      translation: line(
        'Say her job is in France (she / work / in France).',
        'Она работает во Франции.',
        'Elle travaille en France.',
        'Sie arbeitet in Frankreich.',
        'Ella trabaja en Francia.',
        'Ela trabalha em França.',
        'Lei lavora in Francia.'
      ),
      tokens: ['She', 'works', 'in', 'France.'],
      sentence: 'She works in France.',
      explanation: line(
        'Subject + verb-s + place: “She works in France.”',
        'Подлежащее + глагол с -s + место: «She works in France.»',
        'Sujet + verbe en -s + lieu : « She works in France. »',
        'Subjekt + Verb mit -s + Ort: „She works in France.“',
        'Sujeto + verbo con -s + lugar: «She works in France.»',
        'Sujeito + verbo com -s + lugar: «She works in France.»',
        'Soggetto + verbo con -s + luogo: «She works in France.»'
      ),
    },
    {
      translation: line(
        'Say coffee at night is not your habit (I / drink / coffee / at night — negative).',
        'Я не пью кофе на ночь.',
        'Je ne bois pas de café le soir.',
        'Ich trinke abends keinen Kaffee.',
        'No tomo café por la noche.',
        'Não bebo café à noite.',
        'Non bevo caffè la sera.'
      ),
      tokens: ['I', 'don’t', 'drink', 'coffee', 'at', 'night.'],
      sentence: 'I don’t drink coffee at night.',
      explanation: line(
        'Put don’t right before the base verb: “I don’t drink coffee at night.”',
        'Ставьте don’t сразу перед основным глаголом: «I don’t drink coffee at night.»',
        'Placez don’t juste avant la base verbale : « I don’t drink coffee at night. »',
        'Setze don’t direkt vor das Hauptverb: „I don’t drink coffee at night.“',
        'Coloca don’t justo antes de la forma base: «I don’t drink coffee at night.»',
        'Coloque don’t logo antes da forma base: «I don’t drink coffee at night.»',
        'Metti don’t subito prima della forma base: «I don’t drink coffee at night.»'
      ),
    },
    {
      translation: line(
        'Say he dislikes cold tea (he / like / cold tea — negative).',
        'Он не любит холодный чай.',
        'Il n’aime pas le thé froid.',
        'Er mag keinen kalten Tee.',
        'A él no le gusta el té frío.',
        'Ele não gosta de chá frio.',
        'A lui non piace il tè freddo.'
      ),
      tokens: ['He', 'doesn’t', 'like', 'cold', 'tea.'],
      sentence: 'He doesn’t like cold tea.',
      explanation: line(
        'Use doesn’t + base verb (like, no -s) with he.',
        'С he используйте doesn’t + начальную форму (like, без -s).',
        'Avec he, utilisez doesn’t + base verbale (like, sans -s).',
        'Bei he steht doesn’t + Grundform (like, ohne -s).',
        'Con he se usa doesn’t + forma base (like, sin -s).',
        'Com he usa-se doesn’t + forma base (like, sem -s).',
        'Con he si usa doesn’t + forma base (like, senza -s).'
      ),
    },
    {
      translation: line(
        'Say their home is in a big city (they / live / in a big city).',
        'Они живут в большом городе.',
        'Ils habitent dans une grande ville.',
        'Sie wohnen in einer großen Stadt.',
        'Viven en una ciudad grande.',
        'Eles vivem numa cidade grande.',
        'Abitano in una grande città.'
      ),
      tokens: ['They', 'live', 'in', 'a', 'big', 'city.'],
      sentence: 'They live in a big city.',
      explanation: line(
        'They takes the base verb live without -s.',
        'После they глагол live стоит без -s.',
        'Avec they, le verbe live reste sans -s.',
        'Nach they steht live ohne -s.',
        'Con they, el verbo live va sin -s.',
        'Com they, o verbo live fica sem -s.',
        'Con they il verbo live resta senza -s.'
      ),
    },
    {
      translation: line(
        'Say Ana practises French daily (Ana / study / French / every day).',
        'Ана учит французский каждый день.',
        'Ana étudie le français tous les jours.',
        'Ana lernt jeden Tag Französisch.',
        'Ana estudia francés todos los días.',
        'A Ana estuda francês todos os dias.',
        'Ana studia francese ogni giorno.'
      ),
      tokens: ['Ana', 'studies', 'French', 'every', 'day.'],
      sentence: 'Ana studies French every day.',
      explanation: line(
        'Study ends in consonant + y, so Ana (she) takes studies.',
        'Study оканчивается на согласную + y, поэтому с Ana (she) пишем studies.',
        'Study finit par consonne + y, donc on écrit studies avec Ana (she).',
        'Study endet auf Konsonant + y, deshalb heißt es bei Ana (she) studies.',
        'Study termina en consonante + y, así que con Ana (she) es studies.',
        'Study termina em consoante + y, por isso com Ana (she) fica studies.',
        'Study finisce in consonante + y, quindi con Ana (she) diventa studies.'
      ),
    },
    {
      translation: line(
        'Say Sam prepares food at home (Sam / cook / at home).',
        'Сэм готовит дома.',
        'Sam cuisine à la maison.',
        'Sam kocht zu Hause.',
        'Sam cocina en casa.',
        'O Sam cozinha em casa.',
        'Sam cucina a casa.'
      ),
      tokens: ['Sam', 'cooks', 'at', 'home.'],
      sentence: 'Sam cooks at home.',
      explanation: line(
        'Sam = he, so add -s to cook: “Sam cooks at home.”',
        'Sam = he, поэтому к cook добавляем -s: «Sam cooks at home.»',
        'Sam = he : on ajoute -s à cook (« Sam cooks at home. »).',
        'Sam = he, daher bekommt cook ein -s: „Sam cooks at home.“',
        'Sam = he, así que añadimos -s a cook: «Sam cooks at home.»',
        'Sam = he, por isso acrescentamos -s a cook: «Sam cooks at home.»',
        'Sam = he, quindi aggiungiamo -s a cook: «Sam cooks at home.»'
      ),
    },
  ],
  spotFixExercise: [
    {
      mistake: 'She work at home.',
      options: ['She works at home.', 'She don’t works at home.', 'She is work at home.'],
      answerIndex: 0,
      explanation: line(
        'In the Present Simple, she takes verb + -s: “She works at home.”',
        'В Present Simple с she нужен глагол с -s: «She works at home.»',
        'Au Present Simple, she demande le verbe avec -s : « She works at home. »',
        'Im Present Simple braucht she das Verb mit -s: „She works at home.“',
        'En Present Simple, she lleva el verbo con -s: «She works at home.»',
        'No Present Simple, she pede o verbo com -s: «She works at home.»',
        'Al Present Simple, she vuole il verbo con -s: «She works at home.»'
      ),
    },
    {
      mistake: 'He doesn’t likes hot tea.',
      options: ['He don’t like hot tea.', 'He doesn’t like hot tea.', 'He not likes hot tea.'],
      answerIndex: 1,
      explanation: line(
        'After doesn’t, always drop the -s on the main verb: doesn’t like.',
        'После doesn’t окончание -s у основного глагола убирается: doesn’t like.',
        'Après doesn’t, on retire toujours le -s du verbe principal : doesn’t like.',
        'Nach doesn’t fällt das -s beim Hauptverb weg: doesn’t like.',
        'Después de doesn’t, quita la -s del verbo principal: doesn’t like.',
        'Depois de doesn’t, retira-se o -s do verbo principal: doesn’t like.',
        'Dopo doesn’t si toglie la -s dal verbo principale: doesn’t like.'
      ),
    },
    {
      mistake: 'My sister don’t drink coffee.',
      options: [
        'My sister doesn’t drinks coffee.',
        'My sister not drink coffee.',
        'My sister doesn’t drink coffee.',
      ],
      answerIndex: 2,
      explanation: line(
        'My sister = she, so use doesn’t + base verb: doesn’t drink.',
        'My sister = she, поэтому нужно doesn’t + начальная форма: doesn’t drink.',
        'My sister = she : il faut donc doesn’t + base verbale (doesn’t drink).',
        'My sister = she, also nutzt man doesn’t + Grundform: doesn’t drink.',
        'My sister = she, así que se usa doesn’t + forma base: doesn’t drink.',
        'My sister = she, logo usa-se doesn’t + forma base: doesn’t drink.',
        'My sister = she, quindi si usa doesn’t + forma base: doesn’t drink.'
      ),
    },
    {
      mistake: 'Ana study French at home.',
      options: [
        'Ana doesn’t studies French at home.',
        'Ana studies French at home.',
        'Ana don’t study French at home.',
      ],
      answerIndex: 1,
      explanation: line(
        'Consonant + y changes to -ies with he/she/it: studies.',
        'Согласная + y с he/she/it меняется на -ies: studies.',
        'Consonne + y devient -ies avec he/she/it : studies.',
        'Konsonant + y wird bei he/she/it zu -ies: studies.',
        'Consonante + y cambia a -ies con he/she/it: studies.',
        'Consoante + y muda para -ies com he/she/it: studies.',
        'Consonante + y diventa -ies con he/she/it: studies.'
      ),
    },
    {
      mistake: 'We lives in Spain.',
      options: ['We live in Spain.', 'We doesn’t live in Spain.', 'We does live in Spain.'],
      answerIndex: 0,
      explanation: line(
        'Never add -s with I, you, we or they: “We live in Spain.”',
        'С I, you, we и they окончание -s не добавляется: «We live in Spain.»',
        'On n’ajoute jamais -s avec I, you, we ou they : « We live in Spain. »',
        'Bei I, you, we und they wird kein -s angehängt: „We live in Spain.“',
        'Nunca añadas -s con I, you, we o they: «We live in Spain.»',
        'Nunca acrescente -s com I, you, we ou they: «We live in Spain.»',
        'Non si aggiunge mai -s con I, you, we o they: «We live in Spain.»'
      ),
    },
    {
      mistake: 'Our cat watch the ball.',
      options: [
        'Our cat don’t watch the ball.',
        'Our cat doesn’t watches the ball.',
        'Our cat watches the ball.',
      ],
      answerIndex: 2,
      explanation: line(
        'Watch ends in -ch, so add -es with it: watches.',
        'Глагол watch оканчивается на -ch, поэтому с it добавляется -es: watches.',
        'Watch finit par -ch, donc on ajoute -es avec it : watches.',
        'Watch endet auf -ch, deshalb steht bei it -es: watches.',
        'Watch termina en -ch, así que añade -es con it: watches.',
        'Watch termina em -ch, por isso recebe -es com it: watches.',
        'Watch finisce in -ch, quindi con it aggiunge -es: watches.'
      ),
    },
  ],
});
