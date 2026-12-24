import { type FC, useEffect, useRef, useState } from 'react';

import { ApiError } from '@/shared/api';
import { type Language } from '@/shared/config';
import { common, translator, useTranslation } from '@/shared/i18n';
import { Button, Note } from '@/shared/ui/controls';
import ExerciseHead from '@/shared/ui/ExerciseHead';
import WaitingFact from '@/shared/ui/WaitingFact';

import { makeExerciseText } from '../i18n/makeExercise';
import { type MadeExercise } from '../model/types';
import ExerciseRound from './ExerciseRound';

type RoundLoaderProps = {
  // the heading while it loads; the round then shows its own title
  title: string;
  language: Language;
  waiting: string;
  load: () => Promise<MadeExercise>;
  onClose: () => void;
  closeLabel?: string;
};

/** A round by Claude made when it opens and again with Create another, never saved: the waiting
    fact while Claude writes, an error with Try again, then the round. load asks for it. */
const RoundLoader: FC<RoundLoaderProps> = ({
  title,
  language,
  waiting,
  load,
  onClose,
  closeLabel,
}) => {
  const commonText = useTranslation(common);
  // counts the requests: each change asks Claude for a new round
  const [attempt, setAttempt] = useState(0);
  const [exercise, setExercise] = useState<MadeExercise | null>(null);
  const [error, setError] = useState('');
  // read when a request starts, so a new function from the parent doesn't start another
  const latestLoad = useRef(load);
  useEffect(() => {
    latestLoad.current = load;
  });

  // the current attempt's request: StrictMode runs the effect twice, and the second run waits for
  // it rather than paying Claude for another round
  const request = useRef<{ attempt: number; made: Promise<MadeExercise> } | null>(null);

  useEffect(() => {
    let alive = true;

    if (request.current?.attempt !== attempt) {
      request.current = { attempt, made: latestLoad.current() };
    }

    void request.current.made
      .then((made) => {
        if (alive) {
          setExercise(made);
        }
      })
      .catch((failure: unknown) => {
        if (!alive) {
          return;
        }

        // read at the moment of failure, so a new interface language is used
        setError(
          failure instanceof ApiError ? failure.message : translator(makeExerciseText).t('failed')
        );
      });

    return () => {
      alive = false;
    };
  }, [attempt]);

  const again = () => {
    setExercise(null);
    setError('');
    setAttempt((previous) => previous + 1);
  };

  const closeText = closeLabel ?? commonText.t('close');

  if (exercise) {
    return (
      <ExerciseRound
        exercise={exercise}
        onClose={onClose}
        onAnother={again}
        closeLabel={closeText}
      />
    );
  }

  return (
    <div className="ex made-exercise">
      <ExerciseHead title={title} onClose={onClose} closeLabel={closeText} />
      {error ? (
        <Note tone="err" role="alert">
          <p>{error}</p>
          <Button onClick={again}>{commonText.t('tryAgain')}</Button>
        </Note>
      ) : (
        <WaitingFact language={language}>{waiting}</WaitingFact>
      )}
    </div>
  );
};

export default RoundLoader;
