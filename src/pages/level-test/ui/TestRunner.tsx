import type { FC } from 'react';

import { useTranslation } from '@/shared/i18n';
import { Button } from '@/shared/ui/controls';

import { levelTest } from '../i18n/levelTest';
import { bankForKind } from '../model/banks';
import { type AnswerValue, type OptionIndex, type TestDraft } from '../model/types';
import styles from './LevelTest.module.css';

const LETTERS = ['A', 'B', 'C', 'D'] as const;

type TestRunnerProps = {
  draft: TestDraft;
  onAnswer: (questionId: string, answer: AnswerValue, advance: boolean) => void;
  onNavigate: (nextIndex: number) => void;
  onFinish: () => void;
  onExit: () => void;
};

const TestRunner: FC<TestRunnerProps> = ({ draft, onAnswer, onNavigate, onFinish, onExit }) => {
  const { t, locale } = useTranslation(levelTest);
  const bank = bankForKind(draft.kind);
  const byId = new Map(bank.map((question) => [question.id, question]));
  const total = draft.items.length;
  const currentItem = draft.items[draft.index];
  const question = currentItem ? byId.get(currentItem.questionId) : undefined;

  if (!currentItem || !question) {
    return null;
  }

  const hasAnswered = Object.prototype.hasOwnProperty.call(draft.answers, question.id);
  const chosen: AnswerValue | undefined = hasAnswered ? draft.answers[question.id] : undefined;
  const answeredCount = Object.keys(draft.answers).length;
  const isLast = draft.index === total - 1;
  const allAnswered = answeredCount === total;
  const progressPercent = Math.round((answeredCount / total) * 100);

  const pick = (value: AnswerValue) => {
    onAnswer(question.id, value, !isLast);
  };

  return (
    <div className={styles.runner}>
      <div className={styles['view-head']}>
        <h1>{t(`${draft.kind}.title`)}</h1>
        <span className="progress">
          {t('progress', {
            current: (draft.index + 1).toLocaleString(locale),
            total: total.toLocaleString(locale),
          })}
        </span>
        <Button variant="ghost" onClick={onExit}>
          {t('saveAndExit')}
        </Button>
      </div>

      <div
        className={styles['progress-track']}
        role="progressbar"
        aria-valuenow={answeredCount}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-label={t('progress', { current: draft.index + 1, total })}
      >
        <div className={styles['progress-fill']} style={{ width: `${progressPercent}%` }} />
      </div>

      <p className="hint">{t('examHint')}</p>

      <p className={styles.prompt} lang="fr">
        {question.prompt}
      </p>

      <div className={styles.options} role="group" aria-label={t('answerOptions')}>
        {currentItem.optionOrder.map((originalIndex: OptionIndex, displayIndex: number) => {
          const text = question.options[originalIndex];
          const isSelected = hasAnswered && chosen === originalIndex;
          return (
            <Button
              key={originalIndex}
              variant="unstyled"
              className={styles.option}
              aria-pressed={isSelected}
              onClick={() => pick(originalIndex)}
            >
              <span className={styles['option-letter']} aria-hidden="true">
                {LETTERS[displayIndex]}
              </span>
              <span lang="fr">{text}</span>
            </Button>
          );
        })}
      </div>

      <div className={styles['dont-know-row']}>
        <Button
          variant="unstyled"
          className={styles['dont-know']}
          aria-pressed={hasAnswered && chosen === null}
          onClick={() => pick(null)}
        >
          {t('dontKnow')}
        </Button>
      </div>

      <div className={styles['runner-nav']}>
        <Button
          variant="ghost"
          disabled={draft.index === 0}
          onClick={() => onNavigate(draft.index - 1)}
        >
          {t('previous')}
        </Button>
        {isLast || allAnswered ? (
          <Button variant="primary" disabled={!allAnswered} onClick={onFinish}>
            {t('finishTest')}
          </Button>
        ) : (
          <Button
            variant="ghost"
            disabled={!hasAnswered}
            onClick={() => onNavigate(draft.index + 1)}
          >
            {t('next')}
          </Button>
        )}
      </div>
    </div>
  );
};

export default TestRunner;
