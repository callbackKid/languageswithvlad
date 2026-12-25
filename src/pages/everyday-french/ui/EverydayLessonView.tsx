import { type FC, useMemo, useState } from 'react';

import { SoundMarkupBar, SoundText, useSoundColours } from '@/features/sound-markup';
import { useTranslationLanguage } from '@/shared/config';
import { translator, useTranslation } from '@/shared/i18n';
import { Button } from '@/shared/ui/controls';
import Speak from '@/shared/ui/Speak';
import { type MatchPair, Match } from '@/widgets/word-list';

import { everydayFrenchText } from '../i18n/everydayFrench';
import { type EverydayLesson, wordTranslation } from '../model/types';
import DialogueGapExercise from './DialogueGapExercise';
import styles from './EverydayFrench.module.css';
import OrderDialogueExercise from './OrderDialogueExercise';
import WordCard from './WordCard';

type ExerciseMode = 'order' | 'gaps' | 'match';

type EverydayLessonViewProps = {
  lesson: EverydayLesson;
};

const EverydayLessonView: FC<EverydayLessonViewProps> = ({ lesson }) => {
  const { t } = useTranslation(everydayFrenchText);
  const translationOf = useTranslationLanguage();
  const showColours = useSoundColours();

  const translationLanguage = translationOf('fr');

  const [exercise, setExercise] = useState<ExerciseMode | null>(null);
  const [matchRound, setMatchRound] = useState(0);

  const matchPairs: MatchPair[] = useMemo(
    () =>
      lesson.words.map((item) => ({
        id: item.word,
        a: item.word,
        b: wordTranslation(item, translationLanguage),
      })),
    [lesson.words, translationLanguage]
  );

  const instructions = translator(everydayFrenchText, translationLanguage);

  if (exercise === 'order') {
    return (
      <OrderDialogueExercise
        lessonTitle={lesson.title}
        dialogues={lesson.dialogues}
        onClose={() => setExercise(null)}
      />
    );
  }

  if (exercise === 'gaps') {
    return (
      <DialogueGapExercise
        lessonTitle={lesson.title}
        dialogues={lesson.gapDialogues}
        onClose={() => setExercise(null)}
      />
    );
  }

  if (exercise === 'match') {
    return (
      <Match
        key={matchRound}
        pairs={matchPairs}
        mode="words"
        hint={<span lang={translationLanguage}>{instructions.t('matchHint')}</span>}
        language="fr"
        closeLabel={t('backToTopic')}
        onClose={() => setExercise(null)}
        onRestart={() => setMatchRound((previous) => previous + 1)}
      />
    );
  }

  const titleId = `${lesson.id}-title`;
  const wordsId = `${lesson.id}-words`;
  const phrasesId = `${lesson.id}-phrases`;
  const dialoguesId = `${lesson.id}-dialogues`;
  const exercisesId = `${lesson.id}-exercises`;

  return (
    <article aria-labelledby={titleId}>
      <header className={styles.intro} lang="fr">
        <p className={styles.eyebrow}>{lesson.eyebrow}</p>
        <h2 id={titleId}>{lesson.title}</h2>
        <p lang={translationLanguage}>{lesson.intro[translationLanguage]}</p>
      </header>

      <section aria-labelledby={exercisesId}>
        <h3 id={exercisesId}>{t('exercisesHeading')}</h3>
        <div className={styles['exercise-grid']}>
          <Button
            variant="unstyled"
            className={styles['exercise-card']}
            onClick={() => setExercise('order')}
          >
            <strong>{t('orderTitle')}</strong>
            <span lang={translationLanguage}>{instructions.t('orderHint')}</span>
          </Button>
          <Button
            variant="unstyled"
            className={styles['exercise-card']}
            onClick={() => setExercise('gaps')}
          >
            <strong>{t('gapTitle')}</strong>
            <span lang={translationLanguage}>{instructions.t('gapHint')}</span>
          </Button>
          <Button
            variant="unstyled"
            className={styles['exercise-card']}
            onClick={() => setExercise('match')}
          >
            <strong>{t('matchTitle')}</strong>
            <span lang={translationLanguage}>{instructions.t('matchHint')}</span>
          </Button>
        </div>
      </section>

      <section aria-labelledby={wordsId}>
        <h3 id={wordsId} lang="fr">
          Les mots utiles
        </h3>
        <SoundMarkupBar />
        <ul className={styles.words}>
          {lesson.words.map((item) => (
            <WordCard
              key={item.word}
              item={item}
              translationLanguage={translationLanguage}
              showColours={showColours}
            />
          ))}
        </ul>
      </section>

      <section aria-labelledby={phrasesId} lang="fr">
        <h3 id={phrasesId}>Les phrases à retenir</h3>
        <div className={styles['phrase-groups']}>
          {lesson.phrases.map(({ title: groupTitle, phrases }) => (
            <div className={styles['phrase-group']} key={groupTitle}>
              <h4>{groupTitle}</h4>
              <ul>
                {phrases.map((phrase) => (
                  <li key={phrase}>
                    <span>
                      <SoundText text={phrase} enabled={showColours} />
                    </span>
                    <Speak text={phrase} language="fr" />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby={dialoguesId} lang="fr">
        <h3 id={dialoguesId}>{lesson.dialoguesTitle}</h3>
        <div className={styles.dialogues}>
          {lesson.dialogues.map(({ title: dialogueTitle, turns }, index) => (
            <details className={styles.dialogue} key={dialogueTitle} open={index === 0}>
              <summary>{dialogueTitle}</summary>
              <dl>
                {turns.map(({ who, text }, turnIndex) => (
                  <div className={styles.turn} key={`${turnIndex}-${text}`}>
                    <dt>{who}</dt>
                    <dd className={styles['turn-line']}>
                      <span>
                        <SoundText text={text} enabled={showColours} />
                      </span>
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
