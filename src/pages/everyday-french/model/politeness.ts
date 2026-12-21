import { POLITENESS_PATH } from '@/shared/config';

import type { EverydayLesson } from './types';

export const POLITENESS_LESSON: EverydayLesson = {
  id: 'politeness',
  path: POLITENESS_PATH,
  eyebrow: 'Politesse · A1–B1',
  title: 'Saluer, prendre congé et être poli',
  cardSummary:
    'Des formules pour dire bonjour, au revoir, demander des nouvelles et rester poli, avec six dialogues.',
  intro:
    'Saluez selon le moment de la journée, demandez des nouvelles et prenez congé avec le bon registre (tu ou vous).',
  dialoguesTitle: 'Six dialogues pour s’entraîner',
  words: [
    {
      word: 'Bonjour ! / Bonsoir !',
      meaning: 'Pour saluer en journée (« bon + jour ») / en fin de journée et le soir.',
      translations: {
        en: 'Hello / Good evening',
        ru: 'Добрый день! / Здравствуйте! / Добрый вечер!',
        de: 'Guten Tag! / Guten Abend!',
        es: '¡Hola! / ¡Buenas tardes!',
        pt: 'Olá! / Boa noite!',
        it: 'Buongiorno! / Buonasera!',
      },
    },
    {
      word: 'Salut !',
      meaning: 'Informel, entre amis ou proches ; s’utilise pour dire bonjour comme au revoir.',
      translations: {
        en: 'Hi! / Bye! (informal)',
        ru: 'Привет! / Пока! (неформально)',
        de: 'Hallo! / Tschüss! (informell)',
        es: '¡Hola! / ¡Adiós! (informal)',
        pt: 'Olá! / Adeus! (informal)',
        it: 'Ciao! (informale)',
      },
    },
    {
      word: 'Bonne nuit !',
      meaning: 'Pour souhaiter un bon sommeil, juste avant d’aller dormir.',
      translations: {
        en: 'Good night!',
        ru: 'Доброй ночи!',
        de: 'Gute Nacht!',
        es: '¡Buenas noches!',
        pt: 'Boa noite!',
        it: 'Buonanotte!',
      },
    },
    {
      word: 'Au revoir !',
      meaning: 'La formule standard pour prendre congé, à « tu » comme à « vous ».',
      translations: {
        en: 'Goodbye!',
        ru: 'До свидания!',
        de: 'Auf Wiedersehen!',
        es: '¡Adiós!',
        pt: 'Adeus!',
        it: 'Arrivederci!',
      },
    },
    {
      word: 'Ciao !',
      meaning: 'Informel pour dire au revoir (emprunté à l’italien).',
      translations: {
        en: 'Bye! (borrowed from Italian)',
        ru: 'Пока! (из итальянского)',
        de: 'Tschüss! / Ciao! (aus dem Italienischen)',
        es: '¡Chao! (tomado del italiano)',
        pt: 'Tchau! (emprestado do italiano)',
        it: 'Ciao! (per congedarsi, prestito dall’italiano)',
      },
    },
    {
      word: 'À bientôt !',
      meaning:
        'Pour prendre congé quand on ne connaît pas encore le moment exact de la prochaine rencontre.',
      translations: {
        en: 'See you soon!',
        ru: 'До скорого! / До встречи!',
        de: 'Bis bald!',
        es: '¡Hasta pronto!',
        pt: 'Até breve!',
        it: 'A presto!',
      },
    },
    {
      word: 'À plus tard !',
      meaning: 'Pour dire qu’on se revoit plus tard, souvent dans la même journée.',
      translations: {
        en: 'See you later! (often the same day)',
        ru: 'Увидимся позже! (часто в тот же день)',
        de: 'Bis später! (oft noch am selben Tag)',
        es: '¡Hasta luego! (a menudo el mismo día)',
        pt: 'Até mais tarde! (muitas vezes no mesmo dia)',
        it: 'A più tardi! (spesso lo stesso giorno)',
      },
    },
    {
      word: 'Bonne journée ! / Bonne soirée !',
      meaning: 'Pour souhaiter une agréable journée / une agréable soirée en partant.',
      translations: {
        en: 'Have a good day! / Have a good evening!',
        ru: 'Хорошего дня! / Хорошего вечера!',
        de: 'Schönen Tag noch! / Schönen Abend noch!',
        es: '¡Que tengas un buen día! / ¡Que pases una buena tarde!',
        pt: 'Tenha um bom dia! / Tenha uma boa noite!',
        it: 'Buona giornata! / Buona serata!',
      },
    },
    {
      word: 'Comment ça va ? / Ça va ?',
      meaning: 'Pour demander des nouvelles ; « Ça va ! » sert aussi à répondre que tout va bien.',
      translations: {
        en: 'How’s it going? / How are you?',
        ru: 'Как дела?',
        de: 'Wie geht’s? / Alles gut?',
        es: '¿Qué tal? / ¿Cómo va?',
        pt: 'Como vai isso? / Tudo bem?',
        it: 'Come va?',
      },
    },
    {
      word: 'Comment tu vas ?',
      meaning: 'Pour demander des nouvelles à quelqu’un que l’on tutoie.',
      translations: {
        en: 'How are you? (informal)',
        ru: 'Как ты?',
        de: 'Wie geht es dir? (informell)',
        es: '¿Cómo estás? (informal)',
        pt: 'Como estás? (informal)',
        it: 'Come stai? (informale)',
      },
    },
    {
      word: 'Comment vous allez ? / Comment allez-vous ?',
      meaning: 'Pour demander des nouvelles poliment à quelqu’un que l’on vouvoie.',
      translations: {
        en: 'How are you? (formal / polite)',
        ru: 'Как у вас дела?',
        de: 'Wie geht es Ihnen? (formell / höflich)',
        es: '¿Cómo está usted? (formal)',
        pt: 'Como está? (formal / cortês)',
        it: 'Come sta? (formale)',
      },
    },
    {
      word: 'Pas mal !',
      meaning: 'Plutôt bien ; souvent suivi de « merci ».',
      translations: {
        en: 'Not bad!',
        ru: 'Неплохо!',
        de: 'Nicht schlecht!',
        es: '¡No está mal!',
        pt: 'Nada mal!',
        it: 'Non male!',
      },
    },
    {
      word: 'Pas ouf !',
      meaning: 'Familier : pas terrible, pas génial.',
      translations: {
        en: 'Not great / meh (colloquial)',
        ru: 'Не фонтан! (разговорное)',
        de: 'Nicht so toll / naja (umgangssprachlich)',
        es: 'Nada del otro mundo / regular (coloquial)',
        pt: 'Nada de especial / mais ou menos (coloquial)',
        it: 'Niente di che / così così (colloquiale)',
      },
    },
    {
      word: 'Rien de neuf ! / Rien ne se passe !',
      meaning: 'Pour dire qu’il n’y a aucune nouveauté ou rien de spécial.',
      translations: {
        en: 'Nothing new! / Nothing is happening!',
        ru: 'Ничего нового! / Ничего не происходит!',
        de: 'Nichts Neues! / Es passiert nichts!',
        es: '¡Nada nuevo! / ¡No pasa nada!',
        pt: 'Nada de novo! / Não se passa nada!',
        it: 'Niente di nuovo! / Non succede niente!',
      },
    },
    {
      word: 'S’il vous plaît / s’il te plaît',
      meaning: 'Formule de politesse indispensable pour demander quelque chose.',
      translations: {
        en: 'Please (formal / informal)',
        ru: 'Пожалуйста (вежливо / на «ты»)',
        de: 'Bitte (formell / informell)',
        es: 'Por favor (formal / informal)',
        pt: 'Por favor / se faz favor (formal / informal)',
        it: 'Per favore (formale / informale)',
      },
    },
    {
      word: 'Merci / merci beaucoup',
      meaning: 'Pour remercier quelqu’un.',
      translations: {
        en: 'Thank you / thank you very much',
        ru: 'Спасибо / большое спасибо',
        de: 'Danke / vielen Dank',
        es: 'Gracias / muchas gracias',
        pt: 'Obrigado / muito obrigado',
        it: 'Grazie / grazie mille',
      },
    },
    {
      word: 'De rien / je vous en prie',
      meaning: 'Pour répondre à « merci » (informel / poli).',
      translations: {
        en: 'You’re welcome (informal / polite)',
        ru: 'Не за что / пожалуйста',
        de: 'Gern geschehen / bitte sehr (informell / höflich)',
        es: 'De nada / no hay de qué (informal / formal)',
        pt: 'De nada / não tem de quê (informal / cortês)',
        it: 'Di niente / prego (informale / cortese)',
      },
    },
    {
      word: 'Excusez-moi / pardon',
      meaning: 'Pour attirer l’attention poliment ou s’excuser.',
      translations: {
        en: 'Excuse me / sorry',
        ru: 'Извините / простите',
        de: 'Entschuldigung / Verzeihung',
        es: 'Disculpe / perdón',
        pt: 'Desculpe / perdão',
        it: 'Mi scusi / scusa',
      },
    },
  ],
  phrases: [
    {
      title: 'Saluer et prendre congé',
      phrases: [
        'Bonjour !',
        'Bonsoir !',
        'Salut !',
        'Au revoir !',
        'Ciao !',
        'À bientôt !',
        'À plus tard !',
        'Bonne journée !',
        'Bonne soirée !',
        'Bonne nuit !',
      ],
    },
    {
      title: 'Demander des nouvelles',
      phrases: [
        'Comment ça va ?',
        'Ça va ?',
        'Comment tu vas ?',
        'Comment vous allez ? / Comment allez-vous ?',
        'Quoi de neuf ?',
      ],
    },
    {
      title: 'Répondre et rester poli',
      phrases: [
        'Ça va !',
        'Je vais bien ! Et toi ?',
        'Bien ! Et vous ?',
        'Pas mal, merci.',
        'Pas ouf !',
        'Je vais mal ! Très mal !',
        'Rien de neuf !',
        'Rien ne se passe !',
        'Excusez-moi, s’il vous plaît.',
        'Merci beaucoup ! — Je vous en prie.',
      ],
    },
  ],
  dialogues: [
    {
      title: 'Croiser un ami dans la rue',
      turns: [
        { who: 'Paul', text: 'Salut ! Comment tu vas ?' },
        { who: 'Léo', text: 'Salut ! Je vais bien ! Et toi ?' },
        { who: 'Paul', text: 'Pas mal ! Tu vas où comme ça ?' },
        { who: 'Léo', text: 'Au travail, je suis un peu en retard.' },
        { who: 'Paul', text: 'Alors je ne te retiens pas. À bientôt !' },
        { who: 'Léo', text: 'Ciao ! Bonne journée !' },
      ],
    },
    {
      title: 'Saluer une voisine avec politesse',
      turns: [
        { who: 'Claire', text: 'Bonjour, madame ! Comment allez-vous ?' },
        { who: 'Voisine', text: 'Bonjour ! Bien ! Et vous ?' },
        { who: 'Claire', text: 'Pas mal, merci. Il fait beau aujourd’hui !' },
        { who: 'Voisine', text: 'Oui, c’est très agréable. Je vous souhaite une bonne journée !' },
        { who: 'Claire', text: 'Merci beaucoup, à vous aussi ! Au revoir !' },
      ],
    },
    {
      title: 'Quand la journée n’est pas terrible',
      turns: [
        { who: 'Inès', text: 'Salut ! Ça va ?' },
        { who: 'Tom', text: 'Pas ouf ! Franchement, je vais mal ! Très mal !' },
        { who: 'Inès', text: 'Oh non, qu’est-ce qui se passe ?' },
        { who: 'Tom', text: 'J’ai raté mon train et il pleut depuis ce matin.' },
        { who: 'Inès', text: 'Courage ! On prend un café ensemble à midi ?' },
        { who: 'Tom', text: 'Avec plaisir, merci ! À plus tard !' },
      ],
    },
    {
      title: 'Demander s’il y a du nouveau',
      turns: [
        { who: 'Camille', text: 'Coucou ! Comment ça va ?' },
        { who: 'Marc', text: 'Ça va ! Et toi, quoi de neuf ?' },
        { who: 'Camille', text: 'Rien de neuf ! Rien ne se passe en ce moment !' },
        { who: 'Marc', text: 'Alors on se voit ce soir pour changer d’air ?' },
        { who: 'Camille', text: 'Bonne idée ! À plus tard !' },
      ],
    },
    {
      title: 'Quitter une soirée',
      turns: [
        { who: 'Invité', text: 'Merci beaucoup pour cette super soirée !' },
        { who: 'Hôte', text: 'De rien, c’était un plaisir !' },
        { who: 'Invité', text: 'Il se fait tard, je dois rentrer.' },
        { who: 'Hôte', text: 'Rentre bien ! Bonne soirée et bonne nuit !' },
        { who: 'Invité', text: 'Bonne nuit ! À bientôt !' },
      ],
    },
    {
      title: 'Demander un renseignement avec politesse',
      turns: [
        { who: 'Passant', text: 'Excusez-moi, monsieur.' },
        { who: 'Habitant', text: 'Oui, bonjour ?' },
        { who: 'Passant', text: 'Où est la gare, s’il vous plaît ?' },
        { who: 'Habitant', text: 'C’est tout droit, puis la deuxième rue à gauche.' },
        { who: 'Passant', text: 'Merci beaucoup ! Bonne journée !' },
        { who: 'Habitant', text: 'Je vous en prie. Au revoir !' },
      ],
    },
  ],
  gapDialogues: [
    {
      title: 'Entre amis',
      wordBank: ['Salut', 'Comment tu vas', 'Pas mal', 'À bientôt', 'Ciao'],
      turns: [
        { who: 'Paul', segments: ['', ' ! ', ' ?'], answers: ['Salut', 'Comment tu vas'] },
        { who: 'Léo', segments: ['Je vais bien ! Et toi ?'], answers: [] },
        {
          who: 'Paul',
          segments: ['', ' ! Je dois filer au travail, ', ' !'],
          answers: ['Pas mal', 'À bientôt'],
        },
        { who: 'Léo', segments: ['', ' ! Bonne journée !'], answers: ['Ciao'] },
      ],
    },
    {
      title: 'Rencontre formelle',
      wordBank: ['Bonjour', 'Comment allez-vous', 'Bien', 'Bonne journée', 'Au revoir'],
      turns: [
        {
          who: 'Claire',
          segments: ['', ', madame ! ', ' ?'],
          answers: ['Bonjour', 'Comment allez-vous'],
        },
        { who: 'Voisine', segments: ['', ' ! Et vous ?'], answers: ['Bien'] },
        { who: 'Claire', segments: ['Pas mal, merci. ', ' !'], answers: ['Bonne journée'] },
        { who: 'Voisine', segments: ['Merci, à vous aussi ! ', ' !'], answers: ['Au revoir'] },
      ],
    },
    {
      title: 'Prendre des nouvelles le soir',
      wordBank: ['Bonsoir', 'Pas ouf', 'Rien de neuf', 'À plus tard', 'Bonne soirée'],
      turns: [
        { who: 'Inès', segments: ['', ' ! Comment ça va ?'], answers: ['Bonsoir'] },
        {
          who: 'Tom',
          segments: ['', ' ! Je suis fatigué. Et toi, quoi de neuf ?'],
          answers: ['Pas ouf'],
        },
        {
          who: 'Inès',
          segments: ['', ' ! On s’appelle tout à l’heure ?'],
          answers: ['Rien de neuf'],
        },
        {
          who: 'Tom',
          segments: ['D’accord, ', ' ! ', ' !'],
          answers: ['À plus tard', 'Bonne soirée'],
        },
      ],
    },
  ],
};
