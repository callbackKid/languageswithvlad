import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { FC, ReactNode } from 'react';

import { followLink, hrefFor } from '@/shared/lib/router';

import styles from './SerpentineRoadmap.module.css';

export type RoadmapNextLesson = {
  path: string;
  title: string;
  titleLang?: string;
  badge: string;
  badgeLang?: string;
  badgeTone?: 'accent' | 'vocab';
  stageCefrLabel: string;
  summary: ReactNode;
  ctaLabel: string;
};

type RoadmapHeroProps = {
  headingId: string;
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
};

const badgeClassName = (tone?: 'accent' | 'vocab') =>
  tone === 'vocab' ? `${styles.symbol} ${styles['symbol-vocab']}` : styles.symbol;

const RoadmapHero: FC<RoadmapHeroProps> = ({
  headingId,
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
}) => {
  const overallPercent = totalCount > 0 ? Math.round((masteredCount / totalCount) * 100) : 0;

  return (
    <section className={styles.hero} aria-labelledby={headingId}>
      <div className={styles['hero-main']}>
        {nextLesson ? (
          <>
            <div className={styles['hero-eyebrow']}>
              <span>{eyebrow}</span>
              <span className={styles['stage-pill']}>{nextStepLabel}</span>
              <span className={styles['cefr-pill']}>{nextLesson.stageCefrLabel}</span>
            </div>
            <div className={styles['hero-title-row']}>
              <h2 id={headingId} className={styles['hero-title']} lang={nextLesson.titleLang}>
                {nextLesson.title}
              </h2>
              <span className={badgeClassName(nextLesson.badgeTone)} lang={nextLesson.badgeLang}>
                {nextLesson.badge}
              </span>
            </div>
            <p className={styles['hero-summary']}>{nextLesson.summary}</p>
            <div className={styles['hero-actions']}>
              <a
                className={`btn primary ${styles['hero-cta']}`}
                href={hrefFor(nextLesson.path)}
                onClick={(event) => followLink(event, nextLesson.path)}
              >
                {nextLesson.ctaLabel}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </>
        ) : (
          <>
            <div className={styles['hero-eyebrow']}>
              <CheckCircle2 size={15} aria-hidden="true" />
              <span>{eyebrow}</span>
            </div>
            <h2 id={headingId} className={styles['hero-title']}>
              {completeTitle}
            </h2>
            <p className={styles['hero-summary']}>{completeHint}</p>
          </>
        )}
      </div>

      <div className={styles.metrics}>
        <div className={styles.metric}>
          <span className={styles['metric-label']}>{masteredLabel}</span>
          <strong className={styles['metric-value']}>
            {masteredCount} / {totalCount}
          </strong>
          <div
            className={styles.meter}
            role="progressbar"
            aria-label={masteredLabel}
            aria-valuemin={0}
            aria-valuemax={totalCount}
            aria-valuenow={masteredCount}
          >
            <div className={styles['meter-fill']} style={{ width: `${overallPercent}%` }} />
          </div>
        </div>

        <div className={styles.metric}>
          <span className={styles['metric-label']}>{secondaryMetricLabel}</span>
          <strong className={styles['metric-value']}>{secondaryMetricValue}</strong>
          <span className={styles['metric-hint']}>{secondaryMetricHint}</span>
        </div>
      </div>
    </section>
  );
};

export default RoadmapHero;
