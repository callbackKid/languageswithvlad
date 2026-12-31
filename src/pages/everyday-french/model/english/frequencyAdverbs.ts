import { line } from './buildLesson';
import { buildRichLesson } from './buildRichLesson';

// Lesson 12 new vocabulary (21 exact new tokens on top of Lessons 1–11):
// always, usually, often, sometimes, rarely, never, once, twice, week, month, late, early,
// busy, friend, brother, sees, monday, friday, sunday, tv, about.
export default buildRichLesson({
  id: 'frequencyAdverbs',
  intro: line(
    'Say how often things happen with always, usually, often, sometimes, rarely and never — and put them in the right English word order.',
    'Говорите, как часто что-то происходит, с помощью always, usually, often, sometimes, rarely и never — и ставьте их на правильное место в предложении.',
    'Dites à quelle fréquence quelque chose arrive avec always, usually, often, sometimes, rarely et never — à la bonne place dans la phrase.',
    'Sage mit always, usually, often, sometimes, rarely und never, wie oft etwas passiert — an der richtigen Stelle im Satz.',
    'Expresa con qué frecuencia pasa algo usando always, usually, often, sometimes, rarely y never, en el orden correcto.',
    'Diga com que frequência algo acontece com always, usually, often, sometimes, rarely e never — na ordem certa.',
    'Esprimi quanto spesso succede qualcosa con always, usually, often, sometimes, rarely e never, nella posizione giusta.'
  ),
  grammarRules: [
    {
      title: 'Before a main verb',
      pattern: 'Subject + adverb + verb',
      explanation: line(
        'Put always, usually, often, sometimes, rarely and never BEFORE the main verb (I always drink tea, She never watches TV).',
        'Ставьте always, usually, often, sometimes, rarely и never ПЕРЕД основным глаголом (I always drink tea, She never watches TV).',
        'Placez always, usually, often, sometimes, rarely et never AVANT le verbe principal (I always drink tea, She never watches TV).',
        'Setze always, usually, often, sometimes, rarely und never VOR das Hauptverb (I always drink tea, She never watches TV).',
        'Coloca always, usually, often, sometimes, rarely y never ANTES del verbo principal (I always drink tea, She never watches TV).',
        'Coloque always, usually, often, sometimes, rarely e never ANTES do verbo principal (I always drink tea, She never watches TV).',
        'Metti always, usually, often, sometimes, rarely e never PRIMA del verbo principale (I always drink tea, She never watches TV).'
      ),
      examples: [
        {
          sentence: 'I usually wake up early.',
          translation: line(
            'Waking up early is my normal habit.',
            'Я обычно просыпаюсь рано.',
            'D’habitude, je me réveille tôt.',
            'Ich wache normalerweise früh auf.',
            'Normalmente me despierto temprano.',
            'Normalmente acordo cedo.',
            'Di solito mi sveglio presto.'
          ),
        },
        {
          sentence: 'He never drinks coffee at night.',
          translation: line(
            'Zero times — no coffee at night.',
            'Он никогда не пьёт кофе на ночь.',
            'Il ne boit jamais de café le soir.',
            'Er trinkt abends nie Kaffee.',
            'Él nunca toma café por la noche.',
            'Ele nunca bebe café à noite.',
            'Non beve mai caffè la sera.'
          ),
        },
        {
          sentence: 'We often cook dinner on Sunday.',
          translation: line(
            'Many Sundays we cook together.',
            'По воскресеньям мы часто готовим ужин.',
            'Nous préparons souvent le dîner le dimanche.',
            'Wir kochen sonntags oft Abendessen.',
            'A menudo preparamos la cena el domingo.',
            'Fazemos muitas vezes o jantar ao domingo.',
            'La domenica prepariamo spesso la cena.'
          ),
        },
      ],
    },
    {
      title: 'After the verb be (am / is / are)',
      pattern: 'Subject + be + adverb',
      explanation: line(
        'With am, is and are, the frequency adverb comes AFTER be (She is always on time, I am never late).',
        'С глаголом be (am, is, are) наречие частотности ставится ПОСЛЕ него (She is always on time, I am never late).',
        'Avec am, is et are, l’adverbe de fréquence se place APRÈS be (She is always on time, I am never late).',
        'Bei am, is und are steht das Häufigkeitsadverb NACH be (She is always on time, I am never late).',
        'Con am, is y are, el adverbio de frecuencia va DESPUÉS de be (She is always on time, I am never late).',
        'Com am, is e are, o advérbio de frequência fica DEPOIS de be (She is always on time, I am never late).',
        'Con am, is e are, l’avverbio di frequenza va DOPO be (She is always on time, I am never late).'
      ),
      examples: [
        {
          sentence: 'She is always on time.',
          translation: line(
            'She is never late.',
            'Она всегда приходит вовремя.',
            'Elle est toujours à l’heure.',
            'Sie ist immer pünktlich.',
            'Ella siempre llega puntual.',
            'Ela chega sempre a horas.',
            'Lei è sempre in orario.'
          ),
        },
        {
          sentence: 'I am sometimes tired on Monday.',
          translation: line(
            'Now and then Monday feels tiring.',
            'По понедельникам я иногда устаю.',
            'Je suis parfois fatigué le lundi.',
            'Montags bin ich manchmal müde.',
            'A veces estoy cansado el lunes.',
            'Às vezes estou cansado à segunda.',
            'Il lunedì a volte sono stanco.'
          ),
        },
        {
          sentence: 'He is rarely busy on Sunday.',
          translation: line(
            'He usually has free time on Sunday.',
            'По воскресеньям он редко бывает занят.',
            'Il est rarement occupé le dimanche.',
            'Am Sonntag ist er selten beschäftigt.',
            'Rara vez está ocupado el domingo.',
            'Ele raramente está ocupado ao domingo.',
            'La domenica è raramente occupato.'
          ),
        },
      ],
    },
    {
      title: 'Longer expressions go at the end',
      pattern: 'every day · once a week · twice a month',
      explanation: line(
        'Multi-word frequency phrases like every day, once a week and twice a month go at the end of the sentence.',
        'Выражения из нескольких слов (every day, once a week, twice a month) ставятся в конце предложения.',
        'Les expressions de plusieurs mots comme every day, once a week et twice a month se placent à la fin de la phrase.',
        'Mehrteilige Ausdrücke wie every day, once a week und twice a month stehen am Satzende.',
        'Las expresiones de varias palabras como every day, once a week y twice a month van al final de la frase.',
        'Expressões com várias palavras como every day, once a week e twice a month ficam no fim da frase.',
        'Le espressioni di più parole come every day, once a week e twice a month vanno alla fine della frase.'
      ),
      examples: [
        {
          sentence: 'I see my friend once a week.',
          translation: line(
            'We meet one time each week.',
            'Я вижусь с другом раз в неделю.',
            'Je vois mon ami une fois par semaine.',
            'Ich sehe meinen Freund einmal pro Woche.',
            'Veo a mi amigo una vez por semana.',
            'Vejo o meu amigo uma vez por semana.',
            'Vedo il mio amico una volta a settimana.'
          ),
        },
        {
          sentence: 'He sees my brother twice a month.',
          translation: line(
            'They meet two times each month.',
            'Он видится с моим братом два раза в месяц.',
            'Il voit mon frère deux fois par mois.',
            'Er sieht meinen Bruder zweimal im Monat.',
            'Ve a mi hermano dos veces al mes.',
            'Vê o meu irmão duas vezes por mês.',
            'Vede mio fratello due volte al mese.'
          ),
        },
      ],
    },
  ],
  contrasts: [
    {
      first: 'I always drink water.',
      second: 'I drink always water.',
      wrong: 'second',
      note: line(
        'Never split a main verb and its object with always/often/never — put the adverb before the verb.',
        'Не ставьте always/often/never между глаголом и дополнением — ставьте наречие перед глаголом.',
        'Ne séparez pas le verbe de son complément : placez always/often/never avant le verbe.',
        'Trenne Verb und Objekt nicht: always/often/never stehen vor dem Hauptverb.',
        'No separes el verbo de su complemento: coloca always/often/never antes del verbo.',
        'Não separe o verbo do complemento: coloque always/often/never antes do verbo.',
        'Non separare il verbo dal complemento: metti always/often/never prima del verbo.'
      ),
    },
    {
      first: 'He is never late.',
      second: 'He never is late.',
      wrong: 'second',
      note: line(
        'Unlike other verbs, be comes BEFORE the frequency adverb: “He is never late.”',
        'В отличие от других глаголов, be идёт ДО наречия частотности: «He is never late.»',
        'Contrairement aux autres verbes, be se place AVANT l’adverbe : « He is never late. »',
        'Anders als andere Verben steht be VOR dem Häufigkeitsadverb: „He is never late.“',
        'A diferencia de otros verbos, be va ANTES del adverbio: «He is never late.»',
        'Ao contrário de outros verbos, be vem ANTES do advérbio: «He is never late.»',
        'A differenza degli altri verbi, be viene PRIMA dell’avverbio: «He is never late.»'
      ),
    },
    {
      first: 'She never drinks coffee.',
      second: 'She doesn’t never drink coffee.',
      wrong: 'second',
      note: line(
        'Never already makes the sentence negative — never combine it with don’t or doesn’t.',
        'Слово never уже даёт отрицание — в английском его нельзя сочетать с don’t или doesn’t.',
        'Never est déjà négatif : ne le combinez jamais avec don’t ou doesn’t.',
        'Never verneint den Satz bereits — verbinde es nie mit don’t oder doesn’t.',
        'Never ya niega la frase: nunca lo combines con don’t o doesn’t.',
        'Never já torna a frase negativa — nunca o junte a don’t ou doesn’t.',
        'Never è già negativo: non usarlo mai insieme a don’t o doesn’t.'
      ),
    },
  ],
  words: [
    {
      word: 'always',
      example: 'She is always on time.',
      meaning: line(
        '100% of the time',
        'всегда',
        'toujours',
        'immer',
        'siempre',
        'sempre',
        'sempre'
      ),
    },
    {
      word: 'usually',
      example: 'I usually have tea in the morning.',
      meaning: line(
        'most of the time',
        'обычно',
        'd’habitude',
        'normalerweise',
        'normalmente',
        'normalmente',
        'di solito'
      ),
    },
    {
      word: 'often',
      example: 'We often cook dinner at home.',
      meaning: line('many times', 'часто', 'souvent', 'oft', 'a menudo', 'muitas vezes', 'spesso'),
    },
    {
      word: 'sometimes',
      example: 'He sometimes works on Sunday.',
      meaning: line(
        'now and then',
        'иногда',
        'parfois',
        'manchmal',
        'a veces',
        'às vezes',
        'a volte'
      ),
    },
    {
      word: 'rarely',
      example: 'They rarely watch TV.',
      meaning: line(
        'not often',
        'редко',
        'rarement',
        'selten',
        'rara vez',
        'raramente',
        'raramente'
      ),
    },
    {
      word: 'never',
      example: 'I never drink coffee at night.',
      meaning: line('0% of the time', 'никогда', 'jamais', 'nie', 'nunca', 'nunca', 'mai'),
    },
    {
      word: 'every day',
      example: 'She studies French every day.',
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
    {
      word: 'once a week',
      example: 'We meet our friend once a week.',
      meaning: line(
        'one time per week',
        'раз в неделю',
        'une fois par semaine',
        'einmal pro Woche',
        'una vez por semana',
        'uma vez por semana',
        'una volta a settimana'
      ),
    },
    {
      word: 'twice a month',
      example: 'He sees my brother twice a month.',
      meaning: line(
        'two times per month',
        'два раза в месяц',
        'deux fois par mois',
        'zweimal im Monat',
        'dos veces al mes',
        'duas vezes por mês',
        'due volte al mese'
      ),
    },
    {
      word: 'on time',
      example: 'Our teacher is always on time.',
      meaning: line(
        'not late',
        'вовремя',
        'à l’heure',
        'pünktlich',
        'puntual',
        'a horas',
        'in orario'
      ),
    },
  ],
  phrases: [
    {
      title: 'Before a main verb',
      phrases: [
        'I always wake up early.',
        'She usually drinks hot tea.',
        'We sometimes cook on Friday.',
        'He never watches TV.',
      ],
    },
    {
      title: 'After am / is / are',
      phrases: [
        'I am usually busy on Monday.',
        'She is always on time.',
        'They are rarely late.',
        'He is never bored at home.',
      ],
    },
  ],
  dialogues: [
    {
      title: 'Morning tea',
      distractors: ['never', 'rarely'],
      turns: [
        line(
          'Do you drink tea every morning, Ana?',
          'Ты пьёшь чай каждое утро, Ана?',
          'Bois-tu du thé tous les matins, Ana ?',
          'Trinkst du jeden Morgen Tee, Ana?',
          '¿Tomas té todas las mañanas, Ana?',
          'Bebes chá todas as manhãs, Ana?',
          'Bevi il tè ogni mattina, Ana?'
        ),
        line(
          'Yes, I [always] drink tea at breakfast.',
          'Да, я всегда пью чай за завтраком.',
          'Oui, je bois toujours du thé au petit-déjeuner.',
          'Ja, ich trinke zum Frühstück immer Tee.',
          'Sí, siempre tomo té en el desayuno.',
          'Sim, bebo sempre chá ao pequeno-almoço.',
          'Sì, bevo sempre il tè a colazione.'
        ),
        line(
          'And coffee?',
          'А кофе?',
          'Et du café ?',
          'Und Kaffee?',
          '¿Y café?',
          'E café?',
          'E il caffè?'
        ),
        line(
          'I [sometimes] drink coffee, not every day.',
          'Иногда я пью кофе, не каждый день.',
          'Je bois parfois du café, pas tous les jours.',
          'Ich trinke manchmal Kaffee, nicht jeden Tag.',
          'A veces tomo café, no todos los días.',
          'Às vezes bebo café, não todos os dias.',
          'A volte bevo il caffè, non ogni giorno.'
        ),
      ],
    },
    {
      title: 'Always on time',
      distractors: ['never', 'late'],
      turns: [
        line(
          'Is our teacher [usually] on time?',
          'Наша учительница обычно приходит вовремя?',
          'Notre professeure est-elle d’habitude à l’heure ?',
          'Ist unsere Lehrerin normalerweise pünktlich?',
          '¿Nuestra profesora suele llegar puntual?',
          'A nossa professora chega normalmente a horas?',
          'La nostra insegnante è di solito in orario?'
        ),
        line(
          'Yes, she is [always] on time!',
          'Да, она всегда приходит вовремя!',
          'Oui, elle est toujours à l’heure !',
          'Ja, sie ist immer pünktlich!',
          '¡Sí, siempre llega puntual!',
          'Sim, chega sempre a horas!',
          'Sì, è sempre in orario!'
        ),
        line('What about Sam?', 'А Сэм?', 'Et Sam ?', 'Und Sam?', '¿Y Sam?', 'E o Sam?', 'E Sam?'),
        line(
          'He is sometimes late on Monday.',
          'По понедельникам он иногда опаздывает.',
          'Il est parfois en retard le lundi.',
          'Montags kommt er manchmal zu spät.',
          'A veces llega tarde el lunes.',
          'Às vezes chega atrasado à segunda.',
          'Il lunedì a volte è in ritardo.'
        ),
      ],
    },
    {
      title: 'Cooking on Friday',
      distractors: ['always', 'twice'],
      turns: [
        line(
          'Do you cook dinner every day?',
          'Ты готовишь ужин каждый день?',
          'Prépares-tu le dîner tous les jours ?',
          'Kochst du jeden Tag Abendessen?',
          '¿Preparas la cena todos los días?',
          'Fazes o jantar todos os dias?',
          'Prepari la cena ogni giorno?'
        ),
        line(
          'I [usually] cook at home from Monday to Friday.',
          'Я обычно готовлю дома с понедельника по пятницу.',
          'Je cuisine d’habitude à la maison du lundi au vendredi.',
          'Ich koche normalerweise von Montag bis Freitag zu Hause.',
          'Normalmente cocino en casa de lunes a viernes.',
          'Normalmente cozinho em casa de segunda a sexta.',
          'Di solito cucino a casa dal lunedì al venerdì.'
        ),
        line(
          'What about on Sunday?',
          'А в воскресенье?',
          'Et le dimanche ?',
          'Und am Sonntag?',
          '¿Y el domingo?',
          'E ao domingo?',
          'E la domenica?'
        ),
        line(
          'My brother cooks [once] a week, on Sunday!',
          'Мой брат готовит раз в неделю, в воскресенье!',
          'Mon frère cuisine une fois par semaine, le dimanche !',
          'Mein Bruder kocht einmal pro Woche, am Sonntag!',
          '¡Mi hermano cocina una vez por semana, el domingo!',
          'O meu irmão cozinha uma vez por semana, ao domingo!',
          'Mio fratello cucina una volta a settimana, la domenica!'
        ),
      ],
    },
    {
      title: 'Watching TV',
      distractors: ['always', 'often'],
      turns: [
        line(
          'Do you watch TV at night, Sam?',
          'Ты смотришь телевизор вечером, Сэм?',
          'Regardes-tu la télé le soir, Sam ?',
          'Schaust du abends fern, Sam?',
          '¿Ves la tele por la noche, Sam?',
          'Vês televisão à noite, Sam?',
          'Guardi la TV la sera, Sam?'
        ),
        line(
          'No, I [rarely] watch TV.',
          'Нет, я редко смотрю телевизор.',
          'Non, je regarde rarement la télé.',
          'Nein, ich schaue selten fern.',
          'No, rara vez veo la tele.',
          'Não, raramente vejo televisão.',
          'No, guardo raramente la TV.'
        ),
        line(
          'What do you do at night?',
          'Что ты делаешь вечером?',
          'Que fais-tu le soir ?',
          'Was machst du abends?',
          '¿Qué haces por la noche?',
          'O que fazes à noite?',
          'Cosa fai la sera?'
        ),
        line(
          'I read a book and go to bed [early].',
          'Я читаю книгу и рано ложусь спать.',
          'Je lis un livre et je me couche tôt.',
          'Ich lese ein Buch und gehe früh ins Bett.',
          'Leo un libro y me acuesto temprano.',
          'Leio um livro e vou para a cama cedo.',
          'Leggo un libro e vado a letto presto.'
        ),
      ],
    },
    {
      title: 'Seeing a friend',
      distractors: ['once', 'never'],
      turns: [
        line(
          'Do you see your friend from Italy?',
          'Ты видишься со своим другом из Италии?',
          'Vois-tu ton ami d’Italie ?',
          'Siehst du deinen Freund aus Italien?',
          '¿Ves a tu amigo de Italia?',
          'Vês o teu amigo de Itália?',
          'Vedi il tuo amico italiano?'
        ),
        line(
          'He lives in a big city. We meet [twice] a month.',
          'Он живёт в большом городе. Мы встречаемся два раза в месяц.',
          'Il habite dans une grande ville. Nous nous voyons deux fois par mois.',
          'Er wohnt in einer großen Stadt. Wir treffen uns zweimal im Monat.',
          'Vive en una ciudad grande. Quedamos dos veces al mes.',
          'Vive numa cidade grande. Encontramo-nos duas vezes por mês.',
          'Abita in una grande città. Ci vediamo due volte al mese.'
        ),
        line(
          'Is he here on Sunday?',
          'Он здесь в воскресенье?',
          'Est-il ici le dimanche ?',
          'Ist er am Sonntag hier?',
          '¿Está aquí el domingo?',
          'Ele está cá ao domingo?',
          'È qui la domenica?'
        ),
        line(
          'Yes, we [often] have lunch at home.',
          'Да, мы часто обедаем дома.',
          'Oui, nous déjeunons souvent à la maison.',
          'Ja, wir essen oft zu Hause zu Mittag.',
          'Sí, a menudo almorzamos en casa.',
          'Sim, almoçamos muitas vezes em casa.',
          'Sì, pranziamo spesso a casa.'
        ),
      ],
    },
    {
      title: 'Busy Monday',
      distractors: ['early', 'never'],
      turns: [
        line(
          'Are you [busy] today, Ana?',
          'Ты сегодня занята, Ана?',
          'Es-tu occupée aujourd’hui, Ana ?',
          'Bist du heute beschäftigt, Ana?',
          '¿Estás ocupada hoy, Ana?',
          'Estás ocupada hoje, Ana?',
          'Sei occupata oggi, Ana?'
        ),
        line(
          'Yes! I am always busy on [Monday].',
          'Да! По понедельникам я всегда занята.',
          'Oui ! Je suis toujours occupée le lundi.',
          'Ja! Montags bin ich immer beschäftigt.',
          '¡Sí! Siempre estoy ocupada el lunes.',
          'Sim! Estou sempre ocupada à segunda.',
          'Sì! Il lunedì sono sempre occupata.'
        ),
        line(
          'When do you finish work?',
          'Когда ты заканчиваешь работу?',
          'Quand finis-tu le travail ?',
          'Wann machst du Feierabend?',
          '¿Cuándo terminas de trabajar?',
          'Quando acabas o trabalho?',
          'Quando finisci di lavorare?'
        ),
        line(
          'Late — at seven o’clock.',
          'Поздно — в семь часов.',
          'Tard, à sept heures.',
          'Spät — um sieben Uhr.',
          'Tarde, a las siete en punto.',
          'Tarde — às sete em ponto.',
          'Tardi, alle sette in punto.'
        ),
      ],
    },
    {
      title: 'Early riser',
      distractors: ['late', 'never'],
      turns: [
        line(
          'Are you tired in the morning?',
          'Ты бываешь уставшим по утрам?',
          'Es-tu fatigué le matin ?',
          'Bist du morgens müde?',
          '¿Estás cansado por la mañana?',
          'Estás cansado de manhã?',
          'Sei stanco la mattina?'
        ),
        line(
          'No, I am [never] tired in the morning!',
          'Нет, по утрам я никогда не бываю уставшим!',
          'Non, je ne suis jamais fatigué le matin !',
          'Nein, morgens bin ich nie müde!',
          '¡No, nunca estoy cansado por la mañana!',
          'Não, nunca estou cansado de manhã!',
          'No, la mattina non sono mai stanco!'
        ),
        line(
          'What time do you wake up?',
          'Во сколько ты просыпаешься?',
          'À quelle heure te réveilles-tu ?',
          'Wann wachst du auf?',
          '¿A qué hora te despiertas?',
          'A que horas acordas?',
          'A che ora ti svegli?'
        ),
        line(
          'I wake up [early], at six o’clock.',
          'Я просыпаюсь рано, в шесть часов.',
          'Je me réveille tôt, à six heures.',
          'Ich wache früh auf, um sechs Uhr.',
          'Me despierto temprano, a las seis en punto.',
          'Acordo cedo, às seis em ponto.',
          'Mi sveglio presto, alle sei in punto.'
        ),
      ],
    },
    {
      title: 'Brother’s habits',
      distractors: ['always', 'every'],
      turns: [
        line(
          'Does your [brother] study French?',
          'Твой брат учит французский?',
          'Ton frère étudie-t-il le français ?',
          'Lernt dein Bruder Französisch?',
          '¿Tu hermano estudia francés?',
          'O teu irmão estuda francês?',
          'Tuo fratello studia francese?'
        ),
        line(
          'Yes, he studies [often], at home.',
          'Да, он часто занимается дома.',
          'Oui, il étudie souvent à la maison.',
          'Ja, er lernt oft zu Hause.',
          'Sí, estudia a menudo en casa.',
          'Sim, estuda muitas vezes em casa.',
          'Sì, studia spesso a casa.'
        ),
        line(
          'Is he ready on Monday?',
          'Он готов в понедельник?',
          'Est-il prêt le lundi ?',
          'Ist er am Montag bereit?',
          '¿Está listo el lunes?',
          'Está pronto à segunda?',
          'È pronto il lunedì?'
        ),
        line(
          'Yes, he is never late!',
          'Да, он никогда не опаздывает!',
          'Oui, il n’est jamais en retard !',
          'Ja, er kommt nie zu spät!',
          '¡Sí, nunca llega tarde!',
          'Sim, nunca chega atrasado!',
          'Sì, non è mai in ritardo!'
        ),
      ],
    },
    {
      title: 'Friday night',
      distractors: ['Monday', 'early'],
      turns: [
        line(
          'What do you do on [Friday] night?',
          'Что ты делаешь в пятницу вечером?',
          'Que fais-tu le vendredi soir ?',
          'Was machst du am Freitagabend?',
          '¿Qué haces el viernes por la noche?',
          'O que fazes na sexta à noite?',
          'Cosa fai il venerdì sera?'
        ),
        line(
          'We [often] watch TV and eat good food.',
          'Мы часто смотрим телевизор и едим вкусную еду.',
          'Nous regardons souvent la télé et mangeons bien.',
          'Wir schauen oft fern und essen gut.',
          'A menudo vemos la tele y comemos bien.',
          'Vemos muitas vezes televisão e comemos bem.',
          'Guardiamo spesso la TV e mangiamo bene.'
        ),
        line(
          'Do you go to bed early on Friday?',
          'Вы рано ложитесь по пятницам?',
          'Vous couchez-vous tôt le vendredi ?',
          'Geht ihr freitags früh ins Bett?',
          '¿Os acostáis temprano el viernes?',
          'Vão para a cama cedo à sexta?',
          'Andate a letto presto il venerdì?'
        ),
        line(
          'No, we go to bed [late]!',
          'Нет, мы ложимся поздно!',
          'Non, nous nous couchons tard !',
          'Nein, wir gehen spät ins Bett!',
          '¡No, nos acostamos tarde!',
          'Não, vamos para a cama tarde!',
          'No, andiamo a letto tardi!'
        ),
      ],
    },
    {
      title: 'Sunday rest',
      distractors: ['always', 'busy'],
      turns: [
        line(
          'Do you work on [Sunday]?',
          'Ты работаешь по воскресеньям?',
          'Travailles-tu le dimanche ?',
          'Arbeitest du am Sonntag?',
          '¿Trabajas el domingo?',
          'Trabalhas ao domingo?',
          'Lavori la domenica?'
        ),
        line(
          'No, I [never] work on Sunday.',
          'Нет, я никогда не работаю по воскресеньям.',
          'Non, je ne travaille jamais le dimanche.',
          'Nein, ich arbeite nie am Sonntag.',
          'No, nunca trabajo el domingo.',
          'Não, nunca trabalho ao domingo.',
          'No, non lavoro mai la domenica.'
        ),
        line(
          'Are you bored at home?',
          'Тебе скучно дома?',
          'T’ennuies-tu à la maison ?',
          'Ist dir zu Hause langweilig?',
          '¿Te aburres en casa?',
          'Estás aborrecido em casa?',
          'Ti annoi a casa?'
        ),
        line(
          'No, I am rarely bored. I read and listen to music.',
          'Нет, мне редко бывает скучно. Я читаю и слушаю музыку.',
          'Non, je m’ennuie rarement. Je lis et j’écoute de la musique.',
          'Nein, mir ist selten langweilig. Ich lese und höre Musik.',
          'No, rara vez me aburro. Leo y escucho música.',
          'Não, raramente estou aborrecido. Leio e ouço música.',
          'No, mi annoio raramente. Leggo e ascolto musica.'
        ),
      ],
    },
  ],
  choiceExercise: [
    {
      prompt: 'She ___ coffee in the morning.',
      options: ['drinks always', 'always drinks', 'is always drink'],
      answerIndex: 1,
      completed: 'She always drinks coffee in the morning.',
      explanation: line(
        'Put always before the main verb drinks.',
        'Ставьте always перед основным глаголом drinks.',
        'Placez always avant le verbe principal drinks.',
        'Setze always vor das Hauptverb drinks.',
        'Coloca always antes del verbo principal drinks.',
        'Coloque always antes do verbo principal drinks.',
        'Metti always prima del verbo principale drinks.'
      ),
    },
    {
      prompt: 'Our teacher ___ on time.',
      options: ['is always', 'always is', 'always'],
      answerIndex: 0,
      completed: 'Our teacher is always on time.',
      explanation: line(
        'Frequency adverbs come after am, is and are: is always.',
        'Наречия частотности ставятся после am, is и are: is always.',
        'Les adverbes de fréquence se placent après am, is et are : is always.',
        'Häufigkeitsadverbien stehen nach am, is und are: is always.',
        'Los adverbios de frecuencia van después de am, is y are: is always.',
        'Os advérbios de frequência ficam depois de am, is e are: is always.',
        'Gli avverbi di frequenza vanno dopo am, is e are: is always.'
      ),
    },
    {
      prompt: 'He ___ TV at night.',
      options: ['doesn’t never watch', 'never watches', 'watches never'],
      answerIndex: 1,
      completed: 'He never watches TV at night.',
      explanation: line(
        'Use never with a positive verb (never watches), without doesn’t.',
        'С never используется утвердительный глагол (never watches), без doesn’t.',
        'Employez never avec un verbe affirmatif (never watches), sans doesn’t.',
        'Verwende never mit einem positiven Verb (never watches), ohne doesn’t.',
        'Usa never con el verbo en afirmativa (never watches), sin doesn’t.',
        'Use never com verbo afirmativo (never watches), sem doesn’t.',
        'Usa never con un verbo affermativo (never watches), senza doesn’t.'
      ),
    },
    {
      prompt: 'We see our friend ___.',
      options: ['twice a month', 'twice month', 'a month twice'],
      answerIndex: 0,
      completed: 'We see our friend twice a month.',
      explanation: line(
        'In English we say once a week and twice a month (with “a”).',
        'По-английски говорят once a week и twice a month (с артиклем «a»).',
        'En anglais, on dit once a week et twice a month (avec l’article « a »).',
        'Auf Englisch sagt man once a week und twice a month (mit dem Artikel „a“).',
        'En inglés se dice once a week y twice a month (con el artículo «a»).',
        'Em inglês diz-se once a week e twice a month (com o artigo «a»).',
        'In inglese si dice once a week e twice a month (con l’articolo «a»).'
      ),
    },
    {
      prompt: 'I ___ late on Monday.',
      options: ['never am', 'am never', 'don’t am never'],
      answerIndex: 1,
      completed: 'I am never late on Monday.',
      explanation: line(
        'Put never right after am: “I am never late.”',
        'Ставьте never сразу после am: «I am never late.»',
        'Placez never juste après am : « I am never late. »',
        'Setze never direkt nach am: „I am never late.“',
        'Coloca never justo después de am: «I am never late.»',
        'Coloque never logo depois de am: «I am never late.»',
        'Metti never subito dopo am: «I am never late.»'
      ),
    },
    {
      prompt: 'They ___ dinner at home on Sunday.',
      options: ['cook often', 'often cook', 'are often cook'],
      answerIndex: 1,
      completed: 'They often cook dinner at home on Sunday.',
      explanation: line(
        'Often goes before the main verb cook: “They often cook.”',
        'Often ставится перед основным глаголом cook: «They often cook.»',
        'Often se place avant le verbe principal cook : « They often cook. »',
        'Often steht vor dem Hauptverb cook: „They often cook.“',
        'Often va antes del verbo principal cook: «They often cook.»',
        'Often fica antes do verbo principal cook: «They often cook.»',
        'Often va prima del verbo principale cook: «They often cook.»'
      ),
    },
  ],
  sentenceExercise: [
    {
      translation: line(
        'Say you drink tea 100% of the time (I / always / drink / tea).',
        'Я всегда пью чай.',
        'Je bois toujours du thé.',
        'Ich trinke immer Tee.',
        'Siempre tomo té.',
        'Bebo sempre chá.',
        'Bevo sempre tè.'
      ),
      tokens: ['I', 'always', 'drink', 'tea.'],
      sentence: 'I always drink tea.',
      explanation: line(
        'Always goes directly before the main verb drink.',
        'Always ставится непосредственно перед основным глаголом drink.',
        'Always se place juste avant le verbe principal drink.',
        'Always steht direkt vor dem Hauptverb drink.',
        'Always va justo antes del verbo principal drink.',
        'Always fica logo antes do verbo principal drink.',
        'Always va subito prima del verbo principale drink.'
      ),
    },
    {
      translation: line(
        'Say she is punctual every time (she / is / always / on time).',
        'Она всегда приходит вовремя.',
        'Elle est toujours à l’heure.',
        'Sie ist immer pünktlich.',
        'Ella siempre llega puntual.',
        'Ela chega sempre a horas.',
        'Lei è sempre in orario.'
      ),
      tokens: ['She', 'is', 'always', 'on', 'time.'],
      sentence: 'She is always on time.',
      explanation: line(
        'With be, put always after is: “She is always on time.”',
        'С глаголом be наречие always ставится после is: «She is always on time.»',
        'Avec be, always se place après is : « She is always on time. »',
        'Bei be steht always nach is: „She is always on time.“',
        'Con be, always va después de is: «She is always on time.»',
        'Com be, always fica depois de is: «She is always on time.»',
        'Con be, always va dopo is: «She is always on time.»'
      ),
    },
    {
      translation: line(
        'Say he has zero habit of watching TV (he / never / watches / TV).',
        'Он никогда не смотрит телевизор.',
        'Il ne regarde jamais la télé.',
        'Er schaut nie fern.',
        'Él nunca ve la tele.',
        'Ele nunca vê televisão.',
        'Lui non guarda mai la TV.'
      ),
      tokens: ['He', 'never', 'watches', 'TV.'],
      sentence: 'He never watches TV.',
      explanation: line(
        'Use never before watches (with -es and no doesn’t).',
        'Ставьте never перед watches (с -es и без doesn’t).',
        'Placez never avant watches (avec -es et sans doesn’t).',
        'Setze never vor watches (mit -es und ohne doesn’t).',
        'Coloca never antes de watches (con -es y sin doesn’t).',
        'Coloque never antes de watches (com -es e sem doesn’t).',
        'Metti never prima di watches (con -es e senza doesn’t).'
      ),
    },
    {
      translation: line(
        'Say we cook on Fridays now and then (we / sometimes / cook / on Friday).',
        'По пятницам мы иногда готовим.',
        'Nous cuisinons parfois le vendredi.',
        'Freitags kochen wir manchmal.',
        'A veces cocinamos el viernes.',
        'Às vezes cozinhamos à sexta.',
        'Il venerdì a volte cuciniamo.'
      ),
      tokens: ['We', 'sometimes', 'cook', 'on', 'Friday.'],
      sentence: 'We sometimes cook on Friday.',
      explanation: line(
        'Place sometimes before the main verb cook.',
        'Ставьте sometimes перед основным глаголом cook.',
        'Placez sometimes avant le verbe principal cook.',
        'Setze sometimes vor das Hauptverb cook.',
        'Coloca sometimes antes del verbo principal cook.',
        'Coloque sometimes antes do verbo principal cook.',
        'Metti sometimes prima del verbo principale cook.'
      ),
    },
    {
      translation: line(
        'Say Sam is late now and then (Sam / is / sometimes / late).',
        'Сэм иногда опаздывает.',
        'Sam est parfois en retard.',
        'Sam kommt manchmal zu spät.',
        'Sam a veces llega tarde.',
        'O Sam às vezes chega atrasado.',
        'Sam a volte è in ritardo.'
      ),
      tokens: ['Sam', 'is', 'sometimes', 'late.'],
      sentence: 'Sam is sometimes late.',
      explanation: line(
        'Put sometimes after is: “Sam is sometimes late.”',
        'Ставьте sometimes после is: «Sam is sometimes late.»',
        'Placez sometimes après is : « Sam is sometimes late. »',
        'Setze sometimes nach is: „Sam is sometimes late.“',
        'Coloca sometimes después de is: «Sam is sometimes late.»',
        'Coloque sometimes depois de is: «Sam is sometimes late.»',
        'Metti sometimes dopo is: «Sam is sometimes late.»'
      ),
    },
    {
      translation: line(
        'Say I see my friend two times each month (twice a month).',
        'Я вижусь с другом два раза в месяц.',
        'Je vois mon ami deux fois par mois.',
        'Ich sehe meinen Freund zweimal im Monat.',
        'Veo a mi amigo dos veces al mes.',
        'Vejo o meu amigo duas vezes por mês.',
        'Vedo il mio amico due volte al mese.'
      ),
      tokens: ['I', 'see', 'my', 'friend', 'twice', 'a', 'month.'],
      sentence: 'I see my friend twice a month.',
      explanation: line(
        'Put multi-word frequency phrases like twice a month at the end.',
        'Выражения вроде twice a month ставятся в конце предложения.',
        'Les expressions comme twice a month se placent en fin de phrase.',
        'Ausdrücke wie twice a month stehen am Satzende.',
        'Las expresiones como twice a month van al final de la frase.',
        'Expressões como twice a month ficam no fim da frase.',
        'Espressioni come twice a month vanno alla fine della frase.'
      ),
    },
  ],
  spotFixExercise: [
    {
      mistake: 'I drink always coffee in the morning.',
      options: [
        'I always drink coffee in the morning.',
        'Always I drink coffee in the morning.',
        'I drink coffee always in the morning.',
      ],
      answerIndex: 0,
      explanation: line(
        'Put always directly before the main verb: “I always drink.”',
        'Ставьте always сразу перед основным глаголом: «I always drink.»',
        'Placez always juste avant le verbe principal : « I always drink. »',
        'Setze always direkt vor das Hauptverb: „I always drink.“',
        'Coloca always justo antes del verbo principal: «I always drink.»',
        'Coloque always logo antes do verbo principal: «I always drink.»',
        'Metti always subito prima del verbo principale: «I always drink.»'
      ),
    },
    {
      mistake: 'She never is tired.',
      options: ['She is tired never.', 'She is never tired.', 'She doesn’t is never tired.'],
      answerIndex: 1,
      explanation: line(
        'With be, the adverb comes after is: “She is never tired.”',
        'С глаголом be наречие ставится после is: «She is never tired.»',
        'Avec be, l’adverbe vient après is : « She is never tired. »',
        'Bei be steht das Adverb nach is: „She is never tired.“',
        'Con be, el adverbio va después de is: «She is never tired.»',
        'Com be, o advérbio vem depois de is: «She is never tired.»',
        'Con be, l’avverbio va dopo is: «She is never tired.»'
      ),
    },
    {
      mistake: 'He doesn’t never drink coffee.',
      options: [
        'He don’t never drink coffee.',
        'He never drink coffee.',
        'He never drinks coffee.',
      ],
      answerIndex: 2,
      explanation: line(
        'Avoid double negatives: use never + positive verb with -s (never drinks).',
        'Избегайте двойного отрицания: используйте never + утвердительный глагол с -s (never drinks).',
        'Évitez la double négation : utilisez never + verbe affirmatif avec -s (never drinks).',
        'Vermeide doppelte Verneinung: nutze never + positives Verb mit -s (never drinks).',
        'Evita la doble negación: usa never + verbo afirmativo con -s (never drinks).',
        'Evite a dupla negativa: use never + verbo afirmativo com -s (never drinks).',
        'Evita la doppia negazione: usa never + verbo affermativo con -s (never drinks).'
      ),
    },
    {
      mistake: 'We cook once a week at home.',
      options: [
        'We cook at home once a week.',
        'We once a week cook at home.',
        'Once a week cook we at home.',
      ],
      answerIndex: 0,
      explanation: line(
        'Put once a week at the end of the sentence, after the place.',
        'Выражение once a week ставьте в самом конце предложения, после указания места.',
        'Placez once a week à la fin de la phrase, après le lieu.',
        'Setze once a week ans Satzende, nach der Ortsangabe.',
        'Coloca once a week al final de la frase, después del lugar.',
        'Coloque once a week no fim da frase, depois do lugar.',
        'Metti once a week alla fine della frase, dopo il luogo.'
      ),
    },
    {
      mistake: 'Sam usually is hungry at seven.',
      options: [
        'Sam is hungry usually at seven.',
        'Sam usually hungry is at seven.',
        'Sam is usually hungry at seven.',
      ],
      answerIndex: 2,
      explanation: line(
        'Put usually right after is: “Sam is usually hungry at seven.”',
        'Ставьте usually сразу после is: «Sam is usually hungry at seven.»',
        'Placez usually juste après is : « Sam is usually hungry at seven. »',
        'Setze usually direkt nach is: „Sam is usually hungry at seven.“',
        'Coloca usually justo después de is: «Sam is usually hungry at seven.»',
        'Coloque usually logo depois de is: «Sam is usually hungry at seven.»',
        'Metti usually subito dopo is: «Sam is usually hungry at seven.»'
      ),
    },
    {
      mistake: 'She sees my sister twice month.',
      options: [
        'She sees my sister twice a month.',
        'She twice sees my sister a month.',
        'She sees twice a month my sister.',
      ],
      answerIndex: 0,
      explanation: line(
        'Use “a” in once a week and twice a month, and put the phrase at the end.',
        'В выражениях once a week и twice a month нужен артикль «a», а сама фраза ставится в конце.',
        'Ajoutez « a » dans once a week et twice a month, et placez l’expression à la fin.',
        'In once a week und twice a month steht der Artikel „a“, und der Ausdruck kommt ans Satzende.',
        'Usa «a» en once a week y twice a month, y coloca la expresión al final.',
        'Use «a» em once a week e twice a month, e coloque a expressão no fim.',
        'Usa «a» in once a week e twice a month, e metti l’espressione alla fine.'
      ),
    },
  ],
});
