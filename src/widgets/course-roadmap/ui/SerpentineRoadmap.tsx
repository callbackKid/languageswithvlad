import { Check, ChevronLeft, ChevronRight, Flag } from 'lucide-react';
import { type CSSProperties, type FC, useSyncExternalStore } from 'react';

import { followLink, hrefFor } from '@/shared/lib/router';

import RoadmapHero, { type RoadmapNextLesson } from './RoadmapHero';
import RoadmapStageOverview, { type RoadmapStageSummary } from './RoadmapStageOverview';
import styles from './SerpentineRoadmap.module.css';

export type { RoadmapNextLesson };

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

export type RoadmapStopItem = {
  id: string;
  step: number;
  path: string;
  title: string;
  titleLang?: string;
  badge: string;
  badgeLang?: string;
  badgeTone?: 'accent' | 'vocab';
  countText: string;
  stageNumber: number;
  stageLabel: string;
  isStageStart: boolean;
  mastered: boolean;
  isNext: boolean;
  progressBadge?: string;
  masteredAriaLabel?: string;
};

type SerpentineRoadmapProps = {
  heroHeadingId: string;
  stagesHeadingId: string;
  eyebrow: string;
  nextStepLabel: string;
  completeTitle: string;
  completeHint: string;
  nextLesson: RoadmapNextLesson | null;
  masteredLabel: string;
  masteredCount: number;
  totalCount: number;
  secondaryMetricLabel: string;
  secondaryMetricValue: number;
  secondaryMetricHint: string;
  nextBadgeLabel: string;
  finishLabel: string;
  finishRangeLabel: string;
  stops: readonly RoadmapStopItem[];
  stagesHeading: string;
  focusLabel: string;
  relatedLinksLabel?: string;
  stages: readonly RoadmapStageSummary[];
};

type RoadEntry = { kind: 'lesson'; item: RoadmapStopItem } | { kind: 'finish' };

const RING_CLASSES = [
  styles['stop-ring-0'],
  styles['stop-ring-1'],
  styles['stop-ring-2'],
  styles['stop-ring-3'],
  styles['stop-ring-4'],
  styles['stop-ring-5'],
] as const;

const chunkRows = (entries: readonly RoadEntry[], columns: number): RoadEntry[][] => {
  const rows: RoadEntry[][] = [];

  for (let start = 0; start < entries.length; start += columns) {
    rows.push(entries.slice(start, start + columns));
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

const badgeClassName = (tone?: 'accent' | 'vocab') =>
  tone === 'vocab' ? `${styles.symbol} ${styles['symbol-vocab']}` : styles.symbol;

const SerpentineRoadmap: FC<SerpentineRoadmapProps> = ({
  heroHeadingId,
  stagesHeadingId,
  eyebrow,
  nextStepLabel,
  completeTitle,
  completeHint,
  nextLesson,
  masteredLabel,
  masteredCount,
  totalCount,
  secondaryMetricLabel,
  secondaryMetricValue,
  secondaryMetricHint,
  nextBadgeLabel,
  finishLabel,
  finishRangeLabel,
  stops,
  stagesHeading,
  focusLabel,
  relatedLinksLabel,
  stages,
}) => {
  const isNarrow = useIsNarrow();

  const columns = isNarrow ? PHONE_COLUMNS : DESKTOP_COLUMNS;
  const entries: RoadEntry[] = [
    ...stops.map((item): RoadEntry => ({ kind: 'lesson', item })),
    { kind: 'finish' },
  ];
  const rows = chunkRows(entries, columns);
  const allMastered = nextLesson === null;

  return (
    <>
      <RoadmapHero
        headingId={heroHeadingId}
        eyebrow={eyebrow}
        nextStepLabel={nextStepLabel}
        completeTitle={completeTitle}
        completeHint={completeHint}
        nextLesson={nextLesson}
        masteredLabel={masteredLabel}
        masteredCount={masteredCount}
        totalCount={totalCount}
        secondaryMetricLabel={secondaryMetricLabel}
        secondaryMetricValue={secondaryMetricValue}
        secondaryMetricHint={secondaryMetricHint}
      />

      <nav className={styles.road} aria-label={eyebrow}>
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

              {row.map((entry, indexInRow) => {
                const showArrow = indexInRow < row.length - 1;

                if (entry.kind === 'finish') {
                  return (
                    <div key="finish" className={styles.stop}>
                      <div className={styles['stop-top']} />
                      <div
                        className={`${styles.circle} ${allMastered ? styles['circle-finish-done'] : styles['circle-finish']}`}
                      >
                        <Flag size={22} aria-hidden="true" />
                      </div>
                      <div className={styles['stop-body']}>
                        <strong className={styles['stop-title']}>{finishLabel}</strong>
                        <span className={styles['stop-meta']}>{finishRangeLabel}</span>
                      </div>
                    </div>
                  );
                }

                const { item } = entry;
                const ringClass = RING_CLASSES[item.stageNumber] ?? styles['stop-ring-0'];
                let circleState = '';

                if (item.mastered) {
                  circleState = ` ${styles['circle-mastered']}`;
                } else if (item.isNext) {
                  circleState = ` ${styles['circle-next']}`;
                }

                return (
                  <a
                    key={item.id}
                    className={`${styles.stop} ${ringClass ?? ''}`}
                    href={hrefFor(item.path)}
                    aria-label={item.masteredAriaLabel}
                    onClick={(event) => followLink(event, item.path)}
                  >
                    {showArrow && (
                      <span className={styles['stop-arrow']} aria-hidden="true">
                        {isReverse ? <ChevronLeft size={12} /> : <ChevronRight size={12} />}
                      </span>
                    )}
                    <div className={styles['stop-top']}>
                      {item.isNext && (
                        <span className={styles['badge-next']}>{nextBadgeLabel}</span>
                      )}
                      {!item.isNext && !item.mastered && item.progressBadge && (
                        <span className={styles['badge-progress']}>{item.progressBadge}</span>
                      )}
                      {!item.isNext && item.isStageStart && (
                        <span className={styles['stage-pill']}>{item.stageLabel}</span>
                      )}
                    </div>
                    <div className={`${styles.circle}${circleState}`}>
                      <span>{item.step}</span>
                      {item.mastered && (
                        <span className={styles['check-dot']} aria-hidden="true">
                          <Check size={12} strokeWidth={3} />
                        </span>
                      )}
                    </div>
                    <div className={styles['stop-body']}>
                      <strong className={styles['stop-title']} lang={item.titleLang}>
                        {item.title}
                      </strong>
                      <span className={styles['stop-meta']}>
                        <span className={badgeClassName(item.badgeTone)} lang={item.badgeLang}>
                          {item.badge}
                        </span>
                        <span>{item.countText}</span>
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          );
        })}
      </nav>

      <RoadmapStageOverview
        headingId={stagesHeadingId}
        heading={stagesHeading}
        focusLabel={focusLabel}
        {...(relatedLinksLabel ? { relatedLinksLabel } : {})}
        stages={stages}
      />
    </>
  );
};

export default SerpentineRoadmap;
