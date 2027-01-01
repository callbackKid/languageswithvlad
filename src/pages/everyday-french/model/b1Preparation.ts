export type B1Question = {
  prompt: string;
  options: readonly string[];
  answer: number;
  points: number;
  explanation: string;
};

export type B1ListeningDocument = {
  title: string;
  instruction: string;
  file: string;
  turns: readonly { speaker: string; text: string }[];
  questions: readonly B1Question[];
};

export type B1ReadingDocument = {
  title: string;
  paragraphs: readonly string[];
  questions: readonly B1Question[];
};

export type B1ReadingExercise = {
  title: string;
  instruction: string;
  documents: readonly B1ReadingDocument[];
};

export const B1_EXAM = {
  minimumWritingWords: 160,
  maximumSectionScore: 25,
  minimumSectionScore: 5,
  passingScore: 50,
  totalScore: 100,
  listeningMinutes: 25,
  readingMinutes: 45,
  writingMinutes: 45,
  speakingMinutes: 15,
  preparationMinutes: 10,
} as const;

export const writingTask = {
  title: 'Un nouvel espace pour les habitants',
  source:
    'Votre mairie annonce sur son site : « Nous souhaitons transformer un ancien bâtiment en lieu ouvert aux habitants. Vous pouvez nous envoyer vos propositions avant la fin du mois. »',
  instruction:
    'Vous écrivez un courriel à la mairie. Proposez une utilisation pour ce bâtiment, expliquez pourquoi elle serait utile aux habitants, donnez au moins deux exemples d’activités possibles et répondez à une difficulté que vous prévoyez. Demandez comment participer à la suite du projet. Écrivez au minimum 160 mots.',
  outline: [
    'Formule d’appel adaptée à une mairie, motif du message et présentation de votre proposition.',
    'Deux arguments développés, accompagnés d’exemples concrets.',
    'Difficulté prévisible et réponse réaliste.',
    'Demande d’information sur la suite du projet et formule de politesse.',
  ],
  example: [
    'Madame, Monsieur,',
    'J’ai lu votre annonce au sujet de l’ancien bâtiment municipal et je voudrais vous proposer d’y créer un espace de rencontres et de formation. À mon avis, ce lieu serait particulièrement utile aux personnes qui se sentent seules ou qui souhaitent apprendre de nouvelles choses.',
    'D’abord, on pourrait organiser des ateliers informatiques pour les habitants qui ont des difficultés à utiliser les services en ligne. Des bénévoles pourraient les aider à prendre des rendez-vous ou à envoyer un dossier administratif. Ensuite, je proposerais des échanges de connaissances entre générations. Par exemple, certains retraités pourraient apprendre aux jeunes à réparer un vélo, tandis que les jeunes les aideraient à utiliser leur téléphone.',
    'Je comprends cependant que les travaux et l’entretien représentent un coût important. Il serait possible de commencer avec seulement deux salles, puis de développer les activités progressivement. Les associations du quartier pourraient participer à l’organisation.',
    'Pourriez-vous me préciser si une réunion publique est prévue pour discuter des propositions ? Je serais heureux de présenter cette idée aux autres habitants et d’aider à préparer les premiers ateliers.',
    'Je vous remercie de l’attention portée à ma proposition et vous prie d’agréer, Madame, Monsieur, mes salutations distinguées.',
  ],
  rubric: [
    'Respect de la consigne : situation, type de texte, longueur minimale et éléments demandés.',
    'Organisation du discours : progression logique, paragraphes, connecteurs et conclusion.',
    'Registre et politesse : ton adapté au destinataire et à la situation.',
    'Vocabulaire : précision, variété, reformulation et orthographe.',
    'Grammaire : temps, accords, pronoms et phrases simples ou complexes compréhensibles.',
  ],
};

export const oralInterview = [
  'Présentez-vous et expliquez ce que vous faites actuellement.',
  'Qu’aimiez-vous faire quand vous étiez plus jeune ? Est-ce toujours le cas ?',
  'Parlez d’une expérience récente qui vous a appris quelque chose.',
  'Quels projets avez-vous pour les douze prochains mois ? Pourquoi ?',
  'Comment organisez-vous votre temps libre quand vous travaillez ou étudiez beaucoup ?',
];

export const oralRoleplays = [
  {
    title: 'Une activité annulée',
    scenario:
      'Vous avez réservé et payé une sortie culturelle avec deux amis. L’organisateur vous informe que la sortie est annulée et propose un bon utilisable uniquement en semaine. Vous travaillez ces jours-là. Vous expliquez votre problème, exprimez votre désaccord avec la proposition et cherchez un arrangement acceptable.',
    examinerRole: 'L’examinateur représente l’organisateur.',
    examinerPrompts: [
      'Le règlement prévoit un avoir, pas un remboursement.',
      'Une sortie différente est possible samedi, mais vous devrez payer un supplément.',
      'Quelle autre solution pourriez-vous proposer ?',
    ],
  },
  {
    title: 'Un espace de travail partagé',
    scenario:
      'Vous partagez un bureau avec un collègue qui organise souvent des appels téléphoniques bruyants. Vous devez vous concentrer pour terminer un dossier important. Expliquez les conséquences, proposez des règles de fonctionnement et négociez sans détériorer vos relations.',
    examinerRole: 'L’examinateur joue votre collègue.',
    examinerPrompts: [
      'Mes appels font partie de mon travail, je ne peux pas les supprimer.',
      'La salle de réunion est souvent occupée.',
      'Comment pourrait-on organiser les horaires pour satisfaire tout le monde ?',
    ],
  },
];

export const oralMonologues = [
  {
    title: 'Faut-il apprendre à réparer ses objets ?',
    document:
      'Dans un quartier, un café de réparation accueille chaque samedi des personnes qui apportent un grille-pain, un vêtement ou une lampe abîmée. Elles cherchent des solutions avec des bénévoles, au lieu d’acheter automatiquement un objet neuf. Pour les responsables, c’est une manière de faire des économies et de réduire les déchets. D’autres habitants pensent cependant que certains appareils sont trop compliqués à réparer et que le temps passé ne vaut pas toujours la peine. Des associations suggèrent de proposer des ateliers pratiques dès l’école.',
    prompt:
      'Dégagez le thème du document. Présentez votre opinion pendant environ trois minutes, appuyée par des raisons et des exemples.',
    followUps: [
      'Quels objets seriez-vous prêt à réparer vous-même ?',
      'Qui devrait financer les ateliers de réparation ?',
      'Y a-t-il des situations où remplacer un objet vous semble préférable ?',
    ],
  },
  {
    title: 'Travailler quatre jours par semaine',
    document:
      'Certaines entreprises expérimentent une semaine de travail répartie sur quatre jours. Les salariés conservent leur salaire, mais l’organisation des tâches change. Selon les défenseurs du projet, disposer d’un jour supplémentaire permet de mieux se reposer et de consacrer du temps à sa famille. Des responsables craignent pourtant que les journées deviennent trop longues et que les clients aient plus de mal à joindre l’entreprise. Une association propose d’adapter l’organisation selon les métiers et d’évaluer les effets après six mois.',
    prompt:
      'Identifiez la question proposée par le document. Donnez votre opinion dans un exposé organisé d’environ trois minutes, avec des exemples et une conclusion.',
    followUps: [
      'Dans quels métiers cette organisation vous paraît-elle possible ?',
      'Comment éviter une surcharge de travail ?',
      'Préféreriez-vous des journées plus courtes ou un jour de repos supplémentaire ?',
    ],
  },
];

export const oralRubric = [
  'Entretien : se présenter, développer des réponses spontanées et rebondir sur les questions.',
  'Interaction : expliquer le problème, proposer et discuter des solutions, convaincre avec politesse.',
  'Point de vue : identifier le sujet, organiser son exposé et défendre ses arguments avec des exemples.',
  'Langue : vocabulaire adapté, grammaire suffisamment maîtrisée, débit et prononciation compréhensibles.',
  'Communication : autonomie dans l’échange, réaction aux questions et registre adapté.',
];
