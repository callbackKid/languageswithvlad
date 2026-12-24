import { type FC, useEffect, useRef, useState } from 'react';

import { type FormQuestion, verbForms } from '@/entities/lesson';
import { type Conjugation } from '@/entities/verb';
import { recordForm } from '@/entities/word';
import { languageOfTense } from '@/shared/config';
import { common, exercises, useTranslation } from '@/shared/i18n';
import { type Grade, grade } from '@/shared/lib/grade';
import { shuffle } from '@/shared/lib/util';
import { Button, Input } from '@/shared/ui/controls';
import ExerciseHead from '@/shared/ui/ExerciseHead';

const makeQuiz = (conjugations: Conjugation[]): FormQuestion[] => {
  return shuffle(conjugations.flatMap((conjugation) => verbForms(conjugation))).slice(0, 10);
};

type VerbQuizProps = {
  conjugations: Conjugation[];
  onClose: () => void;
};

const VerbQuiz: FC<VerbQuizProps> = ({ conjugations, onClose }) => {
  const { t } = useTranslation(exercises);
  const commonText = useTranslation(common);
  const [questions, setQuestions] = useState(() => makeQuiz(conjugations));
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState('');
  const [result, setResult] = useState<Grade | null>(null);
  const [score, setScore] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    input.current?.focus();
  }, [index]);

  const head = (
    <ExerciseHead title={t('quickQuiz')} onClose={onClose} closeLabel={t('backToVerbs')}>
      <span className="progress">
        {Math.min(index + 1, questions.length)} / {questions.length}
      </span>
    </ExerciseHead>
  );
  const question = questions[index];

  if (!questions.length) {
    return (
      <div className="ex">
        {head}
        <p className="empty">{t('nothingToPractise')}</p>
      </div>
    );
  }

  if (!question) {
    return (
      <div className="ex">
        {head}
        <p className="score">{commonText.t('scoreLine', { score, total: questions.length })}</p>
        <div className="row-actions">
          <Button
            variant="primary"
            onClick={() => {
              setQuestions(makeQuiz(conjugations));
              setIndex(0);
              setScore(0);
              setTyped('');
              setResult(null);
            }}
          >
            {t('newQuiz')}
          </Button>
        </div>
      </div>
    );
  }

  const next = () => {
    setIndex((previous) => previous + 1);
    setTyped('');
    setResult(null);
  };

  const questionLanguage = languageOfTense(question.t);

  return (
    <div className="ex">
      {head}
      <p className="quiz-q">
        <b lang={questionLanguage}>{question.inf}</b>, {question.t}
        {question.negative && `, ${commonText.t('negative')}`}
      </p>
      <form
        className="quiz-input"
        onSubmit={(event) => {
          event.preventDefault();

          if (result) {
            next();

            return;
          }

          const grading = grade(typed, question.f, question.p);

          if (grading === 'empty') {
            return;
          }

          setResult(grading);

          if (grading === 'ok') {
            setScore((previous) => previous + 1);
          }

          if (grading === 'ok' || grading === 'bad') {
            recordForm(
              question.inf,
              question.t,
              question.p,
              question.f,
              grading === 'ok',
              question.negative
            );
          }
        }}
      >
        <span className="p" lang={questionLanguage}>
          {question.p}
        </span>
        <Input
          ref={input}
          lang={questionLanguage}
          value={typed}
          onChange={(event) => setTyped(event.target.value)}
          readOnly={!!result}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          aria-label={commonText.t('yourAnswer')}
        />
        <Button variant="primary" type="submit">
          {result ? commonText.t('next') : commonText.t('check')}
        </Button>
      </form>
      {result === 'ok' && (
        <p className="feedback ok" role="status">
          {commonText.t('right')}
        </p>
      )}
      {result === 'accent' && (
        <p className="feedback warn" role="status">
          {commonText.rich(
            'almostAccents',
            { b: (chunk) => <b lang={questionLanguage}>{chunk}</b> },
            { answer: `${question.p} ${question.f}` }
          )}
        </p>
      )}
      {result === 'bad' && (
        <p className="feedback bad" role="status">
          {commonText.rich(
            'answerIs',
            { b: (chunk) => <b lang={questionLanguage}>{chunk}</b> },
            { answer: `${question.p} ${question.f}` }
          )}
        </p>
      )}
    </div>
  );
};

export default VerbQuiz;
