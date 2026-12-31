import { line } from './buildLesson';
import { buildRichLesson } from './buildRichLesson';

// Lesson 14 new vocabulary (21 exact new tokens on top of Lessons 1–13):
// speak, drive, bus, train, station, school, shop, opens, start, starts, stop, stops, visit,
// near, because, hard, quiet, year, language, by, with.
export default buildRichLesson({
  id: 'presentSimpleQuestions',
  intro: line(
    'Ask yes/no and wh-questions in the Present Simple with Do and Does, keep the main verb in its base form, and give natural short answers.',
    'Задавайте общие и специальные вопросы в Present Simple с Do и Does, оставляйте основной глагол в начальной форме и давайте естественные краткие ответы.',
    'Posez des questions fermées et ouvertes au Present Simple avec Do et Does, gardez la base verbale et donnez des réponses courtes naturelles.',
    'Stelle Entscheidungs- und W-Fragen im Present Simple mit Do und Does, lass das Hauptverb in der Grundform und gib natürliche Kurzantworten.',
    'Haz preguntas cerradas y abiertas en Present Simple con Do y Does, mantén el verbo en forma base y da respuestas cortas naturales.',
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
        'Comece com Do (I, you, we, they) ou Does (he, she, it), depois o sujeito e a forma base do verbo (sem -s!).',
        'Inizia con Do (I, you, we, they) o Does (he, she, it), poi il soggetto e la forma base del verbo (senza -s!).'
      ),
      examples: [
        {
          sentence: 'Do you live near the station?',
          translation: line(
            'Is your home close to the station?',
            'Ты живёшь рядом со станцией?',
            'Habites-tu près de la gare ?',
            'Wohnst du in der Nähe des Bahnhofs?',
            '¿Vives cerca de la estación?',
            'Vives perto da estação?',
            'Abiti vicino alla stazione?'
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
          sentence: 'Does the bus stop near school?',
          translation: line(
            'Is school on this bus route?',
            'Автобус останавливается рядом со школой?',
            'Le bus s’arrête-t-il près de l’école ?',
            'Hält der Bus in der Nähe der Schule?',
            '¿El autobús para cerca del colegio?',
            'O autocarro para perto da escola?',
            'L’autobus si ferma vicino alla scuola?'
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
            'Short reply for I/you/we/they.',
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
            'Short reply for he/she/it.',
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
      title: 'Wh-questions word order',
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
            'Ask about your sister’s job place.',
            'Где работает твоя сестра?',
            'Où travaille ta sœur ?',
            'Wo arbeitet deine Schwester?',
            '¿Dónde trabaja tu hermana?',
            'Onde trabalha a tua irmã?',
            'Dove lavora tua sorella?'
          ),
        },
        {
          sentence: 'What time does the shop open?',
          translation: line(
            'Ask when the shop opens.',
            'Во сколько открывается магазин?',
            'À quelle heure ouvre le magasin ?',
            'Wann öffnet der Laden?',
            '¿A qué hora abre la tienda?',
            'A que horas abre a loja?',
            'A che ora apre il negozio?'
          ),
        },
        {
          sentence: 'How often do you visit France?',
          translation: line(
            'Ask how many times you visit France.',
            'Как часто ты ездишь во Францию?',
            'À quelle fréquence vas-tu en France ?',
            'Wie oft besuchst du Frankreich?',
            '¿Con qué frecuencia visitas Francia?',
            'Com que frequência visitas França?',
            'Quanto spesso visiti la Francia?'
          ),
        },
      ],
    },
  ],
  contrasts: [
    {
      first: 'Does he live in France?',
      second: 'Does he lives in France?',
      wrong: 'second',
      note: line(
        'Does already carries the -s, so the main verb stays in its base form: live.',
        'Окончание -s уже в слове does, поэтому основной глагол остаётся в начальной форме: live.',
        'Does porte déjà le -s : le verbe principal reste donc à la base verbale (live).',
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
      first: 'Does she like tea? — Yes, she does.',
      second: 'Does she like tea? — Yes, she likes.',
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
      example: 'Does she speak Spanish?',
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
      example: 'Where does your brother work?',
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
      example: 'When does school start?',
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
      example: 'What time does the train leave?',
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
      example: 'Why do you study in the morning?',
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
        'Нет. (краткий ответ о ней)',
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
        'Do you speak French?',
        'What do you do at the weekend?',
        'How often do you visit your friends?',
      ],
    },
    {
      title: 'Asking about someone else',
      phrases: [
        'Where does your sister work?',
        'Does he drive to work?',
        'What time does the train leave?',
        'Does the bus stop near the station?',
      ],
    },
  ],
  dialogues: [
    {
      title: 'Near the station',
      distractors: ['Does', 'don’t'],
      turns: [
        line(
          '[Do] you live near the station, Sam?',
          'Ты живёшь рядом со станцией, Сэм?',
          'Habites-tu près de la gare, Sam ?',
          'Wohnst du in der Nähe des Bahnhofs, Sam?',
          '¿Vives cerca de la estación, Sam?',
          'Vives perto da estação, Sam?',
          'Abiti vicino alla stazione, Sam?'
        ),
        line(
          'Yes, I [do]. My house is near the park.',
          'Да. Мой дом рядом с парком.',
          'Oui. Ma maison est près du parc.',
          'Ja. Mein Haus liegt in der Nähe des Parks.',
          'Sí. Mi casa está cerca del parque.',
          'Sim. A minha casa fica perto do parque.',
          'Sì. La mia casa è vicino al parco.'
        ),
        line(
          'Do you drive to work?',
          'Ты ездишь на работу на машине?',
          'Vas-tu au travail en voiture ?',
          'Fährst du mit dem Auto zur Arbeit?',
          '¿Vas en coche al trabajo?',
          'Vais de carro para o trabalho?',
          'Vai al lavoro in macchina?'
        ),
        line(
          'No, I don’t. I go on my bike!',
          'Нет. Я езжу на велосипеде!',
          'Non. J’y vais à vélo !',
          'Nein. Ich fahre mit dem Fahrrad!',
          'No. ¡Voy en mi bici!',
          'Não. Vou de bicicleta!',
          'No. Vado in bici!'
        ),
      ],
    },
    {
      title: 'Speaking languages',
      distractors: ['Do', 'speaks'],
      turns: [
        line(
          '[Does] Ana speak French?',
          'Ана говорит по-французски?',
          'Ana parle-t-elle français ?',
          'Spricht Ana Französisch?',
          '¿Ana habla francés?',
          'A Ana fala francês?',
          'Ana parla francese?'
        ),
        line(
          'Yes, she [does]. She studies every day.',
          'Да. Она занимается каждый день.',
          'Oui. Elle étudie tous les jours.',
          'Ja. Sie lernt jeden Tag.',
          'Sí. Estudia todos los días.',
          'Sim. Ela estuda todos os dias.',
          'Sì. Studia ogni giorno.'
        ),
        line(
          'Does she speak Japanese?',
          'Она говорит по-японски?',
          'Parle-t-elle japonais ?',
          'Spricht sie Japanisch?',
          '¿Habla japonés?',
          'Fala japonês?',
          'Parla giapponese?'
        ),
        line(
          'No, she doesn’t. That language is hard!',
          'Нет. Этот язык сложный!',
          'Non. C’est une langue difficile !',
          'Nein. Diese Sprache ist schwer!',
          'No. ¡Ese idioma es difícil!',
          'Não. Essa língua é difícil!',
          'No. Quella lingua è difficile!'
        ),
      ],
    },
    {
      title: 'The next train',
      distractors: ['do', 'stops'],
      turns: [
        line(
          'What time [does] the train leave?',
          'Во сколько отправляется поезд?',
          'À quelle heure part le train ?',
          'Wann fährt der Zug ab?',
          '¿A qué hora sale el tren?',
          'A que horas parte o comboio?',
          'A che ora parte il treno?'
        ),
        line(
          'At quarter past eight.',
          'В четверть девятого.',
          'À huit heures et quart.',
          'Um Viertel nach acht.',
          'A las ocho y cuarto.',
          'Às oito e um quarto.',
          'Alle otto e un quarto.'
        ),
        line(
          'Does it [stop] near the school?',
          'Он останавливается рядом со школой?',
          'S’arrête-t-il près de l’école ?',
          'Hält er in der Nähe der Schule?',
          '¿Para cerca del colegio?',
          'Para perto da escola?',
          'Si ferma vicino alla scuola?'
        ),
        line('Yes, it does!', 'Да!', 'Oui !', 'Ja!', '¡Sí!', 'Sim!', 'Sì!'),
      ],
    },
    {
      title: 'Morning study',
      distractors: ['does', 'Where'],
      turns: [
        line(
          '[How] often do you study French?',
          'Как часто ты учишь французский?',
          'À quelle fréquence étudies-tu le français ?',
          'Wie oft lernst du Französisch?',
          '¿Con qué frecuencia estudias francés?',
          'Com que frequência estudas francês?',
          'Quanto spesso studi francese?'
        ),
        line(
          'Every morning at seven.',
          'Каждое утро в семь.',
          'Chaque matin à sept heures.',
          'Jeden Morgen um sieben.',
          'Todas las mañanas a las siete.',
          'Todas as manhãs às sete.',
          'Ogni mattina alle sette.'
        ),
        line(
          'Why [do] you study early?',
          'Почему ты рано занимаешься?',
          'Pourquoi étudies-tu tôt ?',
          'Warum lernst du früh?',
          '¿Por qué estudias temprano?',
          'Porque é que estudas cedo?',
          'Perché studi presto?'
        ),
        line(
          'Because the house is quiet in the morning.',
          'Потому что утром дома тихо.',
          'Parce que la maison est calme le matin.',
          'Weil es morgens zu Hause ruhig ist.',
          'Porque la casa está tranquila por la mañana.',
          'Porque a casa está calma de manhã.',
          'Perché la casa è silenziosa al mattino.'
        ),
      ],
    },
    {
      title: 'The local shop',
      distractors: ['do', 'opens'],
      turns: [
        line(
          'When [does] the shop open?',
          'Когда открывается магазин?',
          'Quand ouvre le magasin ?',
          'Wann öffnet der Laden?',
          '¿Cuándo abre la tienda?',
          'Quando abre a loja?',
          'Quando apre il negozio?'
        ),
        line(
          'It opens at eight o’clock.',
          'Он открывается в восемь часов.',
          'Il ouvre à huit heures.',
          'Er öffnet um acht Uhr.',
          'Abre a las ocho en punto.',
          'Abre às oito em ponto.',
          'Apre alle otto in punto.'
        ),
        line(
          'Does it [open] on Sunday?',
          'Он открывается по воскресеньям?',
          'Ouvre-t-il le dimanche ?',
          'Öffnet er am Sonntag?',
          '¿Abre el domingo?',
          'Abre ao domingo?',
          'Apre la domenica?'
        ),
        line(
          'No, it doesn’t open on Sunday.',
          'Нет, по воскресеньям он не открывается.',
          'Non, il n’ouvre pas le dimanche.',
          'Nein, am Sonntag öffnet er nicht.',
          'No, no abre el domingo.',
          'Não, não abre ao domingo.',
          'No, la domenica non apre.'
        ),
      ],
    },
    {
      title: 'School time',
      distractors: ['do', 'starts'],
      turns: [
        line(
          'What time does school [start]?',
          'Во сколько начинаются занятия в школе?',
          'À quelle heure commence l’école ?',
          'Wann beginnt die Schule?',
          '¿A qué hora empieza el colegio?',
          'A que horas começa a escola?',
          'A che ora inizia la scuola?'
        ),
        line(
          'School starts at half past eight.',
          'Занятия начинаются в полдевятого.',
          'L’école commence à huit heures et demie.',
          'Die Schule beginnt um halb neun.',
          'El colegio empieza a las ocho y media.',
          'A escola começa às oito e meia.',
          'La scuola inizia alle otto e mezza.'
        ),
        line(
          '[Do] you go by bus?',
          'Ты ездишь на автобусе?',
          'Y vas-tu en bus ?',
          'Fährst du mit dem Bus?',
          '¿Vas en autobús?',
          'Vais de autocarro?',
          'Vai in autobus?'
        ),
        line(
          'Yes, the bus stops near my house.',
          'Да, автобус останавливается рядом с моим домом.',
          'Oui, le bus s’arrête près de ma maison.',
          'Ja, der Bus hält in der Nähe meines Hauses.',
          'Sí, el autobús para cerca de mi casa.',
          'Sim, o autocarro para perto da minha casa.',
          'Sì, l’autobus si ferma vicino a casa mia.'
        ),
      ],
    },
    {
      title: 'Visiting Italy',
      distractors: ['does', 'visits'],
      turns: [
        line(
          'How often [do] you visit Italy?',
          'Как часто ты бываешь в Италии?',
          'À quelle fréquence visites-tu l’Italie ?',
          'Wie oft besuchst du Italien?',
          '¿Con qué frecuencia visitas Italia?',
          'Com que frequência visitas Itália?',
          'Quanto spesso visiti l’Italia?'
        ),
        line(
          'Twice a year, with my sister.',
          'Два раза в год, с сестрой.',
          'Deux fois par an, avec ma sœur.',
          'Zweimal im Jahr, mit meiner Schwester.',
          'Dos veces al año, con mi hermana.',
          'Duas vezes por ano, com a minha irmã.',
          'Due volte all’anno, con mia sorella.'
        ),
        line(
          'Does she [visit] France, too?',
          'Она во Францию тоже ездит?',
          'Visite-t-elle aussi la France ?',
          'Besucht sie auch Frankreich?',
          '¿También visita Francia?',
          'Ela também visita França?',
          'Visita anche la Francia?'
        ),
        line(
          'Yes, once a year!',
          'Да, раз в год!',
          'Oui, une fois par an !',
          'Ja, einmal im Jahr!',
          '¡Sí, una vez al año!',
          'Sim, uma vez por ano!',
          'Sì, una volta all’anno!'
        ),
      ],
    },
    {
      title: 'Driving to work',
      distractors: ['Do', 'drives'],
      turns: [
        line(
          '[Does] your brother drive to work?',
          'Твой брат ездит на работу на машине?',
          'Ton frère va-t-il au travail en voiture ?',
          'Fährt dein Bruder mit dem Auto zur Arbeit?',
          '¿Tu hermano va en coche al trabajo?',
          'O teu irmão vai de carro para o trabalho?',
          'Tuo fratello va al lavoro in macchina?'
        ),
        line(
          'No, he [doesn’t]. He doesn’t have a car.',
          'Нет. У него нет машины.',
          'Non. Il n’a pas de voiture.',
          'Nein. Er hat kein Auto.',
          'No. No tiene coche.',
          'Não. Ele não tem carro.',
          'No. Non ha la macchina.'
        ),
        line(
          'How does he go to work?',
          'Как он добирается на работу?',
          'Comment va-t-il au travail ?',
          'Wie kommt er zur Arbeit?',
          '¿Cómo va al trabajo?',
          'Como vai para o trabalho?',
          'Come va al lavoro?'
        ),
        line(
          'He goes on the bus!',
          'Он ездит на автобусе!',
          'Il prend le bus !',
          'Er fährt mit dem Bus!',
          '¡Va en autobús!',
          'Vai de autocarro!',
          'Va in autobus!'
        ),
      ],
    },
    {
      title: 'Quiet house',
      distractors: ['do', 'Where'],
      turns: [
        line(
          '[Why] does Sam work at home on Friday?',
          'Почему Сэм работает дома по пятницам?',
          'Pourquoi Sam travaille-t-il à la maison le vendredi ?',
          'Warum arbeitet Sam am Freitag zu Hause?',
          '¿Por qué trabaja Sam en casa el viernes?',
          'Porque é que o Sam trabalha em casa à sexta?',
          'Perché Sam lavora da casa il venerdì?'
        ),
        line(
          '[Because] his house is quiet!',
          'Потому что у него дома тихо!',
          'Parce que sa maison est calme !',
          'Weil es bei ihm zu Hause ruhig ist!',
          '¡Porque su casa es tranquila!',
          'Porque a casa dele é calma!',
          'Perché casa sua è silenziosa!'
        ),
        line(
          'Does he finish work early?',
          'Он рано заканчивает работу?',
          'Finit-il le travail tôt ?',
          'Macht er früh Feierabend?',
          '¿Termina de trabajar temprano?',
          'Acaba o trabalho cedo?',
          'Finisce di lavorare presto?'
        ),
        line('Yes, he does!', 'Да!', 'Oui !', 'Ja!', '¡Sí!', 'Sim!', 'Sì!'),
      ],
    },
    {
      title: 'Free time questions',
      distractors: ['Does', 'plays'],
      turns: [
        line(
          'What [do] your friends do at the weekend?',
          'Чем твои друзья занимаются на выходных?',
          'Que font tes amis le week-end ?',
          'Was machen deine Freunde am Wochenende?',
          '¿Qué hacen tus amigos el fin de semana?',
          'O que fazem os teus amigos ao fim de semana?',
          'Cosa fanno i tuoi amici nel fine settimana?'
        ),
        line(
          'They [play] tennis or go for a walk.',
          'Они играют в теннис или ходят гулять.',
          'Ils jouent au tennis ou vont se promener.',
          'Sie spielen Tennis oder gehen spazieren.',
          'Juegan al tenis o salen a pasear.',
          'Jogam ténis ou vão dar um passeio.',
          'Giocano a tennis o fanno una passeggiata.'
        ),
        line(
          'Do they live near you?',
          'Они живут рядом с тобой?',
          'Habitent-ils près de chez toi ?',
          'Wohnen sie in deiner Nähe?',
          '¿Viven cerca de ti?',
          'Vivem perto de ti?',
          'Abitano vicino a te?'
        ),
        line('Yes, they do!', 'Да!', 'Oui !', 'Ja!', '¡Sí!', 'Sim!', 'Sì!'),
      ],
    },
  ],
  choiceExercise: [
    {
      prompt: '___ your sister live in Spain?',
      options: ['Do', 'Does', 'Is'],
      answerIndex: 1,
      completed: 'Does your sister live in Spain?',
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
      prompt: 'Does Sam ___ coffee in the morning?',
      options: ['drink', 'drinks', 'drinking'],
      answerIndex: 0,
      completed: 'Does Sam drink coffee in the morning?',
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
        'Echo the helper verb in short answers: “Yes, they do.”',
        'В кратких ответах повторяйте вспомогательный глагол: «Yes, they do.»',
        'Reprenez l’auxiliaire dans la réponse courte : « Yes, they do. »',
        'Wiederhole in der Kurzantwort das Hilfsverb: „Yes, they do.“',
        'Repite el auxiliar en la respuesta corta: «Yes, they do.»',
        'Repita o auxiliar na resposta curta: «Yes, they do.»',
        'Ripeti l’ausiliare nella risposta breve: «Yes, they do.»'
      ),
    },
    {
      prompt: '___ do you go swimming? — Twice a week.',
      options: ['What time', 'How often', 'Where'],
      answerIndex: 1,
      completed: 'How often do you go swimming?',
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
      prompt: 'What time ___ the shop open?',
      options: ['do', 'is', 'does'],
      answerIndex: 2,
      completed: 'What time does the shop open?',
      explanation: line(
        'The shop = it, so use does before the subject and base verb open.',
        'The shop = it, поэтому перед подлежащим нужно does и начальная форма open.',
        'The shop = it : utilisez does devant le sujet et la base verbale open.',
        'The shop = it, also steht does vor dem Subjekt und der Grundform open.',
        'The shop = it, así que usa does antes del sujeto y la forma base open.',
        'The shop = it, logo usa-se does antes do sujeito e da forma base open.',
        'The shop = it, quindi si usa does prima del soggetto e della forma base open.'
      ),
    },
    {
      prompt: '“Does Sam play tennis?” — “No, ___.”',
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
        'Ask if the listener lives close to the station (do / you / live / near the station).',
        'Ты живёшь рядом со станцией?',
        'Habites-tu près de la gare ?',
        'Wohnst du in der Nähe des Bahnhofs?',
        '¿Vives cerca de la estación?',
        'Vives perto da estação?',
        'Abiti vicino alla stazione?'
      ),
      tokens: ['Do', 'you', 'live', 'near', 'the', 'station?'],
      sentence: 'Do you live near the station?',
      explanation: line(
        'Word order: Do + subject (you) + base verb (live).',
        'Порядок слов: Do + подлежащее (you) + начальная форма (live).',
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
        'Question word + does + subject + base verb: “Where does your brother work?”',
        'Вопросительное слово + does + подлежащее + начальная форма глагола: «Where does your brother work?»',
        'Mot interrogatif + does + sujet + base verbale : « Where does your brother work? »',
        'Fragewort + does + Subjekt + Grundform: „Where does your brother work?“',
        'Palabra interrogativa + does + sujeto + forma base: «Where does your brother work?»',
        'Palavra interrogativa + does + sujeito + forma base: «Where does your brother work?»',
        'Parola interrogativa + does + soggetto + forma base: «Where does your brother work?»'
      ),
    },
    {
      translation: line(
        'Ask when the train departs (what time / does / the train / leave).',
        'Во сколько отправляется поезд?',
        'À quelle heure part le train ?',
        'Um wie viel Uhr fährt der Zug ab?',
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
        'Word order: How often + do + subject (they) + base verb (play).',
        'Порядок слов: How often + do + подлежащее (they) + начальная форма (play).',
        'Ordre des mots : How often + do + sujet (they) + base verbale (play).',
        'Wortstellung: How often + do + Subjekt (they) + Grundform (play).',
        'Orden: How often + do + sujeto (they) + forma base (play).',
        'Ordem: How often + do + sujeito (they) + forma base (play).',
        'Ordine: How often + do + soggetto (they) + forma base (play).'
      ),
    },
    {
      translation: line(
        'Ask for the reason she studies early (why / does / she / study / early).',
        'Почему она рано занимается?',
        'Pourquoi étudie-t-elle tôt ?',
        'Warum lernt sie früh?',
        '¿Por qué estudia temprano?',
        'Porque é que ela estuda cedo?',
        'Perché studia presto?'
      ),
      tokens: ['Why', 'does', 'she', 'study', 'early?'],
      sentence: 'Why does she study early?',
      explanation: line(
        'Word order: Why + does + she + study (base form, no -s).',
        'Порядок слов: Why + does + she + study (начальная форма, без -s).',
        'Ordre des mots : Why + does + she + study (base verbale, sans -s).',
        'Wortstellung: Why + does + she + study (Grundform, ohne -s).',
        'Orden: Why + does + she + study (forma base, sin -s).',
        'Ordem: Why + does + she + study (forma base, sem -s).',
        'Ordine: Why + does + she + study (forma base, senza -s).'
      ),
    },
  ],
  spotFixExercise: [
    {
      mistake: 'Does she works on Saturday?',
      options: [
        'Does she work on Saturday?',
        'Do she work on Saturday?',
        'Is she work on Saturday?',
      ],
      answerIndex: 0,
      explanation: line(
        'After Does, the main verb never takes -s: “Does she work…?”',
        'После Does к основному глаголу -s не добавляется: «Does she work…?»',
        'Après Does, le verbe principal ne prend jamais -s : « Does she work…? »',
        'Nach Does bekommt das Hauptverb kein -s: „Does she work…?“',
        'Después de Does, el verbo principal nunca lleva -s: «Does she work…?»',
        'Depois de Does, o verbo principal nunca leva -s: «Does she work…?»',
        'Dopo Does il verbo principale non prende mai -s: «Does she work…?»'
      ),
    },
    {
      mistake: 'Where you live?',
      options: ['Where are you live?', 'Where do you live?', 'Where does you live?'],
      answerIndex: 1,
      explanation: line(
        'Put do before you in Present Simple questions: “Where do you live?”',
        'В вопросах Present Simple перед you нужен глагол do: «Where do you live?»',
        'Mettez do devant you dans les questions au Present Simple : « Where do you live? »',
        'Stelle bei Fragen im Present Simple do vor you: „Where do you live?“',
        'Pon do delante de you en preguntas de Present Simple: «Where do you live?»',
        'Ponha do antes de you em perguntas no Present Simple: «Where do you live?»',
        'Metti do prima di you nelle domande al Present Simple: «Where do you live?»'
      ),
    },
    {
      mistake: 'Do he like Italian food?',
      options: [
        'Does he likes Italian food?',
        'Is he like Italian food?',
        'Does he like Italian food?',
      ],
      answerIndex: 2,
      explanation: line(
        'With he, she and it, start the question with Does + base verb: “Does he like…?”',
        'С he, she и it вопрос начинается с Does + начальная форма: «Does he like…?»',
        'Avec he, she et it, commencez par Does + base verbale : « Does he like…? »',
        'Bei he, she und it beginnt die Frage mit Does + Grundform: „Does he like…?“',
        'Con he, she e it, empieza con Does + forma base: «Does he like…?»',
        'Com he, she e it, comece com Does + forma base: «Does he like…?»',
        'Con he, she e it si inizia con Does + forma base: «Does he like…?»'
      ),
    },
    {
      mistake: 'What time opens the shop?',
      options: [
        'What time does the shop open?',
        'What time do the shop open?',
        'What time does open the shop?',
      ],
      answerIndex: 0,
      explanation: line(
        'Keep the order: What time + does + subject (the shop) + base verb (open).',
        'Соблюдайте порядок: What time + does + подлежащее (the shop) + начальная форма (open).',
        'Gardez l’ordre : What time + does + sujet (the shop) + base verbale (open).',
        'Halte die Reihenfolge ein: What time + does + Subjekt (the shop) + Grundform (open).',
        'Mantén el orden: What time + does + sujeto (the shop) + forma base (open).',
        'Mantenha a ordem: What time + does + sujeito (the shop) + forma base (open).',
        'Mantieni l’ordine: What time + does + soggetto (the shop) + forma base (open).'
      ),
    },
    {
      mistake: 'Does Ana have a bike? — Yes, she has.',
      options: ['Yes, she have.', 'Yes, she does.', 'Yes, she do.'],
      answerIndex: 1,
      explanation: line(
        'Match the question’s helper verb Does in the short answer: “Yes, she does.”',
        'Краткий ответ повторяет вспомогательный глагол вопроса Does: «Yes, she does.»',
        'La réponse courte reprend l’auxiliaire Does de la question : « Yes, she does. »',
        'Die Kurzantwort greift das Hilfsverb Does aus der Frage auf: „Yes, she does.“',
        'La respuesta corta repite el auxiliar Does de la pregunta: «Yes, she does.»',
        'A resposta curta repete o auxiliar Does da pergunta: «Yes, she does.»',
        'La risposta breve riprende l’ausiliare Does della domanda: «Yes, she does.»'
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
        'Your brother = he, so use does + base verb go: “How often does your brother go running?”',
        'Your brother = he, поэтому нужно does + начальная форма go: «How often does your brother go running?»',
        'Your brother = he : utilisez does + la base verbale go (« How often does your brother go running? »).',
        'Your brother = he, also nutzt man does + Grundform go: „How often does your brother go running?“',
        'Your brother = he, así que usa does + forma base go: «How often does your brother go running?»',
        'Your brother = he, logo usa-se does + forma base go: «How often does your brother go running?»',
        'Your brother = he, quindi si usa does + forma base go: «How often does your brother go running?»'
      ),
    },
  ],
});
