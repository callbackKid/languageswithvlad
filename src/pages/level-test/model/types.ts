// Domain types for the French A1–B1 diagnostic grammar and vocabulary tests.

export const TEST_KINDS = [
  'grammar',
  'vocabulary',
  'grammar-a1',
  'grammar-a2',
  'vocabulary-a1',
  'vocabulary-a2',
] as const;
export type TestKind = (typeof TEST_KINDS)[number];

export const TEST_LEVELS = ['A1', 'A2', 'B1'] as const;
export type TestLevel = (typeof TEST_LEVELS)[number];

export const ESTIMATED_LEVELS = [
  'below-A2',
  'pre-A1',
  'A1-start',
  'A1',
  'A1+',
  'A2',
  'A2+',
  'B1',
] as const;
export type EstimatedLevel = (typeof ESTIMATED_LEVELS)[number];

export type OptionIndex = 0 | 1 | 2 | 3;

export type GrammarThemeId =
  | 'g_articles'
  | 'g_present'
  | 'g_negation_questions'
  | 'g_determiners_adjectives'
  | 'g_prepositions_near_future'
  | 'g_passe_compose'
  | 'g_imparfait_vs_pc'
  | 'g_future_conditional'
  | 'g_object_pronouns'
  | 'g_comparisons_time'
  | 'g_y_en'
  | 'g_relatives'
  | 'g_subjunctive'
  | 'g_conditionals_pqp'
  | 'g_connectors_passive_reported';

export type VocabularyThemeId =
  | 'v_greetings_family'
  | 'v_numbers_time'
  | 'v_food_restaurant'
  | 'v_home_objects'
  | 'v_city_transport'
  | 'v_routine_leisure'
  | 'v_shopping_clothes'
  | 'v_travel_weather'
  | 'v_health_body'
  | 'v_school_work'
  | 'v_feelings_personality'
  | 'v_media_tech'
  | 'v_environment_society'
  | 'v_culture_opinions'
  | 'v_collocations_false_friends';

export type GrammarA1ThemeId =
  | 'a1_nouns_gender_number'
  | 'a1_articles_def_indef'
  | 'a1_articles_contracted'
  | 'a1_articles_partitive'
  | 'a1_articles_negation'
  | 'a1_indefinites'
  | 'a1_adjectives_agreement'
  | 'a1_adjectives_position'
  | 'a1_possessives'
  | 'a1_demonstratives'
  | 'a1_presentatives'
  | 'a1_numbers_quantity'
  | 'a1_time_dates_weather'
  | 'a1_avoir_expressions'
  | 'a1_subject_tonic_pronouns'
  | 'a1_cod_pronouns'
  | 'a1_coi_pronouns'
  | 'a1_y_en_pronouns'
  | 'a1_pronoun_placement'
  | 'a1_relatives'
  | 'a1_demonstrative_pronouns'
  | 'a1_etre_avoir'
  | 'a1_er_verbs'
  | 'a1_ir_verbs'
  | 'a1_irregular_verbs'
  | 'a1_modal_verbs'
  | 'a1_savoir_connaitre'
  | 'a1_reflexive_progressive'
  | 'a1_passe_recent'
  | 'a1_passe_compose_avoir'
  | 'a1_passe_compose_etre'
  | 'a1_imparfait'
  | 'a1_pc_vs_imparfait'
  | 'a1_futur_proche'
  | 'a1_futur_simple'
  | 'a1_imperatif'
  | 'a1_conditionnel_poli'
  | 'a1_subjonctif'
  | 'a1_prepositions_place'
  | 'a1_time_prepositions'
  | 'a1_verbs_prepositions'
  | 'a1_adverbs_comparison'
  | 'a1_interrogation'
  | 'a1_negation'
  | 'a1_complex_passive';

export type GrammarA2ThemeId =
  | 'a2_nouns_adjectives'
  | 'a2_articles_omission'
  | 'a2_demonstrative_pronouns'
  | 'a2_possessive_pronouns'
  | 'a2_cod_coi_pronouns'
  | 'a2_y_en_pronouns'
  | 'a2_double_pronouns'
  | 'a2_present_er_ir'
  | 'a2_present_re_oir'
  | 'a2_passe_compose_agreement'
  | 'a2_imparfait_vs_pc'
  | 'a2_plus_que_parfait'
  | 'a2_futur_simple'
  | 'a2_si_future'
  | 'a2_imperative_pronouns'
  | 'a2_subjunctive_forms'
  | 'a2_subjunctive_vs_infinitive'
  | 'a2_conditional_present'
  | 'a2_passive_voice'
  | 'a2_verbal_constructions'
  | 'a2_adverbs'
  | 'a2_interrogation'
  | 'a2_negation_advanced'
  | 'a2_relatives_qui_que_ou'
  | 'a2_relative_dont'
  | 'a2_reported_speech'
  | 'a2_time_expressions'
  | 'a2_cause_consequence_purpose'
  | 'a2_opposition_concession'
  | 'a2_comparison_superlative';

export type VocabularyA1ThemeId =
  | 'va1_greetings_politeness'
  | 'va1_identity_nationalities'
  | 'va1_numbers_measures'
  | 'va1_time_calendar'
  | 'va1_weather_seasons'
  | 'va1_family_life'
  | 'va1_body_face'
  | 'va1_physical_appearance'
  | 'va1_personality_character'
  | 'va1_senses_emotions'
  | 'va1_health_doctor'
  | 'va1_daily_routine'
  | 'va1_home_rooms'
  | 'va1_furniture_appliances'
  | 'va1_clothes_colors'
  | 'va1_fruits_vegetables'
  | 'va1_food_drinks'
  | 'va1_meals_cooking'
  | 'va1_restaurant'
  | 'va1_shopping_shops'
  | 'va1_money_bank'
  | 'va1_school_classroom'
  | 'va1_education_work'
  | 'va1_city_directions'
  | 'va1_public_transport'
  | 'va1_private_transport'
  | 'va1_travel_accommodation'
  | 'va1_nature_countryside'
  | 'va1_sports_leisure'
  | 'va1_culture_arts'
  | 'va1_celebrations_invitations'
  | 'va1_media_post_admin';

export type VocabularyA2ThemeId =
  | 'va2_consumption_ecommerce'
  | 'va2_everyday_connected_objects'
  | 'va2_health_remedies'
  | 'va2_gastronomy_cooking'
  | 'va2_tastes_diets'
  | 'va2_sports_wellbeing'
  | 'va2_education_training'
  | 'va2_job_search_cv'
  | 'va2_workplace_new_work'
  | 'va2_family_relationships'
  | 'va2_personality_behaviour'
  | 'va2_emotions_attitudes'
  | 'va2_opinions_debate'
  | 'va2_city_province_housing'
  | 'va2_services_admin'
  | 'va2_mobility_carpooling'
  | 'va2_tourism_accommodation'
  | 'va2_hygiene_cosmetics'
  | 'va2_shopping_quantities'
  | 'va2_cinema_series_shows'
  | 'va2_music_art_culture'
  | 'va2_books_reading_bd'
  | 'va2_media_news'
  | 'va2_faits_divers_safety'
  | 'va2_environment_ecology'
  | 'va2_volunteering_society'
  | 'va2_surveys_statistics'
  | 'va2_biography_memories';

export type ThemeId =
  | GrammarThemeId
  | VocabularyThemeId
  | GrammarA1ThemeId
  | GrammarA2ThemeId
  | VocabularyA1ThemeId
  | VocabularyA2ThemeId;

export type ThemeMeta = {
  id: ThemeId;
  kind: TestKind;
  level: TestLevel;
};

export type TestQuestion = {
  id: string;
  kind: TestKind;
  level: TestLevel;
  theme: ThemeId;
  prompt: string;
  options: readonly [string, string, string, string];
  answer: OptionIndex;
};

export type SessionItem = {
  questionId: string;
  optionOrder: readonly [OptionIndex, OptionIndex, OptionIndex, OptionIndex];
};

// Recorded answer for one question: chosen original option index, or null for "I don't know".
export type AnswerValue = OptionIndex | null;

export type TestDraft = {
  kind: TestKind;
  items: SessionItem[];
  answers: Record<string, AnswerValue>;
  index: number;
  startedAt: number;
};

export type SavedTestResult = {
  kind: TestKind;
  completedAt: number;
  answers: Record<string, AnswerValue>;
};

export type LevelScore = {
  level: TestLevel;
  correct: number;
  total: number;
  dontKnow: number;
  percent: number;
};

export type ThemeScore = {
  theme: ThemeId;
  level: TestLevel;
  correct: number;
  wrong: number;
  total: number;
  dontKnow: number;
  weak: boolean;
  borderline: boolean;
};

export type MissedItem = {
  question: TestQuestion;
  chosen: AnswerValue;
};

export type TestEvaluation = {
  kind: TestKind;
  estimatedLevel: EstimatedLevel;
  correct: number;
  wrong: number;
  dontKnow: number;
  total: number;
  percent: number;
  levels: LevelScore[];
  themes: ThemeScore[];
  weakThemes: ThemeScore[];
  borderlineThemes: ThemeScore[];
  solidThemes: ThemeScore[];
  missed: MissedItem[];
};
