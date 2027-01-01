import { type FC, useState } from 'react';

import { common, useTranslation } from '@/shared/i18n';
import { Button } from '@/shared/ui/controls';

import { b1PreparationText } from '../i18n/b1Preparation';
import { readingTopic } from '../model/b1Preparation';
import styles from './B1Preparation.module.css';

const B1Reading: FC = () => {
  const { t } = useTranslation(b1PreparationText);
  const commonText = useTranslation(common);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);

  const score = readingTopic.questions.filter(
    (question, index) => answers[index] === question.answer
  ).length;

  return (
    <div className={styles.exercise}>
      <article lang="fr" className={styles.source}>
        <h3>{readingTopic.title}</h3>
        {readingTopic.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </article>
      {readingTopic.questions.map((question, index) => (
        <fieldset className={styles.question} key={question.prompt} lang="fr">
          <legend>
            {index + 1}. {question.prompt}
          </legend>
          <div className="choices">
            {question.options.map((option, position) => (
              <Button
                key={option}
                variant="unstyled"
                className={`choice ${checked && position === question.answer ? 'ok' : ''} ${checked && answers[index] === position && position !== question.answer ? 'bad' : ''}`.trim()}
                aria-pressed={answers[index] === position}
                disabled={checked}
                onClick={() => setAnswers((previous) => ({ ...previous, [index]: position }))}
              >
                {option}
              </Button>
            ))}
          </div>
          {checked && (
            <p
              lang="fr"
              className={`feedback ${answers[index] === question.answer ? 'ok' : 'bad'}`}
              role="status"
            >
              {question.explanation}
            </p>
          )}
        </fieldset>
      ))}
      {checked ? (
        <>
          <p role="status" className="score">
            {commonText.t('scoreLine', { score, total: readingTopic.questions.length })}
          </p>
          <Button
            onClick={() => {
              setAnswers({});
              setChecked(false);
            }}
          >
            {commonText.t('tryAgain')}
          </Button>
        </>
      ) : (
        <Button
          variant="primary"
          disabled={Object.keys(answers).length !== readingTopic.questions.length}
          onClick={() => setChecked(true)}
        >
          {t('check')}
        </Button>
      )}
    </div>
  );
};

export default B1Reading;
