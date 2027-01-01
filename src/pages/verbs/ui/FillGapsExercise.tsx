import { type FC, useEffect, useState } from 'react';

import { common, exercises, useTranslation } from '@/shared/i18n';
import { type Grade, grade } from '@/shared/lib/grade';
import { stopSpeaking } from '@/shared/lib/speech';
import { Button, Input } from '@/shared/ui/controls';
import ExerciseHead from '@/shared/ui/ExerciseHead';
import Speak from '@/shared/ui/Speak';

import { verbsText } from '../i18n/verbs';
import { type FillGapItem } from '../model/frenchVerbs';
import styles from './Verbs.module.css';

type FillGapsExerciseProps = {
  verbTitle: string;
  items: FillGapItem[];
  onClose: () => void;
};

const FillGapsExercise: FC<FillGapsExerciseProps> = ({ verbTitle, items, onClose }) => {
  const { t } = useTranslation(verbsText);
  const commonText = useTranslation(common);
  const exerciseText = useTranslation(exercises);
  const [values, setValues] = useState<string[]>(() => items.map(() => ''));
  const [grades, setGrades] = useState<Grade[] | null>(null);

  useEffect(() => () => stopSpeaking(), []);

  const check = () => {
    setGrades(items.map((item, index) => grade(values[index] ?? '', item.answer)));
  };

  const reset = () => {
    stopSpeaking();
    setValues(items.map(() => ''));
    setGrades(null);
  };

  const score = grades
    ? grades.filter((result) => result === 'ok' || result === 'accent').length
    : 0;

  return (
    <div className="ex">
      <ExerciseHead
        title={`${t('fillGapsTitle')} — ${verbTitle}`}
        onClose={onClose}
        closeLabel={t('backToVerb')}
      />
      <p className="hint">{t('fillGapsHint')}</p>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          check();
        }}
      >
        <ol className={styles['gap-list']}>
          {items.map((item, index) => {
            const result = grades?.[index];
            let stateClass = '';

            if (result === 'ok') {
              stateClass = styles['inline-ok'] ?? '';
            } else if (result === 'accent') {
              stateClass = styles['inline-warn'] ?? '';
            } else if (result) {
              stateClass = styles['inline-bad'] ?? '';
            }

            const sentence = `${item.before}${item.answer}${item.after}`.replace(
              /\s*\([^)]*\)$/,
              ''
            );

            return (
              <li key={index} className={styles['gap-row']}>
                <div className={styles['gap-line']} lang="fr">
                  <span>{item.before}</span>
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
                  <span>{item.after}</span>
                  {grades !== null && <Speak text={sentence} language="fr" />}
                </div>
                {result === 'accent' && (
                  <p className={styles['gap-hint-warn']}>
                    {exerciseText.t('mindAccents', { form: item.answer })}
                  </p>
                )}
                {(result === 'bad' || result === 'empty') && (
                  <p className={styles['gap-hint-bad']}>
                    {commonText.rich(
                      'answerIs',
                      { b: (chunk) => <b lang="fr">{chunk}</b> },
                      { answer: item.answer }
                    )}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        {grades === null ? (
          <div className="row-actions">
            <Button type="submit" variant="primary">
              {exerciseText.t('checkAnswers')}
            </Button>
          </div>
        ) : (
          <div className="feedback" role="status">
            <p className="score">{commonText.t('scoreLine', { score, total: items.length })}</p>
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

export default FillGapsExercise;
