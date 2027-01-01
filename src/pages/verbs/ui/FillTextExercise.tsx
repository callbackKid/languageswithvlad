import { type FC, Fragment, useEffect, useState } from 'react';

import { common, exercises, useTranslation } from '@/shared/i18n';
import { type Grade, grade } from '@/shared/lib/grade';
import { stopSpeaking } from '@/shared/lib/speech';
import { Button, Input } from '@/shared/ui/controls';
import ExerciseHead from '@/shared/ui/ExerciseHead';
import Speak from '@/shared/ui/Speak';

import { verbsText } from '../i18n/verbs';
import { type FillDialogueTurn, type FillTextExerciseData } from '../model/frenchVerbs';
import styles from './Verbs.module.css';

type FillTextExerciseProps = {
  verbTitle: string;
  data: FillTextExerciseData;
  onClose: () => void;
};

const collectAnswers = (data: FillTextExerciseData): string[] =>
  data.turns.flatMap((turn) => turn.answers);

const formatTurnText = (turn: FillDialogueTurn): string =>
  turn.segments
    .map((segment, index) => segment + (turn.answers[index] ?? ''))
    .join('')
    .replace(/\s*\([^)]*\)/g, '');

const FillTextExercise: FC<FillTextExerciseProps> = ({ verbTitle, data, onClose }) => {
  const { t } = useTranslation(verbsText);
  const commonText = useTranslation(common);
  const exerciseText = useTranslation(exercises);
  const [values, setValues] = useState<string[]>(() => collectAnswers(data).map(() => ''));
  const [grades, setGrades] = useState<Grade[] | null>(null);

  useEffect(() => () => stopSpeaking(), []);

  const allAnswers = collectAnswers(data);
  const turnOffsets = data.turns.map((_turn, turnIndex) =>
    data.turns
      .slice(0, turnIndex)
      .reduce((total, previousTurn) => total + previousTurn.answers.length, 0)
  );

  const check = () => {
    setGrades(allAnswers.map((answer, index) => grade(values[index] ?? '', answer)));
  };

  const reset = () => {
    stopSpeaking();
    setValues(allAnswers.map(() => ''));
    setGrades(null);
  };

  const score = grades
    ? grades.filter((result) => result === 'ok' || result === 'accent').length
    : 0;
  const fullText = data.turns.map(formatTurnText).join(' ');

  return (
    <div className="ex">
      <ExerciseHead
        title={`${t('fillTextTitle')} — ${verbTitle}`}
        onClose={onClose}
        closeLabel={t('backToVerb')}
      />
      <p className="hint">{t('fillTextHint')}</p>
      <h3 className={styles['dialogue-title']} lang="fr">
        {data.title}
      </h3>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          check();
        }}
      >
        <dl className={styles['fill-dialogue']} lang="fr">
          {data.turns.map((turn, turnIndex) => {
            const offset = turnOffsets[turnIndex] ?? 0;

            return (
              <div key={`${turnIndex}-${turn.who}`} className={styles['fill-turn']}>
                <dt>{turn.who}</dt>
                <dd className={styles['fill-turn-line']}>
                  <p className={styles['fill-sentence']}>
                    {turn.segments.map((segment, segmentIndex) => {
                      const answer = turn.answers[segmentIndex];
                      const globalIndex = offset + segmentIndex;
                      const result = grades?.[globalIndex];
                      let stateClass = '';

                      if (result === 'ok') {
                        stateClass = styles['inline-ok'] ?? '';
                      } else if (result === 'accent') {
                        stateClass = styles['inline-warn'] ?? '';
                      } else if (result) {
                        stateClass = styles['inline-bad'] ?? '';
                      }

                      return (
                        <Fragment key={segmentIndex}>
                          {segment}
                          {answer !== undefined && (
                            <span className={styles['inline-slot']}>
                              <Input
                                className={`${styles['inline-input']} ${stateClass}`.trim()}
                                lang="fr"
                                value={values[globalIndex] ?? ''}
                                readOnly={grades !== null}
                                onChange={(event) => {
                                  const next = [...values];
                                  next[globalIndex] = event.target.value;
                                  setValues(next);
                                }}
                                autoComplete="off"
                                autoCapitalize="off"
                                autoCorrect="off"
                                spellCheck={false}
                                aria-label={`${globalIndex + 1}. ${commonText.t('yourAnswer')}`}
                              />
                              {grades !== null && result !== 'ok' && (
                                <span className={styles['inline-answer']}>({answer})</span>
                              )}
                            </span>
                          )}
                        </Fragment>
                      );
                    })}
                  </p>
                  {grades !== null && <Speak text={formatTurnText(turn)} language="fr" />}
                </dd>
              </div>
            );
          })}
        </dl>
        {grades === null ? (
          <div className="row-actions">
            <Button type="submit" variant="primary">
              {exerciseText.t('checkAnswers')}
            </Button>
          </div>
        ) : (
          <div className="feedback" role="status">
            <p className="score">
              {commonText.t('scoreLine', { score, total: allAnswers.length })}{' '}
              <Speak text={fullText} language="fr" label={t('listenText')} />
            </p>
            <div className="row-actions">
              <Button variant="primary" onClick={reset}>
                {t('again')}
              </Button>
              <Button onClick={onClose}>{t('backToVerb')}</Button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default FillTextExercise;
