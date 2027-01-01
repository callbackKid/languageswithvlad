import { ArrowLeft } from 'lucide-react';
import { type FC, lazy, Suspense, useEffect, useState } from 'react';

import {
  B1_PREPARATION_PATH,
  ENGLISH_PATH,
  EVERYDAY_FRENCH_PATH,
  FLEA_MARKET_PATH,
  isStudied,
  useSettings,
} from '@/shared/config';
import { UI_LANGUAGES, app, common, useTranslation } from '@/shared/i18n';
import { followLink, hrefFor, usePath } from '@/shared/lib/router';
import { Button, Note, Spinner } from '@/shared/ui/controls';
import PageHead from '@/shared/ui/PageHead';

import { b1PreparationText } from '../i18n/b1Preparation';
import { everydayFrenchText } from '../i18n/everydayFrench';
import { findEverydayCard, getCachedEverydayLesson, loadEverydayLesson } from '../model/lessons';
import type { EverydayLesson } from '../model/types';
import EnglishRoadmap from './EnglishRoadmap';
import styles from './EverydayFrench.module.css';
import EverydayLessonView from './EverydayLessonView';
import FrenchLibrary from './FrenchLibrary';

const B1Preparation = lazy(() => import('./B1Preparation'));

const VOCABULARY_LANGUAGES = [
  { path: EVERYDAY_FRENCH_PATH, language: 'fr' },
  { path: ENGLISH_PATH, language: 'en' },
] as const;

const EverydayFrench: FC = () => {
  const { t } = useTranslation(app);
  const commonText = useTranslation(common);
  const settings = useSettings();
  const path = usePath();

  const title = t('section.everyday-french');

  const vocabulary = useTranslation(everydayFrenchText);
  const b1Text = useTranslation(b1PreparationText);

  const french = isStudied('fr', settings);
  const english = isStudied('en', settings);
  const requested = findEverydayCard(path);
  const activeCard =
    requested && isStudied(requested.language ?? 'fr', settings) ? requested : undefined;
  const showEnglish = english && (!french || path.startsWith(ENGLISH_PATH));
  const isPreparation = french && path.replace(/\/$/u, '') === B1_PREPARATION_PATH;
  const frenchIndex =
    activeCard?.path === FLEA_MARKET_PATH ? B1_PREPARATION_PATH : EVERYDAY_FRENCH_PATH;
  const indexPath = showEnglish ? ENGLISH_PATH : frenchIndex;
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

  if (!french && !english) {
    return (
      <>
        <PageHead title={title} guide="everyday-french" />
        <p role="status">{vocabulary.t('unavailable')}</p>
      </>
    );
  }

  return (
    <div className={styles.page}>
      <PageHead title={title} guide="everyday-french" />

      {!activeCard ? (
        <>
          {english && french && (
            <nav className={styles.languages} aria-label={vocabulary.t('languageNav')}>
              {VOCABULARY_LANGUAGES.map(({ path: target, language }) => (
                <a
                  key={target}
                  href={hrefFor(target)}
                  onClick={(event) => followLink(event, target)}
                  lang={language}
                  aria-current={target === indexPath ? 'page' : undefined}
                >
                  {UI_LANGUAGES.find((item) => item.id === language)?.name}
                </a>
              ))}
            </nav>
          )}
          {!showEnglish && french && (
            <nav className={styles.languages} aria-label={b1Text.t('daily')}>
              <a
                href={hrefFor(EVERYDAY_FRENCH_PATH)}
                onClick={(event) => followLink(event, EVERYDAY_FRENCH_PATH)}
                aria-current={!isPreparation ? 'page' : undefined}
              >
                {b1Text.t('daily')}
              </a>
              <a
                lang="fr"
                href={hrefFor(B1_PREPARATION_PATH)}
                onClick={(event) => followLink(event, B1_PREPARATION_PATH)}
                aria-current={isPreparation ? 'page' : undefined}
              >
                Préparation B1
              </a>
            </nav>
          )}
          {showEnglish && <EnglishRoadmap />}
          {!showEnglish && !isPreparation && <FrenchLibrary />}
          {isPreparation && (
            <Suspense
              fallback={
                <p className="hint" role="status">
                  <Spinner />
                </p>
              }
            >
              <B1Preparation />
            </Suspense>
          )}
        </>
      ) : (
        <>
          <a
            className={styles.back}
            href={hrefFor(indexPath)}
            onClick={(event) => followLink(event, indexPath)}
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
