import type { FC } from 'react';

import Speak from '@/shared/ui/Speak';

import type { EverydayLesson } from '../model/types';
import styles from './EverydayFrench.module.css';

type EverydayLessonViewProps = {
  lesson: EverydayLesson;
};

const EverydayLessonView: FC<EverydayLessonViewProps> = ({ lesson }) => {
  const titleId = `${lesson.id}-title`;
  const wordsId = `${lesson.id}-words`;
  const phrasesId = `${lesson.id}-phrases`;
  const dialoguesId = `${lesson.id}-dialogues`;

  return (
    <article lang="fr" aria-labelledby={titleId}>
      <header className={styles.intro}>
        <p className={styles.eyebrow}>{lesson.eyebrow}</p>
        <h2 id={titleId}>{lesson.title}</h2>
        <p>{lesson.intro}</p>
      </header>
      <section aria-labelledby={wordsId}>
        <h3 id={wordsId}>Les mots utiles</h3>
        <dl className={styles.words}>
          {lesson.words.map(({ word, meaning }) => (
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
      <section aria-labelledby={phrasesId}>
        <h3 id={phrasesId}>Les phrases à retenir</h3>
        <div className={styles['phrase-groups']}>
          {lesson.phrases.map(({ title: groupTitle, phrases }) => (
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
      <section aria-labelledby={dialoguesId}>
        <h3 id={dialoguesId}>Cinq dialogues pour s’entraîner</h3>
        <div className={styles.dialogues}>
          {lesson.dialogues.map(({ title: dialogueTitle, turns }, index) => (
            <details className={styles.dialogue} key={dialogueTitle} open={index === 0}>
              <summary>{dialogueTitle}</summary>
              <dl>
                {turns.map(({ who, text }, turnIndex) => (
                  <div className={styles.turn} key={`${turnIndex}-${text}`}>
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
  );
};

export default EverydayLessonView;
