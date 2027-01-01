import { lessonText } from './frenchPractice';
import type { ConversationScenario, EverydayDialogue, ListeningRound } from './types';

export const readingTopic = {
  title: 'Une bibliothèque qui change de rôle',
  paragraphs: [
    'Depuis septembre, la bibliothèque du quartier reste ouverte jusqu’à vingt heures deux jours par semaine. La mairie a pris cette décision après avoir interrogé les habitants. Beaucoup de personnes qui travaillent ne pouvaient pas y aller avant la fermeture, et les étudiants cherchaient un endroit calme pour réviser.',
    'En plus du prêt de livres, la bibliothèque propose désormais des ateliers gratuits : apprendre à utiliser les services en ligne, réparer de petits objets et discuter de livres. Pour participer, il suffit de s’inscrire à l’accueil. Les responsables espèrent ainsi attirer des personnes qui ne fréquentent pas habituellement le lieu.',
    'Cependant, tout le monde n’apprécie pas ces changements. Certains lecteurs regrettent le manque de silence pendant les ateliers. Pour répondre à leurs remarques, la bibliothèque prévoit de réserver une salle aux activités et de conserver un espace de lecture tranquille. Un premier bilan sera présenté aux habitants au printemps.',
  ],
  questions: [
    {
      prompt: 'Pourquoi la bibliothèque ferme-t-elle plus tard certains jours ?',
      options: [
        'Pour permettre aux personnes qui travaillent et aux étudiants de venir.',
        'Pour remplacer les ateliers du week-end.',
        'Pour faire payer les visites après dix-huit heures.',
      ],
      answer: 0,
      explanation: 'Le sondage a montré que les horaires empêchaient certains habitants de venir.',
    },
    {
      prompt: 'Quel est l’objectif des nouveaux ateliers ?',
      options: [
        'Réduire le nombre de livres disponibles.',
        'Attirer un public qui ne vient pas habituellement.',
        'Former uniquement les employés de la mairie.',
      ],
      answer: 1,
      explanation: 'Les responsables souhaitent attirer de nouvelles personnes.',
    },
    {
      prompt: 'Comment la bibliothèque compte-t-elle limiter le problème du bruit ?',
      options: [
        'En annulant tous les ateliers.',
        'En fermant plus tôt.',
        'En séparant les activités de l’espace de lecture.',
      ],
      answer: 2,
      explanation: 'Une salle sera réservée aux activités et un espace calme sera conservé.',
    },
  ],
};

const listeningDialogue: EverydayDialogue = {
  title: 'Une inscription à un atelier',
  turns: [
    {
      who: 'Nora',
      text: 'Bonjour, j’ai vu une annonce pour un atelier de réparation de vélos samedi. Il reste des places ?',
      translation: lessonText(
        'Bonjour, j’ai vu une annonce pour un atelier de réparation de vélos samedi. Il reste des places ?',
        'Hello, I saw an announcement for a bicycle repair workshop on Saturday. Are there any places left?',
        'Здравствуйте, я увидела объявление о занятии по ремонту велосипедов в субботу. Есть свободные места?',
        'Guten Tag, ich habe eine Anzeige für einen Fahrradreparaturkurs am Samstag gesehen. Sind noch Plätze frei?',
        'Hola, vi un anuncio de un taller de reparación de bicicletas el sábado. ¿Quedan plazas?',
        'Olá, vi um anúncio de um atelier de reparação de bicicletas no sábado. Ainda há vagas?',
        'Buongiorno, ho visto un annuncio per un laboratorio di riparazione di biciclette sabato. Ci sono ancora posti?'
      ),
    },
    {
      who: 'Employé',
      text: 'Celui du matin est complet, mais il reste quelques places à quatorze heures. Vous avez déjà réparé un vélo ?',
      translation: lessonText(
        'Celui du matin est complet, mais il reste quelques places à quatorze heures. Vous avez déjà réparé un vélo ?',
        'The morning one is full, but there are a few places left at two. Have you repaired a bicycle before?',
        'Утреннее занятие заполнено, но в 14 часов есть несколько мест. Вы уже ремонтировали велосипед?',
        'Der Vormittagskurs ist ausgebucht, aber um vierzehn Uhr gibt es noch Plätze. Haben Sie schon ein Fahrrad repariert?',
        'El de la mañana está completo, pero quedan algunas plazas a las dos. ¿Ha reparado alguna vez una bicicleta?',
        'O da manhã está cheio, mas ainda há algumas vagas às catorze horas. Já reparou uma bicicleta?',
        'Quello del mattino è al completo, ma restano alcuni posti alle quattordici. Ha già riparato una bicicletta?'
      ),
    },
    {
      who: 'Nora',
      text: 'Non, justement. Mon pneu se dégonfle régulièrement et j’aimerais apprendre à le réparer moi-même.',
      translation: lessonText(
        'Non, justement. Mon pneu se dégonfle régulièrement et j’aimerais apprendre à le réparer moi-même.',
        'No, actually. My tyre keeps going flat and I’d like to learn to fix it myself.',
        'Нет, как раз поэтому. У меня постоянно спускает шина, и я хочу научиться ремонтировать её сама.',
        'Nein, genau deshalb. Mein Reifen verliert ständig Luft und ich möchte ihn selbst reparieren lernen.',
        'No, precisamente. Mi neumático se desinfla a menudo y me gustaría aprender a repararlo yo misma.',
        'Não, precisamente. O meu pneu esvazia regularmente e gostava de aprender a repará-lo sozinha.',
        'No, appunto. Il mio pneumatico si sgonfia spesso e vorrei imparare a ripararlo da sola.'
      ),
    },
    {
      who: 'Employé',
      text: 'Parfait, l’atelier est ouvert aux débutants. Apportez votre vélo : les outils sont fournis, mais pensez à prendre une chambre à air de rechange.',
      translation: lessonText(
        'Parfait, l’atelier est ouvert aux débutants. Apportez votre vélo : les outils sont fournis, mais pensez à prendre une chambre à air de rechange.',
        'Perfect, the workshop is open to beginners. Bring your bicycle: tools are provided, but remember to bring a spare inner tube.',
        'Отлично, занятие для начинающих. Привезите велосипед: инструменты предоставляются, но захватите запасную камеру.',
        'Perfekt, der Kurs ist für Anfänger. Bringen Sie Ihr Fahrrad mit: Werkzeug wird gestellt, aber denken Sie an einen Ersatzschlauch.',
        'Perfecto, el taller está abierto a principiantes. Traiga su bicicleta: se proporcionan herramientas, pero recuerde llevar una cámara de repuesto.',
        'Perfeito, o atelier é aberto a principiantes. Traga a bicicleta: as ferramentas são fornecidas, mas lembre-se de trazer uma câmara de ar suplente.',
        'Perfetto, il laboratorio è aperto ai principianti. Porti la bicicletta: gli attrezzi sono forniti, ma si ricordi una camera d’aria di ricambio.'
      ),
    },
    {
      who: 'Nora',
      text: 'D’accord, je vais m’inscrire pour l’après-midi. Si je dois annuler, je vous préviendrai la veille.',
      translation: lessonText(
        'D’accord, je vais m’inscrire pour l’après-midi. Si je dois annuler, je vous préviendrai la veille.',
        'All right, I’ll sign up for the afternoon. If I have to cancel, I’ll let you know the day before.',
        'Хорошо, запишусь на вторую половину дня. Если нужно будет отменить, предупрежу накануне.',
        'Gut, ich melde mich für den Nachmittag an. Falls ich absagen muss, sage ich am Vortag Bescheid.',
        'De acuerdo, me inscribiré para la tarde. Si tengo que cancelar, avisaré el día anterior.',
        'Está bem, vou inscrever-me para a tarde. Se tiver de cancelar, aviso na véspera.',
        'D’accordo, mi iscrivo per il pomeriggio. Se dovrò annullare, la avviserò il giorno prima.'
      ),
    },
  ],
};
export const listeningRounds: readonly ListeningRound[] = [
  {
    kind: 'comprehension',
    dialogue: listeningDialogue,
    question: 'Pourquoi Nora souhaite-t-elle participer ?',
    options: [
      'Elle veut rencontrer de nouveaux voisins.',
      'Elle veut réparer son pneu elle-même.',
      'Elle veut acheter un nouveau vélo.',
    ],
    answerIndex: 1,
  },
  {
    kind: 'comprehension',
    dialogue: listeningDialogue,
    question: 'Qu’est-ce que Nora doit apporter en plus de son vélo ?',
    options: [
      'Une boîte à outils complète.',
      'Un justificatif de domicile.',
      'Une chambre à air de rechange.',
    ],
    answerIndex: 2,
  },
];

export const speakingScenario: ConversationScenario = {
  goal: lessonText(
    'Vous avez réservé une place à un atelier, mais vous ne pouvez pas venir à l’heure prévue. Expliquez le problème et trouvez une solution.',
    'You booked a place at a workshop but cannot attend at the planned time. Explain the problem and find a solution.',
    'Вы записались на занятие, но не можете прийти вовремя. Объясните проблему и найдите решение.',
    'Sie haben einen Kursplatz reserviert, können aber zur vorgesehenen Zeit nicht kommen. Erklären Sie das Problem und finden Sie eine Lösung.',
    'Ha reservado una plaza en un taller, pero no puede asistir a la hora prevista. Explique el problema y encuentre una solución.',
    'Reservou uma vaga num atelier, mas não pode comparecer à hora prevista. Explique o problema e encontre uma solução.',
    'Ha prenotato un posto a un laboratorio, ma non può venire all’ora prevista. Spieghi il problema e trovi una soluzione.'
  ),
  start: {
    prompt:
      'Bonjour, vous êtes bien inscrit à l’atelier de samedi à dix heures. Que puis-je faire pour vous ?',
    replies: [
      {
        text: 'J’ai un empêchement samedi matin. Serait-il possible de venir l’après-midi ?',
        kind: 'continue',
        next: {
          prompt:
            'Il reste une place à quinze heures, mais l’atelier dure deux heures. Cela vous convient ?',
          replies: [
            {
              text: 'Oui, parfaitement. Merci d’avoir trouvé une solution.',
              kind: 'finish',
              response: 'C’est noté, à samedi après-midi !',
            },
            {
              text: 'Malheureusement, je dois partir avant seize heures. Puis-je venir la semaine prochaine ?',
              kind: 'finish',
              response: 'Bien sûr, je reporte votre inscription à samedi prochain.',
            },
            {
              text: 'Je n’ai pas besoin de réserver.',
              kind: 'retry',
              response: 'Il faut réserver une place. Quelle date vous convient ?',
            },
          ],
        },
      },
      {
        text: 'Je dois travailler samedi. Pourriez-vous reporter mon inscription ?',
        kind: 'continue',
        next: {
          prompt:
            'Nous avons une séance mercredi soir et une autre samedi prochain. Laquelle préférez-vous ?',
          replies: [
            {
              text: 'Mercredi soir m’arrange, merci.',
              kind: 'finish',
              response: 'Très bien, je confirme votre changement.',
            },
            {
              text: 'Samedi prochain serait plus pratique pour moi.',
              kind: 'finish',
              response: 'Parfait, je vous inscris à cette date.',
            },
            {
              text: 'Je ne veux rien expliquer.',
              kind: 'retry',
              response: 'J’ai juste besoin de connaître la date que vous préférez.',
            },
          ],
        },
      },
      {
        text: 'Je confirme ma présence à dix heures.',
        kind: 'retry',
        response:
          'Vous aviez pourtant indiqué que vous ne pouviez pas venir à cette heure. Souhaitez-vous déplacer la réservation ?',
      },
    ],
  },
};
