import { type FC, useEffect, useState } from 'react';

import { useTranslationLanguage } from '@/shared/config';
import { common, translator, useTranslation } from '@/shared/i18n';
import { stopSpeaking } from '@/shared/lib/speech';
import { shuffle } from '@/shared/lib/util';
import { Button } from '@/shared/ui/controls';
import ExerciseHead from '@/shared/ui/ExerciseHead';
import Speak from '@/shared/ui/Speak';

import { everydayFrenchText } from '../i18n/everydayFrench';
import type { LessonText } from '../model/types';
import styles from './EnglishGrammar.module.css';
import ExerciseOutcome, { type NextLessonLink } from './ExerciseOutcome';

export type EnglishQuizItem = {
  id: string;
  prompt?: string;
  mistake?: string;
  options: readonly [string, string, string];
  answerIndex: 0 | 1 | 2;
  speakText: string;
  explanation: LessonText;
};

type EnglishQuizExerciseProps = {
  title: string;
  hintKey: 'choiceHint' | 'spotFixHint';
  questions: readonly EnglishQuizItem[];
  masteredBanner?: string;
  nextLesson?: NextLessonLink;
  onComplete?: (result: { score: number; total: number }) => void;
  onClose: () => void;
};

const EnglishQuizExercise: FC<EnglishQuizExerciseProps> = ({
  title,
  hintKey,
  questions,
  masteredBanner,
  nextLesson,
  onComplete,
  onClose,
}) => {
  const { t } = useTranslation(everydayFrenchText);
  const commonText = useTranslation(common);
  const translationLanguage = useTranslationLanguage()('en');

  const instructions = translator(everydayFrenchText, translationLanguage);

  const [deck, setDeck] = useState<EnglishQuizItem[]>(() => shuffle(questions));
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => () => stopSpeaking(), []);

  const current = deck[index];

  const restart = () => {
    stopSpeaking();
    setDeck(shuffle(questions));
    setIndex(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  };

  if (finished || !current) {
    return (
      <ExerciseOutcome
        title={title}
        score={score}
        total={deck.length}
        {...(masteredBanner ? { masteredBanner } : {})}
        {...(nextLesson ? { nextLesson } : {})}
        onRestart={restart}
        onClose={onClose}
      />
    );
  }

  const isCorrect = picked === current.answerIndex;

  const pickOption = (optionIndex: number) => {
    if (picked !== null) {
      return;
    }

    setPicked(optionIndex);

    if (optionIndex === current.answerIndex) {
      setScore((previous) => previous + 1);
    }
  };

  const advance = () => {
    stopSpeaking();

    if (index + 1 >= deck.length) {
      setFinished(true);
      onComplete?.({ score, total: deck.length });

      return;
    }

    setIndex((previous) => previous + 1);
    setPicked(null);
  };

  return (
    <div className="ex">
      <ExerciseHead title={title} onClose={onClose} closeLabel={t('backToTopic')}>
        <span className="progress">
          {t('progress', { current: index + 1, total: deck.length })}
        </span>
      </ExerciseHead>
      <p className="hint" lang={translationLanguage}>
        {instructions.t(hintKey)}
      </p>

      {current.prompt && (
        <p className={styles['prompt-box']} lang="en">
          {current.prompt}
        </p>
      )}

      {current.mistake && (
        <div className={styles['mistake-box']}>
          <span className={styles['mistake-label']}>{t('mistakeLabel')}</span>
          <p className={styles['mistake-text']} lang="en">
            {current.mistake}
          </p>
        </div>
      )}

      <div className="choices">
        {current.options.map((option, optionIndex) => {
          let stateClass = '';

          if (picked !== null) {
            if (optionIndex === current.answerIndex) {
              stateClass = ' ok';
            } else if (optionIndex === picked) {
              stateClass = ' bad';
            }
          }

          return (
            <Button
              key={option}
              variant="unstyled"
              className={'choice' + stateClass}
              lang="en"
              disabled={picked !== null}
              onClick={() => pickOption(optionIndex)}
            >
              {option}
            </Button>
          );
        })}
      </div>

      {picked !== null && (
        <div className={`feedback ${isCorrect ? 'ok' : 'bad'}`} role="status">
          <div className={styles['feedback-head']}>
            {isCorrect ? (
              <>
                <strong>{commonText.t('right')}</strong>
                <span className={styles['feedback-sentence']} lang="en">
                  {current.speakText}
                </span>
              </>
            ) : (
              <span>
                {commonText.rich(
                  'answerIs',
                  { b: (chunk) => <b lang="en">{chunk}</b> },
                  { answer: current.speakText }
                )}
              </span>
            )}
            <Speak text={current.speakText} language="en" />
          </div>
          <p className={styles['feedback-note']} lang={translationLanguage}>
            {current.explanation[translationLanguage]}
          </p>
          <Button variant="primary" onClick={advance}>
            {index + 1 < deck.length ? commonText.t('next') : commonText.t('seeScore')}
          </Button>
        </div>
      )}
    </div>
  );
};

export default EnglishQuizExercise;
