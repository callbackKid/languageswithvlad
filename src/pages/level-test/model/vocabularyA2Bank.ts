import { type TestQuestion } from './types';

/* Complete A2 French vocabulary bank: 56 questions covering all 28 deduplicated A2 vocabulary
   themes (2 questions per theme), synthesised from Défi 2 A2, Cosmopolite/Totem A2,
   Édito/Inspire A2, and Alter Ego+ 2. Every item stores the right option at index 0; the
   session runner shuffles both question order and option order. */

export const VOCABULARY_A2_BANK: readonly TestQuestion[] = [
  // 1. E-commerce, responsible consumption & recycling
  {
    id: 'va2_01',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_consumption_ecommerce',
    prompt:
      'J’ai acheté ce manteau sur un site de vente en ligne, et la ___ à domicile est gratuite.',
    options: ['livraison', 'réduction', 'facture', 'vitrine'],
    answer: 0,
  },
  {
    id: 'va2_02',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_consumption_ecommerce',
    prompt: 'Pour consommer de manière plus responsable, nous ___ nos déchets chaque semaine.',
    options: ['trions', 'gaspillons', 'commandons', 'livrons'],
    answer: 0,
  },

  // 2. Everyday & connected objects (function, shape & material)
  {
    id: 'va2_03',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_everyday_connected_objects',
    prompt: 'Cette gourde est très légère et incassable, car elle est fabriquée en ___.',
    options: ['acier inoxydable', 'carton', 'laine', 'papier'],
    answer: 0,
  },
  {
    id: 'va2_04',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_everyday_connected_objects',
    prompt: 'Ma montre ___ compte mes pas et m’affiche mes messages.',
    options: ['connectée', 'cassée', 'pliée', 'jetable'],
    answer: 0,
  },

  // 3. Health, symptoms, consultations & natural remedies
  {
    id: 'va2_05',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_health_remedies',
    prompt: 'Après la consultation, le médecin m’a donné une ___ pour acheter les médicaments.',
    options: ['ordonnance', 'étiquette', 'facture', 'notice'],
    answer: 0,
  },
  {
    id: 'va2_06',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_health_remedies',
    prompt:
      'Quand j’ai mal à la gorge, je préfère un ___ naturel : une tisane au miel et au citron.',
    options: ['remède', 'symptôme', 'vaccin', 'pansement'],
    answer: 0,
  },

  // 4. Gastronomy, cooking methods, recipes & utensils
  {
    id: 'va2_07',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_gastronomy_cooking',
    prompt:
      'Dans cette recette, il faut d’abord ___ les oignons avant de les faire revenir à la poêle.',
    options: ['éplucher', 'bouillir', 'servir', 'goûter'],
    answer: 0,
  },
  {
    id: 'va2_08',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_gastronomy_cooking',
    prompt:
      'Pour préparer cette soupe, laisse les légumes ___ doucement dans la casserole pendant trente minutes.',
    options: ['mijoter', 'râper', 'verser', 'congeler'],
    answer: 0,
  },

  // 5. Tastes, textures, diets & eating habits
  {
    id: 'va2_09',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_tastes_diets',
    prompt: 'J’adore ce pain tout juste sorti du four : la croûte est bien ___.',
    options: ['croustillante', 'amère', 'piquante', 'fade'],
    answer: 0,
  },
  {
    id: 'va2_10',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_tastes_diets',
    prompt: 'Comme Léa est ___, elle ne mange ni viande, ni poisson, ni produits laitiers.',
    options: ['végane', 'gourmande', 'allergique', 'pressée'],
    answer: 0,
  },

  // 6. Sports, parasport, fitness & fair play
  {
    id: 'va2_11',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_sports_wellbeing',
    prompt: 'Avant de courir, il est essentiel de bien s’___ pour éviter les blessures.',
    options: ['échauffer', 'inscrire', 'habiller', 'ennuyer'],
    answer: 0,
  },
  {
    id: 'va2_12',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_sports_wellbeing',
    prompt:
      'Le ___ permet aux athlètes en situation de handicap de participer à de grandes compétitions.',
    options: ['handisport', 'bénévolat', 'tourisme', 'covoiturage'],
    answer: 0,
  },

  // 7. Schooling, university, Erasmus & online training
  {
    id: 'va2_13',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_education_training',
    prompt: 'Grâce au programme Erasmus, elle a obtenu une ___ pour étudier un semestre à Madrid.',
    options: ['bourse', 'amende', 'retraite', 'remise'],
    answer: 0,
  },
  {
    id: 'va2_14',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_education_training',
    prompt:
      'Il fait ses études en ___ : il passe deux semaines en entreprise et une semaine à l’école.',
    options: ['alternance', 'vacances', 'grève', 'retard'],
    answer: 0,
  },

  // 8. Job search, CV, cover letters & interviews
  {
    id: 'va2_15',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_job_search_cv',
    prompt: 'Pour postuler à cette offre, envoyez votre CV accompagné d’une lettre de ___.',
    options: ['motivation', 'réclamation', 'félicitations', 'permission'],
    answer: 0,
  },
  {
    id: 'va2_16',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_job_search_cv',
    prompt: 'Après avoir lu sa candidature, l’entreprise l’a convoquée à un ___ d’embauche.',
    options: ['entretien', 'stage', 'congé', 'salaire'],
    answer: 0,
  },

  // 9. Workplace, telework, start-ups & career change
  {
    id: 'va2_17',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_workplace_new_work',
    prompt: 'Deux jours par semaine, je travaille de chez moi : je suis en ___.',
    options: ['télétravail', 'stage', 'retraite', 'déplacement'],
    answer: 0,
  },
  {
    id: 'va2_18',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_workplace_new_work',
    prompt:
      'Après dix ans dans la banque, Marc a choisi une ___ professionnelle pour devenir boulanger.',
    options: ['reconversion', 'réunion', 'augmentation', 'démission'],
    answer: 0,
  },

  // 10. Family, friendships, neighbours & romantic encounters
  {
    id: 'va2_19',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_family_relationships',
    prompt:
      'Depuis que sa mère s’est remariée avec un père de deux enfants, ils forment une famille ___.',
    options: ['recomposée', 'éloignée', 'isolée', 'inconnue'],
    answer: 0,
  },
  {
    id: 'va2_20',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_family_relationships',
    prompt: 'Dès le premier regard, ils sont tombés amoureux : ça a été le ___ !',
    options: ['coup de foudre', 'malentendu', 'rendez-vous', 'souvenir'],
    answer: 0,
  },

  // 11. Personality, strengths, flaws & everyday behaviour
  {
    id: 'va2_21',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_personality_behaviour',
    prompt: 'On peut toujours compter sur elle pour garder un secret : c’est une amie très ___.',
    options: ['fiable', 'têtue', 'égoïste', 'distraite'],
    answer: 0,
  },
  {
    id: 'va2_22',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_personality_behaviour',
    prompt: 'Il ne change jamais d’avis, même quand il a tort : il est vraiment ___.',
    options: ['têtu', 'généreux', 'modeste', 'timide'],
    answer: 0,
  },

  // 12. Emotions, feelings, regrets & reactions
  {
    id: 'va2_23',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_emotions_attitudes',
    prompt: 'Quand j’ai appris que mon train n’était finalement pas annulé, j’ai été très ___.',
    options: ['soulagé', 'déçu', 'inquiet', 'jaloux'],
    answer: 0,
  },
  {
    id: 'va2_24',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_emotions_attitudes',
    prompt: 'Je ___ de ne pas avoir accepté ce poste à l’étranger l’an dernier.',
    options: ['regrette', 'félicite', 'remercie', 'promets'],
    answer: 0,
  },

  // 13. Expressing opinions, agreement, disagreement & persuasion
  {
    id: 'va2_25',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_opinions_debate',
    prompt: 'Je ne ___ pas du tout ton avis sur ce film : je l’ai trouvé passionnant.',
    options: ['partage', 'confirme', 'résume', 'devine'],
    answer: 0,
  },
  {
    id: 'va2_26',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_opinions_debate',
    prompt: 'Ses arguments étaient si clairs qu’il a réussi à nous ___ de participer au projet.',
    options: ['convaincre', 'interdire', 'empêcher', 'plaindre'],
    answer: 0,
  },

  // 14. City vs provinces, housing & neighbourhood life
  {
    id: 'va2_27',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_city_province_housing',
    prompt: 'Pour partager le loyer dans le centre-ville, ces trois étudiants vivent en ___.',
    options: ['colocation', 'banlieue', 'voyage', 'copropriété'],
    answer: 0,
  },
  {
    id: 'va2_28',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_city_province_housing',
    prompt: 'Ils ont quitté la capitale pour s’installer en ___ et profiter d’une vie plus calme.',
    options: ['province', 'vacances', 'voyage', 'location'],
    answer: 0,
  },

  // 15. Administrative formalities, public services & etiquette
  {
    id: 'va2_29',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_services_admin',
    prompt: 'Pour renouveler votre passeport, vous devez prendre rendez-vous à la ___.',
    options: ['mairie', 'boulangerie', 'librairie', 'gare'],
    answer: 0,
  },
  {
    id: 'va2_30',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_services_admin',
    prompt: 'En France, le ___ demande de dire « bonjour » en entrant dans un petit commerce.',
    options: ['savoir-vivre', 'passe-temps', 'mode d’emploi', 'point de vue'],
    answer: 0,
  },

  // 16. Mobility, carpooling, air travel & getting around
  {
    id: 'va2_31',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_mobility_carpooling',
    prompt:
      'Pour aller à Lyon à moindre coût, j’ai réservé une place en ___ avec deux autres passagers.',
    options: ['covoiturage', 'stationnement', 'déménagement', 'déplacement'],
    answer: 0,
  },
  {
    id: 'va2_32',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_mobility_carpooling',
    prompt:
      'Notre vol pour Montréal n’est pas direct : nous faisons une ___ de deux heures à Londres.',
    options: ['escale', 'croisière', 'randonnée', 'sortie'],
    answer: 0,
  },

  // 17. Tourism, green/unusual travel & bookings
  {
    id: 'va2_33',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_tourism_accommodation',
    prompt: 'Nous avons passé un week-end ___ en dormant dans une cabane perchée dans les arbres.',
    options: ['insolite', 'quotidien', 'ordinaire', 'obligatoire'],
    answer: 0,
  },
  {
    id: 'va2_34',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_tourism_accommodation',
    prompt: 'Avant le départ, n’oublie pas de confirmer l’___ : une chambre d’hôtes près du lac.',
    options: ['hébergement', 'abonnement', 'entraînement', 'événement'],
    answer: 0,
  },

  // 18. Hygiene, cosmetics, toiletries & vintage shopping
  {
    id: 'va2_35',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_hygiene_cosmetics',
    prompt: 'J’ai mis ma brosse à dents, mon savon et ma crème hydratante dans ma ___ de toilette.',
    options: ['trousse', 'valise', 'poche', 'boîte'],
    answer: 0,
  },
  {
    id: 'va2_36',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_hygiene_cosmetics',
    prompt: 'Elle adore chiner dans les ___ pour trouver des vestes vintage pas chères.',
    options: ['friperies', 'pharmacies', 'papeteries', 'pressings'],
    answer: 0,
  },

  // 19. Shopping, bulk buying, containers & pricing
  {
    id: 'va2_37',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_shopping_quantities',
    prompt: 'Pour éviter les emballages en plastique, j’achète mes pâtes et mes amandes ___.',
    options: ['en vrac', 'en solde', 'en espèces', 'en avance'],
    answer: 0,
  },
  {
    id: 'va2_38',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_shopping_quantities',
    prompt: 'Elle a rangé les lentilles et le riz dans de grands ___ en verre.',
    options: ['bocaux', 'tickets', 'sacs à dos', 'paniers'],
    answer: 0,
  },

  // 20. Cinema, TV series, live shows & reviews
  {
    id: 'va2_39',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_cinema_series_shows',
    prompt: 'J’ai adoré cette série policière : le ___ est plein de rebondissements.',
    options: ['scénario', 'guichet', 'rideau', 'fauteuil'],
    answer: 0,
  },
  {
    id: 'va2_40',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_cinema_series_shows',
    prompt: 'Les ___ de cinéma sont très positives : tous les journalistes recommandent ce film.',
    options: ['critiques', 'affiches', 'bandes-annonces', 'séances'],
    answer: 0,
  },

  // 21. Music, art, museums, festivals & cultural access
  {
    id: 'va2_41',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_music_art_culture',
    prompt:
      'Ce musée propose une nouvelle ___ temporaire consacrée à la photographie contemporaine.',
    options: ['exposition', 'émission', 'inscription', 'traduction'],
    answer: 0,
  },
  {
    id: 'va2_42',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_music_art_culture',
    prompt:
      'Chaque 21 juin, des groupes amateurs et professionnels jouent gratuitement dans la rue pour la ___ de la musique.',
    options: ['Fête', 'Salle', 'Scène', 'Tournée'],
    answer: 0,
  },

  // 22. Books, reading, comics (BD) & literature
  {
    id: 'va2_43',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_books_reading_bd',
    prompt: 'Dans une bande dessinée, les paroles des personnages apparaissent dans des ___.',
    options: ['bulles', 'chapitres', 'marges', 'couvertures'],
    answer: 0,
  },
  {
    id: 'va2_44',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_books_reading_bd',
    prompt: 'Je suis allé à la bibliothèque pour ___ un roman policier pendant trois semaines.',
    options: ['emprunter', 'publier', 'vendre', 'imprimer'],
    answer: 0,
  },

  // 23. Traditional & digital media, news & fake news
  {
    id: 'va2_45',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_media_news',
    prompt:
      'Avant de partager un article sur les réseaux sociaux, il faut toujours ___ ses sources.',
    options: ['vérifier', 'inventer', 'effacer', 'ignorer'],
    answer: 0,
  },
  {
    id: 'va2_46',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_media_news',
    prompt: 'Cette rumeur virale était en réalité une ___ créée pour tromper les internautes.',
    options: ['infox', 'chronique', 'interview', 'une'],
    answer: 0,
  },

  // 24. News incidents (faits divers), theft & safety rules
  {
    id: 'va2_47',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_faits_divers_safety',
    prompt: 'On m’a volé mon portefeuille dans le métro ; je vais au commissariat pour porter ___.',
    options: ['plainte', 'secours', 'chance', 'parole'],
    answer: 0,
  },
  {
    id: 'va2_48',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_faits_divers_safety',
    prompt: 'Le ___ a raconté à la police tout ce qu’il avait vu au moment de l’accident.',
    options: ['témoin', 'voleur', 'suspect', 'facteur'],
    answer: 0,
  },

  // 25. Environment, ecology, nature protection & disasters
  {
    id: 'va2_49',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_environment_ecology',
    prompt: 'Le ___ climatique provoque des étés plus chauds et des épisodes de sécheresse.',
    options: ['réchauffement', 'recyclage', 'stationnement', 'déménagement'],
    answer: 0,
  },
  {
    id: 'va2_50',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_environment_ecology',
    prompt:
      'Pour réduire la pollution, cette ville investit dans les ___ renouvelables comme le solaire.',
    options: ['énergies', 'ordures', 'usines', 'marées'],
    answer: 0,
  },

  // 26. Volunteering, associations, citizen engagement & inclusion
  {
    id: 'va2_51',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_volunteering_society',
    prompt:
      'Le samedi matin, il est ___ dans une association qui distribue des repas aux sans-abri.',
    options: ['bénévole', 'client', 'stagiaire', 'locataire'],
    answer: 0,
  },
  {
    id: 'va2_52',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_volunteering_society',
    prompt:
      'Les habitants du quartier ont signé une ___ pour demander la création d’une piste cyclable.',
    options: ['pétition', 'ordonnance', 'facture', 'réservation'],
    answer: 0,
  },

  // 27. Surveys, percentages, age groups & trends
  {
    id: 'va2_53',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_surveys_statistics',
    prompt: 'Selon ce récent ___, plus de 60 % des jeunes écoutent la radio sur leur téléphone.',
    options: ['sondage', 'paysage', 'passage', 'bagage'],
    answer: 0,
  },
  {
    id: 'va2_54',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_surveys_statistics',
    prompt:
      'Dans cette étude, la ___ des 18–25 ans utilise surtout les réseaux sociaux pour s’informer.',
    options: ['tranche d’âge', 'date limite', 'mise à jour', 'pièce d’identité'],
    answer: 0,
  },

  // 28. Life stories, biographies, memories & cultural stereotypes
  {
    id: 'va2_55',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_biography_memories',
    prompt: 'Penser que tous les Français portent un béret est un ___ très répandu.',
    options: ['cliché', 'souvenir', 'parcours', 'proverbe'],
    answer: 0,
  },
  {
    id: 'va2_56',
    kind: 'vocabulary-a2',
    level: 'A2',
    theme: 'va2_biography_memories',
    prompt: 'Cette chanson me rappelle mon ___ chez mes grands-parents, quand j’avais sept ans.',
    options: ['enfance', 'adolescence', 'avenir', 'âge adulte'],
    answer: 0,
  },
];
