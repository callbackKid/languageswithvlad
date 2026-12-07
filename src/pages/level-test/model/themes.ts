import {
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

// Ordered syllabus metadata for one test kind (A1, then A2, then B1).
export const themesForKind = (kind: TestKind): ThemeMeta[] => {
  if (kind === 'grammar') {
    return GRAMMAR_THEME_LIST.map((entry) => ({ ...entry, kind: 'grammar' }));
  }
  return VOCABULARY_THEME_LIST.map((entry) => ({ ...entry, kind: 'vocabulary' }));
};
