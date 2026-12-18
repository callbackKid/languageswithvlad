import type { FC } from 'react';

import { EVERYDAY_FRENCH_PATH, ORDER_A_DRINK_PATH, isStudied, useSettings } from '@/shared/config';
import { app, useTranslation } from '@/shared/i18n';
import { followLink, hrefFor, usePath } from '@/shared/lib/router';
import PageHead from '@/shared/ui/PageHead';
import Speak from '@/shared/ui/Speak';

import {
  DRINK_DIALOGUES,
  DRINK_LESSON_TITLE,
  DRINK_PHRASES,
  DRINK_WORDS,
} from '../model/orderADrink';
import styles from './EverydayFrench.module.css';

const EverydayFrench: FC = () => {
  const { t } = useTranslation(app);
  const settings = useSettings();
  const path = usePath();
  const title = t('section.everyday-french');
  const isDrinkLesson = path.split('/').filter(Boolean).join('/') === ORDER_A_DRINK_PATH.slice(1);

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

      {!isDrinkLesson ? (
        <a
          className={styles.lesson}
          lang="fr"
          href={hrefFor(ORDER_A_DRINK_PATH)}
          onClick={(event) => followLink(event, ORDER_A_DRINK_PATH)}
        >
          <span className={styles.eyebrow}>Au café · B1–B2</span>
          <strong>{DRINK_LESSON_TITLE}</strong>
          <span>Des mots utiles et cinq dialogues, de la commande à l’addition.</span>
        </a>
      ) : (
        <>
          <a
            className={styles.back}
            href={hrefFor(EVERYDAY_FRENCH_PATH)}
            onClick={(event) => followLink(event, EVERYDAY_FRENCH_PATH)}
          >
            <span aria-hidden="true">←</span> {title}
          </a>
          <article lang="fr" aria-labelledby="drinks-title">
            <header className={styles.intro}>
              <p className={styles.eyebrow}>Au café · B1–B2</p>
              <h2 id="drinks-title">{DRINK_LESSON_TITLE}</h2>
              <p>Choisissez votre boisson, précisez votre commande et réglez l’addition.</p>
            </header>
            <section aria-labelledby="drinks-words">
              <h3 id="drinks-words">Les mots utiles</h3>
              <dl className={styles.words}>
                {DRINK_WORDS.map(({ word, meaning }) => (
                  <div className={styles.word} key={word}>
                    <dt className={styles['word-term']}>
                      <span>{word}</span>
                      <Speak text={word} language="fr" />
                    </dt>
                    <dd>{meaning}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section aria-labelledby="drinks-phrases">
              <h3 id="drinks-phrases">Les phrases à retenir</h3>
              <div className={styles['phrase-groups']}>
                {DRINK_PHRASES.map(({ title: groupTitle, phrases }) => (
                  <div className={styles['phrase-group']} key={groupTitle}>
                    <h4>{groupTitle}</h4>
                    <ul>
                      {phrases.map((phrase) => (
                        <li key={phrase}>
                          <span>{phrase}</span>
                          <Speak text={phrase} language="fr" />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
            <section aria-labelledby="drinks-dialogues">
              <h3 id="drinks-dialogues">Cinq dialogues pour s’entraîner</h3>
              <div className={styles.dialogues}>
                {DRINK_DIALOGUES.map(({ title: dialogueTitle, turns }, index) => (
                  <details className={styles.dialogue} key={dialogueTitle} open={index === 0}>
                    <summary>{dialogueTitle}</summary>
                    <dl>
                      {turns.map(({ who, text }) => (
                        <div className={styles.turn} key={text}>
                          <dt>{who}</dt>
                          <dd className={styles['turn-line']}>
                            <span>{text}</span>
                            <Speak text={text} language="fr" />
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </details>
                ))}
              </div>
            </section>
          </article>
        </>
      )}
    </div>
  );
};

export default EverydayFrench;
