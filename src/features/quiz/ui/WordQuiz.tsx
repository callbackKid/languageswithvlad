import { type FC, type FormEvent, type ReactNode, useEffect, useRef, useState } from 'react';

import { type QuizItem, dictationForm } from '@/entities/lesson';
import { recordForm, recordWord } from '@/entities/word';
import { languageOfTense, useTranslationLanguage } from '@/shared/config';
import { common, exercises, learning, useTranslation } from '@/shared/i18n';
import { grade } from '@/shared/lib/grade';
import { speak } from '@/shared/lib/speech';
import { Button, Input } from '@/shared/ui/controls';
import ExerciseHead from '@/shared/ui/ExerciseHead';

import QuizChoiceQuestion from './QuizChoiceQuestion';
import QuizFeedback, { type QuizResult } from './QuizFeedback';
import QuizSummary, { type MissedQuizItem } from './QuizSummary';

// A noun typed without its leading article is treated as a near miss rather than a mistake.
const ARTICLE =
  /^(?:(?:le|la|les|un|une|des|der|die|das|ein|eine|el|los|las|una|o|a|os|as|um|uma|il|lo|i|gli|uno)\s+|(?:l|un)['’]\s*)/i;

const gradeWord = (typed: string, answer: string): QuizResult | null => {
  const result = grade(typed, answer);
  if (result === 'empty') {
    return null;
  }
  if (result !== 'bad') {
    return result;
  }
  const bare = answer.replace(ARTICLE, '');
  return bare !== answer && grade(typed, bare) !== 'bad' ? 'article' : 'bad';
};

type WordQuizProps = {
  title: string;
  make: () => QuizItem[];
  onClose?: () => void;
  closeLabel?: string;
  empty?: string;
  review?: { title: string; none: string };
  onRoundEnd?: () => void;
  onNextRound?: () => void;
  // False on Home so a listening question waits for user action instead of auto-playing on load.
  speakAtOnce?: boolean;
};

const WordQuiz: FC<WordQuizProps> = ({
  title,
  make,
  onClose,
  closeLabel,
  empty,
  review,
  onRoundEnd,
  onNextRound,
  speakAtOnce = true,
}) => {
  const { t: tx } = useTranslation(exercises);
  const { t } = useTranslation(common);
  const names = useTranslation(learning);
  const translationOf = useTranslationLanguage();
  const [questions, setQuestions] = useState(make);
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState('');
  const [picked, setPicked] = useState<string | null>(null);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState<MissedQuizItem[]>([]);
  const input = useRef<HTMLInputElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    input.current?.focus();
  }, [index]);
  useEffect(() => {
    if (result) {
      nextButton.current?.focus();
    }
  }, [result]);

  const current = questions[index];
  const over = questions.length > 0 && !current;
  const latestRoundEnd = useRef(onRoundEnd);
  useEffect(() => {
    latestRoundEnd.current = onRoundEnd;
  }, [onRoundEnd]);
  useEffect(() => {
    if (over) {
      latestRoundEnd.current?.();
    }
  }, [over]);

  const [autoSpeak, setAutoSpeak] = useState(speakAtOnce);
  useEffect(() => {
    if (current?.kind === 'listen' && autoSpeak) {
      speak(current.word.fr, current.word.language ?? 'fr');
    }
  }, [current, autoSpeak]);

  const restart = () => {
    setAutoSpeak(true);
    setQuestions(make());
    setIndex(0);
    setScore(0);
    setMissed([]);
    setTyped('');
    setPicked(null);
    setResult(null);
  };
  const next = () => {
    setAutoSpeak(true);
    setIndex((previous) => previous + 1);
    setTyped('');
    setPicked(null);
    setResult(null);
  };
  const skipListening = () => {
    setQuestions((previous) =>
      previous.filter((item, position) => position < index || item.kind !== 'listen')
    );
    setTyped('');
  };

  const shell = (body: ReactNode) => (
    <div className="ex">
      <ExerciseHead title={title} onClose={onClose} closeLabel={closeLabel}>
        {questions.length > 0 && (
          <span className="progress">
            {Math.min(index + 1, questions.length)} / {questions.length}
          </span>
        )}
      </ExerciseHead>
      {body}
    </div>
  );

  if (!questions.length) {
    return shell(<p className="empty">{empty || tx('nothingToPractise')}</p>);
  }
  if (!current) {
    return shell(
      <QuizSummary
        score={score}
        total={questions.length}
        missed={missed}
        review={review}
        onNextRound={onNextRound ?? restart}
      />
    );
  }

  const question = current;
  const finish = (outcome: QuizResult) => {
    setResult(outcome);
    if (outcome === 'ok') {
      setScore((previous) => previous + 1);
    }
    if (outcome === 'bad') {
      setMissed((previous) => [
        ...previous,
        question.kind === 'form'
          ? {
              asked: `${question.form.inf}, ${question.form.t}${question.form.negative ? `, ${t('negative')}` : ''}`,
              answer: `${question.form.p} ${question.form.f}`,
              language: languageOfTense(question.form.t),
            }
          : {
              asked: question.word.ru,
              answer: question.word.fr,
              language: question.word.language ?? 'fr',
            },
      ]);
    }
    // Near misses show the right form without counting against the student.
    if (outcome === 'ok' || outcome === 'bad') {
      if (question.kind === 'form') {
        recordForm(
          question.form.inf,
          question.form.t,
          question.form.p,
          question.form.f,
          outcome === 'ok',
          question.form.negative
        );
      } else {
        recordWord(question.word, outcome === 'ok');
      }
    }
  };

  const language =
    question.kind === 'form' ? languageOfTense(question.form.t) : (question.word.language ?? 'fr');
  const form =
    question.kind === 'listen'
      ? dictationForm(question.word, translationOf(question.word.language))
      : null;

  let answer: string;
  if (question.kind === 'form') {
    answer = `${question.form.p} ${question.form.f}`;
  } else if (question.kind === 'pick-ru') {
    answer = question.word.ru;
  } else if (question.kind === 'gap') {
    answer = question.answer;
  } else {
    answer = question.word.fr;
  }

  const feedback = result && (
    <QuizFeedback
      question={question}
      result={result}
      answer={answer}
      language={language}
      hasMore={index + 1 < questions.length}
      nextButtonRef={nextButton}
      onNext={next}
    />
  );

  if (question.kind === 'pick-ru' || question.kind === 'pick-fr' || question.kind === 'gap') {
    return shell(
      <>
        <QuizChoiceQuestion
          question={question}
          language={language}
          rightAnswer={answer}
          picked={picked}
          result={result}
          onPick={(choice) => {
            setPicked(choice);
            finish(choice === answer ? 'ok' : 'bad');
          }}
        />
        {feedback}
      </>
    );
  }

  const check = (event: FormEvent) => {
    event.preventDefault();
    if (result) {
      return next();
    }
    const grading =
      question.kind === 'form'
        ? grade(typed, question.form.f, question.form.p)
        : gradeWord(typed, question.word.fr);
    if (grading && grading !== 'empty') {
      finish(grading);
    }
  };

  return shell(
    <>
      {question.kind === 'form' && (
        <p className="quiz-q">
          <b lang={language}>{question.form.inf}</b>, {question.form.t}
          {question.form.negative && `, ${t('negative')}`}
        </p>
      )}
      {question.kind === 'listen' && (
        <>
          <p className="quiz-word">
            <Button
              className="big"
              onClick={() => (autoSpeak ? speak(question.word.fr, language) : setAutoSpeak(true))}
            >
              {autoSpeak ? tx('listenAgain') : tx('listenFirst')}
            </Button>
          </p>
          <p className="ru-line">
            {form ? tx(`writeWhatYouHearForm.${form}`) : tx('writeWhatYouHear')}
          </p>
        </>
      )}
      {question.kind === 'define' && (
        <>
          <p className="quiz-definition" lang={language}>
            {question.definition}
          </p>
          <p className="ru-line">{tx('guessFromDefinition')}</p>
        </>
      )}
      {question.kind !== 'form' && question.kind !== 'listen' && question.kind !== 'define' && (
        <>
          <p className="quiz-word ru" lang={translationOf(question.word.language)}>
            {question.word.ru}
          </p>
          <p className="ru-line">{names.t(`typeIn.${language}`)}</p>
        </>
      )}
      <form className="quiz-input" onSubmit={check}>
        {question.kind === 'form' && (
          <span className="p" lang={language}>
            {question.form.p}
          </span>
        )}
        <Input
          ref={input}
          lang={language}
          value={typed}
          onChange={(event) => setTyped(event.target.value)}
          readOnly={!!result}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          aria-label={t('yourAnswer')}
        />
        {!result && (
          <Button variant="primary" type="submit">
            {t('check')}
          </Button>
        )}
      </form>
      {/* Only in a mixed round: a pure dictation round would become empty if skipped. */}
      {question.kind === 'listen' &&
        !result &&
        questions.some((item) => item.kind !== 'listen') && (
          <div className="row-actions">
            <Button variant="ghost" onClick={skipListening}>
              {tx('cantListen')}
            </Button>
          </div>
        )}
      {feedback}
    </>
  );
};

export default WordQuiz;
