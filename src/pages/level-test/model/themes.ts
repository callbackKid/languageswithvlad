import {
  type GrammarA1ThemeId,
  type GrammarA2ThemeId,
  type GrammarThemeId,
  type TestKind,
  type TestLevel,
  type ThemeMeta,
  type VocabularyA1ThemeId,
  type VocabularyA2ThemeId,
  type VocabularyThemeId,
} from './types';

/* The 15 grammar and 15 vocabulary themes of the French A1–B1 diagnostic syllabus,
   five per CEFR level. Display names live in i18n/levelTest.ts under "theme.<id>". */

const GRAMMAR_THEME_LIST: readonly { id: GrammarThemeId; level: TestLevel }[] = [
  // A1
  { id: 'g_articles', level: 'A1' },
  { id: 'g_present', level: 'A1' },
  { id: 'g_negation_questions', level: 'A1' },
  { id: 'g_determiners_adjectives', level: 'A1' },
  { id: 'g_prepositions_near_future', level: 'A1' },
  // A2
  { id: 'g_passe_compose', level: 'A2' },
  { id: 'g_imparfait_vs_pc', level: 'A2' },
  { id: 'g_future_conditional', level: 'A2' },
  { id: 'g_object_pronouns', level: 'A2' },
  { id: 'g_comparisons_time', level: 'A2' },
  // B1
  { id: 'g_y_en', level: 'B1' },
  { id: 'g_relatives', level: 'B1' },
  { id: 'g_subjunctive', level: 'B1' },
  { id: 'g_conditionals_pqp', level: 'B1' },
  { id: 'g_connectors_passive_reported', level: 'B1' },
];

const VOCABULARY_THEME_LIST: readonly { id: VocabularyThemeId; level: TestLevel }[] = [
  // A1
  { id: 'v_greetings_family', level: 'A1' },
  { id: 'v_numbers_time', level: 'A1' },
  { id: 'v_food_restaurant', level: 'A1' },
  { id: 'v_home_objects', level: 'A1' },
  { id: 'v_city_transport', level: 'A1' },
  // A2
  { id: 'v_routine_leisure', level: 'A2' },
  { id: 'v_shopping_clothes', level: 'A2' },
  { id: 'v_travel_weather', level: 'A2' },
  { id: 'v_health_body', level: 'A2' },
  { id: 'v_school_work', level: 'A2' },
  // B1
  { id: 'v_feelings_personality', level: 'B1' },
  { id: 'v_media_tech', level: 'B1' },
  { id: 'v_environment_society', level: 'B1' },
  { id: 'v_culture_opinions', level: 'B1' },
  { id: 'v_collocations_false_friends', level: 'B1' },
];

const GRAMMAR_A1_THEME_LIST: readonly { id: GrammarA1ThemeId; level: TestLevel }[] = [
  { id: 'a1_nouns_gender_number', level: 'A1' },
  { id: 'a1_articles_def_indef', level: 'A1' },
  { id: 'a1_articles_contracted', level: 'A1' },
  { id: 'a1_articles_partitive', level: 'A1' },
  { id: 'a1_articles_negation', level: 'A1' },
  { id: 'a1_indefinites', level: 'A1' },
  { id: 'a1_adjectives_agreement', level: 'A1' },
  { id: 'a1_adjectives_position', level: 'A1' },
  { id: 'a1_possessives', level: 'A1' },
  { id: 'a1_demonstratives', level: 'A1' },
  { id: 'a1_presentatives', level: 'A1' },
  { id: 'a1_numbers_quantity', level: 'A1' },
  { id: 'a1_time_dates_weather', level: 'A1' },
  { id: 'a1_avoir_expressions', level: 'A1' },
  { id: 'a1_subject_tonic_pronouns', level: 'A1' },
  { id: 'a1_cod_pronouns', level: 'A1' },
  { id: 'a1_coi_pronouns', level: 'A1' },
  { id: 'a1_y_en_pronouns', level: 'A1' },
  { id: 'a1_pronoun_placement', level: 'A1' },
  { id: 'a1_relatives', level: 'A1' },
  { id: 'a1_demonstrative_pronouns', level: 'A1' },
  { id: 'a1_etre_avoir', level: 'A1' },
  { id: 'a1_er_verbs', level: 'A1' },
  { id: 'a1_ir_verbs', level: 'A1' },
  { id: 'a1_irregular_verbs', level: 'A1' },
  { id: 'a1_modal_verbs', level: 'A1' },
  { id: 'a1_savoir_connaitre', level: 'A1' },
  { id: 'a1_reflexive_progressive', level: 'A1' },
  { id: 'a1_passe_recent', level: 'A1' },
  { id: 'a1_passe_compose_avoir', level: 'A1' },
  { id: 'a1_passe_compose_etre', level: 'A1' },
  { id: 'a1_imparfait', level: 'A1' },
  { id: 'a1_pc_vs_imparfait', level: 'A1' },
  { id: 'a1_futur_proche', level: 'A1' },
  { id: 'a1_futur_simple', level: 'A1' },
  { id: 'a1_imperatif', level: 'A1' },
  { id: 'a1_conditionnel_poli', level: 'A1' },
  { id: 'a1_subjonctif', level: 'A1' },
  { id: 'a1_prepositions_place', level: 'A1' },
  { id: 'a1_time_prepositions', level: 'A1' },
  { id: 'a1_verbs_prepositions', level: 'A1' },
  { id: 'a1_adverbs_comparison', level: 'A1' },
  { id: 'a1_interrogation', level: 'A1' },
  { id: 'a1_negation', level: 'A1' },
  { id: 'a1_complex_passive', level: 'A1' },
];

const GRAMMAR_A2_THEME_LIST: readonly { id: GrammarA2ThemeId; level: TestLevel }[] = [
  { id: 'a2_nouns_adjectives', level: 'A2' },
  { id: 'a2_articles_omission', level: 'A2' },
  { id: 'a2_demonstrative_pronouns', level: 'A2' },
  { id: 'a2_possessive_pronouns', level: 'A2' },
  { id: 'a2_cod_coi_pronouns', level: 'A2' },
  { id: 'a2_y_en_pronouns', level: 'A2' },
  { id: 'a2_double_pronouns', level: 'A2' },
  { id: 'a2_present_er_ir', level: 'A2' },
  { id: 'a2_present_re_oir', level: 'A2' },
  { id: 'a2_passe_compose_agreement', level: 'A2' },
  { id: 'a2_imparfait_vs_pc', level: 'A2' },
  { id: 'a2_plus_que_parfait', level: 'A2' },
  { id: 'a2_futur_simple', level: 'A2' },
  { id: 'a2_si_future', level: 'A2' },
  { id: 'a2_imperative_pronouns', level: 'A2' },
  { id: 'a2_subjunctive_forms', level: 'A2' },
  { id: 'a2_subjunctive_vs_infinitive', level: 'A2' },
  { id: 'a2_conditional_present', level: 'A2' },
  { id: 'a2_passive_voice', level: 'A2' },
  { id: 'a2_verbal_constructions', level: 'A2' },
  { id: 'a2_adverbs', level: 'A2' },
  { id: 'a2_interrogation', level: 'A2' },
  { id: 'a2_negation_advanced', level: 'A2' },
  { id: 'a2_relatives_qui_que_ou', level: 'A2' },
  { id: 'a2_relative_dont', level: 'A2' },
  { id: 'a2_reported_speech', level: 'A2' },
  { id: 'a2_time_expressions', level: 'A2' },
  { id: 'a2_cause_consequence_purpose', level: 'A2' },
  { id: 'a2_opposition_concession', level: 'A2' },
  { id: 'a2_comparison_superlative', level: 'A2' },
];

const VOCABULARY_A1_THEME_LIST: readonly { id: VocabularyA1ThemeId; level: TestLevel }[] = [
  { id: 'va1_greetings_politeness', level: 'A1' },
  { id: 'va1_identity_nationalities', level: 'A1' },
  { id: 'va1_numbers_measures', level: 'A1' },
  { id: 'va1_time_calendar', level: 'A1' },
  { id: 'va1_weather_seasons', level: 'A1' },
  { id: 'va1_family_life', level: 'A1' },
  { id: 'va1_body_face', level: 'A1' },
  { id: 'va1_physical_appearance', level: 'A1' },
  { id: 'va1_personality_character', level: 'A1' },
  { id: 'va1_senses_emotions', level: 'A1' },
  { id: 'va1_health_doctor', level: 'A1' },
  { id: 'va1_daily_routine', level: 'A1' },
  { id: 'va1_home_rooms', level: 'A1' },
  { id: 'va1_furniture_appliances', level: 'A1' },
  { id: 'va1_clothes_colors', level: 'A1' },
  { id: 'va1_fruits_vegetables', level: 'A1' },
  { id: 'va1_food_drinks', level: 'A1' },
  { id: 'va1_meals_cooking', level: 'A1' },
  { id: 'va1_restaurant', level: 'A1' },
  { id: 'va1_shopping_shops', level: 'A1' },
  { id: 'va1_money_bank', level: 'A1' },
  { id: 'va1_school_classroom', level: 'A1' },
  { id: 'va1_education_work', level: 'A1' },
  { id: 'va1_city_directions', level: 'A1' },
  { id: 'va1_public_transport', level: 'A1' },
  { id: 'va1_private_transport', level: 'A1' },
  { id: 'va1_travel_accommodation', level: 'A1' },
  { id: 'va1_nature_countryside', level: 'A1' },
  { id: 'va1_sports_leisure', level: 'A1' },
  { id: 'va1_culture_arts', level: 'A1' },
  { id: 'va1_celebrations_invitations', level: 'A1' },
  { id: 'va1_media_post_admin', level: 'A1' },
];

const VOCABULARY_A2_THEME_LIST: readonly { id: VocabularyA2ThemeId; level: TestLevel }[] = [
  { id: 'va2_consumption_ecommerce', level: 'A2' },
  { id: 'va2_everyday_connected_objects', level: 'A2' },
  { id: 'va2_health_remedies', level: 'A2' },
  { id: 'va2_gastronomy_cooking', level: 'A2' },
  { id: 'va2_tastes_diets', level: 'A2' },
  { id: 'va2_sports_wellbeing', level: 'A2' },
  { id: 'va2_education_training', level: 'A2' },
  { id: 'va2_job_search_cv', level: 'A2' },
  { id: 'va2_workplace_new_work', level: 'A2' },
  { id: 'va2_family_relationships', level: 'A2' },
  { id: 'va2_personality_behaviour', level: 'A2' },
  { id: 'va2_emotions_attitudes', level: 'A2' },
  { id: 'va2_opinions_debate', level: 'A2' },
  { id: 'va2_city_province_housing', level: 'A2' },
  { id: 'va2_services_admin', level: 'A2' },
  { id: 'va2_mobility_carpooling', level: 'A2' },
  { id: 'va2_tourism_accommodation', level: 'A2' },
  { id: 'va2_hygiene_cosmetics', level: 'A2' },
  { id: 'va2_shopping_quantities', level: 'A2' },
  { id: 'va2_cinema_series_shows', level: 'A2' },
  { id: 'va2_music_art_culture', level: 'A2' },
  { id: 'va2_books_reading_bd', level: 'A2' },
  { id: 'va2_media_news', level: 'A2' },
  { id: 'va2_faits_divers_safety', level: 'A2' },
  { id: 'va2_environment_ecology', level: 'A2' },
  { id: 'va2_volunteering_society', level: 'A2' },
  { id: 'va2_surveys_statistics', level: 'A2' },
  { id: 'va2_biography_memories', level: 'A2' },
];

export const themesForKind = (kind: TestKind): ThemeMeta[] => {
  switch (kind) {
    case 'grammar':
      return GRAMMAR_THEME_LIST.map((entry) => ({ ...entry, kind: 'grammar' }));
    case 'vocabulary':
      return VOCABULARY_THEME_LIST.map((entry) => ({ ...entry, kind: 'vocabulary' }));
    case 'grammar-a1':
      return GRAMMAR_A1_THEME_LIST.map((entry) => ({ ...entry, kind: 'grammar-a1' }));
    case 'grammar-a2':
      return GRAMMAR_A2_THEME_LIST.map((entry) => ({ ...entry, kind: 'grammar-a2' }));
    case 'vocabulary-a1':
      return VOCABULARY_A1_THEME_LIST.map((entry) => ({ ...entry, kind: 'vocabulary-a1' }));
    case 'vocabulary-a2':
      return VOCABULARY_A2_THEME_LIST.map((entry) => ({ ...entry, kind: 'vocabulary-a2' }));
  }
};
