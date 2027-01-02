import { line } from './buildLesson';
import { buildRichLesson } from './buildRichLesson';

// Lesson 11 new vocabulary (25 exact new tokens on top of Lessons 1–10):
// wake, get, gets, shower, dressed, breakfast, leave, leaves, lunch, finish, finishes,
// dinner, go, goes, bike, o’clock, half, quarter, past, six, seven, eight, nine, ten, time.
export default buildRichLesson({
  id: 'dailyRoutine',
  intro: line(
    'Describe your day from morning to night with everyday routine verbs, and tell the time with at, half past, quarter past and quarter to.',
    'Описывайте свой день с утра до вечера с помощью повседневных глаголов и называйте время с at, half past, quarter past и quarter to.',
    'Décrivez votre journée du matin au soir avec les verbes du quotidien et donnez l’heure avec at, half past, quarter past et quarter to.',
    'Beschreibe deinen Tag von morgens bis abends mit Alltagsverben und gib die Uhrzeit mit at, half past, quarter past und quarter to an.',
    'Describe tu día de la mañana a la noche con verbos cotidianos y di la hora con at, half past, quarter past y quarter to.',
    'Descreva o seu dia de manhã à noite com verbos do dia a dia e diga as horas com at, half past, quarter past e quarter to.',
    'Descrivi la tua giornata dalla mattina alla sera con i verbi della routine e di’ l’ora con at, half past, quarter past e quarter to.'
  ),
  grammarRules: [
    {
      title: 'Telling the time',
      pattern: 'at 7:00 · half past · quarter to',
      explanation: line(
        'Use at before a clock time. Say seven o’clock (7:00), quarter past seven (7:15), half past seven (7:30) and quarter to eight (7:45).',
        'Перед точным временем ставьте предлог at. Говорите seven o’clock (7:00), quarter past seven (7:15), half past seven (7:30) и quarter to eight (7:45).',
        'Utilisez at devant une heure précise : seven o’clock (7 h 00), quarter past seven (7 h 15), half past seven (7 h 30) et quarter to eight (7 h 45).',
        'Vor Uhrzeiten steht at: seven o’clock (7:00), quarter past seven (7:15), half past seven (7:30) und quarter to eight (7:45).',
        'Usa at antes de una hora exacta: seven o’clock (7:00), quarter past seven (7:15), half past seven (7:30) y quarter to eight (7:45).',
        'Use at antes das horas: seven o’clock (7:00), quarter past seven (7:15), half past seven (7:30) e quarter to eight (7:45).',
        'Usa at prima dell’ora: seven o’clock (7:00), quarter past seven (7:15), half past seven (7:30) e quarter to eight (7:45).'
      ),
      examples: [
        {
          sentence: 'I wake up at half past six.',
          translation: line(
            'My day starts at 6:30.',
            'Я просыпаюсь в полседьмого.',
            'Je me réveille à six heures et demie.',
            'Ich wache um halb sieben auf.',
            'Me despierto a las seis y media.',
            'Acordo às seis e meia.',
            'Mi sveglio alle sei e mezza.'
          ),
        },
        {
          sentence: 'She leaves home at quarter to eight.',
          translation: line(
            'She walks out at 7:45.',
            'Она выходит из дома без пятнадцати восемь.',
            'Elle quitte la maison à huit heures moins le quart.',
            'Sie verlässt das Haus um Viertel vor acht.',
            'Sale de casa a las ocho menos cuarto.',
            'Sai de casa às oito menos um quarto.',
            'Esce di casa alle otto meno un quarto.'
          ),
        },
        {
          sentence: 'He finishes work at six o’clock.',
          translation: line(
            'His work ends at 6:00.',
            'Он заканчивает работу в шесть часов.',
            'Il finit le travail à six heures.',
            'Er beendet die Arbeit um sechs Uhr.',
            'Termina de trabajar a las seis en punto.',
            'Acaba o trabalho às seis em ponto.',
            'Finisce di lavorare alle sei in punto.'
          ),
        },
      ],
    },
    {
      title: 'Time prepositions: at and in',
      pattern: 'at 8:00 · in the morning · at night',
      explanation: line(
        'Use at for clock times and night (at seven, at night), and in for parts of the day (in the morning).',
        'Используйте at для точного времени и ночи (at seven, at night) и in для частей дня (in the morning).',
        'Utilisez at pour l’heure et la nuit (at seven, at night), et in pour le moment de la journée (in the morning).',
        'Verwende at für Uhrzeiten und die Nacht (at seven, at night) und in für Tageszeiten (in the morning).',
        'Usa at para horas y la noche (at seven, at night) e in para partes del día (in the morning).',
        'Use at para horas e a noite (at seven, at night) e in para partes do dia (in the morning).',
        'Usa at per l’ora e la notte (at seven, at night) e in per le parti del giorno (in the morning).'
      ),
      examples: [
        {
          sentence: 'I have a shower in the morning.',
          translation: line(
            'I wash after waking up.',
            'Я принимаю душ утром.',
            'Je prends une douche le matin.',
            'Ich dusche morgens.',
            'Me ducho por la mañana.',
            'Tomo duche de manhã.',
            'Faccio la doccia la mattina.'
          ),
        },
        {
          sentence: 'We read in bed at night.',
          translation: line(
            'We read before sleeping.',
            'Вечером мы читаем в постели.',
            'Le soir, nous lisons au lit.',
            'Abends lesen wir im Bett.',
            'Por la noche leemos en la cama.',
            'À noite lemos na cama.',
            'La sera leggiamo a letto.'
          ),
        },
      ],
    },
    {
      title: 'Everyday routine expressions',
      pattern: 'have breakfast · go home · go to bed',
      explanation: line(
        'English uses fixed verb pairs for routines: have breakfast/lunch/dinner, have a shower, get up, get dressed, go home and go to bed (no “the” before bed or home).',
        'Для распорядка дня в английском используются устойчивые сочетания: have breakfast/lunch/dinner, have a shower, get up, get dressed, go home и go to bed (без «the» перед bed и home).',
        'L’anglais utilise des expressions figées : have breakfast/lunch/dinner, have a shower, get up, get dressed, go home et go to bed (sans « the » devant bed ou home).',
        'Im Englischen gibt es feste Verbindungen: have breakfast/lunch/dinner, have a shower, get up, get dressed, go home und go to bed (ohne „the“ vor bed oder home).',
        'El inglés usa expresiones fijas: have breakfast/lunch/dinner, have a shower, get up, get dressed, go home y go to bed (sin «the» antes de bed o home).',
        'O inglês usa expressões fixas: have breakfast/lunch/dinner, have a shower, get up, get dressed, go home e go to bed (sem «the» antes de bed ou home).',
        'L’inglese usa espressioni fisse: have breakfast/lunch/dinner, have a shower, get up, get dressed, go home e go to bed (senza «the» prima di bed o home).'
      ),
      examples: [
        {
          sentence: 'They have lunch at half past ten.',
          translation: line(
            'They eat lunch early.',
            'Они обедают в пол-одиннадцатого.',
            'Ils déjeunent à dix heures et demie.',
            'Sie essen um halb elf zu Mittag.',
            'Almuerzan a las diez y media.',
            'Almoçam às dez e meia.',
            'Pranzano alle dieci e mezza.'
          ),
        },
        {
          sentence: 'We go to bed at ten o’clock.',
          translation: line(
            'We sleep at 10:00.',
            'Мы ложимся спать в десять часов.',
            'Nous allons au lit à dix heures.',
            'Wir gehen um zehn Uhr ins Bett.',
            'Nos acostamos a las diez en punto.',
            'Vamos para a cama às dez em ponto.',
            'Andiamo a letto alle dieci in punto.'
          ),
        },
      ],
    },
  ],
  contrasts: [
    {
      first: 'I go to bed at ten.',
      second: 'I go to the bed at ten.',
      wrong: 'second',
      note: line(
        'Say go to bed, go to work and go home without “the” (and home needs no “to”).',
        'Говорите go to bed, go to work и go home без «the» (а перед home не нужно и «to»).',
        'Dites go to bed, go to work et go home sans « the » (et sans « to » devant home).',
        'Sage go to bed, go to work und go home ohne „the“ (und vor home steht kein „to“).',
        'Di go to bed, go to work y go home sin «the» (y sin «to» antes de home).',
        'Diga go to bed, go to work e go home sem «the» (e sem «to» antes de home).',
        'Di’ go to bed, go to work e go home senza «the» (e senza «to» prima di home).'
      ),
    },
    {
      first: 'He gets up at seven.',
      second: 'He wake up at seven.',
      wrong: 'second',
      note: line(
        'With he, she and it, add -s: gets up / wakes up. Wake up = open your eyes; get up = leave the bed.',
        'С he, she и it добавляйте -s: gets up / wakes up. Wake up — проснуться, get up — встать с кровати.',
        'Avec he, she et it, ajoutez -s : gets up / wakes up. Wake up = se réveiller ; get up = se lever.',
        'Mit he, she und it kommt -s dazu: gets up / wakes up. Wake up = aufwachen; get up = aufstehen.',
        'Con he, she e it añade -s: gets up / wakes up. Wake up = despertarse; get up = levantarse.',
        'Com he, she e it acrescente -s: gets up / wakes up. Wake up = acordar; get up = levantar-se.',
        'Con he, she e it aggiungi -s: gets up / wakes up. Wake up = svegliarsi; get up = alzarsi.'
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
      example: 'She gets up at seven o’clock.',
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
      example: 'He has a shower in the morning.',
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
      example: 'We get dressed at seven.',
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
      example: 'I have breakfast at half past seven.',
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
      example: 'She leaves home at quarter past eight.',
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
      example: 'We have lunch at half past twelve.',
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
      example: 'He finishes work at six o’clock.',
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
      example: 'I go home at seven.',
      meaning: line(
        'return to your house',
        'идти домой',
        'rentrer chez soi',
        'nach Hause gehen',
        'volver a casa',
        'ir para casa',
        'tornare a casa'
      ),
    },
    {
      word: 'go to bed',
      example: 'They go to bed at ten o’clock.',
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
        'It is seven o’clock.',
        'It is quarter past eight.',
        'It is half past nine.',
        'It is quarter to ten.',
      ],
    },
    {
      title: 'My day',
      phrases: [
        'I wake up and have a shower.',
        'I get dressed and have breakfast.',
        'I finish work at six.',
        'I go to bed at ten.',
      ],
    },
  ],
  dialogues: [
    {
      title: 'Before work',
      context: line(
        'A couple coordinates the morning routine.',
        'Пара согласовывает утренний распорядок.',
        'Un couple organise sa routine du matin.',
        'Ein Paar plant den Morgen.',
        'Una pareja organiza la rutina matinal.',
        'Um casal organiza a rotina da manhã.',
        'Una coppia organizza la routine del mattino.'
      ),
      task: line(
        'Say when you wake up and leave home.',
        'Скажите, во сколько просыпаетесь и выходите из дома.',
        'Dites à quelle heure vous vous réveillez et quittez la maison.',
        'Sage, wann du aufwachst und das Haus verlässt.',
        'Di a qué hora te despiertas y sales de casa.',
        'Diz a que horas acordas e sais de casa.',
        'Di’ a che ora ti svegli ed esci di casa.'
      ),
      distractors: ['in', 'on'],
      turns: [
        line(
          'What time do you wake up?',
          'Во сколько ты просыпаешься?',
          'À quelle heure tu te réveilles ?',
          'Wann wachst du auf?',
          '¿A qué hora te despiertas?',
          'A que horas acordas?',
          'A che ora ti svegli?'
        ),
        line(
          '[At] half past six.',
          'В половине седьмого.',
          'À six heures et demie.',
          'Um halb sieben.',
          'A las seis y media.',
          'Às seis e meia.',
          'Alle sei e mezza.'
        ),
        line(
          'I get up at seven.',
          'Я встаю в семь.',
          'Je me lève à sept heures.',
          'Ich stehe um sieben auf.',
          'Me levanto a las siete.',
          'Levanto-me às sete.',
          'Mi alzo alle sette.'
        ),
        line(
          'What time do you have breakfast?',
          'Во сколько ты завтракаешь?',
          'À quelle heure tu prends ton petit déjeuner ?',
          'Wann frühstückst du?',
          '¿A qué hora desayunas?',
          'A que horas tomas o pequeno-almoço?',
          'A che ora fai colazione?'
        ),
        line(
          'At half past seven. I leave at eight.',
          'В половине восьмого. Ухожу в восемь.',
          'À sept heures et demie. Je pars à huit heures.',
          'Um halb acht. Ich gehe um acht.',
          'A las siete y media. Salgo a las ocho.',
          'Às sete e meia. Saio às oito.',
          'Alle sette e mezza. Esco alle otto.'
        ),
        line(
          'OK, breakfast together?',
          'Хорошо, позавтракаем вместе?',
          'D’accord, on prend le petit déjeuner ensemble ?',
          'Okay, frühstücken wir zusammen?',
          'Vale, ¿desayunamos juntos?',
          'Está bem, tomamos o pequeno-almoço juntos?',
          'Va bene, facciamo colazione insieme?'
        ),
      ],
    },
    {
      title: 'Lunch together',
      context: line(
        'Two colleagues arrange lunch.',
        'Два коллеги договариваются об обеде.',
        'Deux collègues organisent leur déjeuner.',
        'Zwei Kollegen verabreden sich zum Mittagessen.',
        'Dos compañeros quedan para comer.',
        'Dois colegas combinam almoçar.',
        'Due colleghi si accordano per pranzare.'
      ),
      task: line(
        'Arrange a time to eat with a colleague.',
        'Договоритесь о времени обеда с коллегой.',
        'Convenez d’une heure pour déjeuner avec un collègue.',
        'Vereinbare eine Essenszeit mit einem Kollegen.',
        'Acuerda una hora para comer con un compañero.',
        'Combina uma hora para almoçar com um colega.',
        'Concorda un orario per mangiare con un collega.'
      ),
      distractors: ['finishes', 'finishing'],
      turns: [
        line(
          'What time do you have lunch?',
          'Во сколько ты обедаешь?',
          'À quelle heure tu déjeunes ?',
          'Wann isst du zu Mittag?',
          '¿A qué hora comes?',
          'A que horas almoças?',
          'A che ora pranzi?'
        ),
        line(
          'At one o’clock. And you?',
          'В час. А ты?',
          'À une heure. Et toi ?',
          'Um ein Uhr. Und du?',
          'A la una. ¿Y tú?',
          'À uma. E tu?',
          'All’una. E tu?'
        ),
        line(
          'I [finish] work at half past one today.',
          'Сегодня я заканчиваю работу в половине второго.',
          'Je termine le travail à une heure et demie aujourd’hui.',
          'Heute bin ich um halb zwei mit der Arbeit fertig.',
          'Hoy termino de trabajar a la una y media.',
          'Hoje acabo de trabalhar à uma e meia.',
          'Oggi finisco di lavorare all’una e mezza.'
        ),
        line(
          'Lunch at two?',
          'Обед в два?',
          'On déjeune à deux heures ?',
          'Mittagessen um zwei?',
          '¿Comemos a las dos?',
          'Almoçamos às duas?',
          'Pranziamo alle due?'
        ),
        line(
          'Yes, that’s good.',
          'Да, отлично.',
          'Oui, c’est bien.',
          'Ja, das passt.',
          'Sí, genial.',
          'Sim, está bem.',
          'Sì, va bene.'
        ),
        line(
          'See you at two!',
          'Увидимся в два!',
          'À deux heures !',
          'Bis um zwei!',
          '¡Hasta las dos!',
          'Até às duas!',
          'Ci vediamo alle due!'
        ),
      ],
    },
    {
      title: 'Getting home',
      context: line(
        'Someone calls a partner to coordinate dinner.',
        'Кто-то звонит партнёру, чтобы согласовать ужин.',
        'Quelqu’un appelle son partenaire pour organiser le dîner.',
        'Jemand ruft den Partner an, um das Abendessen zu planen.',
        'Alguien llama a su pareja para organizar la cena.',
        'Alguém liga ao parceiro para combinar o jantar.',
        'Qualcuno chiama il partner per organizzare la cena.'
      ),
      task: line(
        'Ask when someone gets home and agree on dinner time.',
        'Узнайте, когда человек будет дома, и согласуйте время ужина.',
        'Demandez quand la personne rentre et fixez l’heure du dîner.',
        'Frage, wann jemand nach Hause kommt, und vereinbart das Abendessen.',
        'Pregunta cuándo llega alguien a casa y acordad la hora de cenar.',
        'Pergunta quando alguém chega a casa e combina a hora do jantar.',
        'Chiedi quando qualcuno torna a casa e concordate l’orario della cena.'
      ),
      distractors: ['go', 'going'],
      turns: [
        line(
          'What time does Sam finish work?',
          'Во сколько Сэм заканчивает работу?',
          'À quelle heure Sam finit-il le travail ?',
          'Wann hat Sam Feierabend?',
          '¿A qué hora termina Sam de trabajar?',
          'A que horas acaba o Sam de trabalhar?',
          'A che ora finisce di lavorare Sam?'
        ),
        line(
          'At six. He [goes] home at seven.',
          'В шесть. Он идёт домой в семь.',
          'À six heures. Il rentre à sept heures.',
          'Um sechs. Er geht um sieben nach Hause.',
          'A las seis. Se va a casa a las siete.',
          'Às seis. Vai para casa às sete.',
          'Alle sei. Va a casa alle sette.'
        ),
        line(
          'Can we have dinner at eight?',
          'Можем поужинать в восемь?',
          'On peut dîner à huit heures ?',
          'Können wir um acht essen?',
          '¿Podemos cenar a las ocho?',
          'Podemos jantar às oito?',
          'Possiamo cenare alle otto?'
        ),
        line(
          'Yes, good idea.',
          'Да, хорошая идея.',
          'Oui, bonne idée.',
          'Ja, gute Idee.',
          'Sí, buena idea.',
          'Sim, boa ideia.',
          'Sì, buona idea.'
        ),
        line(
          'Tea after dinner?',
          'Чай после ужина?',
          'Du thé après le dîner ?',
          'Tee nach dem Essen?',
          '¿Té después de cenar?',
          'Chá depois do jantar?',
          'Tè dopo cena?'
        ),
        line(
          'Yes, please.',
          'Да, пожалуйста.',
          'Oui, s’il te plaît.',
          'Ja, bitte.',
          'Sí, por favor.',
          'Sim, por favor.',
          'Sì, per favore.'
        ),
      ],
    },
    {
      title: 'A tired student',
      context: line(
        'A student talks about their sleep routine.',
        'Ученик рассказывает о режиме сна.',
        'Un élève parle de son rythme de sommeil.',
        'Ein Schüler spricht über seinen Schlafrhythmus.',
        'Un alumno habla de su horario de sueño.',
        'Um aluno fala dos seus horários de sono.',
        'Uno studente parla delle sue abitudini di sonno.'
      ),
      task: line(
        'Compare bedtime and wake-up time.',
        'Сравните время отхода ко сну и подъёма.',
        'Comparez l’heure du coucher et du réveil.',
        'Vergleiche Schlafens- und Aufstehzeit.',
        'Compara la hora de acostarte y de despertarte.',
        'Compara as horas de deitar e acordar.',
        'Confronta l’orario in cui vai a letto e ti svegli.'
      ),
      distractors: ['quarter', 'o’clock'],
      turns: [
        line(
          'You look tired.',
          'Ты выглядишь уставшим.',
          'Tu as l’air fatigué.',
          'Du siehst müde aus.',
          'Pareces cansado.',
          'Pareces cansado.',
          'Sembri stanco.'
        ),
        line(
          'Yes, I go to bed at midnight.',
          'Да, я ложусь спать в полночь.',
          'Oui, je me couche à minuit.',
          'Ja, ich gehe um Mitternacht ins Bett.',
          'Sí, me acuesto a medianoche.',
          'Sim, deito-me à meia-noite.',
          'Sì, vado a letto a mezzanotte.'
        ),
        line(
          'And when do you get up?',
          'А во сколько встаёшь?',
          'Et à quelle heure tu te lèves ?',
          'Und wann stehst du auf?',
          '¿Y a qué hora te levantas?',
          'E a que horas te levantas?',
          'E a che ora ti alzi?'
        ),
        line(
          'At half [past] six.',
          'В половине седьмого.',
          'À six heures et demie.',
          'Um halb sieben.',
          'A las seis y media.',
          'Às seis e meia.',
          'Alle sei e mezza.'
        ),
        line(
          'I get up at eight.',
          'Я встаю в восемь.',
          'Je me lève à huit heures.',
          'Ich stehe um acht auf.',
          'Me levanto a las ocho.',
          'Levanto-me às oito.',
          'Mi alzo alle otto.'
        ),
        line(
          'You’re lucky!',
          'Везёт тебе!',
          'Tu as de la chance !',
          'Du hast Glück!',
          '¡Qué suerte tienes!',
          'Que sorte tens!',
          'Che fortuna!'
        ),
      ],
    },
  ],
  choiceExercise: [
    {
      prompt: 'What time do you have breakfast? (7:30)',
      options: ['At half past seven.', 'In the evening.', 'At seven o’clock.'],
      answerIndex: 0,
      completed: 'At half past seven.',
      explanation: line(
        'Half past seven is 7:30.',
        'Half past seven — 7:30.',
        'Half past seven correspond à 7 h 30.',
        'Half past seven bedeutet 7:30 Uhr.',
        'Half past seven son las siete y media.',
        'Half past seven são sete e meia.',
        'Half past seven indica le sette e mezza.'
      ),
    },
    {
      prompt: 'Lunch at two? (You agree.)',
      options: ['I wake up at six.', 'Yes, see you at two!', 'I am from Spain.'],
      answerIndex: 1,
      completed: 'Yes, see you at two!',
      explanation: line(
        'Confirm the suggested time.',
        'Подтвердите предложенное время.',
        'Confirmez l’heure proposée.',
        'Bestätige die vorgeschlagene Uhrzeit.',
        'Confirma la hora propuesta.',
        'Confirma a hora proposta.',
        'Conferma l’orario proposto.'
      ),
    },

    {
      prompt: 'I wake up ___ half past six.',
      options: ['in', 'at', 'on'],
      answerIndex: 1,
      completed: 'I wake up at half past six.',
      explanation: line(
        'Always use at before clock times: “at half past six”.',
        'Перед точным временем всегда ставится предлог at: «at half past six».',
        'On utilise toujours at devant une heure : « at half past six ».',
        'Vor Uhrzeiten steht immer at: „at half past six“.',
        'Siempre se usa at delante de una hora: «at half past six».',
        'Usa-se sempre at antes das horas: «at half past six».',
        'Davanti all’ora si usa sempre at: «at half past six».'
      ),
    },
    {
      prompt: 'It is 7:45 — it is ___ eight.',
      options: ['quarter past', 'half past', 'quarter to'],
      answerIndex: 2,
      completed: 'It is 7:45 — it is quarter to eight.',
      explanation: line(
        '7:45 is 15 minutes before 8:00, so say “quarter to eight”.',
        '7:45 — это без пятнадцати восемь: «quarter to eight».',
        '7 h 45, c’est 15 minutes avant 8 h 00 : « quarter to eight ».',
        '7:45 ist 15 Minuten vor 8:00 Uhr: „quarter to eight“.',
        'Las 7:45 son quince minutos antes de las 8:00: «quarter to eight».',
        '7:45 são quinze minutos antes das 8:00: «quarter to eight».',
        'Le 7:45 sono quindici minuti prima delle 8:00: «quarter to eight».'
      ),
    },
    {
      prompt: 'She ___ breakfast at half past seven.',
      options: ['does', 'has', 'goes'],
      answerIndex: 1,
      completed: 'She has breakfast at half past seven.',
      explanation: line(
        'Use have/has for meals: “she has breakfast”.',
        'С приёмами пищи используется have/has: «she has breakfast».',
        'Pour les repas, on utilise have/has : « she has breakfast ».',
        'Für Mahlzeiten verwendet man have/has: „she has breakfast“.',
        'Para las comidas se usa have/has: «she has breakfast».',
        'Para as refeições usa-se have/has: «she has breakfast».',
        'Per i pasti si usa have/has: «she has breakfast».'
      ),
    },
    {
      prompt: 'I have a shower ___ the morning.',
      options: ['at', 'on', 'in'],
      answerIndex: 2,
      completed: 'I have a shower in the morning.',
      explanation: line(
        'Use in with parts of the day: “in the morning”.',
        'С частями дня используется предлог in: «in the morning».',
        'On emploie in avec les moments de la journée : « in the morning ».',
        'Bei Tageszeiten steht in: „in the morning“.',
        'Se usa in con las partes del día: «in the morning».',
        'Usa-se in com as partes do dia: «in the morning».',
        'Con le parti del giorno si usa in: «in the morning».'
      ),
    },
    {
      prompt: 'He goes ___ at six o’clock.',
      options: ['home', 'to home', 'the home'],
      answerIndex: 0,
      completed: 'He goes home at six o’clock.',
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
      prompt: 'We read in bed ___ night.',
      options: ['in', 'on', 'at'],
      answerIndex: 2,
      completed: 'We read in bed at night.',
      explanation: line(
        'Say in the morning, but “at night”.',
        'Говорите in the morning, но «at night».',
        'On dit in the morning, mais « at night ».',
        'Man sagt in the morning, aber „at night“.',
        'Se dice in the morning, pero «at night».',
        'Diz-se in the morning, mas «at night».',
        'Si dice in the morning, ma «at night».'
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
        'Acordo às seis e meia.',
        'Mi sveglio alle sei e mezza.'
      ),
      tokens: ['I', 'wake', 'up', 'at', 'half', 'past', 'six.'],
      sentence: 'I wake up at half past six.',
      explanation: line(
        'Put the clock time at the end with at: “I wake up at half past six.”',
        'Указание времени с at ставьте в конце: «I wake up at half past six.»',
        'Placez l’heure à la fin avec at : « I wake up at half past six. »',
        'Die Uhrzeit steht mit at am Satzende: „I wake up at half past six.“',
        'Coloca la hora al final con at: «I wake up at half past six.»',
        'Coloque a hora no fim com at: «I wake up at half past six.»',
        'Metti l’ora alla fine con at: «I wake up at half past six.»'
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
        'Add -s to leave with she (leaves home) and use at before the clock time.',
        'С she к leave добавляется -s (leaves home), а перед временем ставится at.',
        'Ajoutez -s à leave avec she (leaves home) et utilisez at devant l’heure.',
        'Bei she bekommt leave ein -s (leaves home), und vor der Uhrzeit steht at.',
        'Añade -s a leave con she (leaves home) y usa at delante de la hora.',
        'Acrescente -s a leave com she (leaves home) e use at antes das horas.',
        'Aggiungi -s a leave con she (leaves home) e usa at prima dell’ora.'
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
        'Say he ends his workday at 6:00 (finish work / six o’clock).',
        'Он заканчивает работу в шесть часов.',
        'Il finit le travail à six heures.',
        'Er beendet die Arbeit um sechs Uhr.',
        'Él termina de trabajar a las seis en punto.',
        'Ele acaba o trabalho às seis em ponto.',
        'Lui finisce di lavorare alle sei in punto.'
      ),
      tokens: ['He', 'finishes', 'work', 'at', 'six', 'o’clock.'],
      sentence: 'He finishes work at six o’clock.',
      explanation: line(
        'Finish ends in -sh, so he takes -es: “He finishes work at six o’clock.”',
        'Finish оканчивается на -sh, поэтому с he добавляем -es: «He finishes work at six o’clock.»',
        'Finish finit par -sh, donc on écrit finishes avec he : « He finishes work at six o’clock. »',
        'Finish endet auf -sh, daher heißt es bei he finishes: „He finishes work at six o’clock.“',
        'Finish termina en -sh, así que con he es finishes: «He finishes work at six o’clock.»',
        'Finish termina em -sh, por isso com he fica finishes: «He finishes work at six o’clock.»',
        'Finish termina in -sh, quindi con he diventa finishes: «He finishes work at six o’clock.»'
      ),
    },
    {
      translation: line(
        'Say they lie down to sleep at 10:00 (go to bed / ten).',
        'Они ложатся спать в десять.',
        'Ils vont au lit à dix heures.',
        'Sie gehen um zehn Uhr ins Bett.',
        'Se acuestan a las diez.',
        'Vão para a cama às dez.',
        'Vanno a letto alle dieci.'
      ),
      tokens: ['They', 'go', 'to', 'bed', 'at', 'ten.'],
      sentence: 'They go to bed at ten.',
      explanation: line(
        'Use go to bed without the when talking about going to sleep.',
        'Когда речь о том, чтобы лечь спать, используйте go to bed без the.',
        'Pour parler d’aller dormir, utilisez go to bed sans the.',
        'Wenn es ums Schlafengehen geht, sagt man go to bed ohne the.',
        'Para hablar de ir a dormir, usa go to bed sin the.',
        'Para falar de ir dormir, use go to bed sem the.',
        'Per parlare di andare a dormire, usa go to bed senza the.'
      ),
    },
    {
      translation: line(
        'Say we eat our evening meal at 7:00 (have dinner).',
        'Мы ужинаем в семь часов.',
        'Nous dînons à sept heures.',
        'Wir essen um sieben Uhr zu Abend.',
        'Cenamos a las siete en punto.',
        'Jantamos às sete em ponto.',
        'Ceniamo alle sette in punto.'
      ),
      tokens: ['We', 'have', 'dinner', 'at', 'seven', 'o’clock.'],
      sentence: 'We have dinner at seven o’clock.',
      explanation: line(
        'Use have dinner without an article and at before the time.',
        'Используйте have dinner без артикля и at перед временем.',
        'Utilisez have dinner sans article et at devant l’heure.',
        'Nutze have dinner ohne Artikel und at vor der Uhrzeit.',
        'Usa have dinner sin artículo y at antes de la hora.',
        'Use have dinner sem artigo e at antes das horas.',
        'Usa have dinner senza articolo e at prima dell’ora.'
      ),
    },
  ],
  spotFixExercise: [
    {
      mistake: 'I go to the bed at ten.',
      options: ['I go to bed at ten.', 'I go bed at ten.', 'I go in bed at ten.'],
      answerIndex: 0,
      explanation: line(
        'Say go to bed (no “the”) when you mean going to sleep.',
        'Говорите go to bed (без «the»), когда речь о том, чтобы лечь спать.',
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
        'Never put “to” before home after go: “She goes home.”',
        'После go перед home предлог «to» не ставится: «She goes home.»',
        'On ne met jamais « to » devant home après go : « She goes home. »',
        'Nach go steht vor home kein „to“: „She goes home.“',
        'Nunca pongas «to» antes de home después de go: «She goes home.»',
        'Nunca ponha «to» antes de home depois de go: «She goes home.»',
        'Non si mette mai «to» prima di home dopo go: «She goes home.»'
      ),
    },
    {
      mistake: 'I wake up in seven o’clock.',
      options: [
        'I wake up on seven o’clock.',
        'I wake up to seven o’clock.',
        'I wake up at seven o’clock.',
      ],
      answerIndex: 2,
      explanation: line(
        'Clock times always take at: “at seven o’clock”.',
        'С точным временем всегда используется предлог at: «at seven o’clock».',
        'Les heures précises demandent toujours at : « at seven o’clock ».',
        'Bei Uhrzeiten steht immer at: „at seven o’clock“.',
        'Las horas exactas siempre llevan at: «at seven o’clock».',
        'As horas exatas levam sempre at: «at seven o’clock».',
        'Con l’ora precisa si usa sempre at: «at seven o’clock».'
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
        'Use have/has for meals: “He has breakfast.”',
        'Для приёмов пищи используйте have/has: «He has breakfast.»',
        'Pour les repas, utilisez have/has : « He has breakfast. »',
        'Für Mahlzeiten nutzt man have/has: „He has breakfast.“',
        'Para las comidas se usa have/has: «He has breakfast.»',
        'Para as refeições usa-se have/has: «He has breakfast.»',
        'Per i pasti si usa have/has: «He has breakfast.»'
      ),
    },
    {
      mistake: 'I read a book in night.',
      options: ['I read a book on night.', 'I read a book at night.', 'I read a book to night.'],
      answerIndex: 1,
      explanation: line(
        'Say in the morning, but “at night”.',
        'Говорите in the morning, но «at night».',
        'On dit in the morning, mais « at night ».',
        'Man sagt in the morning, aber „at night“.',
        'Se dice in the morning, pero «at night».',
        'Diz-se in the morning, mas «at night».',
        'Si dice in the morning, ma «at night».'
      ),
    },
    {
      mistake: 'She finish work at six.',
      options: [
        'She finishs work at six.',
        'She go finish work at six.',
        'She finishes work at six.',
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
