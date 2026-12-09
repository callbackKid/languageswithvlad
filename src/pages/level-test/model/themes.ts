import {
  type GrammarA1ThemeId,
  type GrammarThemeId,
  type TestKind,
  type TestLevel,
  type ThemeMeta,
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

export const themesForKind = (kind: TestKind): ThemeMeta[] => {
  switch (kind) {
    case 'grammar':
      return GRAMMAR_THEME_LIST.map((entry) => ({ ...entry, kind: 'grammar' }));
    case 'vocabulary':
      return VOCABULARY_THEME_LIST.map((entry) => ({ ...entry, kind: 'vocabulary' }));
    case 'grammar-a1':
      return GRAMMAR_A1_THEME_LIST.map((entry) => ({ ...entry, kind: 'grammar-a1' }));
  }
};
