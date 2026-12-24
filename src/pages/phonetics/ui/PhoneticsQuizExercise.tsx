import { Volume2 } from 'lucide-react';
import { type FC, useEffect, useRef, useState } from 'react';

import { common, useTranslation } from '@/shared/i18n';
import { speak, useVoiceAvailability } from '@/shared/lib/speech';
import { Button } from '@/shared/ui/controls';
import ExerciseHead from '@/shared/ui/ExerciseHead';
import Speak from '@/shared/ui/Speak';

import { phoneticsText } from '../i18n/phonetics';
import type { WordHighlight } from '../model/types';
import styles from './Phonetics.module.css';

export type PhoneticsQuizQuestion = {
  id: string;
  audioWord?: string;
  promptWord?: WordHighlight;
  options: readonly { label: string; isFrench: boolean }[];
  answerIndex: number;
  explanation: string;
  speakAfter: string;
};

type PhoneticsQuizExerciseProps = {
  title: string;
  hint: string;
  questions: readonly PhoneticsQuizQuestion[];
  onClose: () => void;
};

const PhoneticsQuizExercise: FC<PhoneticsQuizExerciseProps> = ({
  title,
  hint,
  questions,
  onClose,
}) => {
  const { t } = useTranslation(phoneticsText);
  const commonText = useTranslation(common);
  const hasVoice = useVoiceAvailability();

  const canHearFrench = hasVoice('fr');

  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const nextButton = useRef<HTMLButtonElement>(null);

  const current = questions[index];
  const isFinished = !current;
  const isRight = picked !== null && current !== undefined && picked === current.answerIndex;

  useEffect(() => {
    if (picked !== null) {
      nextButton.current?.focus();
    }
  }, [picked]);

  const restart = () => {
    setIndex(0);
    setPicked(null);
    setScore(0);
  };

  if (isFinished) {
    return (
      <div className="ex">
        <ExerciseHead title={title} onClose={onClose} closeLabel={t('backToSound')} />
        <p className="score">{commonText.t('scoreLine', { score, total: questions.length })}</p>
        <div className="row-actions">
          <Button variant="primary" onClick={restart}>
            {t('again')}
          </Button>
          <Button onClick={onClose}>{t('backToSound')}</Button>
        </div>
      </div>
    );
  }

  const choose = (optionIndex: number) => {
    if (picked !== null) {
      return;
    }

    setPicked(optionIndex);

    if (optionIndex === current.answerIndex) {
      setScore((previous) => previous + 1);
    }
  };

  return (
    <div className="ex">
      <ExerciseHead title={title} onClose={onClose} closeLabel={t('backToSound')}>
        <span className="progress">
          {t('progress', { current: index + 1, total: questions.length })}
        </span>
      </ExerciseHead>
      <p className="hint">{hint}</p>

      {current.audioWord && canHearFrench && (
        <div className={styles['quiz-prompt']}>
          <Button className="big" onClick={() => speak(current.audioWord ?? '', 'fr')}>
            <Volume2 size={18} aria-hidden="true" /> {t('listenButton')}
          </Button>
        </div>
      )}

      {current.promptWord && (
        <div className={styles['quiz-prompt']}>
          <p className={styles['quiz-word']} lang="fr">
            {current.promptWord.before}
            <span className={styles['quiz-focus']}>{current.promptWord.focus}</span>
            {current.promptWord.after}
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
              key={`${current.id}-${optionIndex}`}
              variant="unstyled"
              className={'choice' + stateClass}
              disabled={picked !== null}
              lang={option.isFrench ? 'fr' : undefined}
              onClick={() => choose(optionIndex)}
            >
              {option.label}
            </Button>
          );
        })}
      </div>

      {picked !== null && (
        <div className={'feedback ' + (isRight ? 'ok' : 'bad')} role="status">
          <div className={styles['feedback-line']}>
            <span>
              {isRight
                ? commonText.t('right')
                : commonText.rich(
                    'answerIs',
                    {
                      b: (chunks) => (
                        <b lang={current.options[current.answerIndex]?.isFrench ? 'fr' : undefined}>
                          {chunks}
                        </b>
                      ),
                    },
                    { answer: current.options[current.answerIndex]?.label ?? '' }
                  )}
            </span>
            <span lang="fr">{current.explanation}</span>
            <Speak text={current.speakAfter} language="fr" />
          </div>
          <div className="row-actions">
            <Button
              ref={nextButton}
              variant="primary"
              onClick={() => {
                setIndex((previous) => previous + 1);
                setPicked(null);
              }}
            >
              {index + 1 < questions.length ? commonText.t('next') : commonText.t('seeScore')}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PhoneticsQuizExercise;
