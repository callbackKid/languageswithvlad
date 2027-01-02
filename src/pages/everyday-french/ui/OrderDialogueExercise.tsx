import { X, ArrowDown, ArrowUp } from 'lucide-react';
import { type FC, useEffect, useState } from 'react';

import { useTranslationLanguage } from '@/shared/config';
import { common, exercises, translator, useTranslation } from '@/shared/i18n';
import { stopSpeaking } from '@/shared/lib/speech';
import { Button, IconButton } from '@/shared/ui/controls';
import ExerciseHead from '@/shared/ui/ExerciseHead';
import Speak from '@/shared/ui/Speak';

import { everydayFrenchText } from '../i18n/everydayFrench';
import {
  type OrderDialogueLine,
  type OrderDialogueRound,
  buildOrderDialogueRounds,
  gradeOrderDialogue,
  reshuffleOrderRound,
} from '../model/orderDialogue';
import {
  type RoundScore,
  nextUncheckedRound,
  practiceDialogueRound,
  totalRoundScores,
} from '../model/round';
import type { EverydayDialogue } from '../model/types';
import DialoguePicker, { type RoundStatus } from './DialoguePicker';
import styles from './EverydayExercises.module.css';
import ExerciseOutcome, { type NextLessonLink } from './ExerciseOutcome';

type OrderDialogueExerciseProps = {
  language: 'en' | 'fr';
  lessonTitle: string;
  dialogues: readonly EverydayDialogue[];
  masteredBanner?: string;
  nextLesson?: NextLessonLink;
  onComplete?: (result: { score: number; total: number }) => void;
  onClose: () => void;
};

const OrderDialogueExercise: FC<OrderDialogueExerciseProps> = ({
  language,
  lessonTitle,
  dialogues,
  masteredBanner,
  nextLesson,
  onComplete,
  onClose,
}) => {
  const { t } = useTranslation(everydayFrenchText);
  const translationLanguage = useTranslationLanguage()(language);

  const instructions = translator(everydayFrenchText, translationLanguage);

  const exerciseText = useTranslation(exercises);
  const commonText = useTranslation(common);
  const [rounds, setRounds] = useState<OrderDialogueRound[]>(() =>
    buildOrderDialogueRounds(practiceDialogueRound(dialogues, language))
  );
  const [roundIndex, setRoundIndex] = useState(0);
  const [placed, setPlaced] = useState<OrderDialogueLine[]>([]);
  const [results, setResults] = useState<boolean[] | null>(null);
  const [scores, setScores] = useState<Map<number, RoundScore>>(() => new Map());
  const [finished, setFinished] = useState(false);

  useEffect(() => () => stopSpeaking(), []);

  const current = rounds[roundIndex];

  const selectRound = (nextIndex: number) => {
    stopSpeaking();
    setRoundIndex(nextIndex);
    setPlaced([]);
    setResults(null);
  };

  const retryRound = () => {
    stopSpeaking();
    setRounds((previous) =>
      previous.map((round, index) => (index === roundIndex ? reshuffleOrderRound(round) : round))
    );
    setScores((previous) => {
      const next = new Map(previous);
      next.delete(roundIndex);

      return next;
    });
    setPlaced([]);
    setResults(null);
  };

  const restart = () => {
    stopSpeaking();
    setRounds(buildOrderDialogueRounds(practiceDialogueRound(dialogues, language)));
    setRoundIndex(0);
    setPlaced([]);
    setResults(null);
    setScores(new Map());
    setFinished(false);
  };

  if (finished || !current) {
    const totals = totalRoundScores(scores);

    return (
      <ExerciseOutcome
        title={`${t('orderTitle')} — ${lessonTitle}`}
        score={totals.right}
        total={totals.total}
        {...(masteredBanner ? { masteredBanner } : {})}
        {...(nextLesson ? { nextLesson } : {})}
        onRestart={restart}
        onClose={onClose}
      />
    );
  }

  const placedIds = new Set(placed.map((line) => line.id));
  const remaining = current.shuffled.filter((line) => !placedIds.has(line.id));
  const allPlaced = remaining.length === 0;
  const roundScore = results ? results.filter(Boolean).length : 0;
  const allRight = results !== null && roundScore === current.expected.length;
  const nextIndex = nextUncheckedRound(rounds.length, roundIndex, scores);
  const statuses = new Map<number, RoundStatus>(
    [...scores].map(([index, { right, total }]) => [index, right === total ? 'ok' : 'bad'])
  );

  const addLine = (line: OrderDialogueLine) => {
    if (results !== null) {
      return;
    }

    setPlaced((previous) => [...previous, line]);
  };

  const removeLine = (index: number) => {
    if (results !== null) {
      return;
    }

    setPlaced((previous) => previous.filter((_line, currentIndex) => currentIndex !== index));
  };

  const moveLine = (index: number, delta: -1 | 1) => {
    if (results !== null) {
      return;
    }

    const target = index + delta;

    if (target < 0 || target >= placed.length) {
      return;
    }

    setPlaced((previous) => {
      const next = [...previous];
      const moved = next[index];
      const swapped = next[target];

      if (!moved || !swapped) {
        return previous;
      }

      next[index] = swapped;
      next[target] = moved;

      return next;
    });
  };

  const check = () => {
    if (!allPlaced || results !== null) {
      return;
    }

    const graded = gradeOrderDialogue(placed, current.expected);
    setResults(graded);
    setScores((previous) =>
      new Map(previous).set(roundIndex, {
        right: graded.filter(Boolean).length,
        total: graded.length,
      })
    );
  };

  const advance = () => {
    if (nextIndex === null) {
      stopSpeaking();
      const totals = totalRoundScores(scores);
      setFinished(true);
      onComplete?.({ score: totals.right, total: totals.total });

      return;
    }

    selectRound(nextIndex);
  };

  return (
    <div className="ex">
      <ExerciseHead
        title={`${t('orderTitle')} — ${lessonTitle}`}
        onClose={onClose}
        closeLabel={t('backToTopic')}
      >
        <span className="progress">
          {t('progress', { current: roundIndex + 1, total: rounds.length })}
        </span>
      </ExerciseHead>
      <p className="hint" lang={translationLanguage}>
        {instructions.t('orderHint')}
      </p>
      <DialoguePicker
        label={t('chooseDialogue')}
        titles={rounds.map((round) => round.title)}
        currentIndex={roundIndex}
        statuses={statuses}
        onSelect={selectRound}
      />
      <h3 className={styles['dialogue-title']} lang={language}>
        {current.title}
      </h3>
      {current.context && (
        <p className="hint" lang={translationLanguage}>
          {current.context[translationLanguage]}
        </p>
      )}

      <section aria-label={t('orderYourDialogue')} className={styles.block}>
        <p className={styles.label}>{t('orderYourDialogue')}</p>
        {placed.length === 0 ? (
          <p className={styles['empty-slot']}>{t('orderEmpty')}</p>
        ) : (
          <ol className={styles['placed-list']}>
            {placed.map((line, index) => {
              const verdict = results?.[index];
              let stateClass = '';

              if (verdict === true) {
                stateClass = styles['line-ok'] ?? '';
              } else if (verdict === false) {
                stateClass = styles['line-bad'] ?? '';
              }

              return (
                <li key={line.id} className={`${styles['placed-item']} ${stateClass}`.trim()}>
                  <span className={styles['line-num']} aria-hidden="true">
                    {index + 1}.
                  </span>
                  <span className={styles['line-text']} lang={language}>
                    {language === 'en' && <strong>{line.who}: </strong>}
                    {line.text}
                    {verdict === true && (
                      <span className={styles.translation} lang={translationLanguage}>
                        {line.translation[translationLanguage]}
                      </span>
                    )}
                  </span>
                  <div className={styles['line-actions']}>
                    <Speak text={line.text} language={language} />
                    {results === null && (
                      <>
                        <IconButton
                          className={styles['order-action']}
                          label={t('orderMoveUp')}
                          disabled={index === 0}
                          onClick={() => moveLine(index, -1)}
                        >
                          <ArrowUp size={15} aria-hidden="true" />
                        </IconButton>
                        <IconButton
                          className={styles['order-action']}
                          label={t('orderMoveDown')}
                          disabled={index === placed.length - 1}
                          onClick={() => moveLine(index, 1)}
                        >
                          <ArrowDown size={15} aria-hidden="true" />
                        </IconButton>
                        <IconButton
                          className={styles['order-action']}
                          label={t('orderRemove')}
                          onClick={() => removeLine(index)}
                        >
                          <X size={15} aria-hidden="true" />
                        </IconButton>
                      </>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </section>

      {remaining.length > 0 && (
        <section aria-label={t('orderBank')} className={styles.block}>
          <p className={styles.label}>{t('orderBank')}</p>
          <div className={styles['bank-list']}>
            {remaining.map((line) => (
              <div key={line.id} className={styles['bank-row']}>
                <Button
                  variant="unstyled"
                  className={styles['bank-phrase']}
                  onClick={() => addLine(line)}
                  lang={language}
                >
                  {language === 'en' && <strong>{line.who}: </strong>}
                  {line.text}
                </Button>
                <Speak text={line.text} language={language} />
              </div>
            ))}
          </div>
        </section>
      )}

      {results === null ? (
        <div className="row-actions">
          <Button variant="primary" disabled={!allPlaced} onClick={check}>
            {exerciseText.t('checkAnswers')}
          </Button>
        </div>
      ) : (
        <div className="feedback" role="status">
          <p className="score">
            {commonText.t('scoreLine', { score: roundScore, total: current.expected.length })}
          </p>
          {!allRight && (
            <div className={styles['solution-box']}>
              <p className={styles.label}>{t('orderRightAnswer')}</p>
              <dl className={styles['solution-turns']} lang={language}>
                {current.expected.map((line) => (
                  <div key={line.id} className={styles['solution-turn']}>
                    <dt>{line.who}</dt>
                    <dd className={styles['solution-line']}>
                      <span>{line.text}</span>
                      <Speak text={line.text} language={language} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
          <div className="row-actions">
            {!allRight && (
              <Button variant="primary" onClick={retryRound}>
                {t('retryDialogue')}
              </Button>
            )}
            <Button variant={allRight ? 'primary' : undefined} onClick={advance}>
              {nextIndex !== null ? t('nextDialogue') : commonText.t('seeScore')}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderDialogueExercise;
