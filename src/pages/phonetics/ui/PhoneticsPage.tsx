import { ArrowLeft } from 'lucide-react';
import type { FC } from 'react';

import { PHONETICS_PATH, isStudied, useSettings, useTranslationLanguage } from '@/shared/config';
import { app, useTranslation } from '@/shared/i18n';
import { followLink, hrefFor, usePath } from '@/shared/lib/router';
import PageHead from '@/shared/ui/PageHead';

import { phoneticsText } from '../i18n/phonetics';
import { FRENCH_PHONETICS, phoneticsBySlug } from '../model/frenchPhonetics';
import styles from './Phonetics.module.css';
import PhoneticsDetail from './PhoneticsDetail';
import ReadTogether from './ReadTogether';
import RuleText from './RuleText';

const PhoneticsPage: FC = () => {
  const { t } = useTranslation(app);
  const { t: pageText } = useTranslation(phoneticsText);
  const settings = useSettings();
  const path = usePath();
  const language = useTranslationLanguage()('fr');

  const title = t('section.phonetics');
  const segments = path.split('/').filter(Boolean);
  const slug = segments[0] === PHONETICS_PATH.slice(1) ? segments[1] : undefined;
  const activeLesson = slug ? phoneticsBySlug(slug) : undefined;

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
        {!activeLesson ? pageText('intro') : undefined}
      </PageHead>

      {!activeLesson ? (
        <>
          <div className={styles.cards}>
            {FRENCH_PHONETICS.map((lesson) => {
              const lessonPath = `${PHONETICS_PATH}/${lesson.slug}`;

              return (
                <a
                  key={lesson.slug}
                  className={styles.card}
                  lang="fr"
                  href={hrefFor(lessonPath)}
                  onClick={(event) => followLink(event, lessonPath)}
                >
                  <div className={styles['card-head']}>
                    <span className={styles.eyebrow}>{lesson.eyebrow}</span>
                    <span className={styles.symbol}>{lesson.symbol}</span>
                  </div>
                  <strong>{lesson.title}</strong>
                  <span className={styles['card-summary']}>
                    <RuleText rule={lesson.summary} language={language} />
                  </span>
                </a>
              );
            })}
          </div>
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
          <PhoneticsDetail key={activeLesson.slug} lesson={activeLesson} />
        </>
      )}
    </div>
  );
};

export default PhoneticsPage;
