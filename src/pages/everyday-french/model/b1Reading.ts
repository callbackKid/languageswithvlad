import type { B1ReadingExercise } from './b1Preparation';

export const readingExercises: readonly B1ReadingExercise[] = [
  {
    title: 'Exercice 1 — Comparer des annonces',
    instruction:
      'Vous souhaitez suivre un atelier de quatre séances avec une amie. Vous ne pouvez venir qu’après 18 h un jour de semaine, disposez de 60 € maximum par personne, êtes toutes deux débutantes et ne possédez pas le matériel. Pour chaque annonce, indiquez si chacun des quatre critères est respecté.',
    documents: [
      {
        title: 'Atelier Terre et Couleurs',
        paragraphs: [
          'Vous souhaitez réaliser un objet en céramique ? Notre atelier propose quatre séances les mardis de 19 h à 21 h, en petit groupe. Aucun savoir-faire particulier n’est nécessaire : l’animatrice vous accompagne de la préparation de la terre jusqu’à la décoration. Vous repartirez avec deux objets cuits. Le tarif de 55 € pour les quatre séances comprend la terre, les outils et les couleurs. Les inscriptions se font sur place avant le 15 du mois. Pour les personnes qui découvrent la poterie, nous conseillons de porter des vêtements confortables.',
        ],
        questions: [
          {
            prompt: 'Séance après 18 h un jour de semaine',
            options: ['Oui', 'Non'],
            answer: 0,
            points: 0.5,
            explanation: 'Le mardi à 19 h convient.',
          },
          {
            prompt: 'Prix total de 60 € maximum',
            options: ['Oui', 'Non'],
            answer: 0,
            points: 0.5,
            explanation: 'Les quatre séances coûtent 55 €.',
          },
          {
            prompt: 'Atelier adapté aux débutants',
            options: ['Oui', 'Non'],
            answer: 0,
            points: 0.5,
            explanation: 'Aucun savoir-faire nécessaire.',
          },
          {
            prompt: 'Matériel fourni sur place',
            options: ['Oui', 'Non'],
            answer: 0,
            points: 0.5,
            explanation: 'Outils et matériaux compris.',
          },
        ],
      },
      {
        title: 'L’Image en ville',
        paragraphs: [
          'Passionnés de photographie, découvrez comment travailler la lumière naturelle et composer des images dans le quartier. Les sorties ont lieu les samedis de 10 h à 12 h, pendant un mois. Les participants connaissent déjà les fonctions de base de leur appareil ; l’intervenant approfondira la prise de vue et les techniques de cadrage. Le prix du cycle est de 48 €. Une galerie virtuelle permettra de partager les clichés à la fin du stage. Il est indispensable d’apporter un appareil photo ou un téléphone capable de prendre des photos.',
        ],
        questions: [
          {
            prompt: 'Séance après 18 h un jour de semaine',
            options: ['Oui', 'Non'],
            answer: 1,
            points: 0.5,
            explanation: 'Rendez-vous le samedi matin.',
          },
          {
            prompt: 'Prix total de 60 € maximum',
            options: ['Oui', 'Non'],
            answer: 0,
            points: 0.5,
            explanation: 'Le cycle coûte 48 €.',
          },
          {
            prompt: 'Atelier adapté aux débutants',
            options: ['Oui', 'Non'],
            answer: 1,
            points: 0.5,
            explanation: 'Il faut connaître les fonctions de base.',
          },
          {
            prompt: 'Matériel fourni sur place',
            options: ['Oui', 'Non'],
            answer: 1,
            points: 0.5,
            explanation: 'Il faut apporter son appareil ou téléphone.',
          },
        ],
      },
      {
        title: 'La Fabrique musicale',
        paragraphs: [
          'Envie de jouer avec d’autres musiciens ? Notre cycle de quatre cours propose d’explorer les rythmes de jazz. Rendez-vous le jeudi à 20 h dans le centre culturel. Les partitions et les instruments sont fournis, vous pouvez donc vous déplacer sans matériel. Le tarif est de 75 € pour l’ensemble des séances. Pour participer, vous devez savoir lire une partition et avoir déjà joué de la musique pendant au moins deux ans. Après le dernier cours, nous organiserons une répétition ouverte au public dans la grande salle.',
        ],
        questions: [
          {
            prompt: 'Séance après 18 h un jour de semaine',
            options: ['Oui', 'Non'],
            answer: 0,
            points: 0.5,
            explanation: 'Jeudi à 20 h.',
          },
          {
            prompt: 'Prix total de 60 € maximum',
            options: ['Oui', 'Non'],
            answer: 1,
            points: 0.5,
            explanation: '75 € dépasse le budget.',
          },
          {
            prompt: 'Atelier adapté aux débutants',
            options: ['Oui', 'Non'],
            answer: 1,
            points: 0.5,
            explanation: 'Deux années de pratique requises.',
          },
          {
            prompt: 'Matériel fourni sur place',
            options: ['Oui', 'Non'],
            answer: 0,
            points: 0.5,
            explanation: 'Partitions et instruments fournis.',
          },
        ],
      },
      {
        title: 'Cuisine sans frontières',
        paragraphs: [
          'Pendant quatre semaines, venez découvrir des recettes faciles de plusieurs pays. Les cours se déroulent le mercredi de 14 h à 16 h dans une cuisine collective. Les personnes qui n’ont jamais cuisiné sont les bienvenues. Le prix des quatre séances, 50 €, couvre les ingrédients utilisés pendant le cours. Chaque participant doit néanmoins apporter son couteau, une planche à découper et un récipient pour rapporter le plat. Le groupe comprend huit places ; les recettes sont disponibles sur papier après les séances pour pouvoir les refaire à la maison.',
        ],
        questions: [
          {
            prompt: 'Séance après 18 h un jour de semaine',
            options: ['Oui', 'Non'],
            answer: 1,
            points: 0.5,
            explanation: 'Mercredi à 14 h, non le soir.',
          },
          {
            prompt: 'Prix total de 60 € maximum',
            options: ['Oui', 'Non'],
            answer: 0,
            points: 0.5,
            explanation: 'Le prix total est de 50 €.',
          },
          {
            prompt: 'Atelier adapté aux débutants',
            options: ['Oui', 'Non'],
            answer: 0,
            points: 0.5,
            explanation: 'Les novices sont bienvenus.',
          },
          {
            prompt: 'Matériel fourni sur place',
            options: ['Oui', 'Non'],
            answer: 1,
            points: 0.5,
            explanation: 'Couteau, planche et récipient doivent être apportés.',
          },
        ],
      },
    ],
  },
  {
    title: 'Exercice 2 — Lire un article',
    instruction:
      'Lisez cet article et répondez aux questions. Pour les affirmations, choisissez Vrai ou Faux.',
    documents: [
      {
        title: 'Le retour des marchés en soirée',
        paragraphs: [
          'Dans plusieurs villes moyennes, les commerçants testent une nouvelle organisation de leur marché : au lieu de fermer à midi, certains stands restent ouverts jusqu’à vingt heures une fois par semaine. À Saint-Roch, ville imaginaire de vingt mille habitants, l’expérience a commencé en avril dernier. D’après un sondage mené auprès des habitants, le marché du samedi matin était surtout fréquenté par les retraités et les familles disponibles. Les personnes qui travaillent disaient ne pas avoir le temps de faire leurs courses sur place.',
          'Pour les commerçants, ce changement représente une chance, mais aussi un effort important. Pauline, qui vend des légumes, apprécie de rencontrer des clients qu’elle ne connaissait pas auparavant. Elle vend davantage, sans augmenter ses prix. En revanche, elle a dû embaucher une personne pour l’aider pendant les trois dernières heures de la journée. Elle estime que le projet restera intéressant si les ventes continuent de progresser. D’autres vendeurs ont préféré conserver leurs horaires habituels.',
          'La mairie a prévu plusieurs aménagements. Des éclairages supplémentaires ont été installés près des stands et une ligne de bus dessert désormais la place jusqu’à vingt et une heures. Le prix des emplacements n’a pas changé pour cette période d’essai. Toutefois, les commerçants sont invités à limiter le bruit à la fin de la journée, car des logements se trouvent tout près du marché.',
          'L’expérience n’est pas réservée aux courses alimentaires. Quelques soirées accueillent également des associations locales qui présentent gratuitement leurs activités. Le mois dernier, une association de lecture a organisé un échange de livres. Selon la mairie, ces occasions favorisent les rencontres entre générations. Mais certains habitants craignent de perdre le caractère traditionnel du marché. Une réunion publique aura donc lieu à la fin de l’été. Les habitants et les vendeurs pourront donner leur avis avant que la mairie décide de prolonger ou non ce dispositif.',
        ],
        questions: [
          {
            prompt: 'Pourquoi les horaires ont-ils été étendus ?',
            options: [
              'Pour permettre à davantage d’actifs de venir au marché.',
              'Pour empêcher les retraités de venir le samedi.',
              'Pour attirer surtout des touristes étrangers.',
            ],
            answer: 0,
            points: 1,
            explanation: 'Le sondage montrait que les actifs manquaient de temps.',
          },
          {
            prompt: 'Quelle conséquence le changement a-t-il eue pour Pauline ?',
            options: [
              'Elle a baissé le prix de ses légumes.',
              'Elle a embauché une aide supplémentaire.',
              'Elle a déménagé son stand.',
            ],
            answer: 1,
            points: 1,
            explanation: 'Elle a dû employer quelqu’un pendant les dernières heures.',
          },
          {
            prompt: 'Tous les commerçants ont accepté de rester ouverts le soir.',
            options: ['Vrai', 'Faux'],
            answer: 1,
            points: 1,
            explanation: 'Certains ont gardé leurs horaires habituels.',
          },
          {
            prompt: 'Quelle mesure a été prise pour faciliter l’accès au marché ?',
            options: [
              'Des parkings sont devenus payants.',
              'La place est réservée aux piétons toute la journée.',
              'Un bus dessert la place plus tard.',
            ],
            answer: 2,
            points: 1.5,
            explanation: 'Une ligne de bus dessert la place jusqu’à 21 h.',
          },
          {
            prompt: 'Pendant la période d’essai, le prix des stands est resté identique.',
            options: ['Vrai', 'Faux'],
            answer: 0,
            points: 1,
            explanation: 'Le prix des emplacements n’a pas changé.',
          },
          {
            prompt: 'Les associations demandent de payer pour découvrir leurs activités.',
            options: ['Vrai', 'Faux'],
            answer: 1,
            points: 1,
            explanation: 'Elles présentent gratuitement leurs activités.',
          },
          {
            prompt: 'Comment la mairie décidera-t-elle de la suite du projet ?',
            options: [
              'Elle écoutera les opinions lors d’une réunion.',
              'Elle utilisera uniquement les recettes de Pauline.',
              'Elle organisera un concours entre vendeurs.',
            ],
            answer: 0,
            points: 1.5,
            explanation: 'Une réunion publique précédera la décision.',
          },
        ],
      },
    ],
  },
  {
    title: 'Exercice 3 — Lire un article',
    instruction:
      'Lisez cet article et répondez aux questions ou indiquez si les affirmations sont vraies ou fausses.',
    documents: [
      {
        title: 'Apprendre un métier en changeant de région',
        paragraphs: [
          'À vingt-neuf ans, Lina travaillait depuis six ans dans une agence de communication située à Lyon. Elle appréciait ses collègues, mais ne voyait plus de perspectives d’évolution dans son poste. Pendant ses vacances en Dordogne, elle a visité un atelier de menuiserie et a discuté avec son propriétaire. Passionnée depuis longtemps par les meubles anciens, elle a décidé de se renseigner sur les formations destinées aux adultes.',
          'Avant de changer de métier, Lina ne voulait pas quitter son emploi sans savoir si ce nouveau domaine lui convenait. Elle a donc participé à trois stages de découverte pendant ses congés. Elle y a appris à préparer le bois, à utiliser différents outils et à lire un plan. Ces expériences lui ont également permis de constater que le métier était plus physique qu’elle ne l’imaginait. Malgré ces difficultés, elle a confirmé son choix.',
          'Une formation de dix mois se présentait dans une ville où elle ne connaissait personne. Le trajet quotidien depuis Lyon était impossible. Pour réduire les frais liés au déménagement, elle a loué une chambre chez une autre stagiaire. Pendant les premiers mois, sa famille ne comprenait pas sa décision : Lina avait abandonné un emploi stable. Elle leur expliquait que sa formation n’était pas une garantie de succès, mais qu’elle souhaitait exercer un métier correspondant à ses intérêts.',
          'Aujourd’hui, Lina termine son apprentissage dans une petite entreprise qui fabrique des cuisines sur mesure. Elle espère trouver un poste salarié avant d’envisager de créer son propre atelier. Pour elle, savoir fabriquer un meuble ne suffit pas : il faut apprendre à estimer un prix, à respecter des délais et à parler avec les clients. Elle a donc choisi de suivre un cours de gestion le soir.',
          'Lina ne conseille pas à tout le monde de changer de profession. Elle recommande d’abord de rencontrer des professionnels, de tester le métier en situation réelle et de préparer un budget. Le changement de région lui a apporté de nouvelles amitiés, mais elle rappelle que ce type de projet demande du temps et du soutien.',
        ],
        questions: [
          {
            prompt: 'Qu’est-ce qui a motivé Lina à envisager un autre métier ?',
            options: [
              'Elle avait perdu son emploi.',
              'Elle souhaitait évoluer vers une activité liée à ses intérêts.',
              'Elle ne supportait plus ses collègues.',
            ],
            answer: 1,
            points: 1.5,
            explanation: 'Elle ne voyait plus de perspectives et aimait les meubles anciens.',
          },
          {
            prompt: 'Pourquoi a-t-elle commencé par des stages ?',
            options: [
              'Pour recevoir immédiatement un diplôme.',
              'Pour trouver un logement en Dordogne.',
              'Pour vérifier que le métier lui convenait.',
            ],
            answer: 2,
            points: 1.5,
            explanation: 'Elle a testé avant de démissionner.',
          },
          {
            prompt: 'Les stages lui ont montré que le travail était moins physique que prévu.',
            options: ['Vrai', 'Faux'],
            answer: 1,
            points: 1,
            explanation: 'Elle a constaté le contraire.',
          },
          {
            prompt: 'Comment Lina a-t-elle réduit le coût de son déménagement ?',
            options: [
              'Elle a partagé un logement avec une stagiaire.',
              'Elle a reçu une chambre gratuite de son employeur.',
              'Elle a déménagé sa famille avec elle.',
            ],
            answer: 0,
            points: 1.5,
            explanation: 'Elle a loué une chambre chez une autre stagiaire.',
          },
          {
            prompt: 'Sa famille a immédiatement approuvé son choix.',
            options: ['Vrai', 'Faux'],
            answer: 1,
            points: 1,
            explanation:
              'Au début, sa famille ne comprenait pas pourquoi elle quittait un emploi stable.',
          },
          {
            prompt: 'Pourquoi Lina suit-elle un cours de gestion ?',
            options: [
              'Pour changer à nouveau de formation.',
              'Pour apprendre à gérer les aspects commerciaux de l’activité.',
              'Pour réduire la durée de son apprentissage.',
            ],
            answer: 1,
            points: 1.5,
            explanation: 'Elle veut apprendre à gérer les prix, délais et relations clients.',
          },
          {
            prompt:
              'Elle recommande de tester un métier et de prévoir ses dépenses avant de changer.',
            options: ['Vrai', 'Faux'],
            answer: 0,
            points: 1,
            explanation: 'Elle conseille des rencontres, des essais et un budget.',
          },
        ],
      },
    ],
  },
];
