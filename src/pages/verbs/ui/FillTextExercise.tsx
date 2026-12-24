import { type FC, Fragment, useState } from 'react';

import { common, exercises, useTranslation } from '@/shared/i18n';
import { type Grade, grade } from '@/shared/lib/grade';
import { Button, Input } from '@/shared/ui/controls';
import ExerciseHead from '@/shared/ui/ExerciseHead';
import Speak from '@/shared/ui/Speak';

import { verbsText } from '../i18n/verbs';
import { type FillTextExerciseData } from '../model/frenchVerbs';
import styles from './Verbs.module.css';

type FillTextExerciseProps = {
  verbTitle: string;
  data: FillTextExerciseData;
  onClose: () => void;
};

const FillTextExercise: FC<FillTextExerciseProps> = ({ verbTitle, data, onClose }) => {
  const { t } = useTranslation(verbsText);
  const commonText = useTranslation(common);
  const exerciseText = useTranslation(exercises);
  const [values, setValues] = useState<string[]>(() => data.answers.map(() => ''));
  const [grades, setGrades] = useState<Grade[] | null>(null);

  const check = () => {
    setGrades(data.answers.map((answer, index) => grade(values[index] ?? '', answer)));
  };

  const reset = () => {
    setValues(data.answers.map(() => ''));
    setGrades(null);
  };

  const score = grades
    ? grades.filter((result) => result === 'ok' || result === 'accent').length
    : 0;
  const fullText = data.segments
    .map((segment, index) => segment + (data.answers[index] ?? ''))
    .join('')
    .replace(/\s*\([^)]*\)/g, '');

  return (
    <div className="ex">
      <ExerciseHead
        title={`${t('fillTextTitle')} — ${verbTitle}`}
        onClose={onClose}
        closeLabel={t('backToVerb')}
      />
      <p className="hint">{t('fillTextHint')}</p>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          check();
        }}
      >
        <p className={styles['fill-text']} lang="fr">
          {data.segments.map((segment, index) => {
            const answer = data.answers[index];
            const result = grades?.[index];
            let stateClass = '';

            if (result === 'ok') {
              stateClass = styles['inline-ok'] ?? '';
            } else if (result === 'accent') {
              stateClass = styles['inline-warn'] ?? '';
            } else if (result) {
              stateClass = styles['inline-bad'] ?? '';
            }

            return (
              <Fragment key={index}>
                {segment}
                {answer !== undefined && (
                  <span className={styles['inline-slot']}>
                    <Input
                      className={`${styles['inline-input']} ${stateClass}`.trim()}
                      lang="fr"
                      value={values[index] ?? ''}
                      readOnly={grades !== null}
                      onChange={(event) => {
                        const next = [...values];
                        next[index] = event.target.value;
                        setValues(next);
                      }}
                      autoComplete="off"
                      autoCapitalize="off"
                      autoCorrect="off"
                      spellCheck={false}
                      aria-label={`${index + 1}. ${commonText.t('yourAnswer')}`}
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
        {grades === null ? (
          <div className="row-actions">
            <Button type="submit" variant="primary">
              {exerciseText.t('checkAnswers')}
            </Button>
          </div>
        ) : (
          <div className="feedback" role="status">
            <p className="score">
              {commonText.t('scoreLine', { score, total: data.answers.length })}{' '}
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
