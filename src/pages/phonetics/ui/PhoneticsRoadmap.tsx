import { ArrowRight, Check, CheckCircle2, ChevronLeft, ChevronRight, Flag } from 'lucide-react';
import { type CSSProperties, type FC, useSyncExternalStore } from 'react';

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
  type PhoneticsLessonCard,
  type PhoneticsStage,
  PHONETICS_CARDS,
  PHONETICS_STAGES,
  findNextUnmastered,
  unlockedWordCount,
} from '../model/stages';
import styles from './PhoneticsRoadmap.module.css';
import RuleText from './RuleText';
import StageOverview from './StageOverview';

const PHONE_MEDIA = '(max-width: 760px)';
const DESKTOP_COLUMNS = 4;
const PHONE_COLUMNS = 2;

const subscribeNarrow = (listener: () => void) => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return () => {};
  }

  const query = window.matchMedia(PHONE_MEDIA);
  query.addEventListener('change', listener);

  return () => query.removeEventListener('change', listener);
};

const getIsNarrow = (): boolean =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia(PHONE_MEDIA).matches
    : false;

const useIsNarrow = (): boolean => useSyncExternalStore(subscribeNarrow, getIsNarrow, () => false);

type RoadStop =
  | {
      kind: 'lesson';
      step: number;
      lesson: PhoneticsLessonCard;
      stage: PhoneticsStage;
      isStageStart: boolean;
    }
  | { kind: 'finish' };

const RING_CLASSES = [
  styles['stop-ring-0'],
  styles['stop-ring-1'],
  styles['stop-ring-2'],
  styles['stop-ring-3'],
  styles['stop-ring-4'],
  styles['stop-ring-5'],
  styles['stop-ring-6'],
] as const;

const buildRoadStops = (): RoadStop[] => {
  const stops: RoadStop[] = [];
  let step = 0;

  for (const stage of PHONETICS_STAGES) {
    stage.lessons.forEach((lesson, lessonIndex) => {
      step += 1;
      stops.push({
        kind: 'lesson',
        step,
        lesson,
        stage,
        isStageStart: lessonIndex === 0,
      });
    });
  }

  stops.push({ kind: 'finish' });

  return stops;
};

const ALL_STOPS = buildRoadStops();

const chunkRows = (stops: readonly RoadStop[], columns: number): RoadStop[][] => {
  const rows: RoadStop[][] = [];

  for (let start = 0; start < stops.length; start += columns) {
    rows.push(stops.slice(start, start + columns));
  }

  return rows;
};

const trackStyle = (
  rowIndex: number,
  rowCount: number,
  itemCount: number,
  columns: number
): CSSProperties => {
  const isFirst = rowIndex === 0;
  const isLast = rowIndex === rowCount - 1;
  const isReverse = rowIndex % 2 === 1;
  const edge = 'var(--turn-w)';
  const firstCenter = `calc(var(--turn-w) + (100% - 2 * var(--turn-w)) / ${columns * 2})`;
  const stopCenter = `calc(var(--turn-w) + (100% - 2 * var(--turn-w)) * ${columns - itemCount + 0.5} / ${columns})`;

  if (isFirst && isLast) {
    return { left: firstCenter, right: stopCenter };
  }

  if (isFirst) {
    return { left: firstCenter, right: edge };
  }

  if (isLast) {
    return isReverse ? { left: stopCenter, right: edge } : { left: edge, right: stopCenter };
  }

  return { left: edge, right: edge };
};

const PhoneticsRoadmap: FC = () => {
  const { t } = useTranslation(phoneticsText);
  const language = useTranslationLanguage()('fr');
  const progress = usePhoneticsProgress();
  const isNarrow = useIsNarrow();

  const columns = isNarrow ? PHONE_COLUMNS : DESKTOP_COLUMNS;
  const rows = chunkRows(ALL_STOPS, columns);
  const totalLessons = PHONETICS_CARDS.length;
  const masteredLessons = PHONETICS_CARDS.filter((card) =>
    isLessonMastered(progress, card.slug)
  ).length;
  const wordsUnlocked = unlockedWordCount(progress);
  const nextUp = findNextUnmastered(progress);
  const allMastered = nextUp === null;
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

      <nav className={styles.road} aria-label={t('roadmapEyebrow')}>
        {rows.map((row, rowIndex) => {
          const isReverse = rowIndex % 2 === 1;
          const isLast = rowIndex === rows.length - 1;
          const rowClass = [
            styles.row,
            isReverse ? styles['row-reverse'] : '',
            isLast ? styles['row-last'] : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <div key={rowIndex} className={rowClass}>
              <div
                className={styles.track}
                style={trackStyle(rowIndex, rows.length, row.length, columns)}
                aria-hidden="true"
              />
              {!isLast && (
                <>
                  <div
                    className={isReverse ? styles['turn-left'] : styles['turn-right']}
                    aria-hidden="true"
                  />
                  <div
                    className={isReverse ? styles['turn-dash-left'] : styles['turn-dash-right']}
                    aria-hidden="true"
                  />
                </>
              )}

              {row.map((stop, indexInRow) => {
                const showArrow = indexInRow < row.length - 1;

                if (stop.kind === 'finish') {
                  return (
                    <div key="finish" className={styles.stop}>
                      <div className={styles['stop-top']} />
                      <div
                        className={`${styles.circle} ${allMastered ? styles['circle-finish-done'] : styles['circle-finish']}`}
                      >
                        <Flag size={22} aria-hidden="true" />
                      </div>
                      <div className={styles['stop-body']}>
                        <strong className={styles['stop-title']}>{t('roadmapFinish')}</strong>
                        <span className={styles['stop-meta']}>A0 → A1–A2</span>
                      </div>
                    </div>
                  );
                }

                const { lesson, stage, step, isStageStart } = stop;
                const lessonPath = `${PHONETICS_PATH}/${lesson.slug}`;
                const mastered = isLessonMastered(progress, lesson.slug);
                const passed = passedExerciseCount(progress, lesson.slug);
                const isNext = nextUp?.lesson.slug === lesson.slug;
                const ringClass = RING_CLASSES[stage.number] ?? styles['stop-ring-0'];

                let circleState = '';

                if (mastered) {
                  circleState = ` ${styles['circle-mastered']}`;
                } else if (isNext) {
                  circleState = ` ${styles['circle-next']}`;
                }

                return (
                  <a
                    key={lesson.slug}
                    className={`${styles.stop} ${ringClass ?? ''}`}
                    href={hrefFor(lessonPath)}
                    aria-label={mastered ? `${lesson.title} — ${t('statusMastered')}` : undefined}
                    onClick={(event) => followLink(event, lessonPath)}
                  >
                    {showArrow && (
                      <span className={styles['stop-arrow']} aria-hidden="true">
                        {isReverse ? <ChevronLeft size={12} /> : <ChevronRight size={12} />}
                      </span>
                    )}
                    <div className={styles['stop-top']}>
                      {isNext && <span className={styles['badge-next']}>{t('statusNext')}</span>}
                      {!isNext && !mastered && passed > 0 && (
                        <span className={styles['badge-progress']}>
                          {t('statusInProgress', { done: passed, needed: MASTERY_EXERCISES })}
                        </span>
                      )}
                      {!isNext && isStageStart && (
                        <span className={styles['stage-pill']}>
                          {t('stageLabel', { number: stage.number })}
                        </span>
                      )}
                    </div>
                    <div className={`${styles.circle}${circleState}`}>
                      <span>{step}</span>
                      {mastered && (
                        <span className={styles['check-dot']} aria-hidden="true">
                          <Check size={12} strokeWidth={3} />
                        </span>
                      )}
                    </div>
                    <div className={styles['stop-body']}>
                      <strong className={styles['stop-title']} lang="fr">
                        {lesson.title}
                      </strong>
                      <span className={styles['stop-meta']}>
                        <span className={styles.symbol} lang="fr">
                          {lesson.symbol}
                        </span>
                        <span>
                          {lesson.isAlphabet
                            ? t('letterCount')
                            : t('wordCount', { count: lesson.wordCount })}
                        </span>
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          );
        })}
      </nav>

      <StageOverview progress={progress} />
    </>
  );
};

export default PhoneticsRoadmap;
