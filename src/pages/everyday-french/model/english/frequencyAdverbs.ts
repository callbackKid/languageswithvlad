import { line } from './buildLesson';
import { buildRichLesson } from './buildRichLesson';

export default buildRichLesson({
  id: 'frequencyAdverbs',
  intro: line(
    'Say how often things happen with always, usually, often, sometimes, rarely and never — and put them in the exact English word order.',
    'Говорите, как часто что-то происходит, с помощью always, usually, often, sometimes, rarely и never — и ставьте их на правильное место в предложении.',
    'Dites à quelle fréquence quelque chose arrive avec always, usually, often, sometimes, rarely et never — à la bonne place dans la phrase.',
    'Sage mit always, usually, often, sometimes, rarely und never, wie oft etwas passiert — an der richtigen Stelle im Satz.',
    'Expresa con qué frecuencia pasa algo usando always, usually, often, sometimes, rarely y never, en el orden correcto en inglés.',
    'Diga com que frequência algo acontece com always, usually, often, sometimes, rarely e never — na ordem certa em inglês.',
    'Esprimi quanto spesso succede qualcosa con always, usually, often, sometimes, rarely e never, nella posizione giusta in inglese.'
  ),
  grammarRules: [
    {
      title: 'Before a main verb',
      pattern: 'Subject + adverb + verb',
      explanation: line(
        'Put always, usually, often, sometimes, rarely and never BEFORE the main verb (I always drink tea, She never drives).',
        'Ставьте always, usually, often, sometimes, rarely и never ПЕРЕД основным глаголом (I always drink tea, She never drives).',
        'Placez always, usually, often, sometimes, rarely et never AVANT le verbe principal (I always drink tea, She never drives).',
        'Setze always, usually, often, sometimes, rarely und never VOR das Hauptverb (I always drink tea, She never drives).',
        'Coloca always, usually, often, sometimes, rarely y never ANTES del verbo principal (I always drink tea, She never drives).',
        'Coloque always, usually, often, sometimes, rarely e never ANTES do verbo principal (I always drink tea, She never drives).',
        'Metti always, usually, often, sometimes, rarely e never PRIMA del verbo principale (I always drink tea, She never drives).'
      ),
      examples: [
        {
          sentence: 'I usually walk to work.',
          translation: line(
            'Walking is my normal way to get to work.',
            'Я обычно хожу на работу пешком.',
            'D’habitude, je vais au travail à pied.',
            'Ich gehe normalerweise zu Fuß zur Arbeit.',
            'Normalmente voy andando al trabajo.',
            'Normalmente vou a pé para o trabalho.',
            'Di solito vado al lavoro a piedi.'
          ),
        },
        {
          sentence: 'He never eats fast food.',
          translation: line(
            'Zero times — he avoids fast food completely.',
            'Он никогда не ест фастфуд.',
            'Il ne mange jamais de fast-food.',
            'Er isst nie Fastfood.',
            'Él nunca come comida rápida.',
            'Ele nunca come comida rápida.',
            'Lui non mangia mai fast food.'
          ),
        },
        {
          sentence: 'We often cook together on Sundays.',
          translation: line(
            'Many Sundays we make food together.',
            'Мы часто готовим вместе по воскресеньям.',
            'Nous cuisinons souvent ensemble le dimanche.',
            'Wir kochen sonntags oft zusammen.',
            'A menudo cocinamos juntos los domingos.',
            'Cozinhamos muitas vezes juntos aos domingos.',
            'Cuciniamo spesso insieme la domenica.'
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
          sentence: 'She is always friendly.',
          translation: line(
            'Every time you meet her, she is friendly.',
            'Она всегда дружелюбна.',
            'Elle est toujours aimable.',
            'Sie ist immer freundlich.',
            'Ella siempre es amable.',
            'Ela é sempre simpática.',
            'Lei è sempre gentile.'
          ),
        },
        {
          sentence: 'The bus is sometimes late.',
          translation: line(
            'Now and then the bus arrives after its time.',
            'Автобус иногда опаздывает.',
            'Le bus est parfois en retard.',
            'Der Bus hat manchmal Verspätung.',
            'El autobús a veces llega tarde.',
            'O autocarro às vezes atrasa-se.',
            'L’autobus a volte è in ritardo.'
          ),
        },
        {
          sentence: 'They are never tired after lunch.',
          translation: line(
            'They always have energy after midday.',
            'Они никогда не устают после обеда.',
            'Ils ne sont jamais fatigués après le déjeuner.',
            'Sie sind nach dem Mittagessen nie müde.',
            'Nunca están cansados después de comer.',
            'Eles nunca estão cansados depois do almoço.',
            'Non sono mai stanchi dopo pranzo.'
          ),
        },
      ],
    },
    {
      title: 'Longer expressions go at the end',
      pattern: 'every day · once a week · twice a month',
      explanation: line(
        'Multi-word frequency phrases like every day, once a week, twice a month and three times a year go at the end of the sentence.',
        'Выражения из нескольких слов (every day, once a week, twice a month, three times a year) ставятся в конце предложения.',
        'Les expressions de plusieurs mots comme every day, once a week ou twice a month se placent à la fin de la phrase.',
        'Mehrteilige Ausdrücke wie every day, once a week oder twice a month stehen am Satzende.',
        'Las expresiones de varias palabras como every day, once a week o twice a month van al final de la frase.',
        'Expressões com várias palavras como every day, once a week ou twice a month ficam no fim da frase.',
        'Le espressioni di più parole come every day, once a week o twice a month vanno alla fine della frase.'
      ),
      examples: [
        {
          sentence: 'I call my parents twice a week.',
          translation: line(
            'I phone them two times each week.',
            'Я звоню родителям два раза в неделю.',
            'J’appelle mes parents deux fois par semaine.',
            'Ich rufe meine Eltern zweimal pro Woche an.',
            'Llamo a mis padres dos veces por semana.',
            'Ligo aos meus pais duas vezes por semana.',
            'Chiamo i miei genitori due volte a settimana.'
          ),
        },
        {
          sentence: 'We have English class every Tuesday.',
          translation: line(
            'English class happens on all Tuesdays.',
            'У нас урок английского каждый вторник.',
            'Nous avons cours d’anglais tous les mardis.',
            'Wir haben jeden Dienstag Englischunterricht.',
            'Tenemos clase de inglés todos los martes.',
            'Temos aula de inglês todas as terças.',
            'Abbiamo lezione di inglese ogni martedì.'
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
        'Unlike other verbs, be comes BEFORE the frequency adverb: He is never late.',
        'В отличие от других глаголов, be идёт ДО наречия частотности: He is never late.',
        'Contrairement aux autres verbes, be se place AVANT l’adverbe : He is never late.',
        'Anders als andere Verben steht be VOR dem Häufigkeitsadverb: He is never late.',
        'A diferencia de otros verbos, be va ANTES del adverbio: He is never late.',
        'Ao contrário de outros verbos, be vem ANTES do advérbio: He is never late.',
        'A differenza degli altri verbi, be viene PRIMA dell’avverbio: He is never late.'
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
      example: 'She always arrives on time.',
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
      example: 'I usually have tea with breakfast.',
      meaning: line(
        'most of the time (about 85%)',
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
      example: 'We often go to that park.',
      meaning: line(
        'many times (about 70%)',
        'часто',
        'souvent',
        'oft',
        'a menudo',
        'muitas vezes',
        'spesso'
      ),
    },
    {
      word: 'sometimes',
      example: 'He sometimes works on Saturday.',
      meaning: line(
        'now and then (about 40%)',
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
      example: 'They rarely watch television.',
      meaning: line(
        'not often (about 15%)',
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
      example: 'I never drink fizzy drinks.',
      meaning: line('0% of the time', 'никогда', 'jamais', 'nie', 'nunca', 'nunca', 'mai'),
    },
    {
      word: 'every day',
      example: 'She practises English every day.',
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
      example: 'We clean the flat once a week.',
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
      example: 'He visits his grandmother twice a month.',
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
      example: 'The morning train is always on time.',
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
        'I always make my bed.',
        'She usually takes the metro.',
        'We sometimes eat out on Fridays.',
        'He never forgets a birthday.',
      ],
    },
    {
      title: 'After am / is / are',
      phrases: [
        'I’m usually busy in the morning.',
        'The café is always full at one.',
        'They are rarely late for class.',
        'Winter here is never very cold.',
      ],
    },
  ],
  dialogues: [
    {
      title: 'Morning coffee',
      distractors: ['never', 'rarely'],
      turns: [
        line(
          'Do you drink coffee every morning?',
          'Ты пьёшь кофе каждое утро?',
          'Tu bois du café tous les matins ?',
          'Trinkst du jeden Morgen Kaffee?',
          '¿Tomas café todas las mañanas?',
          'Bebes café todas as manhãs?',
          'Bevi caffè ogni mattina?'
        ),
        line(
          'Yes, I [always] have a cup right after I get up.',
          'Да, я всегда выпиваю чашку сразу после подъёма.',
          'Oui, je prends toujours une tasse juste après m’être levé.',
          'Ja, ich trinke immer eine Tasse direkt nach dem Aufstehen.',
          'Sí, siempre tomo una taza justo después de levantarme.',
          'Sim, bebo sempre uma chávena logo depois de me levantar.',
          'Sì, ne bevo sempre una tazza appena mi alzo.'
        ),
        line(
          'What about in the afternoon?',
          'А днём?',
          'Et l’après-midi ?',
          'Und am Nachmittag?',
          '¿Y por la tarde?',
          'E à tarde?',
          'E nel pomeriggio?'
        ),
        line(
          'I [sometimes] have tea, but never coffee after four.',
          'Иногда я пью чай, но никогда не пью кофе после четырёх.',
          'Je prends parfois du thé, mais jamais de café après seize heures.',
          'Ich trinke manchmal Tee, aber nie Kaffee nach vier.',
          'A veces tomo té, pero nunca café después de las cuatro.',
          'Às vezes bebo chá, mas nunca café depois das quatro.',
          'A volte prendo il tè, ma mai caffè dopo le quattro.'
        ),
      ],
    },
    {
      title: 'Waiting for the bus',
      distractors: ['always', 'every'],
      turns: [
        line(
          'Is the number twelve bus usually on time?',
          'Двенадцатый автобус обычно приходит вовремя?',
          'Le bus numéro douze est-il d’habitude à l’heure ?',
          'Ist der Bus Nummer zwölf normalerweise pünktlich?',
          '¿El autobús doce suele llegar puntual?',
          'O autocarro doze costuma chegar a horas?',
          'L’autobus dodici è di solito in orario?'
        ),
        line(
          'In the morning it is [often] five minutes late.',
          'Утром он часто опаздывает на пять минут.',
          'Le matin, il a souvent cinq minutes de retard.',
          'Morgens hat er oft fünf Minuten Verspätung.',
          'Por la mañana a menudo llega cinco minutos tarde.',
          'De manhã atrasa-se muitas vezes cinco minutos.',
          'La mattina è spesso in ritardo di cinque minuti.'
        ),
        line(
          'Oh, I’m [never] late for my Monday class!',
          'Ох, я никогда не опаздываю на урок по понедельникам!',
          'Oh, je ne suis jamais en retard à mon cours du lundi !',
          'Oh, ich komme nie zu spät zu meinem Montagskurs!',
          '¡Oh, nunca llego tarde a mi clase del lunes!',
          'Oh, nunca chego atrasado à minha aula de segunda!',
          'Oh, non arrivo mai in ritardo alla lezione del lunedì!'
        ),
        line(
          'Don’t worry — there it comes now.',
          'Не переживай — вон он уже едет.',
          'Ne t’inquiète pas : le voilà qui arrive.',
          'Keine Sorge — da kommt er schon.',
          'No te preocupes: ahí viene ya.',
          'Não te preocupes — ali vem ele.',
          'Non preoccuparti: eccolo che arriva.'
        ),
      ],
    },
    {
      title: 'Cooking at home',
      distractors: ['always', 'twice'],
      turns: [
        line(
          'How often do you cook dinner at home?',
          'Как часто ты готовишь ужин дома?',
          'À quelle fréquence cuisines-tu le dîner à la maison ?',
          'Wie oft kochst du zu Hause Abendessen?',
          '¿Con qué frecuencia cocinas la cena en casa?',
          'Com que frequência cozinhas o jantar em casa?',
          'Quanto spesso cucini la cena a casa?'
        ),
        line(
          'I [usually] cook from Monday to Thursday.',
          'Я обычно готовлю с понедельника по четверг.',
          'Je cuisine d’habitude du lundi au jeudi.',
          'Ich koche normalerweise von Montag bis Donnerstag.',
          'Normalmente cocino de lunes a jueves.',
          'Normalmente cozinho de segunda a quinta.',
          'Di solito cucino dal lunedì al giovedì.'
        ),
        line(
          'And at the weekend?',
          'А на выходных?',
          'Et le week-end ?',
          'Und am Wochenende?',
          '¿Y el fin de semana?',
          'E ao fim de semana?',
          'E nel fine settimana?'
        ),
        line(
          'We eat at a restaurant [once] a week, on Saturday night.',
          'Мы едим в ресторане раз в неделю, в субботу вечером.',
          'Nous mangeons au restaurant une fois par semaine, le samedi soir.',
          'Wir essen einmal pro Woche im Restaurant, am Samstagabend.',
          'Cenamos en un restaurante una vez por semana, el sábado por la noche.',
          'Comemos num restaurante uma vez por semana, no sábado à noite.',
          'Mangiamo al ristorante una volta a settimana, il sabato sera.'
        ),
      ],
    },
    {
      title: 'Staying in touch',
      distractors: ['once', 'often'],
      turns: [
        line(
          'Do you see your cousins often?',
          'Ты часто видишься со своими двоюродными братьями и сёстрами?',
          'Vois-tu souvent tes cousins ?',
          'Siehst du deine Cousins oft?',
          '¿Ves a menudo a tus primos?',
          'Vês os teus primos muitas vezes?',
          'Vedi spesso i tuoi cugini?'
        ),
        line(
          'They live in another city, so we [rarely] meet in person.',
          'Они живут в другом городе, поэтому мы редко видимся лично.',
          'Ils vivent dans une autre ville, donc nous nous voyons rarement en personne.',
          'Sie wohnen in einer anderen Stadt, deshalb treffen wir uns selten persönlich.',
          'Viven en otra ciudad, así que rara vez nos vemos en persona.',
          'Eles vivem noutra cidade, por isso raramente nos encontramos pessoalmente.',
          'Abitano in un’altra città, quindi ci vediamo raramente di persona.'
        ),
        line(
          'Do you call them?',
          'Ты им звонишь?',
          'Tu les appelles ?',
          'Rufst du sie an?',
          '¿Los llamas?',
          'Ligas-lhes?',
          'Li chiami?'
        ),
        line(
          'Yes! We have a video call [twice] a month.',
          'Да! Мы созваниваемся по видео два раза в месяц.',
          'Oui ! Nous faisons un appel vidéo deux fois par mois.',
          'Ja! Wir machen zweimal im Monat einen Videoanruf.',
          '¡Sí! Hacemos una videollamada dos veces al mes.',
          'Sim! Fazemos uma videochamada duas vezes por mês.',
          'Sì! Facciamo una videochiamata due volte al mese.'
        ),
      ],
    },
  ],
  choiceExercise: [
    {
      prompt: 'She ___ her emails before breakfast.',
      options: ['checks always', 'always checks', 'is always check'],
      answerIndex: 1,
      completed: 'She always checks her emails before breakfast.',
      explanation: line(
        'Put always before the main verb checks.',
        'Ставьте always перед основным глаголом checks.',
        'Placez always avant le verbe principal checks.',
        'Setze always vor das Hauptverb checks.',
        'Coloca always antes del verbo principal checks.',
        'Coloque always antes do verbo principal checks.',
        'Metti always prima del verbo principale checks.'
      ),
    },
    {
      prompt: 'The train ___ crowded at eight o’clock.',
      options: ['is usually', 'usually is', 'usually'],
      answerIndex: 0,
      completed: 'The train is usually crowded at eight o’clock.',
      explanation: line(
        'Frequency adverbs come after am, is and are: is usually.',
        'Наречия частотности ставятся после am, is и are: is usually.',
        'Les adverbes de fréquence se placent après am, is et are : is usually.',
        'Häufigkeitsadverbien stehen nach am, is und are: is usually.',
        'Los adverbios de frecuencia van después de am, is y are: is usually.',
        'Os advérbios de frequência ficam depois de am, is e are: is usually.',
        'Gli avverbi di frequenza vanno dopo am, is e are: is usually.'
      ),
    },
    {
      prompt: 'He ___ fast food — he prefers cooking.',
      options: ['doesn’t never eat', 'never eats', 'eats never'],
      answerIndex: 1,
      completed: 'He never eats fast food — he prefers cooking.',
      explanation: line(
        'Use never with a positive verb (never eats), without doesn’t.',
        'С never используется утвердительный глагол (never eats), без doesn’t.',
        'Employez never avec un verbe affirmatif (never eats), sans doesn’t.',
        'Verwende never mit einem positiven Verb (never eats), ohne doesn’t.',
        'Usa never con el verbo en afirmativa (never eats), sin doesn’t.',
        'Use never com verbo afirmativo (never eats), sem doesn’t.',
        'Usa never con un verbo affermativo (never eats), senza doesn’t.'
      ),
    },
    {
      prompt: 'We visit our grandparents ___.',
      options: ['twice a month', 'two times month', 'a month twice'],
      answerIndex: 0,
      completed: 'We visit our grandparents twice a month.',
      explanation: line(
        'In English we say once a week, twice a month (not “two times month”).',
        'По-английски говорят once a week, twice a month (с артиклем «a», а не «two times month»).',
        'En anglais, on dit once a week, twice a month (avec l’article « a », et non « two times month »).',
        'Auf Englisch sagt man once a week, twice a month (mit dem Artikel „a“, nicht „two times month“).',
        'En inglés se dice once a week, twice a month (con el artículo «a», no «two times month»).',
        'Em inglês diz-se once a week, twice a month (com o artigo «a», não «two times month»).',
        'In inglese si dice once a week, twice a month (con l’articolo «a», non «two times month»).'
      ),
    },
    {
      prompt: 'I ___ late for work.',
      options: ['never am', 'am never', 'don’t am never'],
      answerIndex: 1,
      completed: 'I am never late for work.',
      explanation: line(
        'Put never right after am: I am never late.',
        'Ставьте never сразу после am: I am never late.',
        'Placez never juste après am : I am never late.',
        'Setze never direkt nach am: I am never late.',
        'Coloca never justo después de am: I am never late.',
        'Coloque never logo depois de am: I am never late.',
        'Metti never subito dopo am: I am never late.'
      ),
    },
    {
      prompt: 'They ___ to the cinema on Fridays.',
      options: ['go often', 'often go', 'are often go'],
      answerIndex: 1,
      completed: 'They often go to the cinema on Fridays.',
      explanation: line(
        'Often goes before the main verb go: They often go.',
        'Often ставится перед основным глаголом go: They often go.',
        'Often se place avant le verbe principal go : They often go.',
        'Often steht vor dem Hauptverb go: They often go.',
        'Often va antes del verbo principal go: They often go.',
        'Often fica antes do verbo principal go: They often go.',
        'Often va prima del verbo principale go: They often go.'
      ),
    },
  ],
  sentenceExercise: [
    {
      translation: line(
        'Say you drink tea 100% of mornings (I / always / drink / tea).',
        'Я всегда пью чай.',
        'Je bois toujours du thé.',
        'Ich trinke immer Tee.',
        'Siempre tomo té.',
        'Eu bebo sempre chá.',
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
        'Say she is punctual every time (she / be / always / on time).',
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
        'With be, put always after is: She is always on time.',
        'С глаголом be наречие always ставится после is: She is always on time.',
        'Avec be, always se place après is : She is always on time.',
        'Bei be steht always nach is: She is always on time.',
        'Con be, always va después de is: She is always on time.',
        'Com be, always fica depois de is: She is always on time.',
        'Con be, always va dopo is: She is always on time.'
      ),
    },
    {
      translation: line(
        'Say we eat at a restaurant now and then on Fridays (sometimes).',
        'По пятницам мы иногда едим в ресторане.',
        'Le vendredi, nous mangeons parfois au restaurant.',
        'Wir essen freitags manchmal auswärts.',
        'A veces comemos fuera los viernes.',
        'Às vezes comemos fora às sextas.',
        'A volte mangiamo fuori il venerdì.'
      ),
      tokens: ['We', 'sometimes', 'eat', 'out', 'on', 'Fridays.'],
      sentence: 'We sometimes eat out on Fridays.',
      explanation: line(
        'Place sometimes before the main verb eat out.',
        'Ставьте sometimes перед основным глаголом eat out.',
        'Placez sometimes avant le verbe principal eat out.',
        'Setze sometimes vor das Hauptverb eat out.',
        'Coloca sometimes antes del verbo principal eat out.',
        'Coloque sometimes antes do verbo principal eat out.',
        'Metti sometimes prima del verbo principale eat out.'
      ),
    },
    {
      translation: line(
        'Say he has zero habit of watching television (never).',
        'Он никогда не смотрит телевизор.',
        'Il ne regarde jamais la télévision.',
        'Er schaut nie fern.',
        'Él nunca ve la televisión.',
        'Ele nunca vê televisão.',
        'Lui non guarda mai la televisione.'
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
        'Say the bus arrives late occasionally (be / sometimes / late).',
        'Автобус иногда опаздывает.',
        'Le bus est parfois en retard.',
        'Der Bus hat manchmal Verspätung.',
        'El autobús a veces llega tarde.',
        'O autocarro às vezes atrasa-se.',
        'L’autobus a volte è in ritardo.'
      ),
      tokens: ['The', 'bus', 'is', 'sometimes', 'late.'],
      sentence: 'The bus is sometimes late.',
      explanation: line(
        'Put sometimes after is: The bus is sometimes late.',
        'Ставьте sometimes после is: The bus is sometimes late.',
        'Placez sometimes après is : The bus is sometimes late.',
        'Setze sometimes nach is: The bus is sometimes late.',
        'Coloca sometimes después de is: The bus is sometimes late.',
        'Coloque sometimes depois de is: The bus is sometimes late.',
        'Metti sometimes dopo is: The bus is sometimes late.'
      ),
    },
    {
      translation: line(
        'Say I phone my parents two times each week (call / twice a week).',
        'Я звоню родителям два раза в неделю.',
        'J’appelle mes parents deux fois par semaine.',
        'Ich rufe meine Eltern zweimal pro Woche an.',
        'Llamo a mis padres dos veces por semana.',
        'Ligo aos meus pais duas vezes por semana.',
        'Chiamo i miei genitori due volte a settimana.'
      ),
      tokens: ['I', 'call', 'my', 'parents', 'twice', 'a', 'week.'],
      sentence: 'I call my parents twice a week.',
      explanation: line(
        'Put multi-word frequency phrases like twice a week at the end.',
        'Выражения вроде twice a week ставятся в конце предложения.',
        'Les expressions comme twice a week se placent en fin de phrase.',
        'Ausdrücke wie twice a week stehen am Satzende.',
        'Las expresiones como twice a week van al final de la frase.',
        'Expressões como twice a week ficam no fim da frase.',
        'Espressioni come twice a week vanno alla fine della frase.'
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
        'Put always directly before the main verb: I always drink.',
        'Ставьте always сразу перед основным глаголом: I always drink.',
        'Placez always juste avant le verbe principal : I always drink.',
        'Setze always direkt vor das Hauptverb: I always drink.',
        'Coloca always justo antes del verbo principal: I always drink.',
        'Coloque always logo antes do verbo principal: I always drink.',
        'Metti always subito prima del verbo principale: I always drink.'
      ),
    },
    {
      mistake: 'She never is tired.',
      options: ['She is tired never.', 'She is never tired.', 'She doesn’t is never tired.'],
      answerIndex: 1,
      explanation: line(
        'With be, the adverb comes after is: She is never tired.',
        'С глаголом be наречие ставится после is: She is never tired.',
        'Avec be, l’adverbe vient après is : She is never tired.',
        'Bei be steht das Adverb nach is: She is never tired.',
        'Con be, el adverbio va después de is: She is never tired.',
        'Com be, o advérbio vem depois de is: She is never tired.',
        'Con be, l’avverbio va dopo is: She is never tired.'
      ),
    },
    {
      mistake: 'He doesn’t never eat sugar.',
      options: ['He don’t never eat sugar.', 'He never eat sugar.', 'He never eats sugar.'],
      answerIndex: 2,
      explanation: line(
        'Avoid double negatives: use never + positive verb with -s (never eats).',
        'Избегайте двойного отрицания: используйте never + утвердительный глагол с -s (never eats).',
        'Évitez la double négation : utilisez never + verbe affirmatif avec -s (never eats).',
        'Vermeide doppelte Verneinung: nutze never + positives Verb mit -s (never eats).',
        'Evita la doble negación: usa never + verbo afirmativo con -s (never eats).',
        'Evite a dupla negativa: use never + verbo afirmativo com -s (never eats).',
        'Evita la doppia negazione: usa never + verbo affermativo con -s (never eats).'
      ),
    },
    {
      mistake: 'We go once a week to the gym.',
      options: [
        'We go to the gym once a week.',
        'We once a week go to the gym.',
        'Once a week go we to the gym.',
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
      mistake: 'Tom usually is hungry after work.',
      options: [
        'Tom is hungry usually after work.',
        'Tom usually hungry is after work.',
        'Tom is usually hungry after work.',
      ],
      answerIndex: 2,
      explanation: line(
        'Put usually right after is: Tom is usually hungry after work.',
        'Ставьте usually сразу после is: Tom is usually hungry after work.',
        'Placez usually juste après is : Tom is usually hungry after work.',
        'Setze usually direkt nach is: Tom is usually hungry after work.',
        'Coloca usually justo después de is: Tom is usually hungry after work.',
        'Coloque usually logo depois de is: Tom is usually hungry after work.',
        'Metti usually subito dopo is: Tom is usually hungry after work.'
      ),
    },
    {
      mistake: 'She visits her aunt two times a month.',
      options: [
        'She visits her aunt twice a month.',
        'She visits her aunt twice month.',
        'She twice visits her aunt a month.',
      ],
      answerIndex: 0,
      explanation: line(
        'Natural English uses twice a month instead of “two times a month”.',
        'Естественнее говорить twice a month вместо «two times a month».',
        'En anglais naturel, on dit twice a month plutôt que « two times a month ».',
        'Natürliches Englisch verwendet twice a month statt „two times a month“.',
        'En inglés natural se usa twice a month en lugar de «two times a month».',
        'Em inglês natural usa-se twice a month em vez de «two times a month».',
        'In inglese naturale si usa twice a month invece di «two times a month».'
      ),
    },
  ],
});
