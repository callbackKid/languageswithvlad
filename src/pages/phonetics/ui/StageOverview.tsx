import { ArrowUpRight, BookOpen } from 'lucide-react';
import type { FC } from 'react';

import { useTranslationLanguage } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { followLink, hrefFor } from '@/shared/lib/router';

import { phoneticsText } from '../i18n/phonetics';
import { type PhoneticsProgress, isLessonMastered } from '../model/progress';
import { PHONETICS_STAGES } from '../model/stages';
import styles from './PhoneticsRoadmap.module.css';

type StageOverviewProps = {
  progress: PhoneticsProgress;
};

const StageOverview: FC<StageOverviewProps> = ({ progress }) => {
  const { t } = useTranslation(phoneticsText);
  const language = useTranslationLanguage()('fr');

  return (
    <section className={styles.overview} aria-labelledby="phonetics-stages-heading">
      <h3 id="phonetics-stages-heading">{t('stagesOverviewHeading')}</h3>
      <ul className={styles['overview-list']}>
        {PHONETICS_STAGES.map((stage) => {
          const done = stage.lessons.filter((lesson) =>
            isLessonMastered(progress, lesson.slug)
          ).length;

          return (
            <li key={stage.id} className={styles['overview-row']}>
              <div className={styles['overview-info']}>
                <div className={styles['overview-head']}>
                  <span className={styles['stage-pill']}>
                    {t('stageLabel', { number: stage.number })}
                  </span>
                  <span className={styles['cefr-pill']}>{stage.cefr}</span>
                  <span className={styles['overview-title']} lang={language}>
                    {stage.title[language]}
                  </span>
                  <span className={styles['overview-count']}>
                    {t('stageProgress', { done, total: stage.lessons.length })}
                  </span>
                </div>
                <p className={styles['overview-goal']} lang={language}>
                  {stage.goal[language]}
                </p>
                <div className={styles['overview-focus']}>
                  <BookOpen size={13} aria-hidden="true" />
                  <strong>{t('grammarFocusLabel')}</strong>
                  <span aria-hidden="true">·</span>
                  <span lang={language}>{stage.grammarFocus[language]}</span>
                </div>
              </div>
              {stage.crossLinks.length > 0 && (
                <div className={styles['related-links']} aria-label={t('relatedLinksLabel')}>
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
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default StageOverview;
