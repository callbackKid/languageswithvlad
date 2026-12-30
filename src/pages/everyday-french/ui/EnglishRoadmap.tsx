import type { FC } from 'react';

import { useTranslationLanguage } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import {
  type RoadmapNextLesson,
  type RoadmapStageSummary,
  type RoadmapStopItem,
  SerpentineRoadmap,
} from '@/widgets/course-roadmap';

import { everydayFrenchText } from '../i18n/everydayFrench';
import { englishCards } from '../model/english/cards';
import {
  MASTERY_EXERCISES,
  isLessonMastered,
  passedExerciseCount,
  useEnglishProgress,
} from '../model/english/progress';
import {
  ENGLISH_STAGE_LESSONS,
  ENGLISH_STAGES,
  findNextUnmasteredEnglish,
  unlockedEnglishWordCount,
} from '../model/english/stages';

const EnglishRoadmap: FC = () => {
  const { t } = useTranslation(everydayFrenchText);
  const language = useTranslationLanguage()('en');
  const progress = useEnglishProgress();

  const totalLessons = ENGLISH_STAGE_LESSONS.length;
  const masteredLessons = ENGLISH_STAGE_LESSONS.filter((lesson) =>
    isLessonMastered(progress, lesson.id)
  ).length;
  const wordsUnlocked = unlockedEnglishWordCount(progress);
  const nextUp = findNextUnmasteredEnglish(progress);

  const badgeLabel = (kind: 'grammar' | 'vocabulary') =>
    kind === 'grammar' ? t('badgeGrammar') : t('badgeVocabulary');

  const nextLesson: RoadmapNextLesson | null = nextUp
    ? {
        path: englishCards[nextUp.lesson.id].path,
        title: englishCards[nextUp.lesson.id].title,
        titleLang: 'en',
        badge: badgeLabel(nextUp.lesson.kind),
        badgeTone: nextUp.lesson.kind === 'vocabulary' ? 'vocab' : 'accent',
        stageCefrLabel: `${t('stageLabel', { number: nextUp.stage.number })} · ${nextUp.stage.cefr}`,
        summary: <span lang="en">{englishCards[nextUp.lesson.id].cardSummary}</span>,
        ctaLabel:
          passedExerciseCount(progress, nextUp.lesson.id) > 0
            ? t('continueLesson')
            : t('startLesson'),
      }
    : null;

  const stops: RoadmapStopItem[] = [];
  let step = 0;

  for (const stage of ENGLISH_STAGES) {
    stage.lessons.forEach((lesson, lessonIndex) => {
      step += 1;
      const card = englishCards[lesson.id];
      const mastered = isLessonMastered(progress, lesson.id);
      const passed = passedExerciseCount(progress, lesson.id);
      const isNext = nextUp?.lesson.id === lesson.id;

      stops.push({
        id: lesson.id,
        step,
        path: card.path,
        title: card.title,
        titleLang: 'en',
        badge: badgeLabel(lesson.kind),
        badgeTone: lesson.kind === 'vocabulary' ? 'vocab' : 'accent',
        countText: t('wordCount', { count: lesson.wordCount }),
        stageNumber: stage.number,
        stageLabel: t('stageLabel', { number: stage.number }),
        isStageStart: lessonIndex === 0,
        mastered,
        isNext,
        ...(passed > 0
          ? { progressBadge: t('statusInProgress', { done: passed, needed: MASTERY_EXERCISES }) }
          : {}),
        ...(mastered ? { masteredAriaLabel: `${card.title} — ${t('statusMastered')}` } : {}),
      });
    });
  }

  const stages: RoadmapStageSummary[] = ENGLISH_STAGES.map((stage) => {
    const done = stage.lessons.filter((lesson) => isLessonMastered(progress, lesson.id)).length;

    return {
      id: stage.id,
      stageLabel: t('stageLabel', { number: stage.number }),
      cefr: stage.cefr,
      title: stage.title[language],
      titleLang: language,
      progressText: t('stageProgress', { done, total: stage.lessons.length }),
      goal: stage.goal[language],
      goalLang: language,
      focusText: stage.focus[language],
      focusLang: language,
    };
  });

  return (
    <SerpentineRoadmap
      heroHeadingId="english-roadmap-heading"
      stagesHeadingId="english-stages-heading"
      eyebrow={t('englishRoadmapEyebrow')}
      nextStepLabel={t('nextStepLabel')}
      completeTitle={t('englishRoadmapCompleteTitle')}
      completeHint={t('englishRoadmapCompleteHint')}
      nextLesson={nextLesson}
      masteredLabel={t('lessonsMastered')}
      masteredCount={masteredLessons}
      totalCount={totalLessons}
      secondaryMetricLabel={t('englishWordsUnlocked')}
      secondaryMetricValue={wordsUnlocked}
      secondaryMetricHint={t('wordsMetricHint')}
      nextBadgeLabel={t('statusNext')}
      finishLabel={t('roadmapFinish')}
      finishRangeLabel="A0 → A1"
      stops={stops}
      stagesHeading={t('englishStagesHeading')}
      focusLabel={t('englishFocusLabel')}
      stages={stages}
    />
  );
};

export default EnglishRoadmap;
