import type { FC } from 'react';

import { Button } from '@/shared/ui/controls';

import type { B1Question } from '../model/b1Preparation';
import styles from './B1Preparation.module.css';

type B1ObjectiveQuestionProps = {
  question: B1Question;
  index: number;
  selected: number | undefined;
  checked: boolean;
  compact?: boolean;
  onSelect: (answer: number) => void;
};

const B1ObjectiveQuestion: FC<B1ObjectiveQuestionProps> = ({
  question,
  index,
  selected,
  checked,
  compact = false,
  onSelect,
}) => {
  return (
    <fieldset className={compact ? styles['criterion-row'] : styles.question} lang="fr">
      <legend className={compact ? styles['criterion-legend'] : undefined}>
        {index}. {question.prompt}{' '}
        <span className={styles.points}>{question.points.toLocaleString('fr-FR')} pt(s)</span>
      </legend>
      {compact && (
        <div className={styles['criterion-title']} aria-hidden="true">
          <strong>
            {index}. {question.prompt}
          </strong>
          <span className={styles.points}>{question.points.toLocaleString('fr-FR')} pt(s)</span>
        </div>
      )}
      <div className={compact ? styles['criterion-options'] : styles.choices}>
        {question.options.map((option, position) => (
          <Button
            key={option}
            variant="unstyled"
            className={`${styles.option} ${checked && position === question.answer ? styles.correct : ''} ${checked && selected === position && position !== question.answer ? styles.incorrect : ''}`.trim()}
            aria-pressed={selected === position}
            disabled={checked}
            onClick={() => onSelect(position)}
          >
            {option}
          </Button>
        ))}
      </div>
      {checked && (
        <p
          className={`${styles.explanation} ${selected === question.answer ? styles.correct : styles.incorrect}`}
        >
          <strong>{question.options[question.answer]}</strong> — {question.explanation}
        </p>
      )}
    </fieldset>
  );
};

export default B1ObjectiveQuestion;
