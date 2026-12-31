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
      example: 'We have lunch at half past ten.',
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
      title: 'Early morning',
      distractors: ['in', 'on'],
      turns: [
        line(
          'What time do you wake up, Sam?',
          'Во сколько ты просыпаешься, Сэм?',
          'À quelle heure te réveilles-tu, Sam ?',
          'Wann wachst du auf, Sam?',
          '¿A qué hora te despiertas, Sam?',
          'A que horas acordas, Sam?',
          'A che ora ti svegli, Sam?'
        ),
        line(
          'I wake up [at] half past six.',
          'Я просыпаюсь в полседьмого.',
          'Je me réveille à six heures et demie.',
          'Ich wache um halb sieben auf.',
          'Me despierto a las seis y media.',
          'Acordo às seis e meia.',
          'Mi sveglio alle sei e mezza.'
        ),
        line(
          'When do you get up?',
          'Когда ты встаёшь?',
          'Quand te lèves-tu ?',
          'Wann stehst du auf?',
          '¿Cuándo te levantas?',
          'Quando te levantas?',
          'Quando ti alzi?'
        ),
        line(
          'I get up at quarter [to] seven.',
          'Я встаю без пятнадцати семь.',
          'Je me lève à sept heures moins le quart.',
          'Ich stehe um Viertel vor sieben auf.',
          'Me levanto a las siete menos cuarto.',
          'Levanto-me às sete menos um quarto.',
          'Mi alzo alle sette meno un quarto.'
        ),
      ],
    },
    {
      title: 'What time is it?',
      distractors: ['at', 'to'],
      turns: [
        line(
          'What time is it, Ana?',
          'Который час, Ана?',
          'Quelle heure est-il, Ana ?',
          'Wie spät ist es, Ana?',
          '¿Qué hora es, Ana?',
          'Que horas são, Ana?',
          'Che ore sono, Ana?'
        ),
        line(
          'It is quarter [past] eight.',
          'Четверть девятого.',
          'Il est huit heures et quart.',
          'Es ist Viertel nach acht.',
          'Son las ocho y cuarto.',
          'São oito e um quarto.',
          'Sono le otto e un quarto.'
        ),
        line(
          'Are you ready?',
          'Ты готова?',
          'Es-tu prête ?',
          'Bist du bereit?',
          '¿Estás lista?',
          'Estás pronta?',
          'Sei pronta?'
        ),
        line(
          'Yes! I [leave] home at half past eight.',
          'Да! Я выхожу из дома в полдевятого.',
          'Oui ! Je quitte la maison à huit heures et demie.',
          'Ja! Ich verlasse das Haus um halb neun.',
          '¡Sí! Salgo de casa a las ocho y media.',
          'Sim! Saio de casa às oito e meia.',
          'Sì! Esco di casa alle otto e mezza.'
        ),
      ],
    },
    {
      title: 'Breakfast time',
      distractors: ['do', 'in'],
      turns: [
        line(
          'Are you hungry, Sam?',
          'Ты голоден, Сэм?',
          'As-tu faim, Sam ?',
          'Hast du Hunger, Sam?',
          '¿Tienes hambre, Sam?',
          'Estás com fome, Sam?',
          'Hai fame, Sam?'
        ),
        line(
          'Yes! I [have] breakfast at seven o’clock.',
          'Да! Я завтракаю в семь часов.',
          'Oui ! Je prends mon petit-déjeuner à sept heures.',
          'Ja! Ich frühstücke um sieben Uhr.',
          '¡Sí! Desayuno a las siete en punto.',
          'Sim! Tomo o pequeno-almoço às sete em ponto.',
          'Sì! Faccio colazione alle sette in punto.'
        ),
        line(
          'What do you drink in the morning?',
          'Что ты пьёшь утром?',
          'Que bois-tu le matin ?',
          'Was trinkst du morgens?',
          '¿Qué bebes por la mañana?',
          'O que bebes de manhã?',
          'Cosa bevi la mattina?'
        ),
        line(
          'I drink hot coffee [at] breakfast.',
          'Я пью горячий кофе за завтраком.',
          'Je bois du café chaud au petit-déjeuner.',
          'Ich trinke heißen Kaffee zum Frühstück.',
          'Tomo café caliente en el desayuno.',
          'Bebo café quente ao pequeno-almoço.',
          'Bevo caffè caldo a colazione.'
        ),
      ],
    },
    {
      title: 'A morning shower',
      distractors: ['gets', 'has'],
      turns: [
        line(
          'Where is your sister?',
          'Где твоя сестра?',
          'Où est ta sœur ?',
          'Wo ist deine Schwester?',
          '¿Dónde está tu hermana?',
          'Onde está a tua irmã?',
          'Dov’è tua sorella?'
        ),
        line(
          'She is in the house. She [has] a shower at seven.',
          'Она дома. Она принимает душ в семь.',
          'Elle est à la maison. Elle prend une douche à sept heures.',
          'Sie ist im Haus. Sie duscht um sieben.',
          'Está en casa. Se ducha a las siete.',
          'Está em casa. Toma duche às sete.',
          'È in casa. Fa la doccia alle sette.'
        ),
        line(
          'When does she get [dressed]?',
          'Когда она одевается?',
          'Quand s’habille-t-elle ?',
          'Wann zieht sie sich an?',
          '¿Cuándo se viste?',
          'Quando se veste?',
          'Quando si veste?'
        ),
        line(
          'At quarter past seven!',
          'В четверть восьмого!',
          'À sept heures et quart !',
          'Um Viertel nach sieben!',
          '¡A las siete y cuarto!',
          'Às sete e um quarto!',
          'Alle sette e un quarto!'
        ),
      ],
    },
    {
      title: 'Leaving home',
      distractors: ['leave', 'go'],
      turns: [
        line(
          'What time does Ana leave home?',
          'Во сколько Ана выходит из дома?',
          'À quelle heure Ana quitte-t-elle la maison ?',
          'Wann verlässt Ana das Haus?',
          '¿A qué hora sale Ana de casa?',
          'A que horas sai a Ana de casa?',
          'A che ora esce di casa Ana?'
        ),
        line(
          'She [leaves] home at eight o’clock.',
          'Она выходит из дома в восемь часов.',
          'Elle quitte la maison à huit heures.',
          'Sie verlässt das Haus um acht Uhr.',
          'Sale de casa a las ocho en punto.',
          'Sai de casa às oito em ponto.',
          'Esce di casa alle otto in punto.'
        ),
        line(
          'Does she go in her car?',
          'Она едет на своей машине?',
          'Part-elle en voiture ?',
          'Fährt sie mit dem Auto?',
          '¿Va en su coche?',
          'Vai no carro dela?',
          'Va in macchina?'
        ),
        line(
          'No, she [goes] on her bike!',
          'Нет, она едет на велосипеде!',
          'Non, elle y va à vélo !',
          'Nein, sie fährt mit dem Fahrrad!',
          '¡No, va en su bici!',
          'Não, vai de bicicleta!',
          'No, va in bici!'
        ),
      ],
    },
    {
      title: 'Lunch together',
      distractors: ['dinner', 'bed'],
      turns: [
        line(
          'I am hungry! What time is it?',
          'Я голодна! Который час?',
          'J’ai faim ! Quelle heure est-il ?',
          'Ich habe Hunger! Wie spät ist es?',
          '¡Tengo hambre! ¿Qué hora es?',
          'Estou com fome! Que horas são?',
          'Ho fame! Che ore sono?'
        ),
        line(
          'It is half [past] ten.',
          'Половина одиннадцатого.',
          'Il est dix heures et demie.',
          'Es ist halb elf.',
          'Son las diez y media.',
          'São dez e meia.',
          'Sono le dieci e mezza.'
        ),
        line(
          'Do you have [lunch] at home?',
          'Ты обедаешь дома?',
          'Déjeunes-tu à la maison ?',
          'Isst du zu Hause zu Mittag?',
          '¿Almuerzas en casa?',
          'Almoças em casa?',
          'Pranzi a casa?'
        ),
        line(
          'Yes, we cook lunch at home.',
          'Да, мы готовим обед дома.',
          'Oui, nous préparons le déjeuner à la maison.',
          'Ja, wir kochen zu Hause Mittagessen.',
          'Sí, preparamos el almuerzo en casa.',
          'Sim, fazemos o almoço em casa.',
          'Sì, prepariamo il pranzo a casa.'
        ),
      ],
    },
    {
      title: 'Finishing work',
      distractors: ['finish', 'goes'],
      turns: [
        line(
          'When does Sam finish work?',
          'Когда Сэм заканчивает работу?',
          'Quand Sam finit-il le travail ?',
          'Wann beendet Sam die Arbeit?',
          '¿Cuándo termina de trabajar Sam?',
          'Quando é que o Sam acaba o trabalho?',
          'Quando finisce di lavorare Sam?'
        ),
        line(
          'He [finishes] work at six o’clock.',
          'Он заканчивает работу в шесть часов.',
          'Il finit le travail à six heures.',
          'Er beendet die Arbeit um sechs Uhr.',
          'Termina de trabajar a las seis en punto.',
          'Acaba o trabalho às seis em ponto.',
          'Finisce di lavorare alle sei in punto.'
        ),
        line(
          'Does he go home at six?',
          'Он идёт домой в шесть?',
          'Rentre-t-il chez lui à six heures ?',
          'Geht er um sechs nach Hause?',
          '¿Vuelve a casa a las seis?',
          'Vai para casa às seis?',
          'Torna a casa alle sei?'
        ),
        line(
          'Yes, he [goes] home and cooks dinner.',
          'Да, он идёт домой и готовит ужин.',
          'Oui, il rentre chez lui et prépare le dîner.',
          'Ja, er geht nach Hause und kocht Abendessen.',
          'Sí, vuelve a casa y prepara la cena.',
          'Sim, vai para casa e faz o jantar.',
          'Sì, torna a casa e prepara la cena.'
        ),
      ],
    },
    {
      title: 'Dinner at seven',
      distractors: ['breakfast', 'in'],
      turns: [
        line(
          'What time do you have [dinner]?',
          'Во сколько вы ужинаете?',
          'À quelle heure dînez-vous ?',
          'Wann esst ihr zu Abend?',
          '¿A qué hora cenáis?',
          'A que horas jantam?',
          'A che ora cenate?'
        ),
        line(
          'We have dinner [at] seven o’clock.',
          'Мы ужинаем в семь часов.',
          'Nous dînons à sept heures.',
          'Wir essen um sieben Uhr zu Abend.',
          'Cenamos a las siete en punto.',
          'Jantamos às sete em ponto.',
          'Ceniamo alle sette in punto.'
        ),
        line(
          'Do you cook dinner every day?',
          'Вы готовите ужин каждый день?',
          'Préparez-vous le dîner tous les jours ?',
          'Kocht ihr jeden Tag Abendessen?',
          '¿Preparáis la cena todos los días?',
          'Fazem o jantar todos os dias?',
          'Preparate la cena ogni giorno?'
        ),
        line(
          'Yes, we like hot food at night.',
          'Да, вечером мы любим горячую еду.',
          'Oui, nous aimons les plats chauds le soir.',
          'Ja, abends mögen wir warmes Essen.',
          'Sí, nos gusta la comida caliente por la noche.',
          'Sim, gostamos de comida quente à noite.',
          'Sì, la sera ci piace il cibo caldo.'
        ),
      ],
    },
    {
      title: 'Going home',
      distractors: ['to', 'the'],
      turns: [
        line(
          'Are you tired, Ana?',
          'Ты устала, Ана?',
          'Es-tu fatiguée, Ana ?',
          'Bist du müde, Ana?',
          '¿Estás cansada, Ana?',
          'Estás cansada, Ana?',
          'Sei stanca, Ana?'
        ),
        line(
          'Yes! I finish work at half past six and go [home].',
          'Да! Я заканчиваю работу в полседьмого и иду домой.',
          'Oui ! Je finis le travail à six heures et demie et je rentre chez moi.',
          'Ja! Ich mache um halb sieben Feierabend und gehe nach Hause.',
          '¡Sí! Termino de trabajar a las seis y media y vuelvo a casa.',
          'Sim! Acabo o trabalho às seis e meia e vou para casa.',
          'Sì! Finisco di lavorare alle sei e mezza e torno a casa.'
        ),
        line(
          'Do you read [at] night?',
          'Ты читаешь по вечерам?',
          'Lis-tu le soir ?',
          'Liest du abends?',
          '¿Lees por la noche?',
          'Lês à noite?',
          'Leggi la sera?'
        ),
        line(
          'Yes, I read in bed at nine.',
          'Да, в девять я читаю в постели.',
          'Oui, je lis au lit à neuf heures.',
          'Ja, um neun lese ich im Bett.',
          'Sí, leo en la cama a las nueve.',
          'Sim, leio na cama às nove.',
          'Sì, leggo a letto alle nove.'
        ),
      ],
    },
    {
      title: 'Bedtime',
      distractors: ['the', 'in'],
      turns: [
        line(
          'It is quarter [to] ten, Sam!',
          'Без пятнадцати десять, Сэм!',
          'Il est dix heures moins le quart, Sam !',
          'Es ist Viertel vor zehn, Sam!',
          '¡Son las diez menos cuarto, Sam!',
          'São dez menos um quarto, Sam!',
          'Sono le dieci meno un quarto, Sam!'
        ),
        line(
          'I am tired today.',
          'Я сегодня устал.',
          'Je suis fatigué aujourd’hui.',
          'Ich bin heute müde.',
          'Hoy estoy cansado.',
          'Hoje estou cansado.',
          'Oggi sono stanco.'
        ),
        line(
          'Go to [bed] at ten o’clock!',
          'Ложись спать в десять часов!',
          'Va au lit à dix heures !',
          'Geh um zehn Uhr ins Bett!',
          '¡Acuéstate a las diez en punto!',
          'Vai para a cama às dez em ponto!',
          'Vai a letto alle dieci in punto!'
        ),
        line(
          'Good night, Ana! See you tomorrow!',
          'Спокойной ночи, Ана! Увидимся завтра!',
          'Bonne nuit, Ana ! À demain !',
          'Gute Nacht, Ana! Bis morgen!',
          '¡Buenas noches, Ana! ¡Hasta mañana!',
          'Boa noite, Ana! Até amanhã!',
          'Buonanotte, Ana! A domani!'
        ),
      ],
    },
  ],
  choiceExercise: [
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
        'Go to bed never uses “the”.',
        'В выражении go to bed артикль «the» не нужен.',
        'L’expression go to bed ne prend pas d’article « the ».',
        'Bei go to bed steht kein Artikel „the“.',
        'La expresión go to bed no lleva «the».',
        'A expressão go to bed não leva «the».',
        'L’espressione go to bed non vuole «the».'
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
