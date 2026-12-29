import { ArrowLeft } from 'lucide-react';
import { type FC, useEffect, useState } from 'react';

import { PHONETICS_PATH, isStudied, useSettings } from '@/shared/config';
import { app, common, useTranslation } from '@/shared/i18n';
import { followLink, hrefFor, usePath } from '@/shared/lib/router';
import { Button, Note, Spinner } from '@/shared/ui/controls';
import PageHead from '@/shared/ui/PageHead';

import { phoneticsText } from '../i18n/phonetics';
import { getCachedPhoneticsLesson, loadPhoneticsLesson } from '../model/loader';
import { findPhoneticsCard } from '../model/stages';
import type { PhoneticsLesson } from '../model/types';
import styles from './Phonetics.module.css';
import PhoneticsDetail from './PhoneticsDetail';
import PhoneticsRoadmap from './PhoneticsRoadmap';
import ReadTogether from './ReadTogether';

const PhoneticsPage: FC = () => {
  const { t } = useTranslation(app);
  const { t: pageText } = useTranslation(phoneticsText);
  const commonText = useTranslation(common);
  const settings = useSettings();
  const path = usePath();

  const title = t('section.phonetics');
  const segments = path.split('/').filter(Boolean);
  const slug = segments[0] === PHONETICS_PATH.slice(1) ? segments[1] : undefined;
  const activeCard = slug ? findPhoneticsCard(slug) : undefined;
  const cachedLesson = activeCard ? getCachedPhoneticsLesson(activeCard.slug) : undefined;

  const [loaded, setLoaded] = useState<{ slug: string; lesson: PhoneticsLesson } | null>(null);
  const [failedKey, setFailedKey] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  const requestKey = activeCard ? `${activeCard.slug}:${attempt}` : null;
  const hasError = requestKey !== null && failedKey === requestKey;
  const activeLesson =
    cachedLesson ?? (activeCard && loaded?.slug === activeCard.slug ? loaded.lesson : undefined);

  useEffect(() => {
    if (!activeCard || cachedLesson || !requestKey) {
      return;
    }

    let alive = true;
    void loadPhoneticsLesson(activeCard.slug)
      .then((lesson) => {
        if (!alive) {
          return;
        }

        if (lesson) {
          setLoaded({ slug: activeCard.slug, lesson });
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
        <PageHead title={title} guide="phonetics-section" />
        <p role="status">{t('everydayFrenchUnavailable')}</p>
      </>
    );
  }

  return (
    <div className={styles.page}>
      <PageHead title={title} guide="phonetics-section">
        {!activeCard ? pageText('intro') : undefined}
      </PageHead>

      {!activeCard ? (
        <>
          <PhoneticsRoadmap />
          <ReadTogether />
        </>
      ) : (
        <>
          <a
            className={styles.back}
            href={hrefFor(PHONETICS_PATH)}
            onClick={(event) => followLink(event, PHONETICS_PATH)}
          >
            <ArrowLeft size={15} aria-hidden="true" /> {title}
          </a>
          {activeLesson && <PhoneticsDetail key={activeLesson.slug} lesson={activeLesson} />}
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

export default PhoneticsPage;
