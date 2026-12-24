import { ArrowLeft } from 'lucide-react';
import type { FC } from 'react';

import { EVERYDAY_FRENCH_PATH, isStudied, useSettings } from '@/shared/config';
import { app, useTranslation } from '@/shared/i18n';
import { followLink, hrefFor, usePath } from '@/shared/lib/router';
import PageHead from '@/shared/ui/PageHead';

import { EVERYDAY_FRENCH_LESSONS, findEverydayLesson } from '../model/lessons';
import styles from './EverydayFrench.module.css';
import EverydayLessonView from './EverydayLessonView';

const EverydayFrench: FC = () => {
  const { t } = useTranslation(app);
  const settings = useSettings();
  const path = usePath();

  const title = t('section.everyday-french');
  const activeLesson = findEverydayLesson(path);

  if (!isStudied('fr', settings)) {
    return (
      <>
        <PageHead title={title} guide="everyday-french" />
        <p role="status">{t('everydayFrenchUnavailable')}</p>
      </>
    );
  }

  return (
    <div className={styles.page}>
      <PageHead title={title} guide="everyday-french" />

      {!activeLesson ? (
        <div className={styles.lessons}>
          {EVERYDAY_FRENCH_LESSONS.map((lesson) => (
            <a
              key={lesson.id}
              className={styles.lesson}
              lang="fr"
              href={hrefFor(lesson.path)}
              onClick={(event) => followLink(event, lesson.path)}
            >
              <span className={styles.eyebrow}>{lesson.eyebrow}</span>
              <strong>{lesson.title}</strong>
              <span className={styles['lesson-summary']}>{lesson.cardSummary}</span>
            </a>
          ))}
        </div>
      ) : (
        <>
          <a
            className={styles.back}
            href={hrefFor(EVERYDAY_FRENCH_PATH)}
            onClick={(event) => followLink(event, EVERYDAY_FRENCH_PATH)}
          >
            <ArrowLeft size={15} aria-hidden="true" /> {title}
          </a>
          <EverydayLessonView key={activeLesson.id} lesson={activeLesson} />
        </>
      )}
    </div>
  );
};

export default EverydayFrench;
