import { CheckSquare, RefreshCw, Settings, Star, Volume2 } from 'lucide-react';
import { type FC, type ReactNode } from 'react';

import { app, exercises, pages, paper, useTranslation } from '@/shared/i18n';

import styles from './Tutorial.module.css';

type MockButtonProps = {
  children: ReactNode;
  primary?: boolean;
};

export const MockButton: FC<MockButtonProps> = ({ children, primary }) => (
  <span className={styles['mock-btn'] + (primary ? ' primary' : '')}>{children}</span>
);

type TutorialMockProps = {
  id: string;
};

const TutorialMock: FC<TutorialMockProps> = ({ id }) => {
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
          <MockButton primary>{appText('enterLesson')}</MockButton>
          <MockButton>
            <RefreshCw size={12} aria-hidden="true" />
          </MockButton>
          <MockButton>
            <Settings size={12} aria-hidden="true" />
          </MockButton>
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
            <MockButton primary>{exercise('quiz')}</MockButton>
            <MockButton>{exercise('flashcards')}</MockButton>
            <MockButton>{exercise('matchTranslations')}</MockButton>
            <MockButton>{exercise('dictation')}</MockButton>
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

export default TutorialMock;
