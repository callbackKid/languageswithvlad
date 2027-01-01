import type { B1ListeningDocument } from './b1Preparation';

export const listeningDocuments: readonly B1ListeningDocument[] = [
  {
    title: 'Document 1 — Conversation',
    instruction: 'Écoutez cet échange entre deux voisins. Cochez une réponse par question.',
    file: '/audio/delf-b1/conversation.m4a',
    turns: [
      {
        speaker: 'Sophie',
        text: 'Salut Marc ! Tu as deux minutes ? Je voulais te parler de la fête des voisins. On avait prévu de la faire le vendredi vingt juin dans le jardin, mais le syndic nous a proposé le samedi vingt et un. Le vendredi, les jardiniers doivent encore terminer des travaux.',
      },
      {
        speaker: 'Marc',
        text: 'Ah, samedi, c’est mieux pour moi aussi ! Je peux venir à partir de dix-sept heures. Mais tu sais, certains de nos voisins travaillent toute la journée le samedi.',
      },
      {
        speaker: 'Sophie',
        text: 'Oui, ils m’ont écrit. On commencera à dix-huit heures et on pourra arriver plus tard. L’idée, c’est surtout de rencontrer les habitants qui viennent d’emménager. On connaît déjà bien les anciens, mais on ne sait même pas comment s’appellent nos nouveaux voisins.',
      },
      {
        speaker: 'Marc',
        text: 'Tu as pensé à la nourriture ? L’année dernière, il y avait beaucoup trop de gâteaux et pas assez de choses salées.',
      },
      {
        speaker: 'Sophie',
        text: 'Cette fois, chacun choisira ce qu’il apporte dans une liste qu’on mettra près de l’ascenseur. Il n’est pas nécessaire de préparer un plat compliqué. C’est juste pour éviter d’avoir dix fois la même chose.',
      },
      {
        speaker: 'Marc',
        text: 'Très bien. Et s’il pleut ? La météo est tellement changeante en ce moment.',
      },
      {
        speaker: 'Sophie',
        text: 'On a réservé la salle commune jusqu’à vingt-deux heures, au cas où. Elle est un peu petite pour faire danser tout le monde, mais au moins personne ne sera obligé de repartir sous la pluie.',
      },
      {
        speaker: 'Marc',
        text: 'Je peux m’occuper des chaises et des tables avec mon frère.',
      },
      {
        speaker: 'Sophie',
        text: 'Merci ! Et pourrais-tu écrire une petite invitation papier ? Quelques personnes âgées de l’immeuble n’utilisent pas le groupe de messagerie. Je voudrais qu’elles aussi soient au courant.',
      },
      {
        speaker: 'Marc',
        text: 'Bien sûr, je les déposerai dimanche dans les boîtes aux lettres. Tu t’occupes de demander les clés de la salle ?',
      },
      {
        speaker: 'Sophie',
        text: 'Oui, je passe voir la gardienne demain. À bientôt !',
      },
    ],
    questions: [
      {
        prompt: 'Quel événement Sophie prépare-t-elle ?',
        options: [
          'Une réunion avec le syndic.',
          'Une fête entre habitants de l’immeuble.',
          'Un repas pour les jardiniers.',
        ],
        answer: 1,
        points: 1,
        explanation: 'Elle annonce la fête des voisins.',
      },
      {
        prompt: 'Pourquoi la date a-t-elle changé ?',
        options: [
          'Le jardin ne sera pas disponible le vendredi.',
          'Le syndic est absent le samedi.',
          'Marc travaille le vendredi soir.',
        ],
        answer: 0,
        points: 1.5,
        explanation: 'Les travaux du jardin continuent le vendredi.',
      },
      {
        prompt: 'Quel est le but principal de cette rencontre ?',
        options: [
          'Présenter les nouveaux travaux.',
          'Faire danser les habitants.',
          'Faire connaissance avec les nouveaux voisins.',
        ],
        answer: 2,
        points: 1,
        explanation: 'Sophie veut rencontrer ceux qui viennent d’emménager.',
      },
      {
        prompt: 'Comment répartira-t-on les plats ?',
        options: [
          'Un restaurateur préparera tout.',
          'Les voisins écriront ce qu’ils apportent sur une liste.',
          'Chaque famille préparera le même menu.',
        ],
        answer: 1,
        points: 1.5,
        explanation: 'La liste évite que plusieurs personnes apportent le même plat.',
      },
      {
        prompt: 'Où ira-t-on s’il pleut ?',
        options: ['Dans la salle commune.', 'Chez le frère de Marc.', 'Dans un restaurant.'],
        answer: 0,
        points: 1,
        explanation: 'La salle commune a été réservée en cas de pluie.',
      },
      {
        prompt: 'Pourquoi Sophie demande-t-elle des invitations papier ?',
        options: [
          'Il n’y a pas de groupe de messagerie.',
          'Il faut les montrer à la gardienne.',
          'Certains habitants ne lisent pas les messages numériques.',
        ],
        answer: 2,
        points: 1,
        explanation:
          'Les invitations servent notamment aux personnes âgées qui n’utilisent pas le groupe.',
      },
    ],
  },
  {
    title: 'Document 2 — Entretien radiophonique',
    instruction:
      'Écoutez cet entretien à la radio sur le travail et les compétences. Cochez une réponse par question.',
    file: '/audio/delf-b1/travail.m4a',
    turns: [
      {
        speaker: 'Journaliste',
        text: 'Bienvenue dans la rubrique Le travail autrement. Aujourd’hui, nous parlons du retour à l’emploi après une longue interruption professionnelle. L’association fictive Nouveau Départ organise depuis trois ans des ateliers. Sa responsable, Clara Martin, nous explique son projet. Clara, à qui s’adresse-t-il ?',
      },
      {
        speaker: 'Clara',
        text: 'Nous recevons des adultes qui ont arrêté de travailler pendant au moins un an, pour des raisons très différentes : prendre soin d’un parent, élever un enfant ou suivre une formation. Ils ont souvent beaucoup de compétences, mais ne savent plus comment en parler lors d’un entretien. Notre objectif n’est pas de leur trouver immédiatement un emploi, mais de les aider à retrouver confiance.',
      },
      {
        speaker: 'Journaliste',
        text: 'Comment se déroule l’accompagnement ?',
      },
      {
        speaker: 'Clara',
        text: 'Au début, nous faisons un entretien individuel pour définir un objectif réaliste. Ensuite, pendant six semaines, les participants se retrouvent chaque mardi matin en petit groupe. Ils s’entraînent à expliquer leur parcours et à rédiger une candidature. Nous avons également un atelier numérique, parce que les démarches sur Internet peuvent être source de stress.',
      },
      {
        speaker: 'Journaliste',
        text: 'Est-ce gratuit ?',
      },
      {
        speaker: 'Clara',
        text: 'Oui. Nous demandons seulement aux participants de prévenir en cas d’absence, car les places sont limitées. Les ateliers ne sont pas une école : il n’y a ni devoirs obligatoires ni examens à passer.',
      },
      {
        speaker: 'Journaliste',
        text: 'Comment collaborez-vous avec les entreprises ?',
      },
      {
        speaker: 'Clara',
        text: 'Des responsables de petites entreprises viennent jouer le rôle du recruteur lors d’entretiens d’essai. Ils donnent des conseils, mais ils ne s’engagent pas à embaucher les participants. C’est important pour que chacun ose faire des erreurs sans craindre de perdre une offre.',
      },
      {
        speaker: 'Journaliste',
        text: 'Qu’allez-vous changer l’année prochaine ?',
      },
      {
        speaker: 'Clara',
        text: 'Nous voulons proposer une séance le soir, car certaines personnes reprennent un emploi à temps partiel pendant l’accompagnement. Nous cherchons donc des bénévoles disponibles après dix-huit heures, notamment pour l’atelier informatique.',
      },
      {
        speaker: 'Journaliste',
        text: 'Et pour s’inscrire ?',
      },
      {
        speaker: 'Clara',
        text: 'Il suffit de nous appeler. Le premier rendez-vous permet de vérifier si l’atelier correspond aux besoins de la personne.',
      },
    ],
    questions: [
      {
        prompt: 'À qui s’adressent les ateliers ?',
        options: [
          'Aux responsables qui veulent embaucher.',
          'Aux jeunes qui n’ont jamais travaillé.',
          'Aux adultes ayant interrompu leur activité.',
        ],
        answer: 2,
        points: 1,
        explanation: 'Il faut avoir arrêté de travailler pendant au moins un an.',
      },
      {
        prompt: 'Quelle est la priorité de l’association ?',
        options: [
          'Redonner de l’assurance aux participants.',
          'Signer immédiatement un contrat.',
          'Attribuer un diplôme professionnel.',
        ],
        answer: 0,
        points: 1.5,
        explanation: 'Clara distingue retrouver confiance et trouver tout de suite un emploi.',
      },
      {
        prompt: 'À quoi sert le premier entretien ?',
        options: [
          'À vérifier les connaissances informatiques.',
          'À établir un objectif adapté à la personne.',
          'À choisir un recruteur.',
        ],
        answer: 1,
        points: 1,
        explanation: 'Un entretien individuel sert à fixer un objectif réaliste.',
      },
      {
        prompt: 'Pourquoi les participants doivent-ils signaler leurs absences ?',
        options: [
          'Pour obtenir une attestation.',
          'Pour payer moins cher la formation.',
          'Parce que peu de places sont disponibles.',
        ],
        answer: 2,
        points: 1,
        explanation: 'Les séances sont gratuites, mais les places limitées.',
      },
      {
        prompt: 'Quel rôle jouent les employeurs invités ?',
        options: [
          'Ils simulent des entretiens et conseillent les participants.',
          'Ils choisissent obligatoirement un salarié à recruter.',
          'Ils évaluent les devoirs et les examens.',
        ],
        answer: 0,
        points: 1.5,
        explanation: 'Ce sont des entretiens d’essai, sans promesse d’embauche.',
      },
      {
        prompt: 'Pourquoi une séance du soir est-elle envisagée ?',
        options: [
          'Les animateurs ne peuvent plus travailler le matin.',
          'Certains participants recommencent à travailler.',
          'Les salles sont fermées en journée.',
        ],
        answer: 1,
        points: 1.5,
        explanation:
          'Un horaire du soir aiderait les participants qui reprennent un temps partiel.',
      },
      {
        prompt: 'Quel type de bénévoles Clara recherche-t-elle ?',
        options: [
          'Des personnes qui distribuent les candidatures.',
          'Des personnes qui organisent des examens.',
          'Des personnes disponibles en soirée pour accompagner les usages numériques.',
        ],
        answer: 2,
        points: 1.5,
        explanation: 'Elle recherche des bénévoles après 18 h, notamment pour l’informatique.',
      },
    ],
  },
  {
    title: 'Document 3 — Chronique radio',
    instruction:
      'Écoutez cette chronique sur un projet écologique. Cochez une réponse par question.',
    file: '/audio/delf-b1/chronique.m4a',
    turns: [
      {
        speaker: 'Journaliste',
        text: 'Dans notre chronique La ville au quotidien, direction une commune imaginaire de Bretagne, où l’on expérimente depuis huit mois une bibliothèque d’objets. Le principe est simple : plutôt que d’acheter une perceuse que l’on utilise deux fois par an, on peut l’emprunter, comme on emprunte un livre. Le service propose aussi du matériel de camping, des appareils de cuisine et quelques jeux de société.',
      },
      {
        speaker: 'Journaliste',
        text: 'Au départ, le projet venait d’un groupe d’habitants qui cherchaient à réduire leurs dépenses. La mairie a ensuite mis à disposition un local dans une ancienne école. Les objets proviennent principalement de dons, mais les bénévoles les contrôlent avant de les mettre en circulation : un appareil électrique abîmé ne peut pas être prêté.',
      },
      {
        speaker: 'Journaliste',
        text: 'Pour utiliser le service, il faut payer douze euros d’adhésion par an. Chaque emprunt est gratuit et dure normalement une semaine. Les habitants peuvent réserver leur matériel en ligne, ou venir sur place s’ils ne maîtrisent pas les outils numériques. Plusieurs personnes âgées se sont d’ailleurs inscrites depuis l’ouverture.',
      },
      {
        speaker: 'Journaliste',
        text: 'Le premier bilan révèle une surprise. Les citoyens viennent certes pour emprunter des objets, mais ils restent souvent pour discuter avec les autres. Certains ont créé un petit groupe de bricolage le samedi. Le projet devient donc un lieu de rencontres, ce que les organisateurs n’avaient pas prévu.',
      },
      {
        speaker: 'Journaliste',
        text: 'Tout n’est pas encore réglé. Le local est éloigné du centre, et plusieurs habitants sans voiture trouvent difficile de transporter un appareil lourd. Pour résoudre ce problème, les responsables étudient la possibilité de créer un point de retrait près de la gare. Il ne s’agirait pas d’ouvrir une deuxième bibliothèque, mais simplement d’y déposer les objets réservés. La mairie prendra une décision en septembre.',
      },
      {
        speaker: 'Journaliste',
        text: 'Enfin, les organisateurs rappellent que le but n’est pas d’empêcher tout achat. Certains objets sont nécessaires chaque jour. Ils veulent plutôt encourager les gens à se demander, avant de passer à la caisse, s’ils ont réellement besoin de posséder un objet.',
      },
    ],
    questions: [
      {
        prompt: 'Que présente cette chronique ?',
        options: [
          'Une nouvelle bibliothèque de livres.',
          'Un service de prêt de matériel.',
          'Un magasin de produits d’occasion.',
        ],
        answer: 1,
        points: 1,
        explanation: 'Les habitants peuvent emprunter des objets.',
      },
      {
        prompt: 'Pourquoi le projet a-t-il été lancé ?',
        options: [
          'Pour réduire les dépenses des habitants.',
          'Pour remettre une école en activité.',
          'Pour développer un commerce.',
        ],
        answer: 0,
        points: 1.5,
        explanation: 'À l’origine, un groupe d’habitants voulait dépenser moins.',
      },
      {
        prompt: 'Que font les bénévoles avant de prêter les objets ?',
        options: [
          'Ils achètent tous les objets neufs.',
          'Ils les réservent aux membres les plus anciens.',
          'Ils vérifient qu’ils sont en bon état.',
        ],
        answer: 2,
        points: 1.5,
        explanation: 'Ils contrôlent notamment les appareils électriques.',
      },
      {
        prompt: 'Combien coûte un emprunt ordinaire après adhésion ?',
        options: ['Douze euros.', 'Rien.', 'Un euro par semaine.'],
        answer: 1,
        points: 1,
        explanation: 'L’adhésion est payante, chaque emprunt est gratuit.',
      },
      {
        prompt: 'Quel effet inattendu le projet a-t-il produit ?',
        options: [
          'Il a créé des liens entre les habitants.',
          'Il a fermé les points de vente.',
          'Il a attiré uniquement des jeunes.',
        ],
        answer: 0,
        points: 1.5,
        explanation: 'Les habitants discutent et organisent du bricolage ensemble.',
      },
      {
        prompt: 'Quel problème faudra-t-il résoudre ?',
        options: [
          'Les membres ne rendent jamais le matériel.',
          'Le groupe de bricolage est trop petit.',
          'Il est difficile pour certains de transporter les objets.',
        ],
        answer: 2,
        points: 1.5,
        explanation: 'Les habitants sans voiture ont du mal avec les appareils lourds.',
      },
      {
        prompt: 'Quel conseil donnent finalement les organisateurs ?',
        options: [
          'Ne plus acheter aucun objet.',
          'Réfléchir à l’intérêt de posséder un objet avant de l’acheter.',
          'Acheter uniquement des matériels numériques.',
        ],
        answer: 1,
        points: 1,
        explanation:
          'Le but est de réfléchir au besoin de possession, pas de supprimer tout achat.',
      },
    ],
  },
];
