import { line } from './buildLesson';
import { buildRichLesson } from './buildRichLesson';

export default buildRichLesson({
  id: 'dailyRoutine',
  intro: line(
    'Describe your day from morning to night with everyday routine verbs, and tell the time with at, half past, quarter past and quarter to.',
    'Описывайте свой день с утра до вечера с помощью повседневных глаголов и называйте время с at, half past, quarter past и quarter to.',
    'Décrivez votre journée du matin au soir avec les verbes de la routine et donnez l’heure avec at, half past, quarter past et quarter to.',
    'Beschreibe deinen Tag von morgens bis abends mit Alltagsverben und gib die Uhrzeit mit at, half past, quarter past und quarter to an.',
    'Describe tu día de la mañana a la noche con verbos cotidianos y di la hora con at, half past, quarter past y quarter to.',
    'Descreva o seu dia de manhã à noite com verbos de rotina e diga as horas com at, half past, quarter past e quarter to.',
    'Descrivi la tua giornata dalla mattina alla sera con i verbi della routine e di’ l’ora con at, half past, quarter past e quarter to.'
  ),
  grammarRules: [
    {
      title: 'Telling the time',
      pattern: 'at 7:00 · half past · quarter to',
      explanation: line(
        'Use at before a clock time. Say seven o’clock (7:00), quarter past seven (7:15), half past seven (7:30) and quarter to eight (7:45).',
        'Перед точным временем ставьте предлог at. Говорите seven o’clock (7:00), quarter past seven (7:15), half past seven (7:30) и quarter to eight (7:45).',
        'Utilisez at devant une heure précise : seven o’clock (7h00), quarter past seven (7h15), half past seven (7h30) et quarter to eight (7h45).',
        'Vor Uhrzeiten steht at: seven o’clock (7:00), quarter past seven (7:15), half past seven (7:30) und quarter to eight (7:45).',
        'Usa at antes de una hora exacta: seven o’clock (7:00), quarter past seven (7:15), half past seven (7:30) y quarter to eight (7:45).',
        'Use at antes das horas: seven o’clock (7:00), quarter past seven (7:15), half past seven (7:30) e quarter to eight (7:45).',
        'Usa at prima dell’ora: seven o’clock (7:00), quarter past seven (7:15), half past seven (7:30) e quarter to eight (7:45).'
      ),
      examples: [
        {
          sentence: 'I wake up at half past six.',
          translation: line(
            'My alarm goes off at 6:30.',
            'Я просыпаюсь в полседьмого.',
            'Je me réveille à six heures et demie.',
            'Ich wache um halb sieben auf.',
            'Me despierto a las seis y media.',
            'Eu acordo às seis e meia.',
            'Mi sveglio alle sei e mezza.'
          ),
        },
        {
          sentence: 'Our meeting starts at quarter to ten.',
          translation: line(
            'The meeting begins at 9:45.',
            'Наша встреча начинается без пятнадцати десять.',
            'Notre réunion commence à dix heures moins le quart.',
            'Unser Treffen beginnt um Viertel vor zehn.',
            'Nuestra reunión empieza a las diez menos cuarto.',
            'A nossa reunião começa às dez menos um quarto.',
            'La nostra riunione inizia alle dieci meno un quarto.'
          ),
        },
        {
          sentence: 'She gets home at six o’clock.',
          translation: line(
            'She arrives home at 6:00.',
            'Она приходит домой в шесть часов.',
            'Elle rentre chez elle à six heures.',
            'Sie kommt um sechs Uhr nach Hause.',
            'Ella llega a casa a las seis en punto.',
            'Ela chega a casa às seis em ponto.',
            'Lei torna a casa alle sei in punto.'
          ),
        },
      ],
    },
    {
      title: 'Time prepositions: at, in, on',
      pattern: 'at 8:00 · in the morning · on Monday',
      explanation: line(
        'Use at for times and night (at night), in for parts of the day (in the morning / afternoon / evening), and on for days (on Mondays).',
        'Используйте at для времени и ночи (at night), in для частей дня (in the morning / afternoon / evening) и on для дней недели (on Mondays).',
        'Utilisez at pour l’heure et la nuit (at night), in pour les moments de la journée (in the morning / afternoon / evening) et on pour les jours (on Mondays).',
        'Verwende at für Uhrzeiten und die Nacht (at night), in für Tageszeiten (in the morning / afternoon / evening) und on für Wochentage (on Mondays).',
        'Usa at para horas y la noche (at night), in para partes del día (in the morning / afternoon / evening) y on para días (on Mondays).',
        'Use at para horas e a noite (at night), in para partes do dia (in the morning / afternoon / evening) e on para dias (on Mondays).',
        'Usa at per l’ora e la notte (at night), in per le parti del giorno (in the morning / afternoon / evening) e on per i giorni (on Mondays).'
      ),
      examples: [
        {
          sentence: 'I have a shower in the morning.',
          translation: line(
            'I shower after waking up.',
            'Я принимаю душ утром.',
            'Je prends une douche le matin.',
            'Ich dusche morgens.',
            'Me ducho por la mañana.',
            'Tomo duche de manhã.',
            'Faccio la doccia la mattina.'
          ),
        },
        {
          sentence: 'He finishes work early on Fridays.',
          translation: line(
            'His Friday workday ends early.',
            'По пятницам он рано заканчивает работу.',
            'Le vendredi, il finit le travail tôt.',
            'Freitags macht er früh Feierabend.',
            'Los viernes termina de trabajar temprano.',
            'Às sextas ele acaba o trabalho cedo.',
            'Il venerdì finisce di lavorare presto.'
          ),
        },
        {
          sentence: 'We read in bed at night.',
          translation: line(
            'We read before sleeping.',
            'Ночью мы читаем в постели.',
            'La nuit, nous lisons au lit.',
            'Nachts lesen wir im Bett.',
            'Por la noche leemos en la cama.',
            'À noite lemos na cama.',
            'Di notte leggiamo a letto.'
          ),
        },
      ],
    },
    {
      title: 'Everyday routine collocations',
      pattern: 'have breakfast · go to bed · get dressed',
      explanation: line(
        'English uses fixed verb pairs for routines: have breakfast/lunch/dinner, have a shower, get up, get dressed, and go to bed (no “the” before bed or work).',
        'Для распорядка дня в английском используются устойчивые сочетания: have breakfast/lunch/dinner, have a shower, get up, get dressed, go to bed (без артикля «the» перед bed и work).',
        'L’anglais utilise des expressions figées : have breakfast/lunch/dinner, have a shower, get up, get dressed et go to bed (sans « the » devant bed ou work).',
        'Im Englischen gibt es feste Verbindungen: have breakfast/lunch/dinner, have a shower, get up, get dressed und go to bed (ohne „the“ vor bed oder work).',
        'El inglés usa expresiones fijas: have breakfast/lunch/dinner, have a shower, get up, get dressed y go to bed (sin «the» antes de bed o work).',
        'O inglês usa expressões fixas: have breakfast/lunch/dinner, have a shower, get up, get dressed e go to bed (sem «the» antes de bed ou work).',
        'L’inglese usa espressioni fisse: have breakfast/lunch/dinner, have a shower, get up, get dressed e go to bed (senza «the» prima di bed o work).'
      ),
      examples: [
        {
          sentence: 'She leaves home at quarter past eight.',
          translation: line(
            'She walks out of her house at 8:15.',
            'Она выходит из дома в четверть девятого.',
            'Elle quitte la maison à huit heures et quart.',
            'Sie verlässt das Haus um Viertel nach acht.',
            'Sale de casa a las ocho y cuarto.',
            'Ela sai de casa às oito e um quarto.',
            'Esce di casa alle otto e un quarto.'
          ),
        },
        {
          sentence: 'We have lunch together at one.',
          translation: line(
            'We eat our midday meal at 1:00.',
            'Мы обедаем вместе в час.',
            'Nous déjeunons ensemble à une heure.',
            'Wir essen um eins zusammen zu Mittag.',
            'Almorzamos juntos a la una.',
            'Almoçamos juntos à uma hora.',
            'Pranziamo insieme all’una.'
          ),
        },
      ],
    },
  ],
  contrasts: [
    {
      first: 'I go to bed at eleven.',
      second: 'I go to the bed at eleven.',
      wrong: 'second',
      note: line(
        'Say go to bed, go to work and go home without “the” (and home needs no “to”).',
        'Говорите go to bed, go to work и go home без артикля «the» (а перед home не нужно и «to»).',
        'Dites go to bed, go to work et go home sans « the » (et sans « to » devant home).',
        'Sage go to bed, go to work und go home ohne „the“ (und vor home steht kein „to“).',
        'Di go to bed, go to work y go home sin «the» (y sin «to» antes de home).',
        'Diga go to bed, go to work e go home sem «the» (e sem «to» antes de home).',
        'Di’ go to bed, go to work e go home senza «the» (e senza «to» prima di home).'
      ),
    },
    {
      first: 'He gets up at seven.',
      second: 'He wakes up at seven.',
      note: line(
        'Wake up = open your eyes; get up = actually leave the bed.',
        'Wake up — проснуться (открыть глаза), get up — встать с постели.',
        'Wake up = ouvrir les yeux ; get up = sortir du lit.',
        'Wake up = aufwachen (Augen öffnen); get up = aus dem Bett aufstehen.',
        'Wake up = despertarse (abrir los ojos); get up = levantarse de la cama.',
        'Wake up = acordar (abrir os olhos); get up = levantar-se da cama.',
        'Wake up = svegliarsi (aprire gli occhi); get up = alzarsi dal letto.'
      ),
    },
    {
      first: 'I have breakfast at eight.',
      second: 'I do breakfast at eight.',
      wrong: 'second',
      note: line(
        'Use have (or eat) for meals: have breakfast, have lunch, have dinner.',
        'Для приёмов пищи используйте have (или eat): have breakfast, have lunch, have dinner.',
        'Utilisez have (ou eat) pour les repas : have breakfast, have lunch, have dinner.',
        'Nutze have (oder eat) für Mahlzeiten: have breakfast, have lunch, have dinner.',
        'Usa have (o eat) para las comidas: have breakfast, have lunch, have dinner.',
        'Use have (ou eat) para as refeições: have breakfast, have lunch, have dinner.',
        'Usa have (o eat) per i pasti: have breakfast, have lunch, have dinner.'
      ),
    },
  ],
  words: [
    {
      word: 'wake up',
      example: 'I wake up at half past six.',
      meaning: line(
        'stop sleeping',
        'просыпаться',
        'se réveiller',
        'aufwachen',
        'despertarse',
        'acordar',
        'svegliarsi'
      ),
    },
    {
      word: 'get up',
      example: 'She gets up five minutes later.',
      meaning: line(
        'leave your bed',
        'вставать с постели',
        'se lever',
        'aufstehen',
        'levantarse',
        'levantar-se',
        'alzarsi'
      ),
    },
    {
      word: 'have a shower',
      example: 'He has a shower before breakfast.',
      meaning: line(
        'wash under running water',
        'принимать душ',
        'prendre une douche',
        'duschen',
        'ducharse',
        'tomar duche',
        'fare la doccia'
      ),
    },
    {
      word: 'get dressed',
      example: 'The children get dressed quickly.',
      meaning: line(
        'put on your clothes',
        'одеваться',
        's’habiller',
        'sich anziehen',
        'vestirse',
        'vestir-se',
        'vestirsi'
      ),
    },
    {
      word: 'have breakfast',
      example: 'We have breakfast at seven thirty.',
      meaning: line(
        'eat the morning meal',
        'завтракать',
        'prendre le petit-déjeuner',
        'frühstücken',
        'desayunar',
        'tomar o pequeno-almoço',
        'fare colazione'
      ),
    },
    {
      word: 'leave home',
      example: 'I leave home at quarter past eight.',
      meaning: line(
        'go out of your house',
        'выходить из дома',
        'quitter la maison',
        'das Haus verlassen',
        'salir de casa',
        'sair de casa',
        'uscire di casa'
      ),
    },
    {
      word: 'have lunch',
      example: 'They have lunch at one o’clock.',
      meaning: line(
        'eat the midday meal',
        'обедать',
        'déjeuner',
        'zu Mittag essen',
        'almorzar',
        'almoçar',
        'pranzare'
      ),
    },
    {
      word: 'finish work',
      example: 'He finishes work at half past five.',
      meaning: line(
        'end your workday',
        'заканчивать работу',
        'finir le travail',
        'Feierabend machen',
        'terminar de trabajar',
        'acabar o trabalho',
        'finire di lavorare'
      ),
    },
    {
      word: 'go home',
      example: 'After class, I go home by bus.',
      meaning: line(
        'return to your house',
        'идти / ехать домой',
        'rentrer chez soi',
        'nach Hause gehen',
        'volver a casa',
        'ir para casa',
        'tornare a casa'
      ),
    },
    {
      word: 'go to bed',
      example: 'We go to bed at eleven o’clock.',
      meaning: line(
        'lie down to sleep',
        'ложиться спать',
        'aller au lit',
        'ins Bett gehen',
        'acostarse',
        'ir para a cama',
        'andare a letto'
      ),
    },
  ],
  phrases: [
    {
      title: 'Telling the time',
      phrases: [
        'It’s seven o’clock.',
        'It’s quarter past eight.',
        'It’s half past nine.',
        'It’s quarter to ten.',
      ],
    },
    {
      title: 'My day in order',
      phrases: [
        'First, I wake up and have a shower.',
        'Then I get dressed and have breakfast.',
        'In the afternoon, I finish work at five.',
        'At night, I read and go to bed at eleven.',
      ],
    },
  ],
  dialogues: [
    {
      title: 'Early bird',
      distractors: ['in', 'on'],
      turns: [
        line(
          'What time do you wake up on weekdays?',
          'Во сколько ты просыпаешься по будням?',
          'À quelle heure te réveilles-tu en semaine ?',
          'Wann wachst du unter der Woche auf?',
          '¿A qué hora te despiertas entre semana?',
          'A que horas acordas nos dias úteis?',
          'A che ora ti svegli nei giorni feriali?'
        ),
        line(
          'I wake up [at] half past six, and I get up ten minutes later.',
          'Я просыпаюсь в полседьмого, а встаю через десять минут.',
          'Je me réveille à six heures et demie, et je me lève dix minutes plus tard.',
          'Ich wache um halb sieben auf und stehe zehn Minuten später auf.',
          'Me despierto a las seis y media y me levanto diez minutos después.',
          'Acordo às seis e meia e levanto-me dez minutos depois.',
          'Mi sveglio alle sei e mezza e mi alzo dieci minuti dopo.'
        ),
        line(
          'That’s early! When do you leave home?',
          'Рано! Когда ты выходишь из дома?',
          'C’est tôt ! Quand pars-tu de chez toi ?',
          'Das ist früh! Wann verlässt du das Haus?',
          '¡Qué temprano! ¿Cuándo sales de casa?',
          'Isso é cedo! Quando sais de casa?',
          'Che presto! Quando esci di casa?'
        ),
        line(
          'At quarter [to] eight. My train leaves at eight o’clock.',
          'Без пятнадцати восемь. Мой поезд отходит в восемь.',
          'À huit heures moins le quart. Mon train part à huit heures.',
          'Um Viertel vor acht. Mein Zug fährt um acht Uhr ab.',
          'A las ocho menos cuarto. Mi tren sale a las ocho.',
          'Às oito menos um quarto. O meu comboio parte às oito.',
          'Alle otto meno un quarto. Il mio treno parte alle otto.'
        ),
      ],
    },
    {
      title: 'Lunch break',
      distractors: ['make', 'to'],
      turns: [
        line(
          'I’m hungry! What time is it now?',
          'Я голоден! Который сейчас час?',
          'J’ai faim ! Quelle heure est-il maintenant ?',
          'Ich habe Hunger! Wie spät ist es jetzt?',
          '¡Tengo hambre! ¿Qué hora es ahora?',
          'Estou com fome! Que horas são agora?',
          'Ho fame! Che ore sono adesso?'
        ),
        line(
          'It’s quarter [past] twelve.',
          'Четверть первого.',
          'Il est midi et quart.',
          'Es ist Viertel nach zwölf.',
          'Son las doce y cuarto.',
          'É meio-dia e um quarto.',
          'Sono le dodici e un quarto.'
        ),
        line(
          'Great. Let’s [have] lunch at half past twelve.',
          'Отлично. Давай пообедаем в полпервого.',
          'Super. Déjeunons à midi et demie.',
          'Super. Lass uns um halb eins zu Mittag essen.',
          'Genial. Almorcemos a las doce y media.',
          'Ótimo. Vamos almoçar ao meio-dia e meia.',
          'Ottimo. Pranziamo a mezzogiorno e mezza.'
        ),
        line(
          'Good idea. There’s a nice café across the street.',
          'Хорошая идея. Через дорогу есть отличное кафе.',
          'Bonne idée. Il y a un café sympa en face.',
          'Gute Idee. Gegenüber gibt es ein schönes Café.',
          'Buena idea. Hay un buen café enfrente.',
          'Boa ideia. Há um bom café do outro lado da rua.',
          'Buona idea. C’è un bel bar dall’altra parte della strada.'
        ),
      ],
    },
    {
      title: 'After work',
      distractors: ['to', 'the'],
      turns: [
        line(
          'When do you finish work today?',
          'Когда ты сегодня заканчиваешь работу?',
          'Quand finis-tu le travail aujourd’hui ?',
          'Wann machst du heute Feierabend?',
          '¿Cuándo terminas de trabajar hoy?',
          'Quando acabas o trabalho hoje?',
          'Quando finisci di lavorare oggi?'
        ),
        line(
          'I finish work at five, then I go [home] and cook dinner.',
          'Я заканчиваю работу в пять, потом иду домой и готовлю ужин.',
          'Je finis le travail à cinq heures, puis je rentre et je prépare le dîner.',
          'Ich mache um fünf Feierabend, gehe dann nach Hause und koche Abendessen.',
          'Termino a las cinco, luego vuelvo a casa y preparo la cena.',
          'Acabo o trabalho às cinco, depois vou para casa e faço o jantar.',
          'Finisco alle cinque, poi torno a casa e cucino la cena.'
        ),
        line(
          'Do you go to bed early?',
          'Ты рано ложишься спать?',
          'Tu te couches tôt ?',
          'Gehst du früh ins Bett?',
          '¿Te acuestas temprano?',
          'Deitas-te cedo?',
          'Vai a letto presto?'
        ),
        line(
          'Usually at half past ten, because I read [at] night.',
          'Обычно в пол-одиннадцатого, потому что ночью я читаю.',
          'D’habitude à dix heures et demie, parce que je lis la nuit.',
          'Normalerweise um halb elf, weil ich nachts lese.',
          'Normalmente a las diez y media, porque leo por la noche.',
          'Normalmente às dez e meia, porque leio à noite.',
          'Di solito alle dieci e mezza, perché leggo di notte.'
        ),
      ],
    },
    {
      title: 'Sunday mornings',
      distractors: ['at', 'does'],
      turns: [
        line(
          'What do you do [in] the morning on Sundays?',
          'Что ты делаешь утром по воскресеньям?',
          'Que fais-tu le dimanche matin ?',
          'Was machst du sonntagmorgens?',
          '¿Qué haces los domingos por la mañana?',
          'O que fazes aos domingos de manhã?',
          'Cosa fai la domenica mattina?'
        ),
        line(
          'I sleep late! I get [up] at nine o’clock.',
          'Я долго сплю! Встаю в девять часов.',
          'Je fais la grasse matinée ! Je me lève à neuf heures.',
          'Ich schlafe lange! Ich stehe um neun Uhr auf.',
          '¡Duermo hasta tarde! Me levanto a las nueve.',
          'Durmo até tarde! Levanto-me às nove horas.',
          'Dormo fino a tardi! Mi alzo alle nove.'
        ),
        line(
          'And then?',
          'А потом?',
          'Et ensuite ?',
          'Und danach?',
          '¿Y después?',
          'E depois?',
          'E poi?'
        ),
        line(
          'I have a shower, get dressed and make pancakes.',
          'Я принимаю душ, одеваюсь и пеку блинчики.',
          'Je prends une douche, je m’habille et je fais des crêpes.',
          'Ich dusche, ziehe mich an und mache Pfannkuchen.',
          'Me ducho, me visto y hago tortitas.',
          'Tomo duche, visto-me e faço panquecas.',
          'Faccio la doccia, mi vesto e preparo i pancake.'
        ),
      ],
    },
  ],
  choiceExercise: [
    {
      prompt: 'The train leaves ___ half past eight.',
      options: ['in', 'at', 'on'],
      answerIndex: 1,
      completed: 'The train leaves at half past eight.',
      explanation: line(
        'Always use at before clock times: at half past eight.',
        'Перед точным временем всегда ставится предлог at: at half past eight.',
        'On utilise toujours at devant une heure : at half past eight.',
        'Vor Uhrzeiten steht immer at: at half past eight.',
        'Siempre se usa at delante de una hora: at half past eight.',
        'Usa-se sempre at antes das horas: at half past eight.',
        'Davanti all’ora si usa sempre at: at half past eight.'
      ),
    },
    {
      prompt: 'It’s 7:45 — it’s ___ eight.',
      options: ['quarter past', 'half past', 'quarter to'],
      answerIndex: 2,
      completed: 'It’s 7:45 — it’s quarter to eight.',
      explanation: line(
        '7:45 is 15 minutes before 8:00, so say quarter to eight.',
        '7:45 — это без пятнадцати восемь: quarter to eight.',
        '7h45, c’est 15 minutes avant 8h00 : quarter to eight.',
        '7:45 ist 15 Minuten vor 8:00 Uhr: quarter to eight.',
        'Las 7:45 son quince minutos antes de las 8:00: quarter to eight.',
        '7:45 são quinze minutos antes das 8:00: quarter to eight.',
        'Le 7:45 sono quindici minuti prima delle 8:00: quarter to eight.'
      ),
    },
    {
      prompt: 'She ___ breakfast at seven thirty.',
      options: ['does', 'has', 'makes'],
      answerIndex: 1,
      completed: 'She has breakfast at seven thirty.',
      explanation: line(
        'Use have/has for meals: she has breakfast.',
        'С приёмами пищи используется have/has: she has breakfast.',
        'Pour les repas, on utilise have/has : she has breakfast.',
        'Für Mahlzeiten verwendet man have/has: she has breakfast.',
        'Para las comidas se usa have/has: she has breakfast.',
        'Para as refeições usa-se have/has: she has breakfast.',
        'Per i pasti si usa have/has: she has breakfast.'
      ),
    },
    {
      prompt: 'I study English ___ the evening.',
      options: ['at', 'on', 'in'],
      answerIndex: 2,
      completed: 'I study English in the evening.',
      explanation: line(
        'Use in with morning, afternoon and evening: in the evening.',
        'С morning, afternoon и evening используется in: in the evening.',
        'On emploie in avec morning, afternoon et evening : in the evening.',
        'Mit morning, afternoon und evening steht in: in the evening.',
        'Se usa in con morning, afternoon y evening: in the evening.',
        'Usa-se in com morning, afternoon e evening: in the evening.',
        'Con morning, afternoon ed evening si usa in: in the evening.'
      ),
    },
    {
      prompt: 'After work, he goes ___ by bike.',
      options: ['home', 'to home', 'the home'],
      answerIndex: 0,
      completed: 'After work, he goes home by bike.',
      explanation: line(
        'Go home never uses “to” or “the”.',
        'Выражение go home употребляется без «to» и без «the».',
        'Go home ne prend jamais « to » ni « the ».',
        'Go home steht immer ohne „to“ und ohne „the“.',
        'Go home nunca lleva «to» ni «the».',
        'Go home nunca leva «to» nem «the».',
        'Go home non vuole mai «to» né «the».'
      ),
    },
    {
      prompt: 'We don’t work ___ Saturdays.',
      options: ['in', 'at', 'on'],
      answerIndex: 2,
      completed: 'We don’t work on Saturdays.',
      explanation: line(
        'Use on with days of the week: on Saturdays.',
        'С днями недели используется предлог on: on Saturdays.',
        'On emploie on avec les jours de la semaine : on Saturdays.',
        'Bei Wochentagen steht on: on Saturdays.',
        'Se usa on con los días de la semana: on Saturdays.',
        'Usa-se on com os dias da semana: on Saturdays.',
        'Con i giorni della settimana si usa on: on Saturdays.'
      ),
    },
  ],
  sentenceExercise: [
    {
      translation: line(
        'Say you stop sleeping at 6:30 (wake up / half past six).',
        'Я просыпаюсь в полседьмого.',
        'Je me réveille à six heures et demie.',
        'Ich wache um halb sieben auf.',
        'Me despierto a las seis y media.',
        'Eu acordo às seis e meia.',
        'Mi sveglio alle sei e mezza.'
      ),
      tokens: ['I', 'wake', 'up', 'at', 'half', 'past', 'six.'],
      sentence: 'I wake up at half past six.',
      explanation: line(
        'Put the time phrase at the end: at half past six.',
        'Указание времени ставьте в конце: at half past six.',
        'Placez l’heure à la fin : at half past six.',
        'Die Uhrzeit steht am Satzende: at half past six.',
        'Coloca la hora al final: at half past six.',
        'Coloque a hora no fim: at half past six.',
        'Metti l’ora alla fine della frase: at half past six.'
      ),
    },
    {
      translation: line(
        'Say she walks out of her house at 8:15 (leave home / quarter past eight).',
        'Она выходит из дома в четверть девятого.',
        'Elle quitte la maison à huit heures et quart.',
        'Sie verlässt das Haus um Viertel nach acht.',
        'Ella sale de casa a las ocho y cuarto.',
        'Ela sai de casa às oito e um quarto.',
        'Lei esce di casa alle otto e un quarto.'
      ),
      tokens: ['She', 'leaves', 'home', 'at', 'quarter', 'past', 'eight.'],
      sentence: 'She leaves home at quarter past eight.',
      explanation: line(
        'Add -s to leave with she (leaves home) and use at before the clock time: “She leaves home at quarter past eight.”',
        'С she к глаголу добавляется -s (leaves home), а перед точным временем ставится at: «She leaves home at quarter past eight.»',
        'Avec she, le verbe prend -s (leaves home), et l’heure est précédée de at : « She leaves home at quarter past eight. »',
        'Bei she bekommt das Verb ein -s (leaves home), und vor der Uhrzeit steht at: „She leaves home at quarter past eight.“',
        'Con she, el verbo lleva -s (leaves home) y la hora va precedida de at: «She leaves home at quarter past eight.»',
        'Com she, o verbo leva -s (leaves home) e a hora é precedida de at: «She leaves home at quarter past eight.»',
        'Con she il verbo prende la -s (leaves home) e l’ora è preceduta da at: «She leaves home at quarter past eight.»'
      ),
    },
    {
      translation: line(
        'Say you take a shower in the morning.',
        'Я принимаю душ утром.',
        'Je prends une douche le matin.',
        'Ich dusche morgens.',
        'Me ducho por la mañana.',
        'Tomo duche de manhã.',
        'Faccio la doccia la mattina.'
      ),
      tokens: ['I', 'have', 'a', 'shower', 'in', 'the', 'morning.'],
      sentence: 'I have a shower in the morning.',
      explanation: line(
        'Use have a shower and in the morning.',
        'Используйте have a shower и in the morning.',
        'On dit have a shower et in the morning.',
        'Man sagt have a shower und in the morning.',
        'Se dice have a shower e in the morning.',
        'Diz-se have a shower e in the morning.',
        'Si dice have a shower e in the morning.'
      ),
    },
    {
      translation: line(
        'Say we eat our midday meal at 1:00 (have lunch).',
        'Мы обедаем в час дня.',
        'Nous déjeunons à une heure.',
        'Wir essen um ein Uhr zu Mittag.',
        'Almorzamos a la una.',
        'Almoçamos à uma hora.',
        'Pranziamo all’una.'
      ),
      tokens: ['We', 'have', 'lunch', 'at', 'one', 'o’clock.'],
      sentence: 'We have lunch at one o’clock.',
      explanation: line(
        'Have lunch takes no article, and clock times take at.',
        'Have lunch употребляется без артикля, а время — с предлогом at.',
        'Have lunch s’emploie sans article, et l’heure prend at.',
        'Have lunch steht ohne Artikel und die Uhrzeit mit at.',
        'Have lunch va sin artículo y la hora lleva at.',
        'Have lunch não leva artigo e a hora leva at.',
        'Have lunch non vuole articolo e l’ora prende at.'
      ),
    },
    {
      translation: line(
        'Say he ends his workday at 5:30 (finish work).',
        'Он заканчивает работу в полшестого.',
        'Il finit le travail à cinq heures et demie.',
        'Er beendet die Arbeit um halb sechs.',
        'Él termina de trabajar a las cinco y media.',
        'Ele acaba o trabalho às cinco e meia.',
        'Lui finisce di lavorare alle cinque e mezza.'
      ),
      tokens: ['He', 'finishes', 'work', 'at', 'half', 'past', 'five.'],
      sentence: 'He finishes work at half past five.',
      explanation: line(
        'Finish ends in -sh, so he takes -es: finishes work.',
        'Глагол finish оканчивается на -sh, поэтому с he добавляем -es: finishes work.',
        'Finish se termine par -sh, donc on écrit finishes work avec he.',
        'Finish endet auf -sh, daher heißt es bei he finishes work.',
        'Finish termina en -sh, así que con he se escribe finishes work.',
        'Finish termina em -sh, por isso com he escreve-se finishes work.',
        'Finish termina in -sh, quindi con he diventa finishes work.'
      ),
    },
    {
      translation: line(
        'Say they lie down to sleep at 11:00 (go to bed).',
        'Они ложатся спать в одиннадцать.',
        'Ils vont au lit à onze heures.',
        'Sie gehen um elf Uhr ins Bett.',
        'Se acuestan a las once.',
        'Eles vão dormir às onze horas.',
        'Vanno a letto alle undici.'
      ),
      tokens: ['They', 'go', 'to', 'bed', 'at', 'eleven.'],
      sentence: 'They go to bed at eleven.',
      explanation: line(
        'Go to bed never uses “the”.',
        'В выражении go to bed артикль «the» не нужен.',
        'L’expression go to bed ne prend pas d’article.',
        'Bei go to bed steht kein Artikel.',
        'La expresión go to bed no lleva artículo.',
        'A expressão go to bed não leva artigo.',
        'L’espressione go to bed non vuole l’articolo.'
      ),
    },
  ],
  spotFixExercise: [
    {
      mistake: 'I go to the bed at eleven.',
      options: ['I go to bed at eleven.', 'I go bed at eleven.', 'I go in bed at eleven.'],
      answerIndex: 0,
      explanation: line(
        'Say go to bed (no “the”) when you mean going to sleep.',
        'Чтобы сказать «ложиться спать», говорите go to bed (без «the»).',
        'On dit go to bed (sans « the ») pour aller se coucher.',
        'Man sagt go to bed (ohne „the“), wenn man schlafen geht.',
        'Di go to bed (sin «the») cuando te refieres a irte a dormir.',
        'Diga go to bed (sem «the») para ir dormir.',
        'Di’ go to bed (senza «the») per andare a dormire.'
      ),
    },
    {
      mistake: 'She goes to home at six.',
      options: ['She goes at home at six.', 'She goes home at six.', 'She go home at six.'],
      answerIndex: 1,
      explanation: line(
        'Never put “to” before home after go: She goes home.',
        'После go перед home предлог «to» не ставится: She goes home.',
        'On ne met jamais « to » devant home après go : She goes home.',
        'Nach go steht vor home kein „to“: She goes home.',
        'Nunca pongas «to» antes de home después de go: She goes home.',
        'Nunca ponha «to» antes de home depois de go: She goes home.',
        'Non si mette mai «to» prima di home dopo go: She goes home.'
      ),
    },
    {
      mistake: 'My class starts in nine o’clock.',
      options: [
        'My class starts on nine o’clock.',
        'My class starts to nine o’clock.',
        'My class starts at nine o’clock.',
      ],
      answerIndex: 2,
      explanation: line(
        'Clock times always take at: at nine o’clock.',
        'С точным временем всегда используется предлог at: at nine o’clock.',
        'Les heures précises demandent toujours at : at nine o’clock.',
        'Bei Uhrzeiten steht immer at: at nine o’clock.',
        'Las horas exactas siempre llevan at: at nine o’clock.',
        'As horas exatas levam sempre at: at nine o’clock.',
        'Con l’ora precisa si usa sempre at: at nine o’clock.'
      ),
    },
    {
      mistake: 'He does breakfast at half past seven.',
      options: [
        'He has breakfast at half past seven.',
        'He have breakfast at half past seven.',
        'He is breakfast at half past seven.',
      ],
      answerIndex: 0,
      explanation: line(
        'Use have/has for meals: He has breakfast.',
        'Для приёмов пищи используйте have/has: He has breakfast.',
        'Pour les repas, utilisez have/has : He has breakfast.',
        'Für Mahlzeiten nutzt man have/has: He has breakfast.',
        'Para las comidas se usa have/has: He has breakfast.',
        'Para as refeições usa-se have/has: He has breakfast.',
        'Per i pasti si usa have/has: He has breakfast.'
      ),
    },
    {
      mistake: 'I read a book in night.',
      options: ['I read a book on night.', 'I read a book at night.', 'I read a book to night.'],
      answerIndex: 1,
      explanation: line(
        'Say in the morning/afternoon/evening, but at night.',
        'Говорите in the morning/afternoon/evening, но at night.',
        'On dit in the morning/afternoon/evening, mais at night.',
        'Man sagt in the morning/afternoon/evening, aber at night.',
        'Se dice in the morning/afternoon/evening, pero at night.',
        'Diz-se in the morning/afternoon/evening, mas at night.',
        'Si dice in the morning/afternoon/evening, ma at night.'
      ),
    },
    {
      mistake: 'She finishs work at five thirty.',
      options: [
        'She finish work at five thirty.',
        'She finishing work at five thirty.',
        'She finishes work at five thirty.',
      ],
      answerIndex: 2,
      explanation: line(
        'Verbs ending in -sh take -es with he/she/it: finishes.',
        'Глаголы на -sh с he/she/it получают -es: finishes.',
        'Les verbes en -sh prennent -es avec he/she/it : finishes.',
        'Verben auf -sh bekommen bei he/she/it ein -es: finishes.',
        'Los verbos terminados en -sh añaden -es con he/she/it: finishes.',
        'Os verbos terminados em -sh recebem -es com he/she/it: finishes.',
        'I verbi in -sh aggiungono -es con he/she/it: finishes.'
      ),
    },
  ],
});
