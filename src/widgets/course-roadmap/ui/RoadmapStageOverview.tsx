import { ArrowUpRight, BookOpen } from 'lucide-react';
import type { FC } from 'react';

import { followLink, hrefFor } from '@/shared/lib/router';

import styles from './SerpentineRoadmap.module.css';

type RoadmapRelatedLink = {
  path: string;
  label: string;
  lang?: string;
};

export type RoadmapStageSummary = {
  id: string;
  stageLabel: string;
  cefr: string;
  title: string;
  titleLang?: string;
  progressText: string;
  goal: string;
  goalLang?: string;
  focusText: string;
  focusLang?: string;
  relatedLinks?: readonly RoadmapRelatedLink[];
};

type RoadmapStageOverviewProps = {
  headingId: string;
  heading: string;
  focusLabel: string;
  relatedLinksLabel?: string;
  stages: readonly RoadmapStageSummary[];
};

const RoadmapStageOverview: FC<RoadmapStageOverviewProps> = ({
  headingId,
  heading,
  focusLabel,
  relatedLinksLabel,
  stages,
}) => (
  <section className={styles.overview} aria-labelledby={headingId}>
    <h3 id={headingId}>{heading}</h3>
    <ul className={styles['overview-list']}>
      {stages.map((stage) => (
        <li key={stage.id} className={styles['overview-row']}>
          <div className={styles['overview-info']}>
            <div className={styles['overview-head']}>
              <span className={styles['stage-pill']}>{stage.stageLabel}</span>
              <span className={styles['cefr-pill']}>{stage.cefr}</span>
              <span className={styles['overview-title']} lang={stage.titleLang}>
                {stage.title}
              </span>
              <span className={styles['overview-count']}>{stage.progressText}</span>
            </div>
            <p className={styles['overview-goal']} lang={stage.goalLang}>
              {stage.goal}
            </p>
            <div className={styles['overview-focus']}>
              <BookOpen size={13} aria-hidden="true" />
              <strong>{focusLabel}</strong>
              <span aria-hidden="true">·</span>
              <span lang={stage.focusLang}>{stage.focusText}</span>
            </div>
          </div>
          {stage.relatedLinks && stage.relatedLinks.length > 0 && (
            <div className={styles['related-links']} aria-label={relatedLinksLabel}>
              {stage.relatedLinks.map((link) => (
                <a
                  key={link.path}
                  className={styles['related-link']}
                  href={hrefFor(link.path)}
                  lang={link.lang}
                  onClick={(event) => followLink(event, link.path)}
                >
                  {link.label}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </li>
      ))}
    </ul>
  </section>
);

export default RoadmapStageOverview;
