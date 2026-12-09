import { type TestQuestion } from './types';

/* 64 curated French A1 vocabulary diagnostic questions across 32 deduplicated themes (2 per theme). */

export const VOCABULARY_A1_BANK: readonly TestQuestion[] = [
  // 1. Greetings, politeness & introductions
  {
    id: 'va1-greet-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_greetings_politeness',
    prompt: 'Quand on quitte un ami le soir avant d’aller dormir, on dit « _____ ».',
    options: ['Bonne nuit', 'Bonjour', 'Enchanté', 'Bienvenue'],
    answer: 0,
  },
  {
    id: 'va1-greet-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_greetings_politeness',
    prompt: '— Merci beaucoup pour votre aide ! — « _____ ! »',
    options: ['Je vous en prie', 'Pardon', 'À bientôt', 'S’il vous plaît'],
    answer: 0,
  },

  // 2. Identity, countries, nationalities & addresses
  {
    id: 'va1-id-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_identity_nationalities',
    prompt: 'Sur un formulaire, « 75005 » devant « Paris » est le _____.',
    options: ['code postal', 'prénom', 'lieu de naissance', 'numéro de rue'],
    answer: 0,
  },
  {
    id: 'va1-id-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_identity_nationalities',
    prompt: 'Lucas habite à Bruxelles, la capitale de la Belgique : il est _____.',
    options: ['belge', 'suisse', 'québécois', 'allemand'],
    answer: 0,
  },

  // 3. Numbers, weights & measures
  {
    id: 'va1-num-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_numbers_measures',
    prompt: 'Comment écrit-on le nombre 85 en lettres ?',
    options: ['quatre-vingt-cinq', 'soixante-quinze', 'huitante-cinq', 'quatre-vingt-quinze'],
    answer: 0,
  },
  {
    id: 'va1-num-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_numbers_measures',
    prompt: 'Pour acheter du fromage au marché, on demande « cinq cents _____ de comté ».',
    options: ['grammes', 'litres', 'mètres', 'degrés'],
    answer: 0,
  },

  // 4. Time of day, days, months, dates & calendar
  {
    id: 'va1-time-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_time_calendar',
    prompt: 'Si aujourd’hui c’est mercredi, _____ était mardi et _____ sera jeudi.',
    options: ['hier / demain', 'demain / hier', 'avant-hier / demain', 'hier / après-demain'],
    answer: 0,
  },
  {
    id: 'va1-time-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_time_calendar',
    prompt: 'Il est 12 h 00 : c’est _____. Il est 00 h 00 : c’est _____.',
    options: ['midi / minuit', 'minuit / midi', 'le matin / le soir', 'l’après-midi / la nuit'],
    answer: 0,
  },

  // 5. Weather & seasons
  {
    id: 'va1-wea-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_weather_seasons',
    prompt: 'Prends ton parapluie ! Il y a de gros _____ gris et il _____ fort.',
    options: ['nuages / pleut', 'soleils / neige', 'vents / brille', 'étoiles / gèle'],
    answer: 0,
  },
  {
    id: 'va1-wea-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_weather_seasons',
    prompt: 'En France, les feuilles tombent des arbres en _____ et les fleurs poussent au _____.',
    options: ['automne / printemps', 'hiver / été', 'printemps / automne', 'été / hiver'],
    answer: 0,
  },

  // 6. Family, couple & stages of life
  {
    id: 'va1-fam-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_family_life',
    prompt: 'La sœur de ma mère est ma _____, et son fils est mon _____.',
    options: ['tante / cousin', 'nièce / neveu', 'grand-mère / oncle', 'belle-sœur / frère'],
    answer: 0,
  },
  {
    id: 'va1-fam-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_family_life',
    prompt: 'Claire et Marc se sont mariés l’an dernier : Marc est le _____ de Claire.',
    options: ['mari', 'célibataire', 'voisin', 'collègue'],
    answer: 0,
  },

  // 7. Human body, face & movements
  {
    id: 'va1-body-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_body_face',
    prompt: 'On a cinq _____ à chaque main et deux _____ pour marcher.',
    options: ['doigts / jambes', 'orteils / bras', 'oreilles / genoux', 'dents / épaules'],
    answer: 0,
  },
  {
    id: 'va1-body-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_body_face',
    prompt: 'Sur le visage, le _____ se trouve entre les deux yeux et la _____.',
    options: ['nez / bouche', 'cou / tête', 'dos / joue', 'front / cheville'],
    answer: 0,
  },

  // 8. Physical appearance & description
  {
    id: 'va1-app-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_physical_appearance',
    prompt: 'Elle a les cheveux longs et _____, et elle porte des _____ pour lire.',
    options: ['frisés / lunettes', 'minces / chaussures', 'grands / chaussettes', 'jeunes / gants'],
    answer: 0,
  },
  {
    id: 'va1-app-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_physical_appearance',
    prompt: 'Mon grand-père n’a plus de cheveux : il est _____.',
    options: ['chauve', 'blond', 'roux', 'brun'],
    answer: 0,
  },

  // 9. Personality, character & tastes
  {
    id: 'va1-char-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_personality_character',
    prompt: 'Paul partage toujours tout avec ses amis : il est très _____.',
    options: ['généreux', 'timide', 'égoïste', 'paresseux'],
    answer: 0,
  },
  {
    id: 'va1-char-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_personality_character',
    prompt:
      'Le contraire de « bavard » est « _____ », et le contraire de « optimiste » est « _____ ».',
    options: ['silencieux / pessimiste', 'gentil / sérieux', 'drôle / calme', 'sportif / curieux'],
    answer: 0,
  },

  // 10. Five senses, emotions & relationships
  {
    id: 'va1-sens-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_senses_emotions',
    prompt: 'Avec les oreilles on _____, et avec la bouche on _____ un plat.',
    options: ['entend / goûte', 'voit / touche', 'sent / regarde', 'touche / écoute'],
    answer: 0,
  },
  {
    id: 'va1-sens-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_senses_emotions',
    prompt: 'Elle a réussi son examen : elle est très _____ et elle _____.',
    options: ['heureuse / sourit', 'triste / pleure', 'fâchée / crie', 'inquiète / tremble'],
    answer: 0,
  },

  // 11. Health, illnesses, pharmacy & doctor
  {
    id: 'va1-hea-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_health_doctor',
    prompt:
      'J’ai 39 degrés de _____ et je tousse beaucoup : je vais prendre rendez-vous chez le _____.',
    options: ['fièvre / médecin', 'rhume / boulanger', 'douleur / serveur', 'fatigue / vendeur'],
    answer: 0,
  },
  {
    id: 'va1-hea-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_health_doctor',
    prompt: 'Avec l’_____ du docteur, je vais acheter mes médicaments à la _____.',
    options: [
      'ordonnance / pharmacie',
      'addition / librairie',
      'facture / mairie',
      'recette / boulangerie',
    ],
    answer: 0,
  },

  // 12. Daily routine, hygiene & household chores
  {
    id: 'va1-rout-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_daily_routine',
    prompt: 'Chaque matin, je me brosse les _____ et je prends une _____ avant le petit-déjeuner.',
    options: ['dents / douche', 'cheveux / cuisine', 'mains / sieste', 'pieds / promenade'],
    answer: 0,
  },
  {
    id: 'va1-rout-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_daily_routine',
    prompt: 'Après le dîner, il faut faire la _____ et passer l’_____ dans le salon.',
    options: ['vaisselle / aspirateur', 'cuisine / balcon', 'lessive / oreiller', 'sieste / balai'],
    answer: 0,
  },

  // 13. House, apartment, rooms & renting
  {
    id: 'va1-home-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_home_rooms',
    prompt:
      'On dort dans la _____, on prépare les repas dans la _____ et on se lave dans la _____.',
    options: [
      'chambre / cuisine / salle de bains',
      'cuisine / chambre / cave',
      'cave / entrée / grenier',
      'salon / couloir / terrasse',
    ],
    answer: 0,
  },
  {
    id: 'va1-home-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_home_rooms',
    prompt:
      'Je loue un appartement : je suis le _____ et je paie un _____ chaque mois au propriétaire.',
    options: ['locataire / loyer', 'voisin / billet', 'gardien / salaire', 'client / pourboire'],
    answer: 0,
  },

  // 14. Furniture, household objects & appliances
  {
    id: 'va1-furn-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_furniture_appliances',
    prompt: 'Dans le salon, on s’assoit sur le _____, et on range ses vêtements dans l’_____.',
    options: ['canapé / armoire', 'frigo / lavabo', 'four / étagère', 'lit / baignoire'],
    answer: 0,
  },
  {
    id: 'va1-furn-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_furniture_appliances',
    prompt: 'Il fait nuit : peux-tu _____ la lumière et fermer les _____ ?',
    options: ['allumer / rideaux', 'éteindre / chaises', 'ouvrir / tapis', 'casser / murs'],
    answer: 0,
  },

  // 15. Clothes, shoes, accessories & colors
  {
    id: 'va1-clo-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_clothes_colors',
    prompt: 'En hiver, quand il fait très froid, je mets un gros _____, une _____ et des _____.',
    options: [
      'manteau / écharpe / gants',
      'maillot / jupe / sandales',
      'short / tee-shirt / lunettes',
      'pyjama / cravate / chaussettes',
    ],
    answer: 0,
  },
  {
    id: 'va1-clo-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_clothes_colors',
    prompt: 'Si on mélange du bleu et du jaune, on obtient la couleur _____.',
    options: ['verte', 'rouge', 'violette', 'orange'],
    answer: 0,
  },

  // 16. Fruits, vegetables & the market
  {
    id: 'va1-fv-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_fruits_vegetables',
    prompt:
      'La pomme, la fraise et la poire sont des _____, alors que la carotte et le haricot sont des _____.',
    options: ['fruits / légumes', 'légumes / fruits', 'viandes / poissons', 'fromages / desserts'],
    answer: 0,
  },
  {
    id: 'va1-fv-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_fruits_vegetables',
    prompt: 'Où achète-t-on des légumes frais en plein air le dimanche matin ?',
    options: ['Au marché', 'À la poste', 'À la gare', 'À la banque'],
    answer: 0,
  },

  // 17. Meat, fish, dairy, bread & drinks
  {
    id: 'va1-food-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_food_drinks',
    prompt: 'Le beurre, le yaourt et le fromage sont des _____.',
    options: ['produits laitiers', 'boissons chaudes', 'fruits de mer', 'pâtisseries'],
    answer: 0,
  },
  {
    id: 'va1-food-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_food_drinks',
    prompt: 'Le saumon et le thon sont des _____, tandis que le poulet et le bœuf sont des _____.',
    options: ['poissons / viandes', 'viandes / poissons', 'céréales / boissons', 'légumes / pains'],
    answer: 0,
  },

  // 18. Meals, setting the table & cooking
  {
    id: 'va1-meal-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_meals_cooking',
    prompt:
      'Pour mettre la table, on pose une _____, un verre, une fourchette, un _____ et une cuillère.',
    options: [
      'assiette / couteau',
      'casserole / four',
      'serviette / réfrigérateur',
      'nappe / évier',
    ],
    answer: 0,
  },
  {
    id: 'va1-meal-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_meals_cooking',
    prompt: 'Le repas de midi s’appelle le _____ et le repas du soir s’appelle le _____.',
    options: [
      'déjeuner / dîner',
      'petit-déjeuner / goûter',
      'dîner / déjeuner',
      'goûter / petit-déjeuner',
    ],
    answer: 0,
  },

  // 19. At the restaurant & menu
  {
    id: 'va1-rest-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_restaurant',
    prompt:
      'Dans un menu complet au restaurant, on choisit une _____, un plat principal et un _____.',
    options: ['entrée / dessert', 'addition / serveur', 'boisson / pourboire', 'table / couteau'],
    answer: 0,
  },
  {
    id: 'va1-rest-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_restaurant',
    prompt: 'À la fin du repas, on appelle le serveur pour demander « _____, s’il vous plaît ».',
    options: ['l’addition', 'la carte d’identité', 'la recette', 'l’ordonnance'],
    answer: 0,
  },

  // 20. Shops, groceries & shopping
  {
    id: 'va1-shop-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_shopping_shops',
    prompt: 'On achète le pain à la _____, la viande à la _____ et les livres à la _____.',
    options: [
      'boulangerie / boucherie / librairie',
      'boucherie / boulangerie / pharmacie',
      'librairie / poissonnerie / mairie',
      'pâtisserie / banque / poste',
    ],
    answer: 0,
  },
  {
    id: 'va1-shop-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_shopping_shops',
    prompt: 'Dans un magasin de vêtements, on essaie un pantalon dans la _____.',
    options: ['cabine d’essayage', 'caisse', 'vitrine', 'salle d’attente'],
    answer: 0,
  },

  // 21. Money, prices, paying & banking
  {
    id: 'va1-mon-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_money_bank',
    prompt: 'Vous payez par _____ bancaire ou en _____ ?',
    options: ['carte / espèces', 'billet / monnaie', 'chèque / banque', 'compte / euros'],
    answer: 0,
  },
  {
    id: 'va1-mon-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_money_bank',
    prompt: 'Pour retirer des billets dehors quand la banque est fermée, on utilise un _____.',
    options: ['distributeur', 'vendeur', 'ticket de caisse', 'portefeuille'],
    answer: 0,
  },

  // 22. French classroom, school supplies & subjects
  {
    id: 'va1-cls-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_school_classroom',
    prompt:
      'Pour écrire dans mon _____ j’utilise un stylo, et pour effacer le crayon j’utilise une _____.',
    options: ['cahier / gomme', 'cartable / règle', 'tableau / chaise', 'dictionnaire / trousse'],
    answer: 0,
  },
  {
    id: 'va1-cls-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_school_classroom',
    prompt:
      'En classe, si je ne comprends pas un mot, je lève la main et je pose une _____ au professeur.',
    options: ['question', 'réponse', 'note', 'pause'],
    answer: 0,
  },

  // 23. Education, university, work & professions
  {
    id: 'va1-work-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_education_work',
    prompt:
      'La personne qui coupe les cheveux est _____, et celle qui prépare les plats au restaurant est _____.',
    options: [
      'coiffeur / cuisinier',
      'infirmier / facteur',
      'avocat / pompier',
      'architecte / chauffeur',
    ],
    answer: 0,
  },
  {
    id: 'va1-work-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_education_work',
    prompt: 'Après le lycée, les étudiants vont à l’_____ pour préparer un _____.',
    options: [
      'université / diplôme',
      'école maternelle / salaire',
      'usine / congé',
      'mairie / contrat',
    ],
    answer: 0,
  },

  // 24. City places, services & giving directions
  {
    id: 'va1-city-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_city_directions',
    prompt: 'Pour aller au musée, continuez tout _____, puis tournez à _____ au deuxième _____.',
    options: [
      'droit / gauche / carrefour',
      'loin / devant / trottoir',
      'près / haut / pont',
      'vite / milieu / immeuble',
    ],
    answer: 0,
  },
  {
    id: 'va1-city-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_city_directions',
    prompt: 'En ville, les piétons marchent sur le _____ et traversent la rue sur le _____.',
    options: [
      'trottoir / passage piéton',
      'boulevard / feu rouge',
      'parking / pont',
      'rond-point / quai',
    ],
    answer: 0,
  },

  // 25. Public transport, tickets & stations
  {
    id: 'va1-pub-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_public_transport',
    prompt: 'On prend le train à la _____ sur le _____ numéro 4, et l’avion à l’_____.',
    options: [
      'gare / quai / aéroport',
      'station / arrêt / port',
      'gare / arrêt / métro',
      'aéroport / quai / gare',
    ],
    answer: 0,
  },
  {
    id: 'va1-pub-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_public_transport',
    prompt: 'Avant de monter dans le bus ou le métro, il faut acheter et composter son _____.',
    options: ['ticket', 'passeport', 'permis', 'horaire'],
    answer: 0,
  },

  // 26. Cars, roads & traffic
  {
    id: 'va1-priv-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_private_transport',
    prompt:
      'Pour conduire une voiture, il faut avoir le _____ de conduire et s’arrêter au _____ rouge.',
    options: ['permis / feu', 'billet / panneau', 'passeport / virage', 'casque / garage'],
    answer: 0,
  },
  {
    id: 'va1-priv-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_private_transport',
    prompt:
      'Quand le réservoir de la voiture est vide, on va à la station-service pour mettre de l’_____.',
    options: ['essence', 'eau', 'huile de table', 'air'],
    answer: 0,
  },

  // 27. Tourism, travel, hotels & holidays
  {
    id: 'va1-trav-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_travel_accommodation',
    prompt: 'Pour partir en voyage à l’étranger, je prépare ma _____ et je vérifie mon _____.',
    options: ['valise / passeport', 'tente / cahier', 'clé / loyer', 'carte postale / menu'],
    answer: 0,
  },
  {
    id: 'va1-trav-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_travel_accommodation',
    prompt:
      'À l’hôtel, j’ai réservé une _____ double pour trois _____ avec petit-déjeuner compris.',
    options: ['chambre / nuits', 'table / heures', 'place / semaines', 'maison / jours'],
    answer: 0,
  },

  // 28. Countryside, landscapes, animals & nature
  {
    id: 'va1-nat-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_nature_countryside',
    prompt:
      'En été, nous allons nager à la _____ sur la _____, et en hiver nous skions à la _____.',
    options: [
      'mer / plage / montagne',
      'forêt / rivière / campagne',
      'montagne / île / mer',
      'campagne / colline / plage',
    ],
    answer: 0,
  },
  {
    id: 'va1-nat-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_nature_countryside',
    prompt: 'À la ferme, la _____ donne du lait et la _____ pond des œufs.',
    options: ['vache / poule', 'brebis / chèvre', 'chienne / chatte', 'jument / canard'],
    answer: 0,
  },

  // 29. Sports, games & weekend leisure
  {
    id: 'va1-spo-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_sports_leisure',
    prompt: 'On nage à la _____, on joue au football au _____ et on fait de la randonnée en forêt.',
    options: ['piscine / stade', 'bibliothèque / musée', 'patinoire / théâtre', 'plage / cinéma'],
    answer: 0,
  },
  {
    id: 'va1-spo-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_sports_leisure',
    prompt: 'Pour jouer au tennis, on a besoin d’une _____ et d’une _____.',
    options: ['raquette / balle', 'bicyclette / roue', 'guitare / partition', 'tente / lampe'],
    answer: 0,
  },

  // 30. Arts, cinema, theatre, music & outings
  {
    id: 'va1-cult-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_culture_arts',
    prompt:
      'On voit des tableaux dans un _____, une pièce avec des acteurs au _____ et un film au _____.',
    options: [
      'musée / théâtre / cinéma',
      'cinéma / stade / musée',
      'théâtre / parc / opéra',
      'concert / librairie / cinéma',
    ],
    answer: 0,
  },
  {
    id: 'va1-cult-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_culture_arts',
    prompt: 'La guitare, le piano et le violon sont des _____ de musique.',
    options: ['instruments', 'chansons', 'spectacles', 'tableaux'],
    answer: 0,
  },

  // 31. Celebrations, holidays & invitations
  {
    id: 'va1-cel-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_celebrations_invitations',
    prompt: 'Pour son _____, Sophie souffle les _____ sur le gâteau et ouvre ses _____.',
    options: [
      'anniversaire / bougies / cadeaux',
      'mariage / fleurs / billets',
      'voyage / valises / photos',
      'examen / notes / livres',
    ],
    answer: 0,
  },
  {
    id: 'va1-cel-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_celebrations_invitations',
    prompt: '— Tu veux venir dîner samedi soir ? — « _____ ! Je viens avec plaisir. »',
    options: [
      'Merci pour ton invitation',
      'Dommage, je suis occupé',
      'Bon voyage',
      'À vos souhaits',
    ],
    answer: 0,
  },

  // 32. Communication, Internet, post office & administration
  {
    id: 'va1-med-1',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_media_post_admin',
    prompt: 'Pour envoyer une lettre par la _____, je colle un _____ sur l’_____.',
    options: [
      'poste / timbre / enveloppe',
      'banque / chèque / carte',
      'mairie / tampon / passeport',
      'gare / billet / valise',
    ],
    answer: 0,
  },
  {
    id: 'va1-med-2',
    kind: 'vocabulary-a1',
    level: 'A1',
    theme: 'va1_media_post_admin',
    prompt: 'Sur mon ordinateur, j’ouvre ma boîte mail pour envoyer un _____ avec une pièce _____.',
    options: ['courriel / jointe', 'colis / postale', 'journal / écrite', 'appel / vocale'],
    answer: 0,
  },
];
