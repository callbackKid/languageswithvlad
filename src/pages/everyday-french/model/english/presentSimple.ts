import { line } from './buildLesson';
import { buildRichLesson } from './buildRichLesson';

export default buildRichLesson({
  id: 'presentSimple',
  intro: line(
    'Use the Present Simple for daily habits, routines and facts. Add -s or -es with he, she and it, and use don’t or doesn’t for negatives.',
    'Используйте Present Simple для привычек, распорядка дня и фактов. С he, she и it добавляйте -s или -es, а для отрицания используйте don’t или doesn’t.',
    'Utilisez le Present Simple pour les habitudes, la routine et les faits. Ajoutez -s ou -es avec he, she et it, et utilisez don’t ou doesn’t à la forme négative.',
    'Verwende das Present Simple für Gewohnheiten, Alltag und Fakten. Hänge bei he, she und it -s oder -es an und bilde Verneinungen mit don’t oder doesn’t.',
    'Usa el Present Simple para hábitos, rutinas y hechos. Añade -s o -es con he, she e it, y usa don’t o doesn’t para negar.',
    'Use o Present Simple para hábitos, rotinas e factos. Acrescente -s ou -es com he, she e it, e use don’t ou doesn’t na negativa.',
    'Usa il Present Simple per abitudini, routine e fatti. Aggiungi -s o -es con he, she e it, e usa don’t o doesn’t per negare.'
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
          sentence: 'I work in an office.',
          translation: line(
            'My workplace is an office.',
            'Я работаю в офисе.',
            'Je travaille dans un bureau.',
            'Ich arbeite in einem Büro.',
            'Trabajo en una oficina.',
            'Eu trabalho num escritório.',
            'Lavoro in un ufficio.'
          ),
        },
        {
          sentence: 'They live near the park.',
          translation: line(
            'Their home is near the park.',
            'Они живут рядом с парком.',
            'Ils habitent près du parc.',
            'Sie wohnen in der Nähe des Parks.',
            'Viven cerca del parque.',
            'Eles vivem perto do parque.',
            'Abitano vicino al parco.'
          ),
        },
        {
          sentence: 'We drink coffee every morning.',
          translation: line(
            'Coffee is part of our morning routine.',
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
        'Add -s to most verbs. Add -es after -ch, -sh, -s, -x, -o (watches, goes). Change consonant + y to -ies (studies). Have becomes has.',
        'К большинству глаголов добавляйте -s. После -ch, -sh, -s, -x, -o добавляйте -es (watches, goes). После согласной y меняется на -ies (studies). У have особая форма — has.',
        'Ajoutez -s à la plupart des verbes, -es après -ch, -sh, -s, -x, -o (watches, goes), et remplacez le -y par -ies après une consonne (studies). Have devient has.',
        'Hänge meistens -s an; nach -ch, -sh, -s, -x, -o kommt -es (watches, goes), und bei Konsonant + y wird -y zu -ies (studies). Have wird zu has.',
        'Añade -s a la mayoría de los verbos, -es tras -ch, -sh, -s, -x, -o (watches, goes) y cambia la -y final por -ies tras consonante (studies). Have cambia a has.',
        'Acrescente -s à maioria dos verbos, -es após -ch, -sh, -s, -x, -o (watches, goes), e troque o -y final por -ies após consoante (studies). Have passa a has.',
        'Aggiungi -s alla maggior parte dei verbi, -es dopo -ch, -sh, -s, -x, -o (watches, goes), e trasforma la -y finale in -ies dopo consonante (studies). Have diventa has.'
      ),
      examples: [
        {
          sentence: 'She works at a hospital.',
          translation: line(
            'Her workplace is a hospital.',
            'Она работает в больнице.',
            'Elle travaille dans un hôpital.',
            'Sie arbeitet in einem Krankenhaus.',
            'Ella trabaja en un hospital.',
            'Ela trabalha num hospital.',
            'Lei lavora in un ospedale.'
          ),
        },
        {
          sentence: 'He watches the news at eight.',
          translation: line(
            'He turns on the news every evening at eight.',
            'Он смотрит новости в восемь.',
            'Il regarde les informations à huit heures.',
            'Er schaut um acht die Nachrichten.',
            'Él ve las noticias a las ocho.',
            'Ele vê as notícias às oito.',
            'Lui guarda il telegiornale alle otto.'
          ),
        },
        {
          sentence: 'Anna studies English after work.',
          translation: line(
            'Anna practises English when work finishes.',
            'Анна учит английский после работы.',
            'Anna étudie l’anglais après le travail.',
            'Anna lernt nach der Arbeit Englisch.',
            'Anna estudia inglés después del trabajo.',
            'A Anna estuda inglês depois do trabalho.',
            'Anna studia inglese dopo il lavoro.'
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
        'Utilisez don’t avec I, you, we, they et doesn’t avec he, she, it. Après doesn’t, le verbe revient à la base verbale (sans -s).',
        'Nutze don’t bei I, you, we, they und doesn’t bei he, she, it. Nach doesn’t steht das Verb wieder in der Grundform (ohne -s).',
        'Usa don’t con I, you, we, they y doesn’t con he, she, it. Después de doesn’t, el verbo principal vuelve a su forma base (sin -s).',
        'Use don’t com I, you, we, they e doesn’t com he, she, it. Depois de doesn’t, o verbo principal volta à forma base (sem -s).',
        'Usa don’t con I, you, we, they e doesn’t con he, she, it. Dopo doesn’t il verbo torna alla forma base (senza -s).'
      ),
      examples: [
        {
          sentence: 'I don’t eat meat.',
          translation: line(
            'Meat is not in my diet.',
            'Я не ем мясо.',
            'Je ne mange pas de viande.',
            'Ich esse kein Fleisch.',
            'No como carne.',
            'Eu não como carne.',
            'Non mangio carne.'
          ),
        },
        {
          sentence: 'He doesn’t drive to work.',
          translation: line(
            'He takes another way to work, not a car.',
            'Он не ездит на работу на машине.',
            'Il ne va pas au travail en voiture.',
            'Er fährt nicht mit dem Auto zur Arbeit.',
            'Él no va al trabajo en coche.',
            'Ele não vai de carro para o trabalho.',
            'Lui non va al lavoro in auto.'
          ),
        },
        {
          sentence: 'My sister doesn’t like loud music.',
          translation: line(
            'Loud music bothers my sister.',
            'Моя сестра не любит громкую музыку.',
            'Ma sœur n’aime pas la musique forte.',
            'Meine Schwester mag keine laute Musik.',
            'A mi hermana no le gusta la música alta.',
            'A minha irmã não gosta de música alta.',
            'A mia sorella non piace la musica alta.'
          ),
        },
      ],
    },
  ],
  contrasts: [
    {
      first: 'She works in London.',
      second: 'She work in London.',
      wrong: 'second',
      note: line(
        'Always add -s to the verb with he, she or it in positive statements.',
        'В утвердительных предложениях с he, she и it всегда добавляйте -s.',
        'Ajoutez toujours -s au verbe avec he, she ou it à la forme affirmative.',
        'Hänge bei he, she oder it im positiven Satz immer ein -s an das Verb.',
        'Añade siempre -s al verbo con he, she o it en oraciones afirmativas.',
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
      first: 'Tom doesn’t live here.',
      second: 'Tom don’t live here.',
      wrong: 'second',
      note: line(
        'Tom = he, so use doesn’t (never don’t) for one person or thing.',
        'Tom = he, поэтому с одним человеком или предметом используйте doesn’t, а не don’t.',
        'Tom = he : utilisez donc doesn’t (et non don’t) pour une seule personne ou chose.',
        'Tom = he, deshalb brauchst du doesn’t statt don’t bei einer einzelnen Person oder Sache.',
        'Tom = he, así que usa doesn’t (nunca don’t) para una sola persona o cosa.',
        'Tom = he, por isso use doesn’t (nunca don’t) para uma só pessoa ou coisa.',
        'Tom = he, quindi usa doesn’t (non don’t) per una sola persona o cosa.'
      ),
    },
  ],
  words: [
    {
      word: 'work',
      example: 'My brother works in a bank.',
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
      example: 'We live in a small flat.',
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
      example: 'She studies Spanish at university.',
      meaning: line(
        'learn a subject',
        'учиться, изучать',
        'étudier',
        'lernen, studieren',
        'estudiar',
        'estudar',
        'studiare'
      ),
    },
    {
      word: 'speak',
      example: 'Leo speaks two languages.',
      meaning: line(
        'talk in a language',
        'говорить (на языке)',
        'parler (une langue)',
        'sprechen',
        'hablar',
        'falar',
        'parlare'
      ),
    },
    {
      word: 'drive',
      example: 'He drives to the station.',
      meaning: line(
        'operate a car',
        'водить машину',
        'conduire',
        'Auto fahren',
        'conducir',
        'conduzir',
        'guidare'
      ),
    },
    {
      word: 'watch',
      example: 'She watches films on Friday.',
      meaning: line(
        'look at a screen or show',
        'смотреть (фильм, ТВ)',
        'regarder (un film, la télé)',
        'anschauen',
        'ver (una película)',
        'ver (filmes, TV)',
        'guardare'
      ),
    },
    {
      word: 'cook',
      example: 'My dad cooks dinner for us.',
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
      word: 'teach',
      example: 'Claire teaches music at school.',
      meaning: line(
        'help students learn',
        'преподавать',
        'enseigner',
        'unterrichten',
        'enseñar',
        'ensinar',
        'insegnare'
      ),
    },
    {
      word: 'drink',
      example: 'I don’t drink coffee at night.',
      meaning: line('take in a liquid', 'пить', 'boire', 'trinken', 'beber', 'beber', 'bere'),
    },
    {
      word: 'read',
      example: 'He reads the paper on the train.',
      meaning: line('look at written words', 'читать', 'lire', 'lesen', 'leer', 'ler', 'leggere'),
    },
  ],
  phrases: [
    {
      title: 'Habits and facts',
      phrases: [
        'I live near the centre.',
        'She works from home on Fridays.',
        'The shop opens at nine.',
        'He goes to work by bus.',
      ],
    },
    {
      title: 'Saying what you don’t do',
      phrases: [
        'I don’t drink milk.',
        'We don’t have a car.',
        'She doesn’t eat sugar.',
        'It doesn’t rain much here.',
      ],
    },
  ],
  dialogues: [
    {
      title: 'A new colleague',
      distractors: ['work', 'doesn’t'],
      turns: [
        line(
          'Hi! This is Marta. She [works] in our Madrid office.',
          'Привет! Это Марта. Она работает в нашем офисе в Мадриде.',
          'Salut ! Voici Marta. Elle travaille dans notre bureau de Madrid.',
          'Hallo! Das ist Marta. Sie arbeitet in unserem Büro in Madrid.',
          '¡Hola! Esta es Marta. Trabaja en nuestra oficina de Madrid.',
          'Olá! Esta é a Marta. Ela trabalha no nosso escritório de Madrid.',
          'Ciao! Questa è Marta. Lavora nel nostro ufficio di Madrid.'
        ),
        line(
          'Nice to meet you, Marta. Do you live in Madrid?',
          'Приятно познакомиться, Марта. Вы живёте в Мадриде?',
          'Ravie de vous rencontrer, Marta. Vous habitez à Madrid ?',
          'Schön, dich kennenzulernen, Marta. Wohnst du in Madrid?',
          'Encantado, Marta. ¿Vives en Madrid?',
          'Muito prazer, Marta. Vive em Madrid?',
          'Piacere, Marta. Abiti a Madrid?'
        ),
        line(
          'Yes, I [live] near the station, so I walk to work.',
          'Да, я живу рядом со станцией, поэтому хожу на работу пешком.',
          'Oui, j’habite près de la gare, donc je vais au travail à pied.',
          'Ja, ich wohne nahe am Bahnhof, also gehe ich zu Fuß zur Arbeit.',
          'Sí, vivo cerca de la estación, así que voy andando al trabajo.',
          'Sim, vivo perto da estação, por isso vou a pé para o trabalho.',
          'Sì, abito vicino alla stazione, quindi vado al lavoro a piedi.'
        ),
        line(
          'That’s lucky! My brother drives for an hour every day.',
          'Повезло! Мой брат каждый день по часу за рулём.',
          'Quelle chance ! Mon frère conduit une heure par jour.',
          'Du hast es gut! Mein Bruder fährt jeden Tag eine Stunde Auto.',
          '¡Qué suerte! Mi hermano conduce una hora cada día.',
          'Que sorte! O meu irmão conduz uma hora todos os dias.',
          'Che fortuna! Mio fratello guida per un’ora ogni giorno.'
        ),
      ],
    },
    {
      title: 'Coffee or tea?',
      distractors: ['likes', 'don’t'],
      turns: [
        line(
          'Would you like a coffee, Sam?',
          'Хочешь кофе, Сэм?',
          'Tu veux un café, Sam ?',
          'Möchtest du einen Kaffee, Sam?',
          '¿Quieres un café, Sam?',
          'Queres um café, Sam?',
          'Vuoi un caffè, Sam?'
        ),
        line(
          'No, thanks. I [don’t] drink coffee after lunch.',
          'Нет, спасибо. Я не пью кофе после обеда.',
          'Non, merci. Je ne bois pas de café après le déjeuner.',
          'Nein, danke. Ich trinke nach dem Mittagessen keinen Kaffee.',
          'No, gracias. No tomo café después de comer.',
          'Não, obrigado. Não bebo café depois do almoço.',
          'No, grazie. Non bevo caffè dopo pranzo.'
        ),
        line(
          'What about Emma? She [doesn’t] like tea, right?',
          'А Эмма? Она не любит чай, верно?',
          'Et Emma ? Elle n’aime pas le thé, c’est ça ?',
          'Und Emma? Sie mag keinen Tee, oder?',
          '¿Y Emma? A ella no le gusta el té, ¿verdad?',
          'E a Emma? Ela não gosta de chá, certo?',
          'E Emma? A lei non piace il tè, vero?'
        ),
        line(
          'Right. She drinks green tea in the evening, though.',
          'Верно. Правда, вечером она пьёт зелёный чай.',
          'C’est ça. Mais le soir, elle boit du thé vert.',
          'Genau. Aber abends trinkt sie grünen Tee.',
          'Exacto. Pero por la noche toma té verde.',
          'Certo. Mas à noite bebe chá verde.',
          'Esatto. Però la sera beve tè verde.'
        ),
      ],
    },
    {
      title: 'Evening habits',
      distractors: ['study', 'watch'],
      turns: [
        line(
          'What does your flatmate do in the evening?',
          'Что твой сосед по квартире делает вечером?',
          'Que fait ton colocataire le soir ?',
          'Was macht dein Mitbewohner abends?',
          '¿Qué hace tu compañero de piso por la tarde?',
          'O que faz o teu colega de casa à noite?',
          'Cosa fa il tuo coinquilino la sera?'
        ),
        line(
          'He [cooks] dinner and then he [watches] a series.',
          'Он готовит ужин, а потом смотрит сериал.',
          'Il prépare le dîner, puis il regarde une série.',
          'Er kocht das Abendessen und schaut dann eine Serie.',
          'Cocina la cena y luego ve una serie.',
          'Ele faz o jantar e depois vê uma série.',
          'Cucina la cena e poi guarda una serie.'
        ),
        line(
          'Does he study English too?',
          'Он тоже учит английский?',
          'Il étudie l’anglais aussi ?',
          'Lernt er auch Englisch?',
          '¿Él también estudia inglés?',
          'Ele também estuda inglês?',
          'Studia anche inglese?'
        ),
        line(
          'Yes, he studies for twenty minutes before bed.',
          'Да, он занимается по двадцать минут перед сном.',
          'Oui, il révise vingt minutes avant de dormir.',
          'Ja, er lernt zwanzig Minuten vor dem Schlafengehen.',
          'Sí, estudia veinte minutos antes de dormir.',
          'Sim, estuda vinte minutos antes de dormir.',
          'Sì, studia per venti minuti prima di dormire.'
        ),
      ],
    },
    {
      title: 'At the bookshop',
      distractors: ['open', 'speaks'],
      turns: [
        line(
          'Excuse me, what time does the bookshop close?',
          'Извините, во сколько закрывается книжный магазин?',
          'Excusez-moi, à quelle heure ferme la librairie ?',
          'Entschuldigung, wann schließt die Buchhandlung?',
          'Disculpe, ¿a qué hora cierra la librería?',
          'Desculpe, a que horas fecha a livraria?',
          'Scusi, a che ora chiude la libreria?'
        ),
        line(
          'It [closes] at seven from Monday to Friday.',
          'Он закрывается в семь с понедельника по пятницу.',
          'Elle ferme à sept heures du lundi au vendredi.',
          'Sie schließt montags bis freitags um sieben.',
          'Cierra a las siete de lunes a viernes.',
          'Fecha às sete de segunda a sexta.',
          'Chiude alle sette dal lunedì al venerdì.'
        ),
        line(
          'And on Sunday?',
          'А в воскресенье?',
          'Et le dimanche ?',
          'Und am Sonntag?',
          '¿Y el domingo?',
          'E ao domingo?',
          'E la domenica?'
        ),
        line(
          'It [doesn’t] open on Sundays.',
          'По воскресеньям он не открывается.',
          'Elle n’ouvre pas le dimanche.',
          'Sonntags öffnet sie nicht.',
          'Los domingos no abre.',
          'Aos domingos não abre.',
          'La domenica non apre.'
        ),
      ],
    },
  ],
  choiceExercise: [
    {
      prompt: 'My sister ___ in a hospital.',
      options: ['work', 'works', 'working'],
      answerIndex: 1,
      completed: 'My sister works in a hospital.',
      explanation: line(
        'My sister = she, so add -s to the verb: works.',
        'My sister = she, поэтому к глаголу добавляем -s: works.',
        'My sister = she : on ajoute -s au verbe (works).',
        'My sister = she, daher bekommt das Verb ein -s: works.',
        'My sister = she, así que añadimos -s al verbo: works.',
        'My sister = she, por isso acrescentamos -s ao verbo: works.',
        'My sister = she, quindi aggiungiamo -s al verbo: works.'
      ),
    },
    {
      prompt: 'We ___ coffee in the evening.',
      options: ['doesn’t drink', 'don’t drink', 'not drink'],
      answerIndex: 1,
      completed: 'We don’t drink coffee in the evening.',
      explanation: line(
        'With we, form the negative with don’t + base verb.',
        'С местоимением we отрицание строится через don’t + начальная форма глагола.',
        'Avec we, la négation se forme avec don’t + base verbale.',
        'Bei we bildet man die Verneinung mit don’t + Grundform.',
        'Con we, la negativa se forma con don’t + forma base del verbo.',
        'Com we, a negativa forma-se com don’t + verbo na forma base.',
        'Con we la forma negativa si costruisce con don’t + forma base.'
      ),
    },
    {
      prompt: 'Leo ___ French and Spanish.',
      options: ['speak', 'speaks', 'speaking'],
      answerIndex: 1,
      completed: 'Leo speaks French and Spanish.',
      explanation: line(
        'Leo = he, so the verb takes -s: speaks.',
        'Leo = he, поэтому глагол получает -s: speaks.',
        'Leo = he : le verbe prend donc -s (speaks).',
        'Leo = he, also bekommt das Verb ein -s: speaks.',
        'Leo = he, así que el verbo lleva -s: speaks.',
        'Leo = he, por isso o verbo leva -s: speaks.',
        'Leo = he, quindi il verbo prende la -s: speaks.'
      ),
    },
    {
      prompt: 'She ___ English every evening.',
      options: ['studys', 'studies', 'study'],
      answerIndex: 1,
      completed: 'She studies English every evening.',
      explanation: line(
        'When a verb ends in consonant + y (study), change -y to -ies with he/she/it.',
        'Если глагол оканчивается на согласную + y (study), с he/she/it -y меняется на -ies.',
        'Quand un verbe finit par consonne + y (study), le -y devient -ies avec he/she/it.',
        'Endet ein Verb auf Konsonant + y (study), wird -y bei he/she/it zu -ies.',
        'Si un verbo termina en consonante + y (study), la -y cambia a -ies con he/she/it.',
        'Quando um verbo termina em consoante + y (study), o -y muda para -ies com he/she/it.',
        'Quando un verbo finisce in consonante + y (study), la -y diventa -ies con he/she/it.'
      ),
    },
    {
      prompt: 'Tom ___ a car, so he takes the bus.',
      options: ['doesn’t have', 'doesn’t has', 'don’t have'],
      answerIndex: 0,
      completed: 'Tom doesn’t have a car, so he takes the bus.',
      explanation: line(
        'Use doesn’t with he/she/it, followed by the base form have.',
        'С he/she/it используйте doesn’t, а затем начальную форму have.',
        'Utilisez doesn’t avec he/she/it, suivi de la base verbale have.',
        'Nutze doesn’t bei he/she/it und danach die Grundform have.',
        'Usa doesn’t con he/she/it, seguido de la forma base have.',
        'Use doesn’t com he/she/it, seguido da forma base have.',
        'Usa doesn’t con he/she/it, seguito dalla forma base have.'
      ),
    },
    {
      prompt: 'My father ___ football on Sunday afternoons.',
      options: ['watch', 'watchs', 'watches'],
      answerIndex: 2,
      completed: 'My father watches football on Sunday afternoons.',
      explanation: line(
        'Verbs ending in -ch add -es with he/she/it: watches.',
        'К глаголам на -ch с he/she/it добавляется -es: watches.',
        'Les verbes terminés par -ch prennent -es avec he/she/it : watches.',
        'Verben auf -ch erhalten bei he/she/it die Endung -es: watches.',
        'Los verbos terminados en -ch añaden -es con he/she/it: watches.',
        'Os verbos terminados em -ch recebem -es com he/she/it: watches.',
        'I verbi che terminano in -ch aggiungono -es con he/she/it: watches.'
      ),
    },
  ],
  sentenceExercise: [
    {
      translation: line(
        'Say where her workplace is (she / work / in a bank).',
        'Она работает в банке.',
        'Elle travaille dans une banque.',
        'Sie arbeitet in einer Bank.',
        'Ella trabaja en un banco.',
        'Ela trabalha num banco.',
        'Lei lavora in una banca.'
      ),
      tokens: ['She', 'works', 'in', 'a', 'bank.'],
      sentence: 'She works in a bank.',
      explanation: line(
        'Subject + verb-s + place: She works in a bank.',
        'Подлежащее + глагол с -s + место: She works in a bank.',
        'Sujet + verbe en -s + lieu : She works in a bank.',
        'Subjekt + Verb mit -s + Ort: She works in a bank.',
        'Sujeto + verbo con -s + lugar: She works in a bank.',
        'Sujeito + verbo com -s + lugar: She works in a bank.',
        'Soggetto + verbo con -s + luogo: She works in a bank.'
      ),
    },
    {
      translation: line(
        'Say that meat is not in your diet (I / eat / meat — negative).',
        'Я не ем мясо.',
        'Je ne mange pas de viande.',
        'Ich esse kein Fleisch.',
        'No como carne.',
        'Eu não como carne.',
        'Non mangio carne.'
      ),
      tokens: ['I', 'don’t', 'eat', 'meat.'],
      sentence: 'I don’t eat meat.',
      explanation: line(
        'Put don’t right before the base verb: I don’t eat meat.',
        'Ставьте don’t сразу перед основным глаголом: I don’t eat meat.',
        'Placez don’t juste avant la base verbale : I don’t eat meat.',
        'Setze don’t direkt vor das Verb: I don’t eat meat.',
        'Coloca don’t justo antes de la forma base del verbo: I don’t eat meat.',
        'Coloque don’t logo antes da forma base do verbo: I don’t eat meat.',
        'Metti don’t subito prima della forma base del verbo: I don’t eat meat.'
      ),
    },
    {
      translation: line(
        'Say that he does not drive to his job.',
        'Он не ездит на работу на машине.',
        'Il ne va pas au travail en voiture.',
        'Er fährt nicht mit dem Auto zur Arbeit.',
        'Él no conduce hasta el trabajo.',
        'Ele não conduz até ao trabalho.',
        'Lui non guida per andare al lavoro.'
      ),
      tokens: ['He', 'doesn’t', 'drive', 'to', 'work.'],
      sentence: 'He doesn’t drive to work.',
      explanation: line(
        'Use doesn’t + base verb (drive, no -s) with he.',
        'С he используйте doesn’t + начальную форму (drive, без -s).',
        'Avec he, utilisez doesn’t + base verbale (drive, sans -s).',
        'Bei he steht doesn’t + Grundform (drive, ohne -s).',
        'Con he se usa doesn’t + forma base (drive, sin -s).',
        'Com he usa-se doesn’t + forma base (drive, sem -s).',
        'Con he si usa doesn’t + forma base (drive, senza -s).'
      ),
    },
    {
      translation: line(
        'Say that they live close to the station.',
        'Они живут рядом со станцией.',
        'Ils habitent près de la gare.',
        'Sie wohnen in der Nähe des Bahnhofs.',
        'Viven cerca de la estación.',
        'Eles vivem perto da estação.',
        'Abitano vicino alla stazione.'
      ),
      tokens: ['They', 'live', 'near', 'the', 'station.'],
      sentence: 'They live near the station.',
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
        'Say that Claire teaches music at a school.',
        'Клэр преподаёт музыку в школе.',
        'Claire enseigne la musique à l’école.',
        'Claire unterrichtet Musik in der Schule.',
        'Claire enseña música en la escuela.',
        'A Claire ensina música na escola.',
        'Claire insegna musica a scuola.'
      ),
      tokens: ['Claire', 'teaches', 'music', 'at', 'school.'],
      sentence: 'Claire teaches music at school.',
      explanation: line(
        'Teach ends in -ch, so add -es for Claire (she): teaches.',
        'Глагол teach оканчивается на -ch, поэтому с Claire (she) пишем teaches.',
        'Teach se termine par -ch, donc on écrit teaches avec Claire (she).',
        'Teach endet auf -ch, deshalb heißt es bei Claire (she) teaches.',
        'Teach termina en -ch, así que con Claire (she) es teaches.',
        'Teach termina em -ch, por isso com Claire (she) fica teaches.',
        'Teach termina in -ch, quindi con Claire (she) diventa teaches.'
      ),
    },
    {
      translation: line(
        'Say that the museum stays closed on Mondays (open — negative).',
        'Музей не открывается по понедельникам.',
        'Le musée n’ouvre pas le lundi.',
        'Das Museum öffnet montags nicht.',
        'El museo no abre los lunes.',
        'O museu não abre às segundas.',
        'Il museo non apre il lunedì.'
      ),
      tokens: ['The', 'museum', 'doesn’t', 'open', 'on', 'Mondays.'],
      sentence: 'The museum doesn’t open on Mondays.',
      explanation: line(
        'The museum = it, so use doesn’t open.',
        'The museum = it, поэтому используется doesn’t open.',
        'The museum = it : on emploie donc doesn’t open.',
        'The museum = it, deshalb heißt es doesn’t open.',
        'The museum = it, así que usamos doesn’t open.',
        'The museum = it, por isso usamos doesn’t open.',
        'The museum = it, quindi si usa doesn’t open.'
      ),
    },
  ],
  spotFixExercise: [
    {
      mistake: 'She work in a small café.',
      options: [
        'She works in a small café.',
        'She working in a small café.',
        'She is work in a small café.',
      ],
      answerIndex: 0,
      explanation: line(
        'In the Present Simple, she takes verb + -s: She works.',
        'В Present Simple с she нужен глагол с -s: She works.',
        'Au Present Simple, she demande le verbe avec -s : She works.',
        'Im Present Simple braucht she das Verb mit -s: She works.',
        'En Present Simple, she lleva el verbo con -s: She works.',
        'No Present Simple, she pede o verbo com -s: She works.',
        'Al Present Simple, she vuole il verbo con -s: She works.'
      ),
    },
    {
      mistake: 'He doesn’t likes loud music.',
      options: [
        'He don’t like loud music.',
        'He doesn’t like loud music.',
        'He not likes loud music.',
      ],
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
      mistake: 'My brother don’t drink tea.',
      options: [
        'My brother doesn’t drinks tea.',
        'My brother not drink tea.',
        'My brother doesn’t drink tea.',
      ],
      answerIndex: 2,
      explanation: line(
        'My brother = he, so use doesn’t + base verb: doesn’t drink.',
        'My brother = he, поэтому нужно doesn’t + начальная форма: doesn’t drink.',
        'My brother = he : il faut donc doesn’t + base verbale (doesn’t drink).',
        'My brother = he, also nutzt man doesn’t + Grundform: doesn’t drink.',
        'My brother = he, así que se usa doesn’t + forma base: doesn’t drink.',
        'My brother = he, logo usa-se doesn’t + forma base: doesn’t drink.',
        'My brother = he, quindi si usa doesn’t + forma base: doesn’t drink.'
      ),
    },
    {
      mistake: 'Anna studys English at home.',
      options: [
        'Anna study English at home.',
        'Anna studies English at home.',
        'Anna studyes English at home.',
      ],
      answerIndex: 1,
      explanation: line(
        'Consonant + y changes to -ies in the third person singular: studies.',
        'Согласная + y в третьем лице единственного числа меняется на -ies: studies.',
        'Consonne + y devient -ies à la 3e personne du singulier : studies.',
        'Konsonant + y wird in der 3. Person Singular zu -ies: studies.',
        'Consonante + y cambia a -ies en tercera persona del singular: studies.',
        'Consoante + y muda para -ies na 3.ª pessoa do singular: studies.',
        'Consonante + y diventa -ies alla terza persona singolare: studies.'
      ),
    },
    {
      mistake: 'We lives in the same street.',
      options: [
        'We live in the same street.',
        'We living in the same street.',
        'We does live in the same street.',
      ],
      answerIndex: 0,
      explanation: line(
        'Never add -s with I, you, we or they: We live.',
        'С I, you, we и they окончание -s не добавляется: We live.',
        'On n’ajoute jamais -s avec I, you, we ou they : We live.',
        'Bei I, you, we und they wird kein -s angehängt: We live.',
        'Nunca añadas -s con I, you, we o they: We live.',
        'Nunca acrescente -s com I, you, we ou they: We live.',
        'Non si aggiunge mai -s con I, you, we o they: We live.'
      ),
    },
    {
      mistake: 'Tom go to work by train.',
      options: [
        'Tom gos to work by train.',
        'Tom going to work by train.',
        'Tom goes to work by train.',
      ],
      answerIndex: 2,
      explanation: line(
        'Go adds -es with he, she and it: goes.',
        'Глагол go с he, she и it получает окончание -es: goes.',
        'Le verbe go prend -es avec he, she et it : goes.',
        'Bei he, she und it wird aus go die Form goes.',
        'Con he, she e it, go añade -es: goes.',
        'Com he, she e it, go recebe -es: goes.',
        'Con he, she e it, go aggiunge -es: goes.'
      ),
    },
  ],
});
