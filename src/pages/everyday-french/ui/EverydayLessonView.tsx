import { type FC, useState } from 'react';

import { SoundMarkupBar, SoundText, useSoundColours } from '@/features/sound-markup';
import { useTranslationLanguage } from '@/shared/config';
import { translator, useTranslation } from '@/shared/i18n';
import { Button } from '@/shared/ui/controls';
import Speak from '@/shared/ui/Speak';
import { type MatchPair, Match } from '@/widgets/word-list';

import { everydayFrenchText } from '../i18n/everydayFrench';
import { practiceRound } from '../model/round';
import { type EverydayLesson, wordTranslation } from '../model/types';
import DialogueGapExercise from './DialogueGapExercise';
import styles from './EverydayFrench.module.css';
import LessonPicture from './LessonPicture';
import OrderDialogueExercise from './OrderDialogueExercise';
import WordCard from './WordCard';

type ExerciseMode = 'order' | 'gaps' | 'match';

type EverydayLessonViewProps = {
  lesson: EverydayLesson;
};

const EverydayLessonView: FC<EverydayLessonViewProps> = ({ lesson }) => {
  const { t } = useTranslation(everydayFrenchText);
  const translationOf = useTranslationLanguage();

  const language = lesson.language ?? 'fr';

  const showColours = useSoundColours() && language === 'fr';

  const pictures =
    lesson.id !== 'countries' && language === 'en' && lesson.words.every((item) => item.picture);

  const translationLanguage = translationOf(language);

  const [exercise, setExercise] = useState<ExerciseMode | null>(null);
  const [matchRound, setMatchRound] = useState(0);

  const [selection, setSelection] = useState(() => practiceRound(lesson.words, language));

  const startMatch = () => {
    setSelection(practiceRound(lesson.words, language));
    setMatchRound((previous) => previous + 1);
    setExercise('match');
  };

  const matchHint = pictures ? 'pictureHint' : 'matchHint';
  const instructions = translator(everydayFrenchText, translationLanguage);

  if (exercise === 'order') {
    return (
      <OrderDialogueExercise
        language={language}
        lessonTitle={lesson.title}
        dialogues={lesson.dialogues}
        onClose={() => setExercise(null)}
      />
    );
  }

  if (exercise === 'gaps') {
    return (
      <DialogueGapExercise
        language={language}
        lessonTitle={lesson.title}
        dialogues={lesson.gapDialogues}
        onClose={() => setExercise(null)}
      />
    );
  }

  if (exercise === 'match') {
    const matchPairs: MatchPair[] = selection.map((item) => {
      const translation = wordTranslation(item, translationLanguage);

      return {
        id: item.word,
        a: item.word,
        b: translation,
        ...(pictures &&
          item.picture && {
            visual: (
              <LessonPicture
                picture={item.picture}
                label={translation}
                language={translationLanguage}
              />
            ),
          }),
      };
    });

    return (
      <Match
        key={matchRound}
        pairs={matchPairs}
        title={t(pictures ? 'pictureTitle' : 'matchTitle')}
        mode="words"
        hint={<span lang={translationLanguage}>{instructions.t(matchHint)}</span>}
        language={language}
        closeLabel={t('backToTopic')}
        onClose={() => setExercise(null)}
        onRestart={startMatch}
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
      <header className={styles.intro} lang={language}>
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
          <Button variant="unstyled" className={styles['exercise-card']} onClick={startMatch}>
            <strong>{t(pictures ? 'pictureTitle' : 'matchTitle')}</strong>
            <span lang={translationLanguage}>{instructions.t(matchHint)}</span>
          </Button>
        </div>
      </section>

      <section aria-labelledby={wordsId}>
        <h3 id={wordsId}>{t('wordsHeading')}</h3>
        {language === 'fr' && <SoundMarkupBar />}
        <ul className={`${styles.words} ${pictures ? styles['words-pictured'] : ''}`.trim()}>
          {lesson.words.map((item) => (
            <WordCard
              key={item.word}
              language={language}
              item={item}
              translationLanguage={translationLanguage}
              showColours={showColours}
            />
          ))}
        </ul>
      </section>

      <section aria-labelledby={phrasesId}>
        <h3 id={phrasesId}>{t('phrasesHeading')}</h3>
        <div lang={language} className={styles['phrase-groups']}>
          {lesson.phrases.map(({ title: groupTitle, phrases, swatches }) => (
            <div className={styles['phrase-group']} key={groupTitle}>
              <h4>{groupTitle}</h4>
              <ul>
                {phrases.map((phrase, index) => (
                  <li key={phrase}>
                    <span>
                      {swatches?.[index] && (
                        <img
                          width={16}
                          height={16}
                          className={styles.swatch}
                          src={swatches[index]}
                          alt=""
                        />
                      )}
                      <SoundText text={phrase} enabled={showColours} />
                    </span>
                    <Speak text={phrase} language={language} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby={dialoguesId}>
        <h3 id={dialoguesId} lang={lesson.dialoguesTitle ? language : undefined}>
          {lesson.dialoguesTitle ?? t('dialoguesHeading')}
        </h3>
        <div className={styles.dialogues} lang={language}>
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
                      <Speak text={text} language={language} />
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
