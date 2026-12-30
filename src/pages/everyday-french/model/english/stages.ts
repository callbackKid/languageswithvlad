import type { UiLanguage } from '@/shared/i18n';

import { type EnglishTopicId, englishCards } from './cards';
import { type EnglishProgress, isLessonMastered } from './progress';

export type EnglishLessonKind = 'grammar' | 'vocabulary';

export type EnglishStageLesson = {
  id: EnglishTopicId;
  stageId: string;
  kind: EnglishLessonKind;
  wordCount: number;
};

export type EnglishStage = {
  id: string;
  number: number;
  cefr: string;
  title: Record<UiLanguage, string>;
  goal: Record<UiLanguage, string>;
  focus: Record<UiLanguage, string>;
  lessons: readonly EnglishStageLesson[];
};

// Ordered A0 → A1 interleaved grammar and vocabulary progression (Stages 0–2 live; A2 stages plug in next).
export const ENGLISH_STAGES: readonly EnglishStage[] = [
  {
    id: 'stage-0',
    number: 0,
    cefr: 'A0',
    title: {
      en: 'First steps',
      ru: 'Первые шаги',
      fr: 'Premiers pas',
      de: 'Erste Schritte',
      es: 'Primeros pasos',
      pt: 'Primeiros passos',
      it: 'Primi passi',
    },
    goal: {
      en: 'Greet people, introduce yourself, say where you are from, and use be and have in the present.',
      ru: 'Здоровайтесь, представляйтесь, говорите, откуда вы, и используйте be и have в настоящем времени.',
      fr: 'Saluez, présentez-vous, dites d’où vous venez et utilisez be et have au présent.',
      de: 'Begrüße andere, stelle dich vor, sage, woher du kommst, und nutze be und have im Präsens.',
      es: 'Saluda, preséntate, di de dónde eres y usa be y have en presente.',
      pt: 'Cumprimente, apresente-se, diga de onde é e use be e have no presente.',
      it: 'Saluta, presentati, di’ da dove vieni e usa be e have al presente.',
    },
    focus: {
      en: 'am / is / are, have / has, basic questions, greetings and countries',
      ru: 'am / is / are, have / has, простые вопросы, приветствия и страны',
      fr: 'am / is / are, have / has, questions simples, salutations et pays',
      de: 'am / is / are, have / has, einfache Fragen, Begrüßungen und Länder',
      es: 'am / is / are, have / has, preguntas básicas, saludos y países',
      pt: 'am / is / are, have / has, perguntas simples, saudações e países',
      it: 'am / is / are, have / has, domande semplici, saluti e paesi',
    },
    lessons: [
      { id: 'introductions', stageId: 'stage-0', kind: 'vocabulary', wordCount: 10 },
      { id: 'beHave', stageId: 'stage-0', kind: 'grammar', wordCount: 10 },
      { id: 'countries', stageId: 'stage-0', kind: 'vocabulary', wordCount: 10 },
      { id: 'questions', stageId: 'stage-0', kind: 'grammar', wordCount: 10 },
    ],
  },
  {
    id: 'stage-1',
    number: 1,
    cefr: 'A0',
    title: {
      en: 'People, feelings and things around you',
      ru: 'Люди, чувства и вещи вокруг вас',
      fr: 'Les gens, les émotions et ce qui vous entoure',
      de: 'Menschen, Gefühle und Dinge um dich herum',
      es: 'Personas, sentimientos y cosas a tu alrededor',
      pt: 'Pessoas, sentimentos e coisas à sua volta',
      it: 'Persone, emozioni e oggetti intorno a te',
    },
    goal: {
      en: 'Describe people, feelings, colours and everyday objects, and say who owns what and where things are.',
      ru: 'Описывайте людей, чувства, цвета и повседневные вещи, а также говорите, чьи они и где находятся.',
      fr: 'Décrivez les gens, les émotions, les couleurs et les objets courants, et dites à qui ils appartiennent et où ils sont.',
      de: 'Beschreibe Menschen, Gefühle, Farben und Alltagsgegenstände und sage, wem etwas gehört und wo es ist.',
      es: 'Describe personas, sentimientos, colores y objetos cotidianos, y di de quién son y dónde están.',
      pt: 'Descreva pessoas, sentimentos, cores e objetos do dia a dia, e diga a quem pertencem e onde estão.',
      it: 'Descrivi persone, emozioni, colori e oggetti quotidiani, e di’ di chi sono e dove si trovano.',
    },
    focus: {
      en: 'my / your / his / her / their, in / on / under, feelings, adjectives and classroom words',
      ru: 'my / your / his / her / their, in / on / under, чувства, прилагательные и слова для урока',
      fr: 'my / your / his / her / their, in / on / under, émotions, adjectifs et vocabulaire de la classe',
      de: 'my / your / his / her / their, in / on / under, Gefühle, Adjektive und Wörter für den Unterricht',
      es: 'my / your / his / her / their, in / on / under, sentimientos, adjetivos y vocabulario de clase',
      pt: 'my / your / his / her / their, in / on / under, sentimentos, adjetivos e vocabulário da aula',
      it: 'my / your / his / her / their, in / on / under, emozioni, aggettivi e parole per la lezione',
    },
    lessons: [
      { id: 'possessives', stageId: 'stage-1', kind: 'grammar', wordCount: 10 },
      { id: 'classroom', stageId: 'stage-1', kind: 'vocabulary', wordCount: 10 },
      { id: 'adjectives', stageId: 'stage-1', kind: 'vocabulary', wordCount: 10 },
      { id: 'room', stageId: 'stage-1', kind: 'grammar', wordCount: 10 },
      { id: 'feelings', stageId: 'stage-1', kind: 'vocabulary', wordCount: 12 },
    ],
  },
  {
    id: 'stage-2',
    number: 2,
    cefr: 'A1',
    title: {
      en: 'Daily life and the Present Simple',
      ru: 'Повседневная жизнь и Present Simple',
      fr: 'La vie quotidienne et le Present Simple',
      de: 'Alltag und Present Simple',
      es: 'Vida diaria y Present Simple',
      pt: 'Vida quotidiana e Present Simple',
      it: 'Vita quotidiana e Present Simple',
    },
    goal: {
      en: 'Talk about your daily routine, tell the time, say how often you do things, and ask about habits and hobbies.',
      ru: 'Рассказывайте о своём распорядке дня, называйте время, говорите, как часто вы что-то делаете, и спрашивайте о привычках и хобби.',
      fr: 'Parlez de votre routine, donnez l’heure, dites à quelle fréquence vous faites quelque chose et posez des questions sur les habitudes et les loisirs.',
      de: 'Sprich über deinen Tagesablauf, nenne die Uhrzeit, sage, wie oft du etwas tust, und frage nach Gewohnheiten und Hobbys.',
      es: 'Habla de tu rutina diaria, di la hora, explica con qué frecuencia haces algo y pregunta por hábitos y aficiones.',
      pt: 'Fale sobre a sua rotina diária, diga as horas, indique com que frequência faz algo e pergunte sobre hábitos e passatempos.',
      it: 'Parla della tua routine quotidiana, di’ l’ora, spiega quanto spesso fai qualcosa e chiedi di abitudini e hobby.',
    },
    focus: {
      en: 'Present Simple (-s, don’t / doesn’t, Do / Does), frequency adverbs, routines, time and play / go / do',
      ru: 'Present Simple (-s, don’t / doesn’t, Do / Does), наречия частотности, распорядок дня, время и play / go / do',
      fr: 'Present Simple (-s, don’t / doesn’t, Do / Does), adverbes de fréquence, routine, heure et play / go / do',
      de: 'Present Simple (-s, don’t / doesn’t, Do / Does), Häufigkeitsadverbien, Tagesablauf, Uhrzeit und play / go / do',
      es: 'Present Simple (-s, don’t / doesn’t, Do / Does), adverbios de frecuencia, rutina, hora y play / go / do',
      pt: 'Present Simple (-s, don’t / doesn’t, Do / Does), advérbios de frequência, rotina, horas e play / go / do',
      it: 'Present Simple (-s, don’t / doesn’t, Do / Does), avverbi di frequenza, routine, ora e play / go / do',
    },
    lessons: [
      { id: 'presentSimple', stageId: 'stage-2', kind: 'grammar', wordCount: 10 },
      { id: 'dailyRoutine', stageId: 'stage-2', kind: 'vocabulary', wordCount: 10 },
      { id: 'frequencyAdverbs', stageId: 'stage-2', kind: 'grammar', wordCount: 10 },
      { id: 'freeTime', stageId: 'stage-2', kind: 'vocabulary', wordCount: 10 },
      { id: 'presentSimpleQuestions', stageId: 'stage-2', kind: 'grammar', wordCount: 10 },
    ],
  },
];

export const ENGLISH_STAGE_LESSONS: readonly EnglishStageLesson[] = ENGLISH_STAGES.flatMap(
  (stage) => stage.lessons
);

export const findEnglishStageLesson = (id: string): EnglishStageLesson | undefined =>
  ENGLISH_STAGE_LESSONS.find((lesson) => lesson.id === id);

export const nextEnglishLesson = (id: string): { path: string; title: string } | undefined => {
  const index = ENGLISH_STAGE_LESSONS.findIndex((lesson) => lesson.id === id);

  if (index < 0) {
    return undefined;
  }

  const next = ENGLISH_STAGE_LESSONS[index + 1];

  if (!next) {
    return undefined;
  }

  const card = englishCards[next.id];

  return { path: card.path, title: card.title };
};

export const findNextUnmasteredEnglish = (
  progress: EnglishProgress
): { stage: EnglishStage; lesson: EnglishStageLesson } | null => {
  for (const stage of ENGLISH_STAGES) {
    for (const lesson of stage.lessons) {
      if (!isLessonMastered(progress, lesson.id)) {
        return { stage, lesson };
      }
    }
  }

  return null;
};

export const unlockedEnglishWordCount = (progress: EnglishProgress): number =>
  ENGLISH_STAGE_LESSONS.reduce(
    (sum, lesson) => (isLessonMastered(progress, lesson.id) ? sum + lesson.wordCount : sum),
    0
  );
