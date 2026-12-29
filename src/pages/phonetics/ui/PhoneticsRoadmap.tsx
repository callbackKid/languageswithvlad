import { ArrowRight, ArrowUpRight, BookOpen, CheckCircle2 } from 'lucide-react';
import type { FC } from 'react';

import { PHONETICS_PATH, useTranslationLanguage } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { followLink, hrefFor } from '@/shared/lib/router';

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
import styles from './PhoneticsRoadmap.module.css';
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
  const overallPercent = totalLessons > 0 ? Math.round((masteredLessons / totalLessons) * 100) : 0;

  return (
    <>
      <section className={styles.hero} aria-labelledby="phonetics-roadmap-heading">
        <div className={styles['hero-main']}>
          {nextUp ? (
            <>
              <div className={styles['hero-eyebrow']}>
                <span>{t('roadmapEyebrow')}</span>
                <span className={styles['stage-pill']}>{t('nextStepLabel')}</span>
                <span className={styles['cefr-pill']}>
                  {t('stageLabel', { number: nextUp.stage.number })} · {nextUp.stage.cefr}
                </span>
              </div>
              <div className={styles['hero-title-row']}>
                <h2 id="phonetics-roadmap-heading" className={styles['hero-title']} lang="fr">
                  {nextUp.lesson.title}
                </h2>
                <span className={styles.symbol} lang="fr">
                  {nextUp.lesson.symbol}
                </span>
              </div>
              <p className={styles['hero-summary']}>
                <RuleText rule={nextUp.lesson.summary} language={language} />
              </p>
              <div className={styles['hero-actions']}>
                <a
                  className={`btn primary ${styles['hero-cta']}`}
                  href={hrefFor(`${PHONETICS_PATH}/${nextUp.lesson.slug}`)}
                  onClick={(event) => followLink(event, `${PHONETICS_PATH}/${nextUp.lesson.slug}`)}
                >
                  {passedExerciseCount(progress, nextUp.lesson.slug) > 0
                    ? t('continueLesson')
                    : t('startLesson')}
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </>
          ) : (
            <>
              <div className={styles['hero-eyebrow']}>
                <CheckCircle2 size={15} aria-hidden="true" />
                <span>{t('roadmapEyebrow')}</span>
              </div>
              <h2 id="phonetics-roadmap-heading" className={styles['hero-title']}>
                {t('roadmapCompleteTitle')}
              </h2>
              <p className={styles['hero-summary']}>{t('roadmapCompleteHint')}</p>
            </>
          )}
        </div>

        <div className={styles.metrics}>
          <div className={styles.metric}>
            <span className={styles['metric-label']}>{t('lessonsMastered')}</span>
            <strong className={styles['metric-value']}>
              {masteredLessons} / {totalLessons}
            </strong>
            <div
              className={styles.meter}
              role="progressbar"
              aria-label={t('lessonsMastered')}
              aria-valuemin={0}
              aria-valuemax={totalLessons}
              aria-valuenow={masteredLessons}
            >
              <div className={styles['meter-fill']} style={{ width: `${overallPercent}%` }} />
            </div>
          </div>

          <div className={styles.metric}>
            <span className={styles['metric-label']}>{t('wordsYouCanRead')}</span>
            <strong className={styles['metric-value']}>{wordsUnlocked}</strong>
            <span className={styles['metric-hint']}>{t('wordsMetricHint')}</span>
          </div>
        </div>
      </section>

      <div className={styles.stages}>
        {PHONETICS_STAGES.map((stage) => {
          const done = stage.lessons.filter((lesson) =>
            isLessonMastered(progress, lesson.slug)
          ).length;
          const stagePercent =
            stage.lessons.length > 0 ? Math.round((done / stage.lessons.length) * 100) : 0;

          return (
            <section
              key={stage.id}
              className={styles.stage}
              aria-labelledby={`phonetics-${stage.id}`}
            >
              <div className={styles['stage-head']}>
                <div className={styles['stage-title-group']}>
                  <span className={styles['stage-pill']}>
                    {t('stageLabel', { number: stage.number })}
                  </span>
                  <span className={styles['cefr-pill']}>{stage.cefr}</span>
                  <h3 id={`phonetics-${stage.id}`} className={styles['stage-title']}>
                    <span lang={language}>{stage.title[language]}</span>
                  </h3>
                </div>
                <div className={styles['stage-progress']}>
                  <span>{t('stageProgress', { done, total: stage.lessons.length })}</span>
                  <div
                    className={styles['stage-meter']}
                    role="progressbar"
                    aria-label={stage.title[language]}
                    aria-valuemin={0}
                    aria-valuemax={stage.lessons.length}
                    aria-valuenow={done}
                  >
                    <div className={styles['meter-fill']} style={{ width: `${stagePercent}%` }} />
                  </div>
                </div>
              </div>

              <div className={styles['stage-meta']}>
                <p className={styles['stage-goal']} lang={language}>
                  {stage.goal[language]}
                </p>
                <div className={styles['grammar-focus']}>
                  <BookOpen size={14} aria-hidden="true" />
                  <strong>{t('grammarFocusLabel')}</strong>
                  <span aria-hidden="true">·</span>
                  <span lang={language}>{stage.grammarFocus[language]}</span>
                </div>
              </div>

              <div className={styles.cards}>
                {stage.lessons.map((lesson) => {
                  const lessonPath = `${PHONETICS_PATH}/${lesson.slug}`;
                  const mastered = isLessonMastered(progress, lesson.slug);
                  const passed = passedExerciseCount(progress, lesson.slug);
                  const isNext = nextUp?.lesson.slug === lesson.slug;

                  let stateClass = '';

                  if (mastered) {
                    stateClass = ` ${styles['card-mastered']}`;
                  } else if (isNext) {
                    stateClass = ` ${styles['card-next']}`;
                  }

                  return (
                    <a
                      key={lesson.slug}
                      className={`${styles.card}${stateClass}`}
                      href={hrefFor(lessonPath)}
                      onClick={(event) => followLink(event, lessonPath)}
                    >
                      <div className={styles['card-head']}>
                        <span className={styles.eyebrow} lang="fr">
                          {lesson.eyebrow}
                        </span>
                        <div className={styles['card-badges']}>
                          {mastered && (
                            <span className={styles['badge-mastered']}>
                              <CheckCircle2 size={12} aria-hidden="true" /> {t('statusMastered')}
                            </span>
                          )}
                          {!mastered && isNext && (
                            <span className={styles['badge-next']}>{t('statusNext')}</span>
                          )}
                          {!mastered && !isNext && passed > 0 && (
                            <span className={styles['badge-progress']}>
                              {t('statusInProgress', { done: passed, needed: MASTERY_EXERCISES })}
                            </span>
                          )}
                          <span className={styles.symbol} lang="fr">
                            {lesson.symbol}
                          </span>
                        </div>
                      </div>
                      <strong className={styles['card-title']} lang="fr">
                        {lesson.title}
                      </strong>
                      <span className={styles['card-summary']}>
                        <RuleText rule={lesson.summary} language={language} />
                      </span>
                      <span className={styles['card-foot']}>
                        {lesson.isAlphabet
                          ? t('letterCount')
                          : t('wordCount', { count: lesson.wordCount })}
                      </span>
                    </a>
                  );
                })}
              </div>

              {stage.crossLinks.length > 0 && (
                <div className={styles.related}>
                  <span className={styles['related-label']}>{t('relatedLinksLabel')}</span>
                  {stage.crossLinks.map((link) => (
                    <a
                      key={link.path}
                      className={styles['related-link']}
                      href={hrefFor(link.path)}
                      lang={link.frenchLabel ? 'fr' : undefined}
                      onClick={(event) => followLink(event, link.path)}
                    >
                      {link.frenchLabel ?? (link.labelKey ? t(link.labelKey) : link.path)}
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
};

export default PhoneticsRoadmap;
