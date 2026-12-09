import { type TestQuestion } from './types';

/* 60 curated French A2 grammar diagnostic questions across 30 deduplicated themes (2 per theme). */

export const GRAMMAR_A2_BANK: readonly TestQuestion[] = [
  // 1. Nouns & adjectives: gender, number & position
  {
    id: 'a2-nadj-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_nouns_adjectives',
    prompt: 'C’est une _____ actrice qui a joué dans plusieurs films _____.',
    options: [
      'ancienne / originaux',
      'ancien / original',
      'ancienne / originals',
      'ancien / originaux',
    ],
    answer: 0,
  },
  {
    id: 'a2-nadj-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_nouns_adjectives',
    prompt: 'Dans ce quartier, il y a des _____ et de _____ maisons.',
    options: ['travaux / vieilles', 'travails / vieilles', 'travaux / vieux', 'travails / vieils'],
    answer: 0,
  },

  // 2. Articles & omission of articles
  {
    id: 'a2-art-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_articles_omission',
    prompt: 'Ma sœur est _____ architecte ; elle travaille toujours avec _____ patience.',
    options: ['— / —', 'une / la', 'l’ / de la', 'une / de la'],
    answer: 0,
  },
  {
    id: 'a2-art-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_articles_omission',
    prompt: 'Il est sorti sans _____ manteau et il n’a ni _____ parapluie ni _____ gants.',
    options: ['— / — / —', 'un / un / des', 'de / de / de', 'le / le / les'],
    answer: 0,
  },

  // 3. Demonstrative adjectives & pronouns
  {
    id: 'a2-dem-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_demonstrative_pronouns',
    prompt: 'Parmi tous ces romans, je te conseille _____ de Balzac et _____ que j’ai lu hier.',
    options: ['celui / celui', 'celle / celui', 'ceux / celui', 'celui / ce'],
    answer: 0,
  },
  {
    id: 'a2-dem-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_demonstrative_pronouns',
    prompt: 'Ces photos sont floues, mais _____ sont très réussies.',
    options: ['celles-ci', 'ceux-ci', 'celle-ci', 'celui-ci'],
    answer: 0,
  },

  // 4. Possessive pronouns
  {
    id: 'a2-poss-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_possessive_pronouns',
    prompt: 'J’ai oublié mon téléphone : est-ce que je peux utiliser _____ ?',
    options: ['le tien', 'la tienne', 'le ton', 'les tiens'],
    answer: 0,
  },
  {
    id: 'a2-poss-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_possessive_pronouns',
    prompt: 'Nos valises sont déjà arrivées, mais nos amis attendent encore _____.',
    options: ['les leurs', 'la leur', 'le leur', 'leurs'],
    answer: 0,
  },

  // 5. Direct (COD) & indirect (COI) object pronouns
  {
    id: 'a2-codcoi-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_cod_coi_pronouns',
    prompt: 'Tu as répondu à ton professeur ? — Oui, je _____ ai écrit ce matin.',
    options: ['lui', 'le', 'l’', 'y'],
    answer: 0,
  },
  {
    id: 'a2-codcoi-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_cod_coi_pronouns',
    prompt:
      'Elle adore ses cousins : elle _____ invite souvent et elle _____ téléphone chaque semaine.',
    options: ['les / leur', 'leur / les', 'les / les', 'leur / leur'],
    answer: 0,
  },

  // 6. Pronouns y and en
  {
    id: 'a2-yen-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_y_en_pronouns',
    prompt: 'Tu penses encore à ce voyage ? — Oui, j’_____ pense tout le temps !',
    options: ['y', 'en', 'lui', 'le'],
    answer: 0,
  },
  {
    id: 'a2-yen-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_y_en_pronouns',
    prompt: 'Vous avez besoin de ces documents ? — Oui, nous _____ avons besoin avant midi.',
    options: ['en', 'y', 'les', 'leur'],
    answer: 0,
  },

  // 7. Pronoun order & placement (double pronouns)
  {
    id: 'a2-dpro-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_double_pronouns',
    prompt: 'Tu as prêté ta voiture à Paul ? — Oui, je _____ ai prêtée hier.',
    options: ['la lui', 'lui la', 'le lui', 'lui l’'],
    answer: 0,
  },
  {
    id: 'a2-dpro-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_double_pronouns',
    prompt: 'Est-ce que tu peux me donner tes notes ? — Bien sûr, je vais _____ demain.',
    options: ['te les donner', 'les te donner', 'donner te les', 'te leur donner'],
    answer: 0,
  },

  // 8. Present tense: -oyer/-uyer/-ayer, tenir/venir, ouvrir
  {
    id: 'a2-pres1-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_present_er_ir',
    prompt: 'J’_____ un colis à ma mère et nous _____ toujours par carte bancaire.',
    options: ['envoie / payons', 'envoye / paions', 'envoie / paions', 'envoye / payons'],
    answer: 0,
  },
  {
    id: 'a2-pres1-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_present_er_ir',
    prompt: 'Ils _____ souvent nous voir et ils _____ toujours des fleurs à ma grand-mère.',
    options: [
      'viennent / offrent',
      'venent / offrissent',
      'viennent / offrissent',
      'viens / offrent',
    ],
    answer: 0,
  },

  // 9. Present tense: -ire/-uire, -eindre, mettre, -aître, vivre/suivre, -oir
  {
    id: 'a2-pres2-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_present_re_oir',
    prompt: 'Vous _____ prudemment et nous _____ des tableaux le week-end.',
    options: [
      'conduisez / peignons',
      'conduiez / peindons',
      'conduisez / peindons',
      'conduissez / peignons',
    ],
    answer: 0,
  },
  {
    id: 'a2-pres2-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_present_re_oir',
    prompt: 'Ils _____ à Lyon depuis dix ans et ils _____ beaucoup d’amis chaque été.',
    options: [
      'vivent / reçoivent',
      'visent / recevent',
      'vivent / recevent',
      'suivent / reçoivent',
    ],
    answer: 0,
  },

  // 10. Passé composé & past participle agreement with avoir
  {
    id: 'a2-pcagr-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_passe_compose_agreement',
    prompt: 'Les lettres que tu m’as _____, je les ai _____ tout de suite.',
    options: ['envoyées / lues', 'envoyé / lu', 'envoyées / lu', 'envoyé / lues'],
    answer: 0,
  },
  {
    id: 'a2-pcagr-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_passe_compose_agreement',
    prompt: 'Elle a _____ une robe bleue, mais elle ne l’a jamais _____.',
    options: ['acheté / portée', 'achetée / portée', 'acheté / porté', 'achetée / porté'],
    answer: 0,
  },

  // 11. Imparfait vs passé composé
  {
    id: 'a2-imppc-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_imparfait_vs_pc',
    prompt: 'Quand nous _____ à la gare, le train _____ déjà sur le quai.',
    options: [
      'sommes arrivés / attendait',
      'arrivions / a attendu',
      'sommes arrivés / a attendu',
      'arrivions / attendait',
    ],
    answer: 0,
  },
  {
    id: 'a2-imppc-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_imparfait_vs_pc',
    prompt: 'Tous les matins, il _____ son journal, mais ce jour-là il _____ le lire.',
    options: ['lisait / a oublié', 'a lu / oubliait', 'lisait / oubliait', 'a lu / a oublié'],
    answer: 0,
  },

  // 12. Plus-que-parfait & recent past
  {
    id: 'a2-pqp-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_plus_que_parfait',
    prompt: 'Quand je suis arrivé au cinéma, le film _____ déjà _____.',
    options: ['avait / commencé', 'a / commencé', 'était / commencé', 'avait / commencer'],
    answer: 0,
  },
  {
    id: 'a2-pqp-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_plus_que_parfait',
    prompt: 'Elle était déçue parce que ses amis _____ sans l’attendre.',
    options: ['étaient partis', 'avaient partis', 'sont partis', 'partaient'],
    answer: 0,
  },

  // 13. Futur proche vs futur simple (irregular stems)
  {
    id: 'a2-fut-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_futur_simple',
    prompt: 'L’été prochain, nous _____ en Grèce et nous _____ de nouveaux amis.',
    options: ['irons / ferons', 'allerons / fairons', 'irons / faisons', 'allons / ferons'],
    answer: 0,
  },
  {
    id: 'a2-fut-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_futur_simple',
    prompt: 'Tu _____ me voir dès que tu _____ le temps ?',
    options: ['viendras / auras', 'veniras / auras', 'viendras / as', 'viens / avoiras'],
    answer: 0,
  },

  // 14. Future hypotheses (si + present -> future / imperative)
  {
    id: 'a2-sifut-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_si_future',
    prompt: 'Si tu _____ ce train, tu _____ à Paris avant midi.',
    options: [
      'prends / arriveras',
      'prendras / arrives',
      'prendras / arriveras',
      'prenais / arriveras',
    ],
    answer: 0,
  },
  {
    id: 'a2-sifut-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_si_future',
    prompt: 'Si vous _____ un problème, _____-moi tout de suite !',
    options: ['avez / appelez', 'aurez / appelez', 'aviez / appelez', 'avez / appellerez'],
    answer: 0,
  },

  // 15. Imperative with object & reflexive pronouns
  {
    id: 'a2-imppro-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_imperative_pronouns',
    prompt: 'Ce gâteau est délicieux : _____, mais ne _____ pas tout !',
    options: [
      'manges-en / le mange',
      'mange-en / mange-le',
      'en mange / le mange',
      'manges-en / mange-le',
    ],
    answer: 0,
  },
  {
    id: 'a2-imppro-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_imperative_pronouns',
    prompt: 'C’est une surprise : _____-la-moi, mais ne _____ pas à Paul !',
    options: [
      'montre / la montre',
      'montres / la montre',
      'montre / montre-la',
      'montre / lui montre',
    ],
    answer: 0,
  },

  // 16. Present subjunctive: regular & irregular forms
  {
    id: 'a2-subjf-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_subjunctive_forms',
    prompt: 'Il faut que tu _____ tes devoirs et que tu _____ à l’heure demain.',
    options: ['fasses / sois', 'fais / es', 'fasses / es', 'feras / seras'],
    answer: 0,
  },
  {
    id: 'a2-subjf-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_subjunctive_forms',
    prompt: 'Je doute qu’ils _____ venir et qu’elle _____ la réponse.',
    options: ['puissent / sache', 'peuvent / sait', 'puissent / sait', 'pourront / sache'],
    answer: 0,
  },

  // 17. Subjunctive uses & subjunctive vs infinitive
  {
    id: 'a2-subjinf-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_subjunctive_vs_infinitive',
    prompt: 'Je suis contente de _____ te voir, et je suis contente que ton frère _____ aussi.',
    options: ['pouvoir / vienne', 'puisse / venir', 'pouvoir / vient', 'puisse / vienne'],
    answer: 0,
  },
  {
    id: 'a2-subjinf-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_subjunctive_vs_infinitive',
    prompt: 'Nous aimerions _____ en Italie, mais il faut que nous _____ d’abord nos billets.',
    options: [
      'partir / réservions',
      'partions / réserver',
      'partir / réservons',
      'partions / réservions',
    ],
    answer: 0,
  },

  // 18. Present conditional: forms, politeness, advice & si + imparfait
  {
    id: 'a2-cond-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_conditional_present',
    prompt: 'Si j’_____ plus de temps, j’_____ le piano.',
    options: ['avais / apprendrais', 'aurais / apprends', 'avais / apprendrai', 'ai / apprendrais'],
    answer: 0,
  },
  {
    id: 'a2-cond-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_conditional_present',
    prompt: '_____-vous me passer le sel ? À ta place, je _____ aussi un peu de poivre.',
    options: [
      'Pourriez / mettrais',
      'Pouvez / mettrai',
      'Pourrez / mettrais',
      'Pourriez / mettais',
    ],
    answer: 0,
  },

  // 19. Passive voice (affirmative & negative)
  {
    id: 'a2-pass-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_passive_voice',
    prompt: 'Ce pont _____ en 1889 _____ un célèbre ingénieur.',
    options: [
      'a été construit / par',
      'est construit / de',
      'a construit / par',
      'a été construite / par',
    ],
    answer: 0,
  },
  {
    id: 'a2-pass-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_passive_voice',
    prompt: 'Ces invitations n’ont pas encore _____ aux clients.',
    options: ['été envoyées', 'été envoyé', 'étées envoyées', 'envoyées'],
    answer: 0,
  },

  // 20. Verbal constructions (direct/indirect, à/de + noun or infinitive)
  {
    id: 'a2-vconst-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_verbal_constructions',
    prompt:
      'Elle a décidé _____ changer de travail et elle a réussi _____ trouver un poste à Lyon.',
    options: ['de / à', 'à / de', 'de / de', 'à / à'],
    answer: 0,
  },
  {
    id: 'a2-vconst-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_verbal_constructions',
    prompt: 'Le professeur a demandé _____ étudiants _____ relire le texte.',
    options: ['aux / de', 'les / à', 'aux / à', 'des / de'],
    answer: 0,
  },

  // 21. Adverbs (-ment, quantity/intensity, adjectives used as adverbs)
  {
    id: 'a2-adv-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_adverbs',
    prompt: 'Il répond toujours _____ et il explique les règles très _____.',
    options: [
      'gentiment / clairement',
      'gentillement / clairemment',
      'gentiment / clairemment',
      'gentilment / clairement',
    ],
    answer: 0,
  },
  {
    id: 'a2-adv-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_adverbs',
    prompt: 'Ces chaussures coûtent très _____ et les enfants parlent trop _____ dans le bus.',
    options: ['cher / fort', 'chères / forts', 'chèrement / forts', 'chers / fort'],
    answer: 0,
  },

  // 22. Interrogation (3 forms, qui/que, quel vs lequel)
  {
    id: 'a2-inter-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_interrogation',
    prompt: 'Voici deux chemises : _____ préfères-tu, et _____ taille fais-tu ?',
    options: ['laquelle / quelle', 'quelle / laquelle', 'lequel / quel', 'laquelle / quel'],
    answer: 0,
  },
  {
    id: 'a2-inter-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_interrogation',
    prompt: '_____ a laissé ce message, et où _____-t-il maintenant ?',
    options: ['Qui / habite', 'Que / habites', 'Qu’est-ce que / habite', 'Qui / habitent'],
    answer: 0,
  },

  // 23. Advanced negation (pas encore, personne/rien/aucun, ni... ni, ne... que)
  {
    id: 'a2-neg-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_negation_advanced',
    prompt: '_____ n’est arrivé à la réunion et il n’a _____ idée de l’heure.',
    options: ['Personne / aucune', 'Aucun / rien', 'Rien / personne', 'Personne / aucun'],
    answer: 0,
  },
  {
    id: 'a2-neg-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_negation_advanced',
    prompt: 'Je n’ai _____ cinq euros sur moi et je n’ai _____ fini mon travail.',
    options: ['que / pas encore', 'plus / encore', 'rien / pas encore', 'que / jamais encore'],
    answer: 0,
  },

  // 24. Relative pronouns qui, que, où
  {
    id: 'a2-rel1-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_relatives_qui_que_ou',
    prompt: 'C’est l’année _____ j’ai rencontré l’ami _____ m’a aidé à déménager.',
    options: ['où / qui', 'que / qui', 'où / que', 'qui / que'],
    answer: 0,
  },
  {
    id: 'a2-rel1-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_relatives_qui_que_ou',
    prompt: 'Les photos _____ tu as prises montrent la plage _____ nous allions enfants.',
    options: ['que / où', 'qui / où', 'que / que', 'où / qui'],
    answer: 0,
  },

  // 25. Relative pronoun dont
  {
    id: 'a2-dont-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_relative_dont',
    prompt: 'Voici le dictionnaire _____ j’ai besoin pour préparer mon exposé.',
    options: ['dont', 'que', 'où', 'qui'],
    answer: 0,
  },
  {
    id: 'a2-dont-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_relative_dont',
    prompt: 'C’est une chanteuse _____ tout le monde parle et _____ j’adore la voix.',
    options: ['dont / dont', 'que / dont', 'dont / que', 'qui / dont'],
    answer: 0,
  },

  // 26. Indirect speech in the present
  {
    id: 'a2-disc-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_reported_speech',
    prompt: 'Paul me demande _____ je viens ce soir et _____ je veux manger.',
    options: ['si / ce que', 'que / qu’est-ce que', 'si / que', 'est-ce que / ce que'],
    answer: 0,
  },
  {
    id: 'a2-disc-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_reported_speech',
    prompt: 'Le médecin lui dit _____ prendre ce médicament et _____ il doit se reposer.',
    options: ['de / qu’', 'que / de', 'à / qu’', 'de / si'],
    answer: 0,
  },

  // 27. Prepositions & conjunctions of time
  {
    id: 'a2-time-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_time_expressions',
    prompt:
      'Nous avons lu ce roman _____ trois jours, et nous partirons _____ qu’il cessera de pleuvoir.',
    options: ['en / dès', 'dans / pendant', 'depuis / dès', 'en / depuis'],
    answer: 0,
  },
  {
    id: 'a2-time-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_time_expressions',
    prompt: '_____ sortir, ferme les fenêtres, et appelle-moi _____ avoir reçu mon message.',
    options: ['Avant de / après', 'Avant / après de', 'Dès / avant', 'Pendant / après'],
    answer: 0,
  },

  // 28. Cause, consequence & purpose
  {
    id: 'a2-log1-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_cause_consequence_purpose',
    prompt: 'Nous avons réussi _____ ton aide, mais le match a été annulé _____ la pluie.',
    options: [
      'grâce à / à cause de',
      'à cause de / grâce à',
      'parce que / à cause de',
      'grâce à / parce que',
    ],
    answer: 0,
  },
  {
    id: 'a2-log1-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_cause_consequence_purpose',
    prompt: 'Il parle lentement _____ nous comprenions tout ; _____ tout le monde suit facilement.',
    options: ['pour que / donc', 'pour / donc', 'pour que / parce que', 'afin de / alors'],
    answer: 0,
  },

  // 29. Opposition & concession
  {
    id: 'a2-log2-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_opposition_concession',
    prompt: 'Il est sorti courir _____ le froid, _____ il soit un peu enrhumé.',
    options: [
      'malgré / bien qu’',
      'bien que / malgré',
      'malgré / parce qu’',
      'pourtant / bien qu’',
    ],
    answer: 0,
  },
  {
    id: 'a2-log2-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_opposition_concession',
    prompt: 'Elle a beaucoup révisé ; _____, elle reste inquiète avant l’examen.',
    options: ['pourtant', 'donc', 'puisque', 'grâce à'],
    answer: 0,
  },

  // 30. Comparison & superlative
  {
    id: 'a2-comp-1',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_comparison_superlative',
    prompt: 'Il a _____ livres que sa sœur, mais elle lit _____ vite que lui.',
    options: ['autant de / plus', 'aussi de / plus', 'autant / aussi', 'plus des / mieux'],
    answer: 0,
  },
  {
    id: 'a2-comp-2',
    kind: 'grammar-a2',
    level: 'A2',
    theme: 'a2_comparison_superlative',
    prompt: 'De tous ces restaurants, c’est _____ de la ville et celui où l’on mange _____.',
    options: [
      'le meilleur / le mieux',
      'le mieux / le meilleur',
      'le plus bon / le mieux',
      'le meilleur / le plus bien',
    ],
    answer: 0,
  },
];
