import { type FC, useState } from 'react';

import { useTranslation } from '@/shared/i18n';
import { Button, Note } from '@/shared/ui/controls';

import { b1PreparationText } from '../i18n/b1Preparation';
import { listeningDocuments } from '../model/b1Listening';
import { type B1Question, B1_EXAM } from '../model/b1Preparation';
import { readingExercises } from '../model/b1Reading';
import B1AudioDocument from './B1AudioDocument';
import B1ObjectiveQuestion from './B1ObjectiveQuestion';
import styles from './B1Preparation.module.css';
import B1Timer from './B1Timer';

type B1ComprehensionProps = {
  kind: 'listening' | 'reading';
  onScore: (score: number | null) => void;
};

type Exercise = {
  title: string;
  instruction: string;
  documents: readonly {
    title?: string;
    paragraphs?: readonly string[];
    questions: readonly B1Question[];
  }[];
};

const listeningExercises: readonly Exercise[] = listeningDocuments.map((document) => ({
  title: document.title,
  instruction: document.instruction,
  documents: [{ questions: document.questions }],
}));

const answerKey = (exercise: number, document: number, question: number) =>
  `${exercise}-${document}-${question}`;

const B1Comprehension: FC<B1ComprehensionProps> = ({ kind, onScore }) => {
  const { t } = useTranslation(b1PreparationText);
  const [active, setActive] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checked, setChecked] = useState(false);

  const isListening = kind === 'listening';
  const exercises = isListening ? listeningExercises : readingExercises;
  const questions = exercises.flatMap((exercise, exerciseIndex) =>
    exercise.documents.flatMap((document, documentIndex) =>
      document.questions.map((question, questionIndex) => ({
        question,
        key: answerKey(exerciseIndex, documentIndex, questionIndex),
      }))
    )
  );
  const score = questions.reduce(
    (total, { question, key }) => total + (answers[key] === question.answer ? question.points : 0),
    0
  );
  const exercise = exercises[active];
  const audio = isListening ? listeningDocuments[active] : undefined;

  if (!exercise) {
    return null;
  }

  const firstQuestionIndex = exercises
    .slice(0, active)
    .reduce(
      (total, part) =>
        total + part.documents.reduce((sum, document) => sum + document.questions.length, 0),
      0
    );

  const reset = () => {
    setAnswers({});
    setChecked(false);
    setActive(0);
    onScore(null);
  };

  return (
    <div className={styles.exercise}>
      {isListening && <Note>{t('audioTraining')}</Note>}
      {!checked && (
        <B1Timer minutes={isListening ? B1_EXAM.listeningMinutes : B1_EXAM.readingMinutes} />
      )}
      <div className={styles['exercise-tabs']} role="group" aria-label={t('exercises')}>
        {exercises.map((item, index) => {
          const points = item.documents.reduce(
            (sum, document) =>
              sum + document.questions.reduce((total, question) => total + question.points, 0),
            0
          );

          return (
            <Button
              key={item.title}
              variant={active === index ? 'primary' : 'ghost'}
              aria-pressed={active === index}
              onClick={() => setActive(index)}
            >
              <span lang="fr">{item.title.split(' — ')[0]}</span> · {t('points', { count: points })}
            </Button>
          );
        })}
      </div>
      <h3 lang="fr">{exercise.title}</h3>
      <p lang="fr">{exercise.instruction}</p>
      {audio && <B1AudioDocument key={active} document={audio} checked={checked} />}
      {exercise.documents.map((document, documentIndex) => {
        const offset =
          firstQuestionIndex +
          exercise.documents
            .slice(0, documentIndex)
            .reduce((total, entry) => total + entry.questions.length, 0);

        return (
          <section key={document.title ?? active} className={styles.group}>
            {document.title && (
              <article lang="fr" className={styles.source}>
                <h4>{document.title}</h4>
                {document.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </article>
            )}
            <div className={!isListening && active === 0 ? styles['criteria-grid'] : styles.group}>
              {document.questions.map((question, questionIndex) => {
                const key = answerKey(active, documentIndex, questionIndex);

                return (
                  <B1ObjectiveQuestion
                    key={key}
                    question={question}
                    index={offset + questionIndex + 1}
                    selected={answers[key]}
                    checked={checked}
                    compact={!isListening && active === 0}
                    onSelect={(answer) =>
                      setAnswers((previous) => ({ ...previous, [key]: answer }))
                    }
                  />
                );
              })}
            </div>
          </section>
        );
      })}
      <div className={styles['section-result']}>
        <span role="status">
          {t('progress', { done: Object.keys(answers).length, total: questions.length })}
        </span>
        {checked ? (
          <>
            <strong role="status" className={styles['score-value']}>
              {t('score', { score, total: B1_EXAM.maximumSectionScore })}
            </strong>
            <Button onClick={reset}>{t('retry')}</Button>
          </>
        ) : (
          <>
            <small>{t('unanswered')}</small>
            <Button
              variant="primary"
              onClick={() => {
                setChecked(true);
                onScore(score);
              }}
            >
              {t('check')}
            </Button>
          </>
        )}
      </div>
    </div>
  );
};

export default B1Comprehension;
