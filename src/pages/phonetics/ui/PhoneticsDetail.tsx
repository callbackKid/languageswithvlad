import { type FC, useState } from 'react';

import { useTranslation } from '@/shared/i18n';
import { stopSpeaking, useVoiceAvailability } from '@/shared/lib/speech';
import { Button } from '@/shared/ui/controls';
import Speak from '@/shared/ui/Speak';

import { phoneticsText } from '../i18n/phonetics';
import type { PhoneticsLesson, WordHighlight } from '../model/types';
import styles from './Phonetics.module.css';
import PhoneticsQuizExercise, { type PhoneticsQuizQuestion } from './PhoneticsQuizExercise';

type ExerciseMode = 'listen' | 'odd-one-out' | 'classify';

type HighlightedWordProps = {
  highlight: WordHighlight;
};

const HighlightedWord: FC<HighlightedWordProps> = ({ highlight }) => (
  <span className={styles['word-text']} lang="fr">
    {highlight.before}
    <span className={highlight.silent ? styles['letter-silent'] : styles['letter-focus']}>
      {highlight.focus}
    </span>
    {highlight.after}
  </span>
);

type PhoneticsDetailProps = {
  lesson: PhoneticsLesson;
};

const PhoneticsDetail: FC<PhoneticsDetailProps> = ({ lesson }) => {
  const { t } = useTranslation(phoneticsText);
  const hasVoice = useVoiceAvailability();

  const canHearFrench = hasVoice('fr');

  const [exercise, setExercise] = useState<ExerciseMode | null>(null);

  const closeExercise = () => {
    stopSpeaking();
    setExercise(null);
  };

  if (exercise === 'listen') {
    const questions: PhoneticsQuizQuestion[] = lesson.listenExercise.map((item, position) => ({
      id: `listen-${position}`,
      audioWord: item.audioWord,
      options: item.options.map((label) => ({ label, isFrench: true })),
      answerIndex: item.answerIndex,
      explanation: item.explanation,
      speakAfter: item.audioWord,
    }));

    return (
      <PhoneticsQuizExercise
        title={`${t('listenTitle')} — ${lesson.title}`}
        hint={t('listenHint')}
        questions={questions}
        onClose={closeExercise}
      />
    );
  }

  if (exercise === 'odd-one-out') {
    const questions: PhoneticsQuizQuestion[] = lesson.oddOneOutExercise.map((item, position) => ({
      id: `odd-${position}`,
      options: item.options.map((label) => ({ label, isFrench: true })),
      answerIndex: item.answerIndex,
      explanation: item.explanation,
      speakAfter: item.options[item.answerIndex],
    }));

    return (
      <PhoneticsQuizExercise
        title={`${t('oddOneOutTitle')} — ${lesson.title}`}
        hint={t('oddOneOutHint')}
        questions={questions}
        onClose={closeExercise}
      />
    );
  }

  if (exercise === 'classify') {
    const questions: PhoneticsQuizQuestion[] = lesson.classifyExercise.map((item, position) => ({
      id: `classify-${position}`,
      promptWord: item.highlight,
      options: item.options.map((option) =>
        option.kind === 'sound'
          ? { label: option.label, isFrench: true }
          : { label: t(option.key), isFrench: false }
      ),
      answerIndex: item.answerIndex,
      explanation: item.explanation,
      speakAfter: item.word,
    }));

    return (
      <PhoneticsQuizExercise
        title={`${t('classifyTitle')} — ${lesson.title}`}
        hint={t(lesson.classifyHintKey)}
        questions={questions}
        onClose={closeExercise}
      />
    );
  }

  return (
    <article aria-labelledby="phonetics-lesson-title">
      <header className={styles.intro} lang="fr">
        <p className={styles.eyebrow}>{lesson.eyebrow}</p>
        <div className={styles['intro-title']}>
          <h2 id="phonetics-lesson-title">{lesson.title}</h2>
          <Speak text={lesson.modelWord} language="fr" />
        </div>
        <p>{lesson.summary}</p>
      </header>

      <section aria-labelledby="phonetics-rules">
        <h3 id="phonetics-rules">{t('spellingsHeading')}</h3>
        <div className={styles.box}>
          <div className={styles.spellings} lang="fr">
            {lesson.spellings.map((spelling) => (
              <span key={spelling} className={styles['spelling-chip']}>
                {spelling}
              </span>
            ))}
          </div>
          <ul className={styles.rules} lang="fr">
            {lesson.rules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="phonetics-examples">
        <h3 id="phonetics-examples">{t('examplesHeading')}</h3>
        <ul className={styles.examples}>
          {lesson.examples.map((example) => (
            <li key={example.word} className={styles['example-card']}>
              <div className={styles['example-word']}>
                <HighlightedWord highlight={example.highlight} />
                <span className={styles.ipa}>{example.ipa}</span>
              </div>
              <Speak text={example.word} language="fr" />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="phonetics-pairs">
        <h3 id="phonetics-pairs">{t('minimalPairsHeading')}</h3>
        <ul className={styles.pairs}>
          {lesson.minimalPairs.map((pair) => (
            <li key={`${pair.first.word}-${pair.second.word}`} className={styles['pair-card']}>
              <div className={styles['pair-side']}>
                <div className={styles['example-word']}>
                  <span className={styles['word-text']} lang="fr">
                    {pair.first.word}
                  </span>
                  <span className={styles.ipa}>{pair.first.ipa}</span>
                </div>
                <Speak text={pair.first.word} language="fr" />
              </div>
              <span className={styles['pair-vs']} aria-hidden="true">
                ≠
              </span>
              <div className={styles['pair-side']}>
                <div className={styles['example-word']}>
                  <span className={styles['word-text']} lang="fr">
                    {pair.second.word}
                  </span>
                  <span className={styles.ipa}>{pair.second.ipa}</span>
                </div>
                <Speak text={pair.second.word} language="fr" />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="phonetics-sentences">
        <h3 id="phonetics-sentences">{t('sentencesHeading')}</h3>
        <ul className={styles.sentences}>
          {lesson.sentences.map((sentence) => (
            <li key={sentence} className={styles['sentence-row']}>
              <span lang="fr">{sentence}</span>
              <Speak text={sentence} language="fr" />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="phonetics-exercises">
        <h3 id="phonetics-exercises">{t('exercisesHeading')}</h3>
        <div className={styles['exercise-grid']}>
          {canHearFrench && (
            <Button
              variant="unstyled"
              className={styles['exercise-card']}
              onClick={() => setExercise('listen')}
            >
              <strong>{t('listenTitle')}</strong>
              <span>{t('listenHint')}</span>
            </Button>
          )}
          <Button
            variant="unstyled"
            className={styles['exercise-card']}
            onClick={() => setExercise('odd-one-out')}
          >
            <strong>{t('oddOneOutTitle')}</strong>
            <span>{t('oddOneOutHint')}</span>
          </Button>
          <Button
            variant="unstyled"
            className={styles['exercise-card']}
            onClick={() => setExercise('classify')}
          >
            <strong>{t('classifyTitle')}</strong>
            <span>{t(lesson.classifyHintKey)}</span>
          </Button>
        </div>
      </section>
    </article>
  );
};

export default PhoneticsDetail;
