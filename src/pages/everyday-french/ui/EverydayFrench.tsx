import { ArrowLeft } from 'lucide-react';
import { type FC, useEffect, useState } from 'react';

import { EVERYDAY_FRENCH_PATH, isStudied, useSettings } from '@/shared/config';
import { app, common, useTranslation } from '@/shared/i18n';
import { followLink, hrefFor, usePath } from '@/shared/lib/router';
import { Button, Note, Spinner } from '@/shared/ui/controls';
import PageHead from '@/shared/ui/PageHead';

import {
  EVERYDAY_LESSON_CARDS,
  findEverydayCard,
  getCachedEverydayLesson,
  loadEverydayLesson,
} from '../model/lessons';
import type { EverydayLesson } from '../model/types';
import styles from './EverydayFrench.module.css';
import EverydayLessonView from './EverydayLessonView';

const EverydayFrench: FC = () => {
  const { t } = useTranslation(app);
  const commonText = useTranslation(common);
  const settings = useSettings();
  const path = usePath();

  const title = t('section.everyday-french');
  const activeCard = findEverydayCard(path);
  const cachedLesson = activeCard ? getCachedEverydayLesson(activeCard.path) : undefined;

  const [loaded, setLoaded] = useState<{ path: string; lesson: EverydayLesson } | null>(null);
  const [failedKey, setFailedKey] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  const requestKey = activeCard ? `${activeCard.path}:${attempt}` : null;
  const hasError = requestKey !== null && failedKey === requestKey;
  const activeLesson =
    cachedLesson ?? (activeCard && loaded?.path === activeCard.path ? loaded.lesson : undefined);

  useEffect(() => {
    if (!activeCard || cachedLesson || !requestKey) {
      return;
    }

    let alive = true;
    void loadEverydayLesson(activeCard.path)
      .then((lesson) => {
        if (!alive) {
          return;
        }

        if (lesson) {
          setLoaded({ path: activeCard.path, lesson });
        } else {
          setFailedKey(requestKey);
        }
      })
      .catch(() => {
        if (alive) {
          setFailedKey(requestKey);
        }
      });

    return () => {
      alive = false;
    };
  }, [activeCard, cachedLesson, requestKey]);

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

      {!activeCard ? (
        <div className={styles.lessons}>
          {EVERYDAY_LESSON_CARDS.map((card) => (
            <a
              key={card.id}
              className={styles.lesson}
              lang="fr"
              href={hrefFor(card.path)}
              onClick={(event) => followLink(event, card.path)}
            >
              <span className={styles.eyebrow}>{card.eyebrow}</span>
              <strong>{card.title}</strong>
              <span className={styles['lesson-summary']}>{card.cardSummary}</span>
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
          {activeLesson && <EverydayLessonView key={activeLesson.id} lesson={activeLesson} />}
          {!activeLesson && hasError && (
            <Note tone="err" role="alert">
              <p>{commonText.t('somethingWrong')}</p>
              <Button onClick={() => setAttempt((previous) => previous + 1)}>
                {commonText.t('tryAgain')}
              </Button>
            </Note>
          )}
          {!activeLesson && !hasError && (
            <p className="hint" role="status">
              <Spinner />
            </p>
          )}
        </>
      )}
    </div>
  );
};

export default EverydayFrench;
