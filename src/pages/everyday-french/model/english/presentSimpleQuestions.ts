import { line } from './buildLesson';
import { buildRichLesson } from './buildRichLesson';

export default buildRichLesson({
  id: 'presentSimpleQuestions',
  intro: line(
    'Ask yes/no and wh-questions in the Present Simple with Do and Does, keep the main verb in its base form, and give natural short answers.',
    'Задавайте общие и специальные вопросы в Present Simple с Do и Does, оставляйте основной глагол в начальной форме и давайте естественные краткие ответы.',
    'Posez des questions fermées et ouvertes au Present Simple avec Do et Does, gardez la base verbale et donnez des réponses courtes naturelles.',
    'Stelle Entscheidungs- und W-Fragen im Present Simple mit Do und Does, lass das Hauptverb in der Grundform und gib natürliche Kurzantworten.',
    'Haz preguntas cerradas y abiertas en Present Simple con Do y Does, mantén el verbo en forma base y responde con respuestas cortas naturales.',
    'Faça perguntas de sim/não e abertas no Present Simple com Do e Does, mantenha o verbo na forma base e dê respostas curtas naturais.',
    'Fai domande chiuse e aperte al Present Simple con Do e Does, mantieni il verbo alla forma base e dai risposte brevi naturali.'
  ),
  grammarRules: [
    {
      title: 'Yes / No questions: Do and Does',
      pattern: 'Do / Does + subject + base verb?',
      explanation: line(
        'Start with Do (I, you, we, they) or Does (he, she, it), then the subject, then the base verb (no -s on the verb!).',
        'Начинайте вопрос с Do (I, you, we, they) или Does (he, she, it), затем подлежащее и начальная форма глагола (без -s!).',
        'Commencez par Do (I, you, we, they) ou Does (he, she, it), puis le sujet et la base verbale (sans -s !).',
        'Beginne mit Do (I, you, we, they) oder Does (he, she, it), dann Subjekt und Grundform des Verbs (ohne -s!).',
        'Empieza con Do (I, you, we, they) o Does (he, she, it), luego el sujeto y la forma base del verbo (¡sin -s!).',
        'Comece com Do (I, you, we, they) ou Does (he, she, it), depois o sujeito e o verbo na forma base (sem -s!).',
        'Inizia con Do (I, you, we, they) o Does (he, she, it), poi il soggetto e il verbo alla forma base (senza -s!).'
      ),
      examples: [
        {
          sentence: 'Do you live near here?',
          translation: line(
            'Is your home close to this place?',
            'Ты живёшь недалеко отсюда?',
            'Habites-tu près d’ici ?',
            'Wohnst du hier in der Nähe?',
            '¿Vives cerca de aquí?',
            'Vives perto daqui?',
            'Abiti qui vicino?'
          ),
        },
        {
          sentence: 'Does she speak Italian?',
          translation: line(
            'Can she communicate in Italian?',
            'Она говорит по-итальянски?',
            'Parle-t-elle italien ?',
            'Spricht sie Italienisch?',
            '¿Ella habla italiano?',
            'Ela fala italiano?',
            'Parla italiano?'
          ),
        },
        {
          sentence: 'Does the train stop in York?',
          translation: line(
            'Is York on this train’s route?',
            'Поезд останавливается в Йорке?',
            'Le train s’arrête-t-il à York ?',
            'Hält der Zug in York?',
            '¿El tren para en York?',
            'O comboio para em York?',
            'Il treno si ferma a York?'
          ),
        },
      ],
    },
    {
      title: 'Short answers',
      pattern: 'Yes, I do. · No, she doesn’t.',
      explanation: line(
        'In English, echo do/does in short answers instead of repeating the main verb: “Do you like tea?” — “Yes, I do.” / “No, I don’t.”',
        'В кратких ответах повторяйте do/does вместо основного глагола: «Do you like tea?» — «Yes, I do.» / «No, I don’t.»',
        'Dans les réponses courtes, reprenez do/does plutôt que le verbe principal : « Yes, I do. » / « No, she doesn’t. »',
        'In Kurzantworten wiederholst du do/does statt des Hauptverbs: „Yes, I do.“ / „No, she doesn’t.“',
        'En las respuestas cortas repite do/does en vez del verbo principal: «Yes, I do.» / «No, she doesn’t.»',
        'Nas respostas curtas repita do/does em vez do verbo principal: «Yes, I do.» / «No, she doesn’t.»',
        'Nelle risposte brevi ripeti do/does invece del verbo principale: «Yes, I do.» / «No, she doesn’t.»'
      ),
      examples: [
        {
          sentence: 'Yes, I do. / No, I don’t.',
          translation: line(
            'Short positive or negative reply for I/you/we/they.',
            'Да. / Нет. (с I/you/we/they)',
            'Oui. / Non. (avec I/you/we/they)',
            'Ja. / Nein. (mit I/you/we/they)',
            'Sí. / No. (con I/you/we/they)',
            'Sim. / Não. (com I/you/we/they)',
            'Sì. / No. (con I/you/we/they)'
          ),
        },
        {
          sentence: 'Yes, he does. / No, he doesn’t.',
          translation: line(
            'Short positive or negative reply for he/she/it.',
            'Да. / Нет. (с he/she/it)',
            'Oui. / Non. (avec he/she/it)',
            'Ja. / Nein. (mit he/she/it)',
            'Sí. / No. (con he/she/it)',
            'Sim. / Não. (com he/she/it)',
            'Sì. / No. (con he/she/it)'
          ),
        },
      ],
    },
    {
      title: 'Wh-questions: QuASI word order',
      pattern: 'Question word + do/does + subject + verb?',
      explanation: line(
        'Put the question word first (What, Where, When, What time, How often, Why), then do/does + subject + base verb.',
        'Сначала вопросительное слово (What, Where, When, What time, How often, Why), затем do/does + подлежащее + начальная форма глагола.',
        'Placez le mot interrogatif en tête (What, Where, When, What time, How often, Why), suivi de do/does + sujet + base verbale.',
        'Zuerst das Fragewort (What, Where, When, What time, How often, Why), dann do/does + Subjekt + Grundform.',
        'Pon primero la palabra interrogativa (What, Where, When, What time, How often, Why), luego do/does + sujeto + forma base del verbo.',
        'Coloque primeiro a palavra interrogativa (What, Where, When, What time, How often, Why), depois do/does + sujeito + forma base do verbo.',
        'Metti prima la parola interrogativa (What, Where, When, What time, How often, Why), poi do/does + soggetto + forma base del verbo.'
      ),
      examples: [
        {
          sentence: 'Where does your sister work?',
          translation: line(
            'Ask about your sister’s workplace.',
            'Где работает твоя сестра?',
            'Où travaille ta sœur ?',
            'Wo arbeitet deine Schwester?',
            '¿Dónde trabaja tu hermana?',
            'Onde trabalha a tua irmã?',
            'Dove lavora tua sorella?'
          ),
        },
        {
          sentence: 'What time do you start work?',
          translation: line(
            'Ask when your workday begins.',
            'Во сколько ты начинаешь работать?',
            'À quelle heure commences-tu le travail ?',
            'Wann fängst du an zu arbeiten?',
            '¿A qué hora empiezas a trabajar?',
            'A que horas começas a trabalhar?',
            'A che ora inizi a lavorare?'
          ),
        },
        {
          sentence: 'How often do they go to the cinema?',
          translation: line(
            'Ask about the frequency of their cinema visits.',
            'Как часто они ходят в кино?',
            'À quelle fréquence vont-ils au cinéma ?',
            'Wie oft gehen sie ins Kino?',
            '¿Con qué frecuencia van al cine?',
            'Com que frequência vão ao cinema?',
            'Quanto spesso vanno al cinema?'
          ),
        },
      ],
    },
  ],
  contrasts: [
    {
      first: 'Does he live in Paris?',
      second: 'Does he lives in Paris?',
      wrong: 'second',
      note: line(
        'Does already carries the -s, so the main verb stays in its base form: live.',
        'Окончание -s уже в слове does, поэтому глагол остаётся в начальной форме: live.',
        'Does porte déjà le -s : le verbe reste donc à la base verbale (live).',
        'Das -s steckt schon in does, also bleibt das Hauptverb in der Grundform: live.',
        'Does ya lleva la -s, así que el verbo principal va sin -s: live.',
        'Does já traz o -s, por isso o verbo principal fica sem -s: live.',
        'Does porta già la -s, quindi il verbo principale resta alla forma base: live.'
      ),
    },
    {
      first: 'Where do you live?',
      second: 'Where you live?',
      wrong: 'second',
      note: line(
        'Present Simple questions always need the helper do or does before the subject.',
        'В вопросах Present Simple перед подлежащим всегда нужен вспомогательный глагол do или does.',
        'Les questions au Present Simple ont toujours besoin de l’auxiliaire do ou does avant le sujet.',
        'Fragen im Present Simple brauchen vor dem Subjekt immer das Hilfsverb do oder does.',
        'Las preguntas en Present Simple siempre necesitan el auxiliar do o does antes del sujeto.',
        'As perguntas no Present Simple precisam sempre do auxiliar do ou does antes do sujeito.',
        'Le domande al Present Simple hanno sempre bisogno dell’ausiliare do o does prima del soggetto.'
      ),
    },
    {
      first: 'Does she like coffee? — Yes, she does.',
      second: 'Does she like coffee? — Yes, she likes.',
      wrong: 'second',
      note: line(
        'Use the helper verb in short answers (Yes, she does), not the main verb.',
        'В кратких ответах используйте вспомогательный глагол (Yes, she does), а не основной.',
        'Dans une réponse courte, employez l’auxiliaire (Yes, she does), pas le verbe principal.',
        'Verwende in Kurzantworten das Hilfsverb (Yes, she does), nicht das Hauptverb.',
        'En respuestas cortas usa el auxiliar (Yes, she does), no el verbo principal.',
        'Em respostas curtas use o auxiliar (Yes, she does), não o verbo principal.',
        'Nelle risposte brevi usa l’ausiliare (Yes, she does), non il verbo principale.'
      ),
    },
  ],
  words: [
    {
      word: 'Do you…?',
      example: 'Do you live near the station?',
      meaning: line(
        'question starter for you',
        'Ты… / Вы… (вопрос)',
        'Est-ce que tu… / vous… ?',
        '… du / … ihr? (Frage)',
        '¿Tú… / Vosotros…? (pregunta)',
        'Tu… / Você…? (pergunta)',
        'Tu… / Voi…? (domanda)'
      ),
    },
    {
      word: 'Does he / she…?',
      example: 'Does she work on Saturdays?',
      meaning: line(
        'question starter for he, she or it',
        'Он / она… (вопрос)',
        'Est-ce qu’il / elle… ?',
        '… er / sie / es? (Frage)',
        '¿Él / ella…? (pregunta)',
        'Ele / ela…? (pergunta)',
        'Lui / lei…? (domanda)'
      ),
    },
    {
      word: 'What…?',
      example: 'What do you do at the weekend?',
      meaning: line(
        'asks about a thing or action',
        'что? какой?',
        'que / quoi ?',
        'was?',
        '¿qué?',
        'o quê?',
        'che cosa?'
      ),
    },
    {
      word: 'Where…?',
      example: 'Where does your brother live?',
      meaning: line(
        'asks about a place',
        'где? куда?',
        'où ?',
        'wo? wohin?',
        '¿dónde?',
        'onde?',
        'dove?'
      ),
    },
    {
      word: 'When…?',
      example: 'When do your classes start?',
      meaning: line(
        'asks about a day or time',
        'когда?',
        'quand ?',
        'wann?',
        '¿cuándo?',
        'quando?',
        'quando?'
      ),
    },
    {
      word: 'What time…?',
      example: 'What time does the bus arrive?',
      meaning: line(
        'asks about the exact clock time',
        'во сколько?',
        'à quelle heure ?',
        'um wie viel Uhr?',
        '¿a qué hora?',
        'a que horas?',
        'a che ora?'
      ),
    },
    {
      word: 'How often…?',
      example: 'How often do you go swimming?',
      meaning: line(
        'asks about frequency',
        'как часто?',
        'à quelle fréquence ?',
        'wie oft?',
        '¿con qué frecuencia?',
        'com que frequência?',
        'quanto spesso?'
      ),
    },
    {
      word: 'Why…?',
      example: 'Why does she walk to work?',
      meaning: line(
        'asks for a reason',
        'почему?',
        'pourquoi ?',
        'warum?',
        '¿por qué?',
        'porquê?',
        'perché?'
      ),
    },
    {
      word: 'Yes, I do.',
      example: 'Do you like tea? — Yes, I do.',
      meaning: line(
        'short positive reply with do',
        'Да. (краткий ответ)',
        'Oui. (réponse courte)',
        'Ja. (Kurzantwort)',
        'Sí. (respuesta corta)',
        'Sim. (resposta curta)',
        'Sì. (risposta breve)'
      ),
    },
    {
      word: 'No, she doesn’t.',
      example: 'Does she drive? — No, she doesn’t.',
      meaning: line(
        'short negative reply with doesn’t',
        'Нет, она нет.',
        'Non, elle ne le fait pas.',
        'Nein, tut sie nicht.',
        'No, ella no.',
        'Não, ela não.',
        'No, lei no.'
      ),
    },
  ],
  phrases: [
    {
      title: 'Getting to know someone',
      phrases: [
        'Where do you live?',
        'What do you do?',
        'Do you speak any other languages?',
        'What do you like doing at the weekend?',
      ],
    },
    {
      title: 'Asking about someone else',
      phrases: [
        'Where does your brother work?',
        'Does she live near the centre?',
        'What time does the train leave?',
        'How often does he go to the gym?',
      ],
    },
  ],
  dialogues: [
    {
      title: 'At a language café',
      distractors: ['Does', 'don’t'],
      turns: [
        line(
          '[Do] you come to this language café every week?',
          'Ты приходишь в это языковое кафе каждую неделю?',
          'Viens-tu dans ce café des langues chaque semaine ?',
          'Kommst du jede Woche in dieses Sprachcafé?',
          '¿Vienes a este café de idiomas cada semana?',
          'Vens a este café de línguas todas as semanas?',
          'Vieni in questo caffè linguistico ogni settimana?'
        ),
        line(
          'Yes, I [do]. I love meeting new people here.',
          'Да. Мне нравится знакомиться здесь с новыми людьми.',
          'Oui. J’adore rencontrer de nouvelles personnes ici.',
          'Ja. Ich treffe hier sehr gern neue Leute.',
          'Sí. Me encanta conocer gente nueva aquí.',
          'Sim. Adoro conhecer pessoas novas aqui.',
          'Sì. Adoro conoscere persone nuove qui.'
        ),
        line(
          'Where do you work?',
          'Где ты работаешь?',
          'Où travailles-tu ?',
          'Wo arbeitest du?',
          '¿Dónde trabajas?',
          'Onde trabalhas?',
          'Dove lavori?'
        ),
        line(
          'I teach maths at a small school near the river.',
          'Я преподаю математику в небольшой школе у реки.',
          'J’enseigne les maths dans une petite école près de la rivière.',
          'Ich unterrichte Mathe an einer kleinen Schule am Fluss.',
          'Enseño matemáticas en una escuela pequeña cerca del río.',
          'Ensino matemática numa pequena escola perto do rio.',
          'Insegno matematica in una piccola scuola vicino al fiume.'
        ),
      ],
    },
    {
      title: 'Asking about a friend',
      distractors: ['Do', 'lives'],
      turns: [
        line(
          '[Does] your friend Maya live in Berlin?',
          'Твоя подруга Майя живёт в Берлине?',
          'Ton amie Maya habite-t-elle à Berlin ?',
          'Wohnt deine Freundin Maya in Berlin?',
          '¿Tu amiga Maya vive en Berlín?',
          'A tua amiga Maya vive em Berlim?',
          'La tua amica Maya abita a Berlino?'
        ),
        line(
          'No, she [doesn’t]. She lives in Munich now.',
          'Нет. Сейчас она живёт в Мюнхене.',
          'Non. Elle habite à Munich maintenant.',
          'Nein. Sie wohnt jetzt in München.',
          'No. Ahora vive en Múnich.',
          'Não. Agora vive em Munique.',
          'No. Adesso abita a Monaco di Baviera.'
        ),
        line(
          'How often does she visit you?',
          'Как часто она приезжает к тебе в гости?',
          'À quelle fréquence te rend-elle visite ?',
          'Wie oft besucht sie dich?',
          '¿Con qué frecuencia te visita?',
          'Com que frequência te visita?',
          'Quanto spesso viene a trovarti?'
        ),
        line(
          'Twice a year, usually in spring and autumn.',
          'Два раза в год, обычно весной и осенью.',
          'Deux fois par an, en général au printemps et en automne.',
          'Zweimal im Jahr, meistens im Frühling und im Herbst.',
          'Dos veces al año, normalmente en primavera y otoño.',
          'Duas vezes por ano, normalmente na primavera e no outono.',
          'Due volte all’anno, di solito in primavera e in autunno.'
        ),
      ],
    },
    {
      title: 'At the station',
      distractors: ['do', 'stops'],
      turns: [
        line(
          'Excuse me, what time [does] the next bus to Oxford leave?',
          'Извините, во сколько отходит следующий автобус в Оксфорд?',
          'Excusez-moi, à quelle heure part le prochain bus pour Oxford ?',
          'Entschuldigung, wann fährt der nächste Bus nach Oxford ab?',
          'Disculpe, ¿a qué hora sale el próximo autobús a Oxford?',
          'Desculpe, a que horas parte o próximo autocarro para Oxford?',
          'Scusi, a che ora parte il prossimo autobus per Oxford?'
        ),
        line(
          'It leaves at quarter past three from stop four.',
          'Он отходит в четверть четвёртого от четвёртой остановки.',
          'Il part à quinze heures quinze de l’arrêt quatre.',
          'Er fährt um Viertel nach drei von Haltestelle vier ab.',
          'Sale a las tres y cuarto desde la parada cuatro.',
          'Parte às três e um quarto da paragem quatro.',
          'Parte alle tre e un quarto dalla fermata quattro.'
        ),
        line(
          'Does it [stop] near the university?',
          'Он останавливается рядом с университетом?',
          'S’arrête-t-il près de l’université ?',
          'Hält er in der Nähe der Universität?',
          '¿Para cerca de la universidad?',
          'Para perto da universidade?',
          'Si ferma vicino all’università?'
        ),
        line(
          'Yes, it does — right outside the main gate.',
          'Да — прямо у главного входа.',
          'Oui, juste devant l’entrée principale.',
          'Ja, genau vor dem Haupteingang.',
          'Sí, justo delante de la entrada principal.',
          'Sim, mesmo em frente à entrada principal.',
          'Sì, proprio davanti all’ingresso principale.'
        ),
      ],
    },
    {
      title: 'Daily habits',
      distractors: ['does', 'Where'],
      turns: [
        line(
          '[How] often do you practise English?',
          'Как часто ты занимаешься английским?',
          'À quelle fréquence pratiques-tu l’anglais ?',
          'Wie oft übst du Englisch?',
          '¿Con qué frecuencia practicas inglés?',
          'Com que frequência praticas inglês?',
          'Quanto spesso fai pratica di inglese?'
        ),
        line(
          'Every morning for fifteen minutes.',
          'Каждое утро по пятнадцать минут.',
          'Chaque matin pendant quinze minutes.',
          'Jeden Morgen fünfzehn Minuten lang.',
          'Todas las mañanas durante quince minutos.',
          'Todas as manhãs durante quinze minutos.',
          'Ogni mattina per quindici minuti.'
        ),
        line(
          'Why [do] you study in the morning?',
          'Почему ты занимаешься именно утром?',
          'Pourquoi étudies-tu le matin ?',
          'Warum lernst du morgens?',
          '¿Por qué estudias por la mañana?',
          'Porque é que estudas de manhã?',
          'Perché studi la mattina?'
        ),
        line(
          'Because my head is fresh and the house is quiet.',
          'Потому что голова свежая и дома тихо.',
          'Parce que j’ai l’esprit frais et que la maison est calme.',
          'Weil mein Kopf frisch ist und das Haus ruhig ist.',
          'Porque tengo la mente despejada y la casa está tranquila.',
          'Porque tenho a cabeça fresca e a casa está calma.',
          'Perché ho la mente fresca e la casa è silenziosa.'
        ),
      ],
    },
  ],
  choiceExercise: [
    {
      prompt: '___ your sister live in Madrid?',
      options: ['Do', 'Does', 'Is'],
      answerIndex: 1,
      completed: 'Does your sister live in Madrid?',
      explanation: line(
        'Your sister = she, and live is a main verb, so start with Does.',
        'Your sister = she, а live — основной глагол, поэтому вопрос начинается с Does.',
        'Your sister = she, et live est un verbe principal : la question commence par Does.',
        'Your sister = she, und live ist ein Hauptverb, also beginnt die Frage mit Does.',
        'Your sister = she, y live es verbo principal, así que empieza con Does.',
        'Your sister = she, e live é verbo principal, por isso começa com Does.',
        'Your sister = she, e live è un verbo principale, quindi si inizia con Does.'
      ),
    },
    {
      prompt: 'Does Tom ___ coffee in the morning?',
      options: ['drink', 'drinks', 'drinking'],
      answerIndex: 0,
      completed: 'Does Tom drink coffee in the morning?',
      explanation: line(
        'After Does, use the base form drink without -s.',
        'После Does используется начальная форма drink без -s.',
        'Après Does, on emploie la base verbale drink sans -s.',
        'Nach Does steht die Grundform drink ohne -s.',
        'Después de Does se usa la forma base drink sin -s.',
        'Depois de Does usa-se a forma base drink sem -s.',
        'Dopo Does si usa la forma base drink senza -s.'
      ),
    },
    {
      prompt: '“Do they speak French?” — “Yes, ___.”',
      options: ['they speak', 'they does', 'they do'],
      answerIndex: 2,
      completed: 'Yes, they do.',
      explanation: line(
        'Echo the helper verb in short answers: Yes, they do.',
        'В кратких ответах повторяйте вспомогательный глагол: Yes, they do.',
        'Reprenez l’auxiliaire dans la réponse courte : Yes, they do.',
        'Wiederhole in der Kurzantwort das Hilfsverb: Yes, they do.',
        'Repite el auxiliar en la respuesta corta: Yes, they do.',
        'Repita o auxiliar na resposta curta: Yes, they do.',
        'Ripeti l’ausiliare nella risposta breve: Yes, they do.'
      ),
    },
    {
      prompt: '___ do you go to the gym? — Twice a week.',
      options: ['What time', 'How often', 'Where'],
      answerIndex: 1,
      completed: 'How often do you go to the gym?',
      explanation: line(
        'Ask about frequency (“Twice a week”) with How often.',
        'О частоте («два раза в неделю») спрашивают с помощью How often.',
        'Pour demander la fréquence (« deux fois par semaine »), on utilise How often.',
        'Nach der Häufigkeit („zweimal pro Woche“) fragt man mit How often.',
        'Para preguntar la frecuencia («dos veces por semana») se usa How often.',
        'Para perguntar a frequência («duas vezes por semana») usa-se How often.',
        'Per chiedere la frequenza («due volte a settimana») si usa How often.'
      ),
    },
    {
      prompt: 'What time ___ the museum open?',
      options: ['do', 'is', 'does'],
      answerIndex: 2,
      completed: 'What time does the museum open?',
      explanation: line(
        'The museum = it, so use does before the subject and base verb open.',
        'The museum = it, поэтому перед подлежащим нужно does и начальная форма open.',
        'The museum = it : utilisez does devant le sujet et la base verbale open.',
        'The museum = it, also steht does vor dem Subjekt und der Grundform open.',
        'The museum = it, así que usa does antes del sujeto y la forma base open.',
        'The museum = it, logo usa-se does antes do sujeito e da forma base open.',
        'The museum = it, quindi si usa does prima del soggetto e della forma base open.'
      ),
    },
    {
      prompt: '“Does Leo play tennis?” — “No, ___.”',
      options: ['he don’t', 'he doesn’t', 'he not'],
      answerIndex: 1,
      completed: 'No, he doesn’t.',
      explanation: line(
        'Use doesn’t in short negative answers with he, she and it.',
        'В кратком отрицательном ответе с he, she и it используется doesn’t.',
        'Dans une réponse courte négative avec he, she et it, on utilise doesn’t.',
        'Bei he, she und it nutzt man in verneinten Kurzantworten doesn’t.',
        'En respuestas cortas negativas con he, she e it se usa doesn’t.',
        'Em respostas curtas negativas com he, she e it usa-se doesn’t.',
        'Nelle risposte brevi negative con he, she e it si usa doesn’t.'
      ),
    },
  ],
  sentenceExercise: [
    {
      translation: line(
        'Ask if the listener lives close by (do / you / live / near here).',
        'Ты живёшь недалеко отсюда?',
        'Habites-tu près d’ici ?',
        'Wohnst du hier in der Nähe?',
        '¿Vives cerca de aquí?',
        'Vives perto daqui?',
        'Abiti qui vicino?'
      ),
      tokens: ['Do', 'you', 'live', 'near', 'here?'],
      sentence: 'Do you live near here?',
      explanation: line(
        'Word order: Do + subject (you) + base verb (live).',
        'Порядок слов: Do + подлежащее (you) + начальная форма глагола (live).',
        'Ordre des mots : Do + sujet (you) + base verbale (live).',
        'Wortstellung: Do + Subjekt (you) + Grundform (live).',
        'Orden: Do + sujeto (you) + forma base (live).',
        'Ordem: Do + sujeito (you) + forma base (live).',
        'Ordine: Do + soggetto (you) + forma base (live).'
      ),
    },
    {
      translation: line(
        'Ask if she can speak Italian (does / she / speak / Italian).',
        'Она говорит по-итальянски?',
        'Parle-t-elle italien ?',
        'Spricht sie Italienisch?',
        '¿Ella habla italiano?',
        'Ela fala italiano?',
        'Parla italiano?'
      ),
      tokens: ['Does', 'she', 'speak', 'Italian?'],
      sentence: 'Does she speak Italian?',
      explanation: line(
        'Use Does + she + base verb speak (no -s).',
        'Используйте Does + she + начальную форму speak (без -s).',
        'Utilisez Does + she + la base verbale speak (sans -s).',
        'Verwende Does + she + die Grundform speak (ohne -s).',
        'Usa Does + she + la forma base speak (sin -s).',
        'Use Does + she + a forma base speak (sem -s).',
        'Usa Does + she + la forma base speak (senza -s).'
      ),
    },
    {
      translation: line(
        'Ask about her brother’s workplace (where / does / your brother / work).',
        'Где работает твой брат?',
        'Où travaille ton frère ?',
        'Wo arbeitet dein Bruder?',
        '¿Dónde trabaja tu hermano?',
        'Onde trabalha o teu irmão?',
        'Dove lavora tuo fratello?'
      ),
      tokens: ['Where', 'does', 'your', 'brother', 'work?'],
      sentence: 'Where does your brother work?',
      explanation: line(
        'Question word + does + subject + base verb: Where does your brother work?',
        'Вопросительное слово + does + подлежащее + начальная форма глагола: Where does your brother work?',
        'Mot interrogatif + does + sujet + base verbale : « Where does your brother work? »',
        'Fragewort + does + Subjekt + Grundform: Where does your brother work?',
        'Palabra interrogativa + does + sujeto + forma base: Where does your brother work?',
        'Palavra interrogativa + does + sujeito + forma base: Where does your brother work?',
        'Parola interrogativa + does + soggetto + forma base: Where does your brother work?'
      ),
    },
    {
      translation: line(
        'Ask when the train departs (what time / does / the train / leave).',
        'Во сколько отправляется поезд?',
        'À quelle heure part le train ?',
        'Wann fährt der Zug ab?',
        '¿A qué hora sale el tren?',
        'A que horas parte o comboio?',
        'A che ora parte il treno?'
      ),
      tokens: ['What', 'time', 'does', 'the', 'train', 'leave?'],
      sentence: 'What time does the train leave?',
      explanation: line(
        'Start with What time, then does + the train + leave.',
        'Начинайте с What time, затем does + the train + leave.',
        'Commencez par What time, puis does + the train + leave.',
        'Beginne mit What time, dann does + the train + leave.',
        'Empieza con What time, luego does + the train + leave.',
        'Comece com What time, depois does + the train + leave.',
        'Inizia con What time, poi does + the train + leave.'
      ),
    },
    {
      translation: line(
        'Ask about the frequency of their tennis games (how often / do / they / play).',
        'Как часто они играют в теннис?',
        'À quelle fréquence jouent-ils au tennis ?',
        'Wie oft spielen sie Tennis?',
        '¿Con qué frecuencia juegan al tenis?',
        'Com que frequência jogam ténis?',
        'Quanto spesso giocano a tennis?'
      ),
      tokens: ['How', 'often', 'do', 'they', 'play', 'tennis?'],
      sentence: 'How often do they play tennis?',
      explanation: line(
        'How often + do + subject (they) + base verb (play).',
        'Порядок слов: How often + do + подлежащее (they) + начальная форма глагола (play).',
        'Ordre des mots : How often + do + sujet (they) + base verbale (play).',
        'Wortstellung: How often + do + Subjekt (they) + Grundform (play).',
        'Orden: How often + do + sujeto (they) + forma base (play).',
        'Ordem: How often + do + sujeito (they) + forma base (play).',
        'Ordine: How often + do + soggetto (they) + forma base (play).'
      ),
    },
    {
      translation: line(
        'Ask for the reason she walks to her job (why / does / she / walk).',
        'Почему она ходит на работу пешком?',
        'Pourquoi va-t-elle au travail à pied ?',
        'Warum geht sie zu Fuß zur Arbeit?',
        '¿Por qué va andando al trabajo?',
        'Porque é que ela vai a pé para o trabalho?',
        'Perché va al lavoro a piedi?'
      ),
      tokens: ['Why', 'does', 'she', 'walk', 'to', 'work?'],
      sentence: 'Why does she walk to work?',
      explanation: line(
        'Why + does + she + walk (base form, no -s).',
        'Порядок слов: Why + does + she + начальная форма walk (без -s).',
        'Ordre des mots : Why + does + she + base verbale walk (sans -s).',
        'Wortstellung: Why + does + she + Grundform walk (ohne -s).',
        'Orden: Why + does + she + forma base walk (sin -s).',
        'Ordem: Why + does + she + forma base walk (sem -s).',
        'Ordine: Why + does + she + forma base walk (senza -s).'
      ),
    },
  ],
  spotFixExercise: [
    {
      mistake: 'Does she works on Saturdays?',
      options: [
        'Does she work on Saturdays?',
        'Do she work on Saturdays?',
        'Is she work on Saturdays?',
      ],
      answerIndex: 0,
      explanation: line(
        'After Does, the main verb never takes -s: Does she work…?',
        'После Does к основному глаголу -s не добавляется: Does she work…?',
        'Après Does, le verbe principal ne prend jamais -s : « Does she work…? »',
        'Nach Does bekommt das Hauptverb kein -s: Does she work…?',
        'Después de Does, el verbo principal nunca lleva -s: Does she work…?',
        'Depois de Does, o verbo principal nunca leva -s: Does she work…?',
        'Dopo Does il verbo principale non prende mai -s: Does she work…?'
      ),
    },
    {
      mistake: 'Where you live?',
      options: ['Where are you live?', 'Where do you live?', 'Where does you live?'],
      answerIndex: 1,
      explanation: line(
        'Put do before you in Present Simple questions: Where do you live?',
        'В вопросах Present Simple перед you нужен глагол do: Where do you live?',
        'Mettez do devant you dans les questions au Present Simple : « Where do you live? »',
        'Stelle bei Fragen im Present Simple do vor you: Where do you live?',
        'Pon do delante de you en preguntas de Present Simple: Where do you live?',
        'Ponha do antes de you em perguntas no Present Simple: Where do you live?',
        'Metti do prima di you nelle domande al Present Simple: Where do you live?'
      ),
    },
    {
      mistake: 'Do he like spicy food?',
      options: ['Does he likes spicy food?', 'Is he like spicy food?', 'Does he like spicy food?'],
      answerIndex: 2,
      explanation: line(
        'With he, she and it, start the question with Does + base verb: Does he like…?',
        'С he, she и it вопрос начинается с Does + начальная форма глагола: Does he like…?',
        'Avec he, she et it, commencez par Does + base verbale : « Does he like…? »',
        'Bei he, she und it beginnt die Frage mit Does + Grundform: Does he like…?',
        'Con he, she e it, empieza con Does + forma base: Does he like…?',
        'Com he, she e it, comece com Does + forma base: Does he like…?',
        'Con he, she e it si inizia con Does + forma base: Does he like…?'
      ),
    },
    {
      mistake: 'What time starts the film?',
      options: [
        'What time does the film start?',
        'What time do the film start?',
        'What time does start the film?',
      ],
      answerIndex: 0,
      explanation: line(
        'Keep the order: What time + does + subject (the film) + base verb (start).',
        'Соблюдайте порядок: What time + does + подлежащее (the film) + начальная форма (start).',
        'Gardez l’ordre : What time + does + sujet (the film) + base verbale (start).',
        'Halte die Reihenfolge ein: What time + does + Subjekt (the film) + Grundform (start).',
        'Mantén el orden: What time + does + sujeto (the film) + forma base (start).',
        'Mantenha a ordem: What time + does + sujeito (the film) + forma base (start).',
        'Mantieni l’ordine: What time + does + soggetto (the film) + forma base (start).'
      ),
    },
    {
      mistake: 'Does Anna have a bike? — Yes, she has.',
      options: ['Yes, she have.', 'Yes, she does.', 'Yes, she do.'],
      answerIndex: 1,
      explanation: line(
        'Match the question’s helper verb Does in the short answer: Yes, she does.',
        'Краткий ответ повторяет вспомогательный глагол вопроса Does: Yes, she does.',
        'La réponse courte reprend l’auxiliaire Does de la question : Yes, she does.',
        'Die Kurzantwort greift das Hilfsverb Does aus der Frage auf: Yes, she does.',
        'La respuesta corta repite el auxiliar Does de la pregunta: Yes, she does.',
        'A resposta curta repete o auxiliar Does da pergunta: Yes, she does.',
        'La risposta breve riprende l’ausiliare Does della domanda: Yes, she does.'
      ),
    },
    {
      mistake: 'How often do your brother go running?',
      options: [
        'How often does your brother goes running?',
        'How often is your brother go running?',
        'How often does your brother go running?',
      ],
      answerIndex: 2,
      explanation: line(
        'Your brother = he, so use does + base verb go: How often does your brother go running?',
        'Your brother = he, поэтому нужно does + начальная форма go: How often does your brother go running?',
        'Your brother = he : utilisez does + la base verbale go (« How often does your brother go running? »).',
        'Your brother = he, also nutzt man does + Grundform go: How often does your brother go running?',
        'Your brother = he, así que usa does + forma base go: How often does your brother go running?',
        'Your brother = he, logo usa-se does + forma base go: How often does your brother go running?',
        'Your brother = he, quindi si usa does + forma base go: How often does your brother go running?'
      ),
    },
  ],
});
