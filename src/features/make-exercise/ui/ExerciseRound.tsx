import { type FC, useEffect, useRef, useState } from 'react';

import { common, useTranslation } from '@/shared/i18n';
import { type Grade, grade } from '@/shared/lib/grade';
import { stopSpeaking } from '@/shared/lib/speech';
import { shuffle } from '@/shared/lib/util';
import { Button, Input } from '@/shared/ui/controls';
import ExerciseHead from '@/shared/ui/ExerciseHead';
import Speak from '@/shared/ui/Speak';

import { makeExerciseText } from '../i18n/makeExercise';
import { type DiffToken, diffTranslation } from '../model/compareTranslation';
import { type ExerciseQuestion, type MadeExercise } from '../model/types';
import styles from './MakeExercise.module.css';

const FEEDBACK_TONE: Record<Grade, string> = {
  ok: 'ok',
  accent: 'warn',
  bad: 'bad',
  empty: 'bad',
};

// How an answer compares with the right one and the others just as right: the best of them.
const gradeAnswer = (input: string, question: ExerciseQuestion): Grade => {
  const grades = [question.answer, ...question.accept].map((answer) => grade(input, answer));

  if (grades.includes('ok')) {
    return 'ok';
  }

  if (grades.includes('accent')) {
    return 'accent';
  }

  return grades[0] ?? 'bad';
};

type ExerciseRoundProps = {
  exercise: MadeExercise;
  onClose: () => void;
  onAnother?: () => void;
  // the way out's name: Close by default, Back to words when the round was opened from a word list
  closeLabel?: string;
};

/** One round of a made exercise: a question at a time, checked, explained, and a score at the
    end. onAnother (Create another) asks for a new round; without it, the round just closes. */
const ExerciseRound: FC<ExerciseRoundProps> = ({ exercise, onClose, onAnother, closeLabel }) => {
  const { t } = useTranslation(makeExerciseText);
  const commonText = useTranslation(common);
  const [questions, setQuestions] = useState(() => shuffle(exercise.questions));
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState('');
  const [checkedText, setCheckedText] = useState<string | null>(null);
  const [result, setResult] = useState<Grade | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  // the translation would give the answer away: folded until the student opens it or answers
  const [showRu, setShowRu] = useState(false);
  const [score, setScore] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);

  const { language } = exercise;
  const question = questions[index];
  const isTranslate = question?.type === 'translate';
  const retrying = isTranslate && (result === 'bad' || result === 'accent') && !revealed;
  const finished = result !== null && !retrying;

  useEffect(() => () => stopSpeaking(), []);

  useEffect(() => {
    inputRef.current?.focus();
  }, [index, questions]);
  useEffect(() => {
    if (finished) {
      nextButtonRef.current?.focus();
    }
  }, [finished]);

  const answer = (given: string) => {
    if (!question) {
      return;
    }

    // a picked option has no typo to forgive: [maʒe] for [mɑ̃ʒe] is wrong, not "mind the accents"
    let graded: Grade;

    if (question.type === 'choice') {
      graded = given === question.answer ? 'ok' : 'bad';
    } else {
      graded = gradeAnswer(given, question);
    }

    if (graded === 'empty') {
      return;
    }

    setResult(graded);
    setShowRu(true);

    if (question.type === 'translate') {
      setCheckedText(given);

      if (graded === 'ok') {
        setScore((previous) => previous + 1);
      } else {
        inputRef.current?.focus();
      }

      return;
    }

    if (graded !== 'bad') {
      setScore((previous) => previous + 1);
    }
  };

  const goTo = (position: number) => {
    stopSpeaking();
    setIndex(position);
    setTyped('');
    setCheckedText(null);
    setPicked(null);
    setResult(null);
    setRevealed(false);
    setShowRu(false);
  };

  const next = () => goTo(index + 1);

  const again = () => {
    setQuestions(shuffle(exercise.questions));
    setScore(0);
    goTo(0);
  };

  const head = (
    <ExerciseHead
      title={exercise.title || t('title')}
      onClose={onClose}
      closeLabel={closeLabel ?? commonText.t('close')}
    />
  );

  if (!question) {
    return (
      <div className="ex made-exercise">
        {head}
        <p className="score">{commonText.t('scoreLine', { score, total: questions.length })}</p>
        <div className="row-actions">
          <Button variant="primary" onClick={again}>
            {t('again')}
          </Button>
          <Button onClick={onAnother ?? onClose}>{t('makeAnother')}</Button>
        </div>
      </div>
    );
  }

  const diffTokens: DiffToken[] =
    isTranslate && checkedText !== null
      ? diffTranslation(checkedText, [question.answer, ...question.accept])
      : [];

  let finishedFeedback = null;

  if (finished && result) {
    if (result === 'ok') {
      finishedFeedback = commonText.t('right');
    } else {
      const key = !revealed && result === 'accent' ? 'almostAccents' : 'answerIs';
      finishedFeedback = commonText.rich(
        key,
        { b: (chunk) => <b lang={language}>{chunk}</b> },
        { answer: question.answer }
      );
    }
  }

  return (
    <div className="ex made-exercise">
      {head}
      <p className="hint">{t('progress', { current: index + 1, total: questions.length })}</p>
      {isTranslate && <p className="hint">{t('translate')}</p>}
      <p
        className={styles['made-exercise-prompt']}
        lang={isTranslate ? exercise.translatedTo : (exercise.promptIn ?? language)}
      >
        {question.prompt}
        {question.say && (
          <Speak text={question.say} language={language} label={commonText.t('listen')} />
        )}
      </p>
      {question.ru && (
        <details
          className="translation-peek"
          open={showRu}
          onToggle={(event) => setShowRu(event.currentTarget.open)}
        >
          <summary>{commonText.t('translation')}</summary>
          <p lang={exercise.translatedTo}>{question.ru}</p>
        </details>
      )}

      {question.type === 'choice' ? (
        <div className="choices">
          {question.options.map((option) => {
            let stateClass = '';

            if (picked !== null) {
              if (option === question.answer) {
                stateClass = ' ok';
              } else if (option === picked) {
                stateClass = ' bad';
              }
            }

            return (
              <Button
                variant="unstyled"
                key={option}
                className={'choice' + stateClass}
                lang={language}
                disabled={picked !== null}
                onClick={() => {
                  setPicked(option);
                  answer(option);
                }}
              >
                {option}
              </Button>
            );
          })}
        </div>
      ) : (
        <form
          className="quiz-input"
          onSubmit={(event) => {
            event.preventDefault();

            if (finished) {
              next();
            } else {
              answer(typed);
            }
          }}
        >
          <Input
            ref={inputRef}
            lang={language}
            value={typed}
            readOnly={finished}
            onChange={(event) => setTyped(event.target.value)}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            aria-label={commonText.t('yourAnswer')}
          />
          {!finished && (
            <Button type="submit" variant="primary">
              {commonText.t('check')}
            </Button>
          )}
        </form>
      )}

      {diffTokens.length > 0 && (
        <p className={styles['translate-diff']} lang={language}>
          {diffTokens.map((token, tokenIndex) => {
            if (token.status === 'missing') {
              return (
                <span
                  key={tokenIndex}
                  className={styles['word-missing']}
                  aria-label={t('missingWord')}
                >
                  …
                </span>
              );
            }

            if (token.status === 'neutral') {
              return <span key={tokenIndex}>{token.text}</span>;
            }

            return (
              <span key={tokenIndex} className={styles[`word-${token.status}`]}>
                {token.text}
              </span>
            );
          })}
        </p>
      )}

      {retrying && result && (
        <div className={`feedback ${FEEDBACK_TONE[result]}`} role="status">
          <p>{result === 'accent' ? t('translateAccents') : t('translateHint')}</p>
          {question.explanation && (
            <p className={styles['translate-tip']}>
              <b>{t('tipLabel')}</b>{' '}
              <span lang={exercise.translatedTo}>{question.explanation}</span>
            </p>
          )}
          <div className="row-actions">
            <Button variant="ghost" onClick={() => setRevealed(true)}>
              {t('showAnswer')}
            </Button>
          </div>
        </div>
      )}

      {finished && result && (
        <div className={`feedback ${FEEDBACK_TONE[revealed ? 'bad' : result]}`} role="status">
          <p>
            {finishedFeedback}
            {exercise.promptIn &&
              question.type === 'choice' &&
              !/^\[.*\]$/.test(question.answer.trim()) && (
                <>
                  {' '}
                  <Speak text={question.answer} language={language} />
                </>
              )}
          </p>
          {question.explanation && <p lang={exercise.translatedTo}>{question.explanation}</p>}
          <Button ref={nextButtonRef} variant="primary" onClick={next}>
            {index + 1 < questions.length ? commonText.t('next') : commonText.t('seeScore')}
          </Button>
        </div>
      )}
    </div>
  );
};

export default ExerciseRound;
