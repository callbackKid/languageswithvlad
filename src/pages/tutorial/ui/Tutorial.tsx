import { HardDrive } from 'lucide-react';
import { type FC, type ReactNode, useEffect } from 'react';

import {
  type Section,
  GUIDES,
  SECTIONS,
  isStudied,
  sectionPath,
  useSettings,
  useTeacher,
} from '@/shared/config';
import { app, common, translatorFor, useTranslation } from '@/shared/i18n';
import { followLink, hrefFor } from '@/shared/lib/router';
import { Button, Note, Spinner } from '@/shared/ui/controls';
import PageHead from '@/shared/ui/PageHead';

import { type TutorialKey } from '../i18n/tutorial';
import { useTutorialMessages } from '../model/useTutorialMessages';
import styles from './Tutorial.module.css';
import TutorialMock, { MockButton } from './TutorialMock';

/* A guide for someone opening the app for the first time: a quick start, a map of the sections,
   then one card per section with what it is for, how to use it, a small picture of the screen
   and a link that opens it. The drawings reuse the app's labels for the controls. */

type KeyProps = {
  children: ReactNode;
};

const Key: FC<KeyProps> = ({ children }) => <kbd className={styles.key}>{children}</kbd>;

type OpenLinkProps = {
  section: Section;
  label?: (sectionName: string) => string;
  children?: ReactNode;
};

const OpenLink: FC<OpenLinkProps> = ({ section, label, children }) => {
  const sectionName = useTranslation(app).t(`section.${section}`);
  const settings = useSettings();

  const entry = SECTIONS.find((candidate) => candidate.id === section);

  if (!entry) {
    return null;
  }

  const targetPath = sectionPath(entry, settings);

  return (
    <a
      className="open-link"
      href={hrefFor(targetPath)}
      onClick={(event) => followLink(event, targetPath)}
    >
      {children ?? label?.(sectionName) ?? sectionName} →
    </a>
  );
};

const TAGS: Record<string, (chunk: ReactNode) => ReactNode> = {
  b: (chunk) => <b>{chunk}</b>,
  ex: (chunk) => <span className="example">{chunk}</span>,
  btn: (chunk) => <MockButton>{chunk}</MockButton>,
  pbtn: (chunk) => <MockButton primary>{chunk}</MockButton>,
  key: (chunk) => <Key>{chunk}</Key>,
  added: (chunk) => <span className="added">{chunk}</span>,
  lessons: (chunk) => <OpenLink section="lessons">{chunk}</OpenLink>,
  mine: (chunk) => <OpenLink section="mine">{chunk}</OpenLink>,
  home: (chunk) => <OpenLink section="home">{chunk}</OpenLink>,
};

const QUICK_START = [1, 2, 3, 4] as const;
const range = (count: number) => Array.from({ length: count }, (_value, index) => index + 1);

const Tutorial: FC = () => {
  const { t: sectionNames, language: uiLanguage } = useTranslation(app);
  const commonText = useTranslation(common);
  const { data: messages, failed, retry } = useTutorialMessages(uiLanguage);
  const { isTeacher } = useTeacher();
  const settings = useSettings();

  // opened from a page's "?" (/tutorial#guide-verbs): go straight to that card once loaded
  useEffect(() => {
    if (!messages) {
      return;
    }

    const part = window.location.hash.slice(1);

    if (part) {
      document.getElementById(part)?.scrollIntoView();
    }
  }, [messages]);

  if (!messages) {
    return (
      <>
        <PageHead title={sectionNames('section.tutorial')} />
        {failed ? (
          <Note tone="err" role="alert">
            <p>{commonText.t('somethingWrong')}</p>
            <Button onClick={retry}>{commonText.t('tryAgain')}</Button>
          </Note>
        ) : (
          <p className="hint" role="status">
            <Spinner /> {sectionNames('section.tutorial')}…
          </p>
        )}
      </>
    );
  }

  const { t, rich } = translatorFor(messages, uiLanguage);
  const isTutorialKey = (key: string): key is TutorialKey => Object.hasOwn(messages, key);
  const text = (key: string) => (isTutorialKey(key) ? rich(key, TAGS) : null);
  const mockLabel = (key: string) => (isTutorialKey(key) ? t(key) : '');

  const isStudyingFrench = isStudied('fr', settings);

  const visibleGuides = GUIDES.filter(
    (guide) =>
      (guide.id !== 'everyday-french' &&
        guide.id !== 'verbs-section' &&
        guide.id !== 'phonetics-section') ||
      isStudyingFrench ||
      (guide.id === 'everyday-french' && isStudied('en', settings))
  );

  return (
    <>
      <PageHead title={t('title')}>{t('intro')}</PageHead>

      <section className={styles['tutorial-block']} aria-labelledby="quick-start">
        <h2 id="quick-start">{t('quickStart')}</h2>
        <ol className={styles['quick-start']}>
          {QUICK_START.map((step) => (
            <li key={step}>
              <span className={styles['step-number']}>{step}</span>
              <b>{t(`quick${step}.title`)}</b>
              <p>{rich(`quick${step}.text`, TAGS)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles['tutorial-block']} aria-labelledby="map">
        <h2 id="map">{t('map')}</h2>
        <div className={styles['guide-map']}>
          {visibleGuides.map((guide) => (
            <a key={guide.id} className={styles['guide-card']} href={'#guide-' + guide.id}>
              <span className="icon" aria-hidden="true">
                {guide.icon}
              </span>
              <b>{t(`${guide.id}.title`)}</b>
              <span>{t(`${guide.id}.summary`)}</span>
            </a>
          ))}
        </div>
      </section>

      {visibleGuides.map((guide) => (
        <section key={guide.id} id={'guide-' + guide.id} className={styles.guide}>
          <header className={styles['guide-head']}>
            <h2>
              <span className="icon" aria-hidden="true">
                {guide.icon}
              </span>{' '}
              {t(`${guide.id}.title`)}
            </h2>
            {guide.section && (
              <OpenLink
                section={guide.section}
                label={(sectionName) => t('open', { section: sectionName })}
              />
            )}
          </header>
          <p>{rich(`${guide.id}.intro`, TAGS)}</p>
          <div className={styles['guide-body'] + (guide.mock ? ` ${styles['with-mock']}` : '')}>
            <div>
              <h3>{t('howTo')}</h3>
              <ol className={styles['guide-steps']}>
                {range(guide.steps).map((step) => (
                  <li key={step}>{text(`${guide.id}.step${step}`)}</li>
                ))}
              </ol>
              {guide.tips && (
                <>
                  <h3>{t('goodToKnow')}</h3>
                  <ul className={styles['guide-tips']}>
                    {range(guide.tips)
                      .filter((tip) => isTeacher || !guide.teacherTips?.includes(tip))
                      .map((tip) => (
                        <li key={tip}>{text(`${guide.id}.tip${tip}`)}</li>
                      ))}
                  </ul>
                </>
              )}
            </div>
            {guide.mock && (
              <figure
                className={styles.mock}
                aria-label={t('pictureOf', { label: mockLabel(`${guide.id}.mock`) })}
              >
                <div className={styles['mock-body']} aria-hidden="true">
                  <TutorialMock id={guide.id} />
                </div>
                <figcaption>{mockLabel(`${guide.id}.mock`)}</figcaption>
              </figure>
            )}
          </div>
          <a className={styles['back-to-top']} href="#map">
            {t('backToMap')}
          </a>
        </section>
      ))}

      <section className={styles.guide} id="guide-storage">
        <h2>
          <span className="icon" aria-hidden="true">
            <HardDrive size={18} aria-hidden="true" />
          </span>{' '}
          {t('storageTitle')}
        </h2>
        <p>{t('storageText')}</p>
      </section>
    </>
  );
};

export default Tutorial;
