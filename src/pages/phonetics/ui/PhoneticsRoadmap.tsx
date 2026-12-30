import type { FC } from 'react';

import { PHONETICS_PATH, useTranslationLanguage } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import {
  type RoadmapNextLesson,
  type RoadmapStageSummary,
  type RoadmapStopItem,
  SerpentineRoadmap,
} from '@/widgets/course-roadmap';

import { phoneticsText } from '../i18n/phonetics';
import {
  MASTERY_EXERCISES,
  isLessonMastered,
  passedExerciseCount,
  usePhoneticsProgress,
} from '../model/progress';
import {
  PHONETICS_CARDS,
  PHONETICS_STAGES,
  findNextUnmastered,
  unlockedWordCount,
} from '../model/stages';
import RuleText from './RuleText';

const PhoneticsRoadmap: FC = () => {
  const { t } = useTranslation(phoneticsText);
  const language = useTranslationLanguage()('fr');
  const progress = usePhoneticsProgress();

  const totalLessons = PHONETICS_CARDS.length;
  const masteredLessons = PHONETICS_CARDS.filter((card) =>
    isLessonMastered(progress, card.slug)
  ).length;
  const wordsUnlocked = unlockedWordCount(progress);
  const nextUp = findNextUnmastered(progress);

  const nextLesson: RoadmapNextLesson | null = nextUp
    ? {
        path: `${PHONETICS_PATH}/${nextUp.lesson.slug}`,
        title: nextUp.lesson.title,
        titleLang: 'fr',
        badge: nextUp.lesson.symbol,
        badgeLang: 'fr',
        stageCefrLabel: `${t('stageLabel', { number: nextUp.stage.number })} · ${nextUp.stage.cefr}`,
        summary: <RuleText rule={nextUp.lesson.summary} language={language} />,
        ctaLabel:
          passedExerciseCount(progress, nextUp.lesson.slug) > 0
            ? t('continueLesson')
            : t('startLesson'),
      }
    : null;

  const stops: RoadmapStopItem[] = [];
  let step = 0;

  for (const stage of PHONETICS_STAGES) {
    stage.lessons.forEach((lesson, lessonIndex) => {
      step += 1;
      const mastered = isLessonMastered(progress, lesson.slug);
      const passed = passedExerciseCount(progress, lesson.slug);
      const isNext = nextUp?.lesson.slug === lesson.slug;

      stops.push({
        id: lesson.slug,
        step,
        path: `${PHONETICS_PATH}/${lesson.slug}`,
        title: lesson.title,
        titleLang: 'fr',
        badge: lesson.symbol,
        badgeLang: 'fr',
        countText: lesson.isAlphabet
          ? t('letterCount')
          : t('wordCount', { count: lesson.wordCount }),
        stageNumber: stage.number,
        stageLabel: t('stageLabel', { number: stage.number }),
        isStageStart: lessonIndex === 0,
        mastered,
        isNext,
        ...(passed > 0
          ? { progressBadge: t('statusInProgress', { done: passed, needed: MASTERY_EXERCISES }) }
          : {}),
        ...(mastered ? { masteredAriaLabel: `${lesson.title} — ${t('statusMastered')}` } : {}),
      });
    });
  }

  const stages: RoadmapStageSummary[] = PHONETICS_STAGES.map((stage) => {
    const done = stage.lessons.filter((lesson) => isLessonMastered(progress, lesson.slug)).length;

    return {
      id: stage.id,
      stageLabel: t('stageLabel', { number: stage.number }),
      cefr: stage.cefr,
      title: stage.title[language],
      titleLang: language,
      progressText: t('stageProgress', { done, total: stage.lessons.length }),
      goal: stage.goal[language],
      goalLang: language,
      focusText: stage.grammarFocus[language],
      focusLang: language,
      relatedLinks: stage.crossLinks.map((link) => ({
        path: link.path,
        label: link.frenchLabel ?? (link.labelKey ? t(link.labelKey) : link.path),
        ...(link.frenchLabel ? { lang: 'fr' } : {}),
      })),
    };
  });

  return (
    <SerpentineRoadmap
      heroHeadingId="phonetics-roadmap-heading"
      stagesHeadingId="phonetics-stages-heading"
      eyebrow={t('roadmapEyebrow')}
      nextStepLabel={t('nextStepLabel')}
      completeTitle={t('roadmapCompleteTitle')}
      completeHint={t('roadmapCompleteHint')}
      nextLesson={nextLesson}
      masteredLabel={t('lessonsMastered')}
      masteredCount={masteredLessons}
      totalCount={totalLessons}
      secondaryMetricLabel={t('wordsYouCanRead')}
      secondaryMetricValue={wordsUnlocked}
      secondaryMetricHint={t('wordsMetricHint')}
      nextBadgeLabel={t('statusNext')}
      finishLabel={t('roadmapFinish')}
      finishRangeLabel="A0 → A1"
      stops={stops}
      stagesHeading={t('stagesOverviewHeading')}
      focusLabel={t('grammarFocusLabel')}
      relatedLinksLabel={t('relatedLinksLabel')}
      stages={stages}
    />
  );
};

export default PhoneticsRoadmap;
