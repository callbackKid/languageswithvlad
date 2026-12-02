import { startTransition, useActionState, useState } from 'react';

import { api, ApiError } from '@/shared/api';
import {
  asLanguage,
  getSettings,
  type Language,
  type Level,
  LEVELS,
  translationLanguage,
} from '@/shared/config';
import { common, translator, useTranslation } from '@/shared/i18n';
import { loadChecked, save } from '@/shared/lib/storage';
import { Button, Input, Select } from '@/shared/ui/controls';
import WaitingFact from '@/shared/ui/WaitingFact';

import { makeExerciseText } from '../i18n/makeExercise';
import { normalizeExercise } from '../model/normalize';
import { type MadeExercise } from '../model/types';
import ExerciseRound from './ExerciseRound';
import styles from './MakeExercise.module.css';

// the last exercise made, kept on this device so a reload during the lesson doesn't lose it
const LAST_KEY = 'exercise:last';
// keep in step with MIN_ / MAX_ / DEFAULT_EXERCISE_QUESTIONS in api/analyze.ts
const QUESTION_COUNTS = [5, 8, 10, 15] as const;
const DEFAULT_COUNT = 8;
// the longest grammar point; keep in step with MAX_GRAMMAR_LENGTH in api/analyze.ts
const MAX_GRAMMAR_LENGTH = 200;

// The saved exercise, checked; null when there is none or it can't be used.
const readLast = (): MadeExercise | null =>
  loadChecked(LAST_KEY, (raw) => {
    try {
      return normalizeExercise(
        raw,
        asLanguage((raw as { language?: unknown } | null)?.language),
        'ru'
      );
    } catch {
      return null;
    }
  });

/** The exercise maker in lesson mode, for the teacher and the student alike: grammar and/or the lesson's words, a level and a
    number of questions; Claude writes a mixed round (choose, fill the gap, translate) that the
    student then does right here, each answer checked and explained. */
const MakeExercise = ({
  language,
  words,
  lessonNumber,
}: {
  language: Language;
  // the newest lesson's words, the ones the exercise can practise
  words: string[];
  lessonNumber: number | null;
}) => {
  const { t } = useTranslation(makeExerciseText);
  const commonText = useTranslation(common);
  const [grammar, setGrammar] = useState('');
  const [useWords, setUseWords] = useState(words.length > 0);
  const [level, setLevel] = useState<Level>(() => getSettings().levels[language]);
  const [count, setCount] = useState(DEFAULT_COUNT);
  const [exercise, setExercise] = useState<MadeExercise | null>(readLast);
  const [isRunning, setRunning] = useState(false);

  const practised = useWords ? words : [];
  const canMake = !!grammar.trim() || practised.length > 0;

  const [error, make, isMaking] = useActionState(async (previousError: string | null) => {
    if (!canMake) {
      return previousError;
    }
    try {
      const made = normalizeExercise(
        await api.exercise({ language, level, grammar: grammar.trim(), words: practised, count }),
        language,
        translationLanguage(language)
      );
      save(LAST_KEY, made);
      setExercise(made);
      setRunning(true);
      return null;
    } catch (failure) {
      // read at the moment of failure, so a new interface language is used
      return failure instanceof ApiError
        ? failure.message
        : translator(makeExerciseText).t('failed');
    }
  }, null);

  if (exercise && isRunning) {
    return <ExerciseRound exercise={exercise} onClose={() => setRunning(false)} />;
  }

  return (
    <>
      <p className="hint">{t('hint')}</p>
      <form className={styles['make-exercise']} action={make}>
        <fieldset className={styles['make-exercise-what']}>
          <legend>{t('practise')}</legend>
          <label className="form-field">
            <span>{t('grammar')}</span>
            <Input
              type="text"
              lang={language}
              value={grammar}
              maxLength={MAX_GRAMMAR_LENGTH}
              placeholder={t('grammarPlaceholder')}
              onChange={(event) => setGrammar(event.target.value)}
            />
          </label>
          <label className="check">
            <Input
              type="checkbox"
              checked={useWords}
              disabled={!words.length}
              onChange={(event) => setUseWords(event.target.checked)}
            />
            {words.length && lessonNumber !== null
              ? t('words', { n: lessonNumber, count: words.length })
              : t('noWords')}
          </label>
        </fieldset>
        <div className={styles['make-exercise-row']}>
          <div className="seg" role="group" aria-label={t('level')}>
            {LEVELS.map((candidate) => (
              <Button
                variant="unstyled"
                key={candidate}
                aria-pressed={level === candidate}
                onClick={() => setLevel(candidate)}
              >
                {candidate}
              </Button>
            ))}
          </div>
          <label className={styles['make-exercise-count']}>
            <span>{t('count')}</span>
            <Select value={count} onChange={(event) => setCount(Number(event.target.value))}>
              {QUESTION_COUNTS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
          </label>
        </div>
        {!canMake && <p className="hint">{t('pickSomething')}</p>}
        <div className="row-actions">
          <Button type="submit" variant="primary" disabled={!canMake || isMaking}>
            {t('make')}
          </Button>
          {exercise && !isMaking && (
            <Button onClick={() => setRunning(true)}>
              {t('openLast', { title: exercise.title || '…' })}
            </Button>
          )}
        </div>
      </form>
      {isMaking && <WaitingFact language={language}>{t('making', { count })}</WaitingFact>}
      {error !== null && !isMaking && (
        <div className="note err" role="alert">
          <p>{error}</p>
          <Button disabled={!canMake} onClick={() => startTransition(() => make())}>
            {commonText.t('tryAgain')}
          </Button>
        </div>
      )}
    </>
  );
};

export default MakeExercise;
