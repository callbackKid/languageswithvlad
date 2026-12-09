import { type TestQuestion } from './types';

/* 90 curated French A1 grammar diagnostic questions across 45 deduplicated themes (2 per theme). */

export const GRAMMAR_A1_BANK: readonly TestQuestion[] = [
  // 1. Gender & number of nouns
  {
    id: 'a1-nouns-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_nouns_gender_number',
    prompt: 'Mon frère est serveur, et sa sœur est _____.',
    options: ['serveuse', 'serveure', 'servrice', 'serveurse'],
    answer: 0,
  },
  {
    id: 'a1-nouns-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_nouns_gender_number',
    prompt: 'Dans ce parc, il y a de très beaux _____ et deux _____.',
    options: ['oiseaux / chevaux', 'oiseaus / chevals', 'oiseaux / chevals', 'oiseaus / chevaux'],
    answer: 0,
  },

  // 2. Definite & indefinite articles
  {
    id: 'a1-art-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_articles_def_indef',
    prompt: 'J’aime beaucoup _____ chocolat, mais aujourd’hui j’achète _____ gâteau aux fraises.',
    options: ['le / un', 'un / le', 'du / le', 'le / des'],
    answer: 0,
  },
  {
    id: 'a1-art-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_articles_def_indef',
    prompt: 'Sur la table, il y a _____ livre et _____ clés de Marie.',
    options: ['un / les', 'le / des', 'un / une', 'des / les'],
    answer: 0,
  },

  // 3. Contracted articles
  {
    id: 'a1-contr-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_articles_contracted',
    prompt: 'Dimanche, nous allons _____ cinéma et ensuite nous rentrons _____ bureau.',
    options: ['au / du', 'à le / de le', 'aux / des', 'à la / de la'],
    answer: 0,
  },
  {
    id: 'a1-contr-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_articles_contracted',
    prompt: 'Il parle souvent _____ amis de sa sœur et il revient _____ États-Unis.',
    options: ['aux / des', 'à les / de les', 'au / du', 'aux / du'],
    answer: 0,
  },

  // 4. Partitive articles
  {
    id: 'a1-part-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_articles_partitive',
    prompt: 'Le matin, je bois _____ eau fraîche et je mange _____ pain avec _____ confiture.',
    options: ['de l’ / du / de la', 'de la / le / de', 'du / de la / de l’', 'l’ / un / la'],
    answer: 0,
  },
  {
    id: 'a1-part-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_articles_partitive',
    prompt: 'Pour cette recette, il faut _____ beurre et _____ œufs.',
    options: ['du / des', 'de la / les', 'de / d’', 'le / des'],
    answer: 0,
  },

  // 5. Articles in negative sentences
  {
    id: 'a1-artneg-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_articles_negation',
    prompt: 'Paul a un chien, mais il n’a pas _____ chat.',
    options: ['de', 'un', 'du', 'le'],
    answer: 0,
  },
  {
    id: 'a1-artneg-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_articles_negation',
    prompt: 'Je n’aime pas _____ fromage, et je ne bois jamais _____ café le soir.',
    options: ['le / de', 'de / le', 'du / du', 'le / du'],
    answer: 0,
  },

  // 6. Indefinite determiners & pronouns
  {
    id: 'a1-indef-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_indefinites',
    prompt: '_____ matin, je prends le métro à huit heures.',
    options: ['Chaque', 'Tous', 'Quelques', 'Chacun'],
    answer: 0,
  },
  {
    id: 'a1-indef-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_indefinites',
    prompt: 'Il y a _____ à la porte ? — Non, il n’y a _____.',
    options: ['quelqu’un / personne', 'quelque chose / rien', 'chacun / aucun', 'tout / personne'],
    answer: 0,
  },

  // 7. Qualitative adjectives: gender & number agreement
  {
    id: 'a1-adj-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_adjectives_agreement',
    prompt: 'Ces valises sont très _____, mais elles sont vraiment _____.',
    options: ['lourdes / belles', 'lourd / beau', 'lourds / beaux', 'lourdes / beaux'],
    answer: 0,
  },
  {
    id: 'a1-adj-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_adjectives_agreement',
    prompt: 'Ma voisine est très _____ et ses filles sont très _____.',
    options: ['sportive / actives', 'sportif / actif', 'sportives / active', 'sportive / actifs'],
    answer: 0,
  },

  // 8. Position of adjectives
  {
    id: 'a1-adjpos-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_adjectives_position',
    prompt: 'Nous avons visité _____ hier après-midi.',
    options: [
      'une grande église ancienne',
      'une église grande ancienne',
      'une ancienne grande église',
      'un grand ancienne église',
    ],
    answer: 0,
  },
  {
    id: 'a1-adjpos-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_adjectives_position',
    prompt: 'Il a acheté _____ la semaine dernière.',
    options: [
      'une belle voiture rouge',
      'une rouge voiture belle',
      'une voiture belle rouge',
      'une rouge belle voiture',
    ],
    answer: 0,
  },

  // 9. Possessive adjectives
  {
    id: 'a1-poss-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_possessives',
    prompt: 'Sophie présente _____ amie Clara et _____ parents.',
    options: ['son / ses', 'sa / ses', 'mon / mes', 'son / sa'],
    answer: 0,
  },
  {
    id: 'a1-poss-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_possessives',
    prompt: 'Les étudiants ouvrent _____ livres et posent _____ question au professeur.',
    options: ['leurs / leur', 'leur / leurs', 'ses / sa', 'nos / notre'],
    answer: 0,
  },

  // 10. Demonstrative adjectives
  {
    id: 'a1-dem-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_demonstratives',
    prompt: 'Regarde _____ hôtel là-bas et _____ arbres dans le jardin !',
    options: ['cet / ces', 'ce / ces', 'cette / cet', 'cet / cette'],
    answer: 0,
  },
  {
    id: 'a1-dem-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_demonstratives',
    prompt: 'Je préfère _____ robe bleue à _____ manteau gris.',
    options: ['cette / ce', 'ce / cette', 'cet / ce', 'ces / cet'],
    answer: 0,
  },

  // 11. Presentatives & identification
  {
    id: 'a1-pres-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_presentatives',
    prompt: 'Qui est-ce ? — _____ un collègue de bureau. _____ très sympathique.',
    options: ['C’est / Il est', 'Il est / C’est', 'Il y a / C’est', 'C’est / Il y a'],
    answer: 0,
  },
  {
    id: 'a1-pres-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_presentatives',
    prompt:
      'Dans notre rue, _____ une boulangerie excellente : leurs croissants, _____ vraiment bon !',
    options: ['il y a / c’est', 'c’est / il est', 'il est / c’est', 'il y a / il est'],
    answer: 0,
  },

  // 12. Numbers & expressing quantity
  {
    id: 'a1-qty-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_numbers_quantity',
    prompt: 'J’habite au _____ étage et j’ai acheté _____ pommes au marché.',
    options: [
      'troisième / un kilo de',
      'trois / un kilo de',
      'troisième / un kilo des',
      'trois / beaucoup des',
    ],
    answer: 0,
  },
  {
    id: 'a1-qty-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_numbers_quantity',
    prompt: 'Il y a _____ monde dans le bus aujourd’hui ; nous n’avons pas _____ temps.',
    options: [
      'beaucoup de / assez de',
      'beaucoup du / assez du',
      'très de / peu de',
      'trop des / assez de',
    ],
    answer: 0,
  },

  // 13. Telling time, dates, months, seasons & weather
  {
    id: 'a1-time-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_time_dates_weather',
    prompt: 'En général, _____ froid _____ hiver, mais _____ printemps il fait doux.',
    options: ['il fait / en / au', 'c’est / au / en', 'il est / en / en', 'il y a / à l’ / au'],
    answer: 0,
  },
  {
    id: 'a1-time-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_time_dates_weather',
    prompt: 'Quelle heure est-il ? — _____ huit heures et demie, et nous sommes _____ 14 juillet.',
    options: ['Il est / le', 'C’est / en', 'Il fait / au', 'Il y a / le'],
    answer: 0,
  },

  // 14. Age, physical sensations & expressions with avoir
  {
    id: 'a1-avoir-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_avoir_expressions',
    prompt: 'Mon fils _____ sept ans et aujourd’hui il _____ très froid.',
    options: ['a / a', 'est / est', 'a / est', 'fait / a'],
    answer: 0,
  },
  {
    id: 'a1-avoir-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_avoir_expressions',
    prompt: 'Elle ne peut pas marcher vite : elle _____ au pied et elle _____ soif.',
    options: ['a mal / a', 'est mal / est', 'a mal / est', 'fait mal / a'],
    answer: 0,
  },

  // 15. Subject & stressed (tonic) pronouns
  {
    id: 'a1-tonic-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_subject_tonic_pronouns',
    prompt:
      'Tu viens avec _____ au concert ? — Oui, mais mes frères ne viennent pas, _____ restent à la maison.',
    options: ['moi / eux', 'je / ils', 'me / eux', 'moi / ils'],
    answer: 0,
  },
  {
    id: 'a1-tonic-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_subject_tonic_pronouns',
    prompt: 'C’est Paul qui a appelé ? — Oui, c’est _____, et _____ sommes tous contents.',
    options: ['lui / nous', 'il / nous', 'lui / on', 'le / nous'],
    answer: 0,
  },

  // 16. Direct object pronouns (COD)
  {
    id: 'a1-cod-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_cod_pronouns',
    prompt: 'Tu regardes cette série ? — Oui, je _____ regarde tous les soirs.',
    options: ['la', 'lui', 'y', 'en'],
    answer: 0,
  },
  {
    id: 'a1-cod-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_cod_pronouns',
    prompt: 'Tu connais mes voisins ? — Oui, je _____ vois souvent dans l’escalier.',
    options: ['les', 'leur', 'ils', 'eux'],
    answer: 0,
  },

  // 17. Indirect object pronouns (COI)
  {
    id: 'a1-coi-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_coi_pronouns',
    prompt: 'Tu téléphones souvent à ta mère ? — Oui, je _____ téléphone le dimanche.',
    options: ['lui', 'la', 'elle', 'y'],
    answer: 0,
  },
  {
    id: 'a1-coi-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_coi_pronouns',
    prompt: 'Les enfants attendent une histoire : le grand-père _____ lit un conte.',
    options: ['leur', 'les', 'eux', 'lui'],
    answer: 0,
  },

  // 18. Pronouns y and en
  {
    id: 'a1-yen-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_y_en_pronouns',
    prompt: 'Vous allez souvent à Lyon ? — Oui, nous _____ allons deux fois par mois.',
    options: ['y', 'en', 'lui', 'là'],
    answer: 0,
  },
  {
    id: 'a1-yen-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_y_en_pronouns',
    prompt: 'Tu veux du thé ? — Oui, j’_____ prends une tasse, merci.',
    options: ['en', 'y', 'le', 'lui'],
    answer: 0,
  },

  // 19. Pronoun placement & pronouns with the imperative
  {
    id: 'a1-pplace-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_pronoun_placement',
    prompt: 'Ce film est super : tu dois absolument _____ !',
    options: ['le voir', 'voir le', 'lui voir', 'y voir'],
    answer: 0,
  },
  {
    id: 'a1-pplace-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_pronoun_placement',
    prompt: 'C’est ton tour : _____ la vérité, mais ne _____ pas !',
    options: [
      'dis-moi / me mens',
      'me dis / mens-moi',
      'dis-me / ne mens-moi',
      'moi dis / me mens',
    ],
    answer: 0,
  },

  // 20. Relative pronouns (qui, que, où)
  {
    id: 'a1-rel-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_relatives',
    prompt:
      'C’est le restaurant _____ nous avons dîné samedi et _____ propose le meilleur poisson.',
    options: ['où / qui', 'que / qui', 'qui / que', 'où / que'],
    answer: 0,
  },
  {
    id: 'a1-rel-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_relatives',
    prompt: 'Voici le livre _____ j’ai acheté hier à la librairie.',
    options: ['que', 'qui', 'où', 'dont'],
    answer: 0,
  },

  // 21. Demonstrative pronouns
  {
    id: 'a1-dempro-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_demonstrative_pronouns',
    prompt: 'Quelle veste préfères-tu ? — Je préfère _____ qui est en vitrine.',
    options: ['celle', 'celui', 'ceux', 'cette'],
    answer: 0,
  },
  {
    id: 'a1-dempro-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_demonstrative_pronouns',
    prompt: 'Ces chaussures sont trop petites ; je vais essayer _____.',
    options: ['celles-là', 'celui-là', 'celle-là', 'ceux-là'],
    answer: 0,
  },

  // 22. Être and avoir in the present
  {
    id: 'a1-ea-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_etre_avoir',
    prompt: 'Nous _____ très pressés parce que nous _____ un train à 18 heures.',
    options: ['sommes / avons', 'avons / sommes', 'êtes / avez', 'sont / ont'],
    answer: 0,
  },
  {
    id: 'a1-ea-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_etre_avoir',
    prompt: 'Vous _____ d’accord avec moi, ou vous _____ une autre idée ?',
    options: ['êtes / avez', 'avez / êtes', 'sont / ont', 'êtes / avons'],
    answer: 0,
  },

  // 23. Regular -er & stem-changing -er verbs
  {
    id: 'a1-er-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_er_verbs',
    prompt: 'Nous _____ souvent au restaurant et nous _____ toujours le repas par une salade.',
    options: [
      'mangeons / commençons',
      'mangons / commencons',
      'mangeons / commencions',
      'mangons / commençons',
    ],
    answer: 0,
  },
  {
    id: 'a1-er-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_er_verbs',
    prompt: 'En hiver, j’_____ des pulls chauds, mais vous _____ des chemises légères.',
    options: ['achète / préférez', 'achete / préferez', 'achètes / préférez', 'achète / préfèrez'],
    answer: 0,
  },

  // 24. Regular -ir (-iss-) & 2-stem -ir verbs
  {
    id: 'a1-ir-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_ir_verbs',
    prompt: 'Les enfants _____ vite et ils _____ leurs devoirs avant le dîner.',
    options: [
      'grandissent / finissent',
      'grandent / finent',
      'grandissent / finient',
      'grandent / finissent',
    ],
    answer: 0,
  },
  {
    id: 'a1-ir-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_ir_verbs',
    prompt:
      'Tu _____ à quelle heure demain ? — Je _____ à sept heures, pendant que vous _____ encore.',
    options: [
      'pars / pars / dormez',
      'partis / partis / dormissez',
      'part / pars / dormez',
      'pars / part / dorment',
    ],
    answer: 0,
  },

  // 25. Core irregular verbs
  {
    id: 'a1-irr-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_irregular_verbs',
    prompt: 'Que _____-vous le week-end ? — En général, nous _____ le train pour aller à la mer.',
    options: ['faites / prenons', 'faisez / prendons', 'faites / prennent', 'font / prenons'],
    answer: 0,
  },
  {
    id: 'a1-irr-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_irregular_verbs',
    prompt:
      'Ils _____ du jus d’orange au petit-déjeuner et ils _____ une carte postale à leurs amis.',
    options: ['boivent / écrivent', 'buvent / écrivent', 'boivent / écrisent', 'boient / écrivent'],
    answer: 0,
  },

  // 26. Modal verbs (pouvoir, vouloir, devoir) + infinitive
  {
    id: 'a1-mod-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_modal_verbs',
    prompt: 'Je _____ t’aider, mais je _____ finir ce dossier avant midi.',
    options: ['veux / dois', 'veut / doit', 'voulons / devons', 'veux / doit'],
    answer: 0,
  },
  {
    id: 'a1-mod-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_modal_verbs',
    prompt: 'Est-ce que vous _____ ouvrir la fenêtre ? Il fait très chaud ici.',
    options: ['pouvez', 'peux', 'peuvent', 'peut'],
    answer: 0,
  },

  // 27. Savoir vs connaître (and croire, voir)
  {
    id: 'a1-sav-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_savoir_connaitre',
    prompt: 'Je _____ bien cette ville, mais je ne _____ pas où se trouve la poste.',
    options: ['connais / sais', 'sais / connais', 'connais / connais', 'sais / sais'],
    answer: 0,
  },
  {
    id: 'a1-sav-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_savoir_connaitre',
    prompt: 'Est-ce que tu _____ nager ? — Oui, et je _____ qu’il y a une piscine près d’ici.',
    options: ['sais / crois', 'connais / vois', 'connais / crois', 'sais / connais'],
    answer: 0,
  },

  // 28. Reflexive verbs & present progressive
  {
    id: 'a1-refl-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_reflexive_progressive',
    prompt: 'Le matin, nous _____ à sept heures et nous _____ rapidement.',
    options: [
      'nous levons / nous habillons',
      'se levons / s’habillons',
      'nous lèvons / nous habillons',
      'levons-nous / habillons-nous',
    ],
    answer: 0,
  },
  {
    id: 'a1-refl-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_reflexive_progressive',
    prompt: 'Chut ! Ne fais pas de bruit, le bébé _____ dormir.',
    options: ['est en train de', 'vient de', 'va de', 'est train à'],
    answer: 0,
  },

  // 29. Recent past (passé récent)
  {
    id: 'a1-prec-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_passe_recent',
    prompt: 'Le train _____ partir il y a deux minutes : nous l’avons raté !',
    options: ['vient de', 'va de', 'est en train de', 'a venu de'],
    answer: 0,
  },
  {
    id: 'a1-prec-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_passe_recent',
    prompt: 'Nous _____ finir le déjeuner, voulez-vous un café ?',
    options: ['venons de', 'allons de', 'sommes venus', 'avons fini de'],
    answer: 0,
  },

  // 30. Passé composé with avoir
  {
    id: 'a1-pca-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_passe_compose_avoir',
    prompt: 'Hier soir, j’_____ un très bon film et j’_____ toute la soirée.',
    options: [
      'ai regardé / ai ri',
      'suis regardé / ai rit',
      'ai regardé / ai rire',
      'ai regarder / ai ri',
    ],
    answer: 0,
  },
  {
    id: 'a1-pca-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_passe_compose_avoir',
    prompt: 'Qu’est-ce que vous _____ pendant vos vacances ? — Nous _____ beaucoup de photos.',
    options: [
      'avez fait / avons pris',
      'avez fais / avons prendu',
      'êtes fait / avons pris',
      'avez fait / sommes pris',
    ],
    answer: 0,
  },

  // 31. Passé composé with être & reflexive verbs
  {
    id: 'a1-pce-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_passe_compose_etre',
    prompt: 'Marie _____ tôt hier matin et elle _____ à la gare à pied.',
    options: [
      's’est levée / est allée',
      'a levé / a allé',
      's’est levé / est allé',
      'est levée / a allée',
    ],
    answer: 0,
  },
  {
    id: 'a1-pce-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_passe_compose_etre',
    prompt: 'Elles ne _____ pas _____ en retard au rendez-vous.',
    options: ['sont / arrivées', 'ont / arrivées', 'sont / arrivé', 'se sont / arrivées'],
    answer: 0,
  },

  // 32. Imparfait
  {
    id: 'a1-imp-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_imparfait',
    prompt: 'Quand j’étais petit, nous _____ tous les étés chez mes grands-parents.',
    options: ['allions', 'sommes allés', 'allons', 'irions'],
    answer: 0,
  },
  {
    id: 'a1-imp-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_imparfait',
    prompt: 'Avant, cette rue _____ très calme et il y _____ beaucoup d’arbres.',
    options: ['était / avait', 'a été / a eu', 'était / a eu', 'est / avait'],
    answer: 0,
  },

  // 33. Passé composé vs imparfait
  {
    id: 'a1-pcimp-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_pc_vs_imparfait',
    prompt: 'Hier, je _____ tranquillement dans le parc quand il _____ à pleuvoir.',
    options: [
      'me promenais / a commencé',
      'me suis promené / commençait',
      'me promenais / commençait',
      'me suis promené / a commencé',
    ],
    answer: 0,
  },
  {
    id: 'a1-pcimp-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_pc_vs_imparfait',
    prompt: 'Il _____ très fatigué, alors il _____ de rentrer tôt.',
    options: ['était / a décidé', 'a été / décidait', 'était / décidait', 'a été / a décidé'],
    answer: 0,
  },

  // 34. Near future (futur proche)
  {
    id: 'a1-fpro-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_futur_proche',
    prompt: 'Regarde ces nuages noirs : il _____ pleuvoir !',
    options: ['va', 'vient de', 'est', 'allait'],
    answer: 0,
  },
  {
    id: 'a1-fpro-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_futur_proche',
    prompt: 'Ce soir, nous ne _____ pas _____ au restaurant, nous restons à la maison.',
    options: ['allons / aller', 'allons / allons', 'sommes / aller', 'vont / aller'],
    answer: 0,
  },

  // 35. Simple future (futur simple)
  {
    id: 'a1-fsim-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_futur_simple',
    prompt: 'L’année prochaine, elle _____ à Bordeaux et elle _____ un nouvel appartement.',
    options: [
      'habitera / cherchera',
      'habite / cherchera',
      'habitera / cherche',
      'va habiter / cherchait',
    ],
    answer: 0,
  },
  {
    id: 'a1-fsim-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_futur_simple',
    prompt: 'Demain, nous _____ à l’heure et vous _____ très contents du résultat.',
    options: ['serons / serez', 'sommes / êtes', 'aurons / aurez', 'irons / irez'],
    answer: 0,
  },

  // 36. Imperative (impératif)
  {
    id: 'a1-impv-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_imperatif',
    prompt: 'Tu es en retard : _____ vite et n’_____ pas tes clés !',
    options: [
      'dépêche-toi / oublie',
      'dépêches-toi / oublies',
      'te dépêche / oublie',
      'dépêche-toi / n’oublies',
    ],
    answer: 0,
  },
  {
    id: 'a1-impv-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_imperatif',
    prompt: 'Les enfants, _____ sages et _____ vos légumes !',
    options: ['soyez / mangez', 'êtes / mangez', 'soyez / mange', 'êtes / mangent'],
    answer: 0,
  },

  // 37. Polite conditional (conditionnel présent)
  {
    id: 'a1-cond-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_conditionnel_poli',
    prompt: 'Bonjour Madame, je _____ une baguette et deux croissants, s’il vous plaît.',
    options: ['voudrais', 'veux', 'voudrai', 'voulais'],
    answer: 0,
  },
  {
    id: 'a1-cond-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_conditionnel_poli',
    prompt: 'Tu as l’air fatigué : tu _____ te reposer un peu ce week-end.',
    options: ['devrais', 'dois', 'devras', 'devais'],
    answer: 0,
  },

  // 38. Present subjunctive (subjonctif présent)
  {
    id: 'a1-subj-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_subjonctif',
    prompt: 'Il est tard : il faut que nous _____ maintenant.',
    options: ['partions', 'partons', 'partirons', 'sommes partis'],
    answer: 0,
  },
  {
    id: 'a1-subj-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_subjonctif',
    prompt: 'Mes parents veulent que je _____ mes études avant de voyager.',
    options: ['finisse', 'finis', 'finirai', 'finissais'],
    answer: 0,
  },

  // 39. Prepositions of place, countries, cities & transport
  {
    id: 'a1-place-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_prepositions_place',
    prompt: 'Elle habite _____ France, _____ Lyon, mais cet été elle part _____ Japon.',
    options: ['en / à / au', 'au / en / en', 'à / au / en', 'en / au / à'],
    answer: 0,
  },
  {
    id: 'a1-place-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_prepositions_place',
    prompt: 'Je vais _____ le médecin _____ métro, puis je passe _____ la pharmacie.',
    options: ['chez / en / à', 'à / en / chez', 'chez / par / chez', 'dans / au / à'],
    answer: 0,
  },

  // 40. Time markers & prepositions of time
  {
    id: 'a1-tprep-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_time_prepositions',
    prompt: 'J’habite à Paris _____ trois ans et je pars en vacances _____ deux semaines.',
    options: ['depuis / dans', 'pendant / depuis', 'il y a / depuis', 'dans / il y a'],
    answer: 0,
  },
  {
    id: 'a1-tprep-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_time_prepositions',
    prompt: 'Il a fini ses études _____ deux ans, puis il a travaillé à Madrid _____ six mois.',
    options: ['il y a / pendant', 'depuis / dans', 'pendant / il y a', 'dans / pendant'],
    answer: 0,
  },

  // 41. Verbs + prepositions
  {
    id: 'a1-vprep-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_verbs_prepositions',
    prompt: 'N’oublie pas _____ fermer la porte et pense _____ appeler ton père !',
    options: ['de / à', 'à / de', 'de / de', 'à / à'],
    answer: 0,
  },
  {
    id: 'a1-vprep-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_verbs_prepositions',
    prompt: 'Nous regardons _____ le match à la télé et nous commençons _____ dîner.',
    options: ['— / à', 'à / de', 'de / à', '— / de'],
    answer: 0,
  },

  // 42. Adverbs & comparison / superlative
  {
    id: 'a1-comp-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_adverbs_comparison',
    prompt: 'Elle parle français _____ que son frère, mais c’est lui qui a la _____ prononciation.',
    options: [
      'mieux / meilleure',
      'meilleur / mieux',
      'plus bien / meilleure',
      'mieux / plus bonne',
    ],
    answer: 0,
  },
  {
    id: 'a1-comp-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_adverbs_comparison',
    prompt: 'Cet hôtel est _____ cher que l’autre, et c’est _____ hôtel du quartier.',
    options: [
      'moins / le plus calme',
      'moins / le moins plus calme',
      'aussi / plus calme',
      'plus / très calme',
    ],
    answer: 0,
  },

  // 43. Interrogation
  {
    id: 'a1-inter-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_interrogation',
    prompt: '_____ saison préfères-tu, et _____ vas-tu en vacances cette année ?',
    options: ['Quelle / où', 'Quel / quand', 'Quels / pourquoi', 'Quelle / qui'],
    answer: 0,
  },
  {
    id: 'a1-inter-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_interrogation',
    prompt: '_____ tu fais ce soir ? — Rien de spécial. Et _____ vient avec nous ?',
    options: ['Qu’est-ce que / qui', 'Que / quoi', 'Qu’est-ce qui / qui', 'Quoi / que'],
    answer: 0,
  },

  // 44. Negation
  {
    id: 'a1-neg-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_negation',
    prompt: 'Il ne boit _____ de café, il préfère le thé maintenant.',
    options: ['plus', 'rien', 'personne', 'aucun'],
    answer: 0,
  },
  {
    id: 'a1-neg-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_negation',
    prompt: 'Elle m’a demandé de _____ rien dire et de _____ partir trop tard.',
    options: ['ne / ne pas', 'ne pas / ne', 'pas / ne pas', 'ne / pas ne'],
    answer: 0,
  },

  // 45. Complex sentences, exclamations & passive voice
  {
    id: 'a1-cx-1',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_complex_passive',
    prompt: 'S’il _____ beau demain, nous _____ un pique-nique au bord du lac.',
    options: ['fait / ferons', 'fera / faisons', 'faisait / ferons', 'fait / faisions'],
    answer: 0,
  },
  {
    id: 'a1-cx-2',
    kind: 'grammar-a1',
    level: 'A1',
    theme: 'a1_complex_passive',
    prompt: 'Il reste à la maison _____ il est malade, et cette maison a été _____ en 1920.',
    options: [
      'parce que / construite',
      'donc / construit',
      'mais / construite',
      'pour / construire',
    ],
    answer: 0,
  },
];
