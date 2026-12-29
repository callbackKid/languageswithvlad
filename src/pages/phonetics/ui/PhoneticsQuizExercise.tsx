import { ArrowRight, CheckCircle2, Volume2 } from 'lucide-react';
import { type FC, useEffect, useRef, useState } from 'react';

import { PHONETICS_PATH, useTranslationLanguage } from '@/shared/config';
import { common, useTranslation } from '@/shared/i18n';
import { followLink, hrefFor } from '@/shared/lib/router';
import { speak, stopSpeaking, useVoiceAvailability } from '@/shared/lib/speech';
import { shuffle } from '@/shared/lib/util';
import { Button } from '@/shared/ui/controls';
import ExerciseHead from '@/shared/ui/ExerciseHead';
import Speak from '@/shared/ui/Speak';

import { phoneticsText } from '../i18n/phonetics';
import { ANSWER_MEANINGS } from '../model/answerMeanings';
import { explainSound, spokenExample } from '../model/pronunciation';
import type { Pronunciation, WordHighlight } from '../model/types';
import styles from './Phonetics.module.css';

type PhoneticsQuizOption = {
  label: string;
  isFrench: boolean;
  audio?: string;
  revealWord?: string;
};

export type PhoneticsQuizQuestion = {
  id: string;
  audioWord?: string;
  promptWord?: WordHighlight;
  options: readonly PhoneticsQuizOption[];
  answerIndex: number;
  explanation: Pronunciation;
  speakAfter: string;
};

type PhoneticsQuizExerciseProps = {
  title: string;
  hint: string;
  backLabel?: string;
  listenLabel?: string;
  masteredBanner?: string;
  nextLesson?: { slug: string; title: string };
  questions: readonly PhoneticsQuizQuestion[];
  onComplete?: (result: { score: number; total: number }) => void;
  onClose: () => void;
};

// Randomize hidden audio choices per question so button positions never give away the sound.
const prepareQuestions = (questions: readonly PhoneticsQuizQuestion[]): PhoneticsQuizQuestion[] =>
  questions.map((question) => {
    if (!question.options.every((option) => Boolean(option.audio))) {
      return question;
    }

    const indexed = question.options.map((option, position) => ({
      option,
      isAnswer: position === question.answerIndex,
    }));
    const shuffled = shuffle(indexed);

    return {
      ...question,
      options: shuffled.map((entry) => entry.option),
      answerIndex: shuffled.findIndex((entry) => entry.isAnswer),
    };
  });

const PhoneticsQuizExercise: FC<PhoneticsQuizExerciseProps> = ({
  title,
  hint,
  backLabel,
  listenLabel,
  masteredBanner,
  nextLesson,
  questions,
  onComplete,
  onClose,
}) => {
  const { t } = useTranslation(phoneticsText);
  const commonText = useTranslation(common);
  const hasVoice = useVoiceAvailability();
  const language = useTranslationLanguage()('fr');

  const canHearFrench = hasVoice('fr');
  const closeText = backLabel ?? t('backToSound');
  const listenText = listenLabel ?? t('listenButton');

  const [round, setRound] = useState(() => prepareQuestions(questions));
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const nextButton = useRef<HTMLButtonElement>(null);

  const current = round[index];
  const isFinished = !current;
  const isRight = picked !== null && current !== undefined && picked === current.answerIndex;

  useEffect(() => {
    if (picked !== null) {
      nextButton.current?.focus();
    }
  }, [picked]);

  useEffect(() => () => stopSpeaking(), []);

  const restart = () => {
    stopSpeaking();
    setRound(prepareQuestions(questions));
    setIndex(0);
    setSelected(null);
    setPicked(null);
    setScore(0);
  };

  if (isFinished) {
    return (
      <div className="ex">
        <ExerciseHead title={title} onClose={onClose} closeLabel={closeText} />
        <p className="score">{commonText.t('scoreLine', { score, total: round.length })}</p>
        {masteredBanner && (
          <p className={styles['mastered-banner']} role="status">
            <CheckCircle2 size={16} aria-hidden="true" /> {masteredBanner}
          </p>
        )}
        <div className="row-actions">
          <Button variant="primary" onClick={restart}>
            {t('again')}
          </Button>
          <Button onClick={onClose}>{closeText}</Button>
          {nextLesson && (
            <a
              className={`btn ${styles['next-lesson-link']}`}
              href={hrefFor(`${PHONETICS_PATH}/${nextLesson.slug}`)}
              onClick={(event) => {
                stopSpeaking();
                followLink(event, `${PHONETICS_PATH}/${nextLesson.slug}`);
              }}
            >
              <span>{t('nextLessonButton', { title: nextLesson.title })}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    );
  }

  const hasAudioChoices = canHearFrench && current.options.every((option) => Boolean(option.audio));
  const meaning = isRight ? ANSWER_MEANINGS[current.speakAfter]?.[language] : undefined;
  const audio = current.audioWord ? spokenExample(current.audioWord) : '';
  const rightOption = current.options[current.answerIndex];

  const submitChoice = (optionIndex: number) => {
    if (picked !== null) {
      return;
    }

    setPicked(optionIndex);

    if (optionIndex === current.answerIndex) {
      setScore((previous) => previous + 1);
    }
  };

  const handleOptionClick = (optionIndex: number) => {
    const option = current.options[optionIndex];

    if (hasAudioChoices && option?.audio) {
      if (picked === null) {
        setSelected(optionIndex);
      }

      speak(option.audio, 'fr');

      return;
    }

    submitChoice(optionIndex);
  };

  const answerText = hasAudioChoices
    ? `${t('soundChoice', { number: current.answerIndex + 1 })} (${rightOption?.label ?? ''})`
    : (rightOption?.label ?? '');

  return (
    <div className="ex">
      <ExerciseHead title={title} onClose={onClose} closeLabel={closeText}>
        <span className="progress">
          {t('progress', { current: index + 1, total: round.length })}
        </span>
      </ExerciseHead>
      <p className="hint" lang={language}>
        {hint}
      </p>

      {current.audioWord && canHearFrench && (
        <div className={styles['quiz-prompt']}>
          <Button className="big" onClick={() => speak(audio, 'fr')}>
            <Volume2 size={18} aria-hidden="true" /> {listenText}
          </Button>
          <Button onClick={() => speak(audio, 'fr', 'slow')}>{t('slowReplay')}</Button>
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
          } else if (hasAudioChoices && selected === optionIndex) {
            stateClass = ` ${styles['sound-choice-selected']}`;
          }

          const choiceClass = hasAudioChoices
            ? `choice ${styles['sound-choice']}${stateClass}`
            : `choice${stateClass}`;

          return (
            <Button
              key={`${current.id}-${optionIndex}`}
              variant="unstyled"
              className={choiceClass}
              disabled={!hasAudioChoices && picked !== null}
              aria-pressed={
                hasAudioChoices && picked === null ? selected === optionIndex : undefined
              }
              lang={!hasAudioChoices && option.isFrench ? 'fr' : undefined}
              onClick={() => handleOptionClick(optionIndex)}
            >
              {hasAudioChoices ? (
                <>
                  <Volume2 size={18} aria-hidden="true" />
                  {picked === null ? (
                    <span>{t('soundChoice', { number: optionIndex + 1 })}</span>
                  ) : (
                    <>
                      <span>{option.label}</span>
                      {option.revealWord && (
                        <>
                          {' '}
                          <span className={styles['sound-reveal']} lang="fr">
                            ({option.revealWord})
                          </span>
                        </>
                      )}
                    </>
                  )}
                </>
              ) : (
                option.label
              )}
            </Button>
          );
        })}
      </div>

      {hasAudioChoices && picked === null && (
        <div className="row-actions">
          <Button
            variant="primary"
            disabled={selected === null}
            onClick={() => {
              if (selected !== null) {
                submitChoice(selected);
              }
            }}
          >
            {commonText.t('check')}
          </Button>
        </div>
      )}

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
                        <b lang={!hasAudioChoices && rightOption?.isFrench ? 'fr' : undefined}>
                          {chunks}
                        </b>
                      ),
                    },
                    { answer: answerText }
                  )}
            </span>
            <strong lang="fr">
              {current.speakAfter} {current.explanation.ipa}
            </strong>
            <Speak
              text={spokenExample(current.speakAfter)}
              language="fr"
              label={commonText.t('listenTo', { text: current.speakAfter })}
            />
            {meaning && <span lang={language}>{meaning}</span>}
          </div>
          <p lang={language}>{explainSound(current.speakAfter, current.explanation, language)}</p>
          <div className="row-actions">
            <Button
              ref={nextButton}
              variant="primary"
              onClick={() => {
                stopSpeaking();
                const nextIndex = index + 1;

                if (nextIndex >= round.length) {
                  onComplete?.({ score, total: round.length });
                }

                setIndex(nextIndex);
                setSelected(null);
                setPicked(null);
              }}
            >
              {index + 1 < round.length ? commonText.t('next') : commonText.t('seeScore')}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PhoneticsQuizExercise;
