import { ArrowLeft } from 'lucide-react';
import type { FC } from 'react';

import { VERBS_PATH, isStudied, useSettings } from '@/shared/config';
import { app, useTranslation } from '@/shared/i18n';
import { followLink, hrefFor, usePath } from '@/shared/lib/router';
import PageHead from '@/shared/ui/PageHead';

import { FRENCH_VERBS, verbBySlug } from '../model/frenchVerbs';
import VerbDetail from './VerbDetail';
import styles from './Verbs.module.css';

const VerbsPage: FC = () => {
  const { t } = useTranslation(app);
  const settings = useSettings();
  const path = usePath();

  const title = t('section.verbs');
  const segments = path.split('/').filter(Boolean);
  const slug = segments[0] === VERBS_PATH.slice(1) ? segments[1] : undefined;
  const activeVerb = slug ? verbBySlug(slug) : undefined;

  if (!isStudied('fr', settings)) {
    return (
      <>
        <PageHead title={title} guide="verbs-section" />
        <p role="status">{t('everydayFrenchUnavailable')}</p>
      </>
    );
  }

  return (
    <div className={styles.page}>
      <PageHead title={title} guide="verbs-section" />

      {!activeVerb ? (
        <div className={styles.cards}>
          {FRENCH_VERBS.map((verb) => {
            const verbPath = `${VERBS_PATH}/${verb.slug}`;

            return (
              <a
                key={verb.slug}
                className={styles.card}
                lang="fr"
                href={hrefFor(verbPath)}
                onClick={(event) => followLink(event, verbPath)}
              >
                <span className={styles.eyebrow}>{verb.eyebrow}</span>
                <strong>{verb.title}</strong>
                <span className={styles['card-summary']}>{verb.summary}</span>
              </a>
            );
          })}
        </div>
      ) : (
        <>
          <a
            className={styles.back}
            href={hrefFor(VERBS_PATH)}
            onClick={(event) => followLink(event, VERBS_PATH)}
          >
            <ArrowLeft size={15} aria-hidden="true" /> {title}
          </a>
          <VerbDetail key={activeVerb.slug} verb={activeVerb} />
        </>
      )}
    </div>
  );
};

export default VerbsPage;
