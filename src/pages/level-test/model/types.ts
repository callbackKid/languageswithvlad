/* Domain types for the French A1–B1 diagnostic grammar and vocabulary tests. */

export const TEST_KINDS = ['grammar', 'vocabulary', 'grammar-a1'] as const;
export type TestKind = (typeof TEST_KINDS)[number];

export const TEST_LEVELS = ['A1', 'A2', 'B1'] as const;
export type TestLevel = (typeof TEST_LEVELS)[number];

export const ESTIMATED_LEVELS = ['pre-A1', 'A1-start', 'A1', 'A1+', 'A2', 'A2+', 'B1'] as const;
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

export type ThemeId = GrammarThemeId | VocabularyThemeId | GrammarA1ThemeId;

export interface ThemeMeta {
  id: ThemeId;
  kind: TestKind;
  level: TestLevel;
}

export interface TestQuestion {
  id: string;
  kind: TestKind;
  level: TestLevel;
  theme: ThemeId;
  prompt: string;
  options: readonly [string, string, string, string];
  answer: OptionIndex;
}

export interface SessionItem {
  questionId: string;
  optionOrder: readonly [OptionIndex, OptionIndex, OptionIndex, OptionIndex];
}

// Recorded answer for one question: chosen original option index, or null for "I don't know".
export type AnswerValue = OptionIndex | null;

export interface TestDraft {
  kind: TestKind;
  items: SessionItem[];
  answers: Record<string, AnswerValue>;
  index: number;
  startedAt: number;
}

export interface SavedTestResult {
  kind: TestKind;
  completedAt: number;
  answers: Record<string, AnswerValue>;
}

export interface LevelScore {
  level: TestLevel;
  correct: number;
  total: number;
  dontKnow: number;
  percent: number;
}

export interface ThemeScore {
  theme: ThemeId;
  level: TestLevel;
  correct: number;
  wrong: number;
  total: number;
  dontKnow: number;
  weak: boolean;
  borderline: boolean;
}

export interface MissedItem {
  question: TestQuestion;
  chosen: AnswerValue;
}

export interface TestEvaluation {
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
}
