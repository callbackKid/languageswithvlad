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
        'For yes/no questions with ordinary verbs, begin with Do (I, you, we, they) or Does (he, she, it), then the subject and base verb.',
        'В общих вопросах со смысловыми глаголами сначала ставьте Do (I, you, we, they) или Does (he, she, it), затем подлежащее и начальную форму глагола.',
        'Pour les questions fermées avec un verbe ordinaire, commencez par Do (I, you, we, they) ou Does (he, she, it), puis le sujet et la base verbale.',
        'Bei Ja/Nein-Fragen mit gewöhnlichen Verben steht zuerst Do (I, you, we, they) oder Does (he, she, it), dann das Subjekt und die Grundform.',
        'En las preguntas de sí/no con verbos ordinarios, empieza con Do (I, you, we, they) o Does (he, she, it), luego el sujeto y la forma base.',
        'Nas perguntas de sim/não com verbos comuns, comece com Do (I, you, we, they) ou Does (he, she, it), depois o sujeito e a forma base.',
        'Nelle domande sì/no con verbi comuni, inizia con Do (I, you, we, they) o Does (he, she, it), poi il soggetto e la forma base.'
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
        'Answer a do/does question with the matching pronoun and auxiliary: “Do you like tea?” — “Yes, I do.” / “No, I don’t.”',
        'На вопрос с do/does отвечайте с соответствующим местоимением и вспомогательным глаголом: «Do you like tea?» — «Yes, I do.» / «No, I don’t.»',
        'Répondez à une question avec do/does en utilisant le pronom et l’auxiliaire correspondants : « Do you like tea? » — « Yes, I do. » / « No, I don’t. »',
        'Beantworte Fragen mit do/does mit dem passenden Pronomen und Hilfsverb: „Do you like tea?“ — „Yes, I do.“ / „No, I don’t.“',
        'Responde a una pregunta con do/does con el pronombre y auxiliar correspondientes: «Do you like tea?» — «Yes, I do.» / «No, I don’t.»',
        'Responda a perguntas com do/does usando o pronome e auxiliar correspondentes: «Do you like tea?» — «Yes, I do.» / «No, I don’t.»',
        'Rispondi alle domande con do/does usando il pronome e l’ausiliare corrispondenti: «Do you like tea?» — «Yes, I do.» / «No, I don’t.»'
      ),
      examples: [
        {
          sentence: 'Yes, I do. / No, I don’t.',
          translation: line(
            'An example with the pronoun I. Use do or don’t with I, you, we and they.',
            'Пример с местоимением I. С I, you, we и they используются do или don’t.',
            'Exemple avec le pronom I. Utilisez do ou don’t avec I, you, we et they.',
            'Beispiel mit dem Pronomen I. Verwende do oder don’t bei I, you, we und they.',
            'Ejemplo con el pronombre I. Usa do o don’t con I, you, we y they.',
            'Exemplo com o pronome I. Use do ou don’t com I, you, we e they.',
            'Esempio con il pronome I. Usa do o don’t con I, you, we e they.'
          ),
        },
        {
          sentence: 'Yes, he does. / No, he doesn’t.',
          translation: line(
            'An example with the pronoun he. Use does or doesn’t with he, she and it.',
            'Пример с местоимением he. С he, she и it используются does или doesn’t.',
            'Exemple avec le pronom he. Utilisez does ou doesn’t avec he, she et it.',
            'Beispiel mit dem Pronomen he. Verwende does oder doesn’t bei he, she und it.',
            'Ejemplo con el pronombre he. Usa does o doesn’t con he, she e it.',
            'Exemplo com o pronome he. Use does ou doesn’t com he, she e it.',
            'Esempio con il pronome he. Usa does o doesn’t con he, she e it.'
          ),
        },
      ],
    },
    {
      title: 'Wh-questions word order',
      pattern: 'Question word + do/does + subject + verb?',
      explanation: line(
        'For these questions about an object, place, time, frequency or reason, put the question word first, then do/does + subject + base verb. Subject questions are different: Who lives here?',
        'В этих вопросах о предмете, месте, времени, частотности или причине сначала ставьте вопросительное слово, затем do/does + подлежащее + начальная форма глагола. Вопросы к подлежащему строятся иначе: Who lives here?',
        'Dans ces questions sur un objet, un lieu, un moment, une fréquence ou une raison, placez le mot interrogatif d’abord, puis do/does + sujet + base verbale. Les questions sur le sujet sont différentes : Who lives here?',
        'Bei diesen Fragen nach Objekt, Ort, Zeit, Häufigkeit oder Grund steht zuerst das Fragewort, dann do/does + Subjekt + Grundform. Subjektfragen sind anders: Who lives here?',
        'En estas preguntas sobre un objeto, lugar, tiempo, frecuencia o motivo, pon primero la palabra interrogativa, luego do/does + sujeto + forma base. Las preguntas sobre el sujeto son distintas: Who lives here?',
        'Nestas perguntas sobre um objeto, lugar, tempo, frequência ou motivo, coloque primeiro a palavra interrogativa, depois do/does + sujeito + forma base. As perguntas sobre o sujeito são diferentes: Who lives here?',
        'In queste domande su oggetto, luogo, tempo, frequenza o motivo, metti prima la parola interrogativa, poi do/does + soggetto + forma base. Le domande sul soggetto sono diverse: Who lives here?'
      ),
      examples: [
        {
          sentence: 'Where does your sister work?',
          translation: line(
            'Ask where your sister works.',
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
        'Most Present Simple questions with ordinary verbs use do or does. With be (Are you ready?) or a subject question (Who lives here?), no do is needed.',
        'В большинстве вопросов Present Simple со смысловыми глаголами используются do или does. С be (Are you ready?) и в вопросах к подлежащему (Who lives here?) они не нужны.',
        'La plupart des questions au Present Simple avec un verbe ordinaire utilisent do ou does. Avec be (Are you ready?) ou une question portant sur le sujet (Who lives here?), do n’est pas nécessaire.',
        'Die meisten Fragen im Present Simple mit normalen Verben brauchen do oder does. Bei be (Are you ready?) und Subjektfragen (Who lives here?) braucht man kein do.',
        'La mayoría de las preguntas en Present Simple con verbos ordinarios usan do o does. Con be (Are you ready?) o preguntas sobre el sujeto (Who lives here?), no se necesita do.',
        'A maioria das perguntas no Present Simple com verbos comuns usa do ou does. Com be (Are you ready?) e nas perguntas sobre o sujeito (Who lives here?), não é preciso do.',
        'La maggior parte delle domande al Present Simple con verbi comuni usa do o does. Con be (Are you ready?) o domande sul soggetto (Who lives here?), do non serve.'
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
      title: 'At the station',
      context: line(
        'A traveller asks about the next train.',
        'Пассажир спрашивает о следующем поезде.',
        'Un voyageur demande des informations sur le prochain train.',
        'Ein Reisender fragt nach dem nächsten Zug.',
        'Un viajero pregunta por el próximo tren.',
        'Um viajante pergunta pelo próximo comboio.',
        'Un viaggiatore chiede informazioni sul prossimo treno.'
      ),
      task: line(
        'Ask when a train leaves and where it stops.',
        'Узнайте, когда отправляется поезд и где он останавливается.',
        'Demandez quand part un train et où il s’arrête.',
        'Frage, wann ein Zug abfährt und wo er hält.',
        'Pregunta cuándo sale un tren y dónde para.',
        'Pergunta quando parte o comboio e onde para.',
        'Chiedi quando parte un treno e dove si ferma.'
      ),
      distractors: ['do', 'is'],
      turns: [
        line(
          'Excuse me. What time [does] the train leave?',
          'Извините. Во сколько отправляется поезд?',
          'Excusez-moi. À quelle heure part le train ?',
          'Entschuldigung. Wann fährt der Zug ab?',
          'Perdone. ¿A qué hora sale el tren?',
          'Desculpe. A que horas parte o comboio?',
          'Mi scusi. A che ora parte il treno?'
        ),
        line(
          'At half past ten.',
          'В половине одиннадцатого.',
          'À dix heures et demie.',
          'Um halb elf.',
          'A las diez y media.',
          'Às dez e meia.',
          'Alle dieci e mezza.'
        ),
        line(
          'Does it stop in the city centre?',
          'Он останавливается в центре города?',
          'Il s’arrête au centre-ville ?',
          'Hält er im Stadtzentrum?',
          '¿Para en el centro de la ciudad?',
          'Para no centro da cidade?',
          'Si ferma in centro?'
        ),
        line('Yes, it does.', 'Да.', 'Oui.', 'Ja.', 'Sí.', 'Sim.', 'Sì.'),
        line(
          'Great, thank you.',
          'Отлично, спасибо.',
          'Super, merci.',
          'Prima, danke.',
          'Genial, gracias.',
          'Ótimo, obrigado.',
          'Ottimo, grazie.'
        ),
        line(
          'You’re welcome.',
          'Пожалуйста.',
          'Je vous en prie.',
          'Gern geschehen.',
          'De nada.',
          'De nada.',
          'Prego.'
        ),
      ],
    },
    {
      title: 'Practising languages',
      context: line(
        'Two learners look for a language partner.',
        'Два ученика ищут партнёра для языковой практики.',
        'Deux apprenants cherchent un partenaire de langue.',
        'Zwei Lernende suchen einen Sprachpartner.',
        'Dos estudiantes buscan un compañero de intercambio.',
        'Dois alunos procuram um parceiro para praticar línguas.',
        'Due studenti cercano un partner linguistico.'
      ),
      task: line(
        'Find a partner by asking what languages they speak.',
        'Найдите партнёра, спросив, на каких языках он говорит.',
        'Trouvez un partenaire en lui demandant quelles langues il parle.',
        'Finde einen Partner, indem du nach seinen Sprachen fragst.',
        'Encuentra un compañero preguntando qué idiomas habla.',
        'Encontra um parceiro perguntando que línguas fala.',
        'Trova un partner chiedendo quali lingue parla.'
      ),
      distractors: ['speaks', 'speaking'],
      turns: [
        line(
          'Do you [speak] English?',
          'Ты говоришь по-английски?',
          'Tu parles anglais ?',
          'Sprichst du Englisch?',
          '¿Hablas inglés?',
          'Falas inglês?',
          'Parli inglese?'
        ),
        line(
          'Yes, I do. I study French, too.',
          'Да. Я ещё учу французский.',
          'Oui. J’étudie aussi le français.',
          'Ja. Ich lerne auch Französisch.',
          'Sí. También estudio francés.',
          'Sim. Também estudo francês.',
          'Sì. Studio anche francese.'
        ),
        line(
          'Why do you study French?',
          'Почему ты учишь французский?',
          'Pourquoi tu étudies le français ?',
          'Warum lernst du Französisch?',
          '¿Por qué estudias francés?',
          'Porque estudas francês?',
          'Perché studi il francese?'
        ),
        line(
          'Because I like French music.',
          'Потому что мне нравится французская музыка.',
          'Parce que j’aime la musique française.',
          'Weil ich französische Musik mag.',
          'Porque me gusta la música francesa.',
          'Porque gosto de música francesa.',
          'Perché mi piace la musica francese.'
        ),
        line(
          'Can we study together?',
          'Можем учиться вместе?',
          'On peut étudier ensemble ?',
          'Können wir zusammen lernen?',
          '¿Podemos estudiar juntos?',
          'Podemos estudar juntos?',
          'Possiamo studiare insieme?'
        ),
        line(
          'Yes, on Friday?',
          'Да, в пятницу?',
          'Oui, vendredi ?',
          'Ja, am Freitag?',
          'Sí, ¿el viernes?',
          'Sim, na sexta-feira?',
          'Sì, venerdì?'
        ),
      ],
    },
    {
      title: 'Before the shop closes',
      context: line(
        'A customer checks a shop’s hours.',
        'Покупатель уточняет часы работы магазина.',
        'Un client vérifie les horaires d’un magasin.',
        'Ein Kunde erkundigt sich nach den Öffnungszeiten.',
        'Un cliente comprueba el horario de una tienda.',
        'Um cliente verifica o horário de uma loja.',
        'Un cliente verifica gli orari di un negozio.'
      ),
      task: line(
        'Find out if a shop is open on your free day.',
        'Узнайте, открыт ли магазин в ваш выходной.',
        'Vérifiez si un magasin est ouvert le jour où vous êtes libre.',
        'Finde heraus, ob ein Laden an deinem freien Tag geöffnet ist.',
        'Averigua si una tienda abre en tu día libre.',
        'Descobre se uma loja está aberta no teu dia livre.',
        'Scopri se un negozio è aperto nel tuo giorno libero.'
      ),
      distractors: ['Who', 'Where'],
      turns: [
        line(
          'Does the shop open on Sunday?',
          'Магазин открывается в воскресенье?',
          'Le magasin ouvre le dimanche ?',
          'Öffnet das Geschäft sonntags?',
          '¿Abre la tienda los domingos?',
          'A loja abre ao domingo?',
          'Il negozio apre la domenica?'
        ),
        line('No, it doesn’t.', 'Нет.', 'Non.', 'Nein.', 'No.', 'Não.', 'No.'),
        line(
          '[What time] does it open on Monday?',
          'Во сколько он открывается в понедельник?',
          'À quelle heure ouvre-t-il le lundi ?',
          'Um wie viel Uhr öffnet es montags?',
          '¿A qué hora abre el lunes?',
          'A que horas abre à segunda-feira?',
          'A che ora apre il lunedì?'
        ),
        line(
          'At nine in the morning.',
          'В девять утра.',
          'À neuf heures du matin.',
          'Um neun Uhr morgens.',
          'A las nueve de la mañana.',
          'Às nove da manhã.',
          'Alle nove del mattino.'
        ),
        line(
          'OK, I can come on Monday.',
          'Хорошо, я могу прийти в понедельник.',
          'D’accord, je peux venir lundi.',
          'Okay, ich kann am Montag kommen.',
          'Vale, puedo ir el lunes.',
          'Está bem, posso ir na segunda.',
          'Va bene, posso venire lunedì.'
        ),
        line(
          'See you then!',
          'До встречи!',
          'À lundi !',
          'Bis dann!',
          '¡Hasta entonces!',
          'Até lá!',
          'A lunedì!'
        ),
      ],
    },
    {
      title: 'The way to work',
      context: line(
        'Two colleagues compare their journeys to work.',
        'Коллеги сравнивают, как добираются до работы.',
        'Deux collègues comparent leurs trajets au travail.',
        'Zwei Kollegen vergleichen ihre Arbeitswege.',
        'Dos compañeros comparan sus trayectos al trabajo.',
        'Dois colegas comparam as viagens para o trabalho.',
        'Due colleghi confrontano il tragitto per il lavoro.'
      ),
      task: line(
        'Ask how someone travels to work and why.',
        'Спросите, как и почему человек добирается до работы.',
        'Demandez comment et pourquoi une personne va au travail.',
        'Frage, wie und warum jemand zur Arbeit fährt.',
        'Pregunta cómo va alguien al trabajo y por qué.',
        'Pergunta como vai alguém para o trabalho e porquê.',
        'Chiedi come e perché qualcuno va al lavoro.'
      ),
      distractors: ['drive', 'driving'],
      turns: [
        line(
          'Do you live near work?',
          'Ты живёшь рядом с работой?',
          'Tu habites près de ton travail ?',
          'Wohnst du in der Nähe deiner Arbeit?',
          '¿Vives cerca del trabajo?',
          'Vives perto do trabalho?',
          'Abiti vicino al lavoro?'
        ),
        line(
          'No. I go to work by bus.',
          'Нет. Я езжу на работу на автобусе.',
          'Non. Je vais au travail en bus.',
          'Nein. Ich fahre mit dem Bus zur Arbeit.',
          'No. Voy al trabajo en autobús.',
          'Não. Vou para o trabalho de autocarro.',
          'No. Vado al lavoro in autobus.'
        ),
        line(
          'Does Ana drive?',
          'Ана ездит на машине?',
          'Ana conduit ?',
          'Fährt Ana mit dem Auto?',
          '¿Conduce Ana?',
          'A Ana conduz?',
          'Ana guida?'
        ),
        line(
          'No, she [doesn’t]. She goes by train.',
          'Нет. Она ездит на поезде.',
          'Non. Elle prend le train.',
          'Nein. Sie fährt mit dem Zug.',
          'No. Va en tren.',
          'Não. Vai de comboio.',
          'No. Va in treno.'
        ),
        line('Why?', 'Почему?', 'Pourquoi ?', 'Warum?', '¿Por qué?', 'Porquê?', 'Perché?'),
        line(
          'Because she lives near the station.',
          'Потому что она живёт рядом со станцией.',
          'Parce qu’elle habite près de la gare.',
          'Weil sie in der Nähe des Bahnhofs wohnt.',
          'Porque vive cerca de la estación.',
          'Porque vive perto da estação.',
          'Perché abita vicino alla stazione.'
        ),
      ],
    },
  ],
  choiceExercise: [
    {
      prompt: 'Does the train stop in the city centre?',
      options: ['Yes, I am.', 'Yes, it does.', 'Yes, they do.'],
      answerIndex: 1,
      completed: 'Yes, it does.',
      explanation: line(
        'Use it does to answer about the train.',
        'Отвечайте о поезде с it does.',
        'Utilisez it does pour répondre sur le train.',
        'Benutze it does für die Antwort über den Zug.',
        'Usa it does para responder sobre el tren.',
        'Usa it does para responder sobre o comboio.',
        'Usa it does per rispondere sul treno.'
      ),
    },
    {
      prompt: 'Why do you study English?',
      options: ['At nine o’clock.', 'Near the station.', 'Because I like languages.'],
      answerIndex: 2,
      completed: 'Because I like languages.',
      explanation: line(
        'Use because to give the reason.',
        'Используйте because, чтобы назвать причину.',
        'Utilisez because pour donner la raison.',
        'Benutze because, um den Grund zu nennen.',
        'Usa because para dar el motivo.',
        'Usa because para dar o motivo.',
        'Usa because per indicare il motivo.'
      ),
    },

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
        'Ask someone about their brother’s workplace (where / does / your brother / work).',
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
