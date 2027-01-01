import { CheckSquare, HardDrive, RefreshCw, Settings, Star, Volume2 } from 'lucide-react';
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
import { app, exercises, pages, paper, useTranslation } from '@/shared/i18n';
import { followLink, hrefFor } from '@/shared/lib/router';
import PageHead from '@/shared/ui/PageHead';

import { tutorial } from '../i18n/tutorial';
import styles from './Tutorial.module.css';

/* A guide for someone opening the app for the first time: a quick start, a map of the sections,
   then one card per section with what it is for, how to use it, a small picture of the screen
   and a link that opens it. The drawings reuse the app's labels for the controls. */

type TutorialKey = keyof (typeof tutorial)['en'];
const isTutorialKey = (key: string): key is TutorialKey => Object.hasOwn(tutorial.en, key);

type ButtonProps = {
  children: ReactNode;
  primary?: boolean;
};

const Button: FC<ButtonProps> = ({ children, primary }) => (
  <span className={styles['mock-btn'] + (primary ? ' primary' : '')}>{children}</span>
);

type KeyProps = {
  children: ReactNode;
};

const Key: FC<KeyProps> = ({ children }) => <kbd className={styles.key}>{children}</kbd>;

type OpenLinkProps = {
  section: Section;
  children?: ReactNode;
};

const OpenLink: FC<OpenLinkProps> = ({ section, children }) => {
  const { t } = useTranslation(tutorial);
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
      {children ?? t('open', { section: sectionName })} →
    </a>
  );
};

const TAGS: Record<string, (chunk: ReactNode) => ReactNode> = {
  b: (chunk) => <b>{chunk}</b>,
  ex: (chunk) => <span className="example">{chunk}</span>,
  btn: (chunk) => <Button>{chunk}</Button>,
  pbtn: (chunk) => <Button primary>{chunk}</Button>,
  key: (chunk) => <Key>{chunk}</Key>,
  added: (chunk) => <span className="added">{chunk}</span>,
  lessons: (chunk) => <OpenLink section="lessons">{chunk}</OpenLink>,
  mine: (chunk) => <OpenLink section="mine">{chunk}</OpenLink>,
  home: (chunk) => <OpenLink section="home">{chunk}</OpenLink>,
};

const QUICK_START = [1, 2, 3, 4] as const;
const range = (count: number) => Array.from({ length: count }, (_value, index) => index + 1);

type MockBodyProps = {
  id: string;
};

const MockBody: FC<MockBodyProps> = ({ id }) => {
  const { t: appText, rich: appRich } = useTranslation(app);
  const exercise = useTranslation(exercises).t;
  const page = useTranslation(pages).t;
  const lessonText = useTranslation(paper).t;

  switch (id) {
    case 'header':
      return (
        <div className={styles['mock-row']}>
          <span className={styles['mock-text']}>
            {appRich(
              'nextLesson',
              { b: (chunk) => <b>{chunk}</b> },
              { when: `${appText('tomorrow')}, 18:00` }
            )}
          </span>
          <Button primary>{appText('enterLesson')}</Button>
          <Button>
            <RefreshCw size={12} aria-hidden="true" />
          </Button>
          <Button>
            <Settings size={12} aria-hidden="true" /> {appText('section.settings')}
          </Button>
        </div>
      );
    case 'home':
      return (
        <div className={styles['mock-row']}>
          <b>{page('streak', { count: 4 })}</b>
          <span className={styles['mock-bar']}>
            <span style={{ width: '60%' }} />
          </span>
          <span className={styles['mock-text']}>
            {page('goalProgress', { count: 12, goal: 20 })}
          </span>
        </div>
      );
    case 'lessons':
      return (
        <>
          <div className={styles['mock-tabs']}>
            <span className="on">
              {lessonText('words')} <i>24</i>
            </span>
            <span>
              {lessonText('verbs')} <i>5</i>
            </span>
            <span>{lessonText('myNotes')}</span>
            <span>{lessonText('original')}</span>
          </div>
          <div className={styles['mock-row']}>
            <Button primary>{exercise('quiz')}</Button>
            <Button>{exercise('flashcards')}</Button>
            <Button>{exercise('matchTranslations')}</Button>
            <Button>{exercise('dictation')}</Button>
          </div>
          <div className={styles['mock-word']}>
            <CheckSquare size={13} className="tick" aria-hidden="true" />
            <span className="fr">bonjour</span>
            <span className="tr">[bɔ̃ʒuʁ]</span>
            <span className="ru">привет</span>
            <Volume2 size={13} aria-hidden="true" />
            <Star size={13} aria-hidden="true" />
          </div>
          <div className={styles['mock-word']}>
            <CheckSquare size={13} className="tick" aria-hidden="true" />
            <span className="fr">la boulangerie</span>
            <span className="ru">
              пекарня <span className="added">✱</span>
            </span>
            <Volume2 size={13} aria-hidden="true" />
            <Star size={13} fill="currentColor" aria-hidden="true" />
          </div>
        </>
      );
    case 'verbs':
      return (
        <>
          <div className={styles['mock-row']}>
            <span className={`${styles['mock-pill']} on`}>présent</span>
            <span className={styles['mock-pill']}>passé composé</span>
            <span className={styles['mock-pill']}>imparfait</span>
            <span className={styles['mock-pill']}>futur simple</span>
          </div>
          <div className={styles['mock-table']}>
            <span>je</span>
            <span className="fr">
              me réveille <Volume2 size={13} aria-hidden="true" />
            </span>
            <span>tu</span>
            <span className="fr">
              te réveilles <Volume2 size={13} aria-hidden="true" />
            </span>
            <span>nous</span>
            <span className="fr">
              nous réveillons <Volume2 size={13} aria-hidden="true" />
            </span>
          </div>
        </>
      );
    case 'all-lessons':
      return (
        <div className={styles['mock-row']}>
          <span className={`${styles['mock-pill']} on`}>{page('all')}</span>
          <span className={styles['mock-pill']}>Leçon 5</span>
          <span className={styles['mock-pill']}>Leçon 6</span>
          <span className={styles['mock-pill']}>Leçon 7</span>
        </div>
      );
    case 'photo':
      return (
        <div className={styles['mock-photo']}>
          <span className="head">{lessonText('colUnderlined')}</span>
          <span className="head">{lessonText('colTranslation')}</span>
          <span className="head">{lessonText('colForm')}</span>
          <span className="fr">avait raison</span>
          <span>был прав</span>
          <span>
            <i>avoir raison</i> · imparfait
          </span>
          <span className="fr">assommé</span>
          <span>оглушённый</span>
          <span>
            <i>assommer</i> · participe passé
          </span>
        </div>
      );
    default:
      return null;
  }
};

const Tutorial: FC = () => {
  const { t, rich } = useTranslation(tutorial);

  const text = (key: string) => (isTutorialKey(key) ? rich(key, TAGS) : null);
  const mockLabel = (key: string) => (isTutorialKey(key) ? t(key) : '');

  const { isTeacher } = useTeacher();
  const settings = useSettings();

  const isStudyingFrench = isStudied('fr', settings);

  const visibleGuides = GUIDES.filter(
    (guide) =>
      (guide.id !== 'everyday-french' &&
        guide.id !== 'verbs-section' &&
        guide.id !== 'phonetics-section') ||
      isStudyingFrench ||
      (guide.id === 'everyday-french' && isStudied('en', settings))
  );

  // opened from a page's "?" (/tutorial#guide-verbs): go straight to that card
  useEffect(() => {
    const part = window.location.hash.slice(1);

    if (part) {
      document.getElementById(part)?.scrollIntoView();
    }
  }, []);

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
            {guide.section && <OpenLink section={guide.section} />}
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
                  <MockBody id={guide.id} />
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
