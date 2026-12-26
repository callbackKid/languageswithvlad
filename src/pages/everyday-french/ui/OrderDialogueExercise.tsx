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
} from '../model/orderDialogue';
import { practiceRound } from '../model/round';
import type { EverydayDialogue } from '../model/types';
import styles from './EverydayExercises.module.css';

type OrderDialogueExerciseProps = {
  language: 'en' | 'fr';
  lessonTitle: string;
  dialogues: readonly EverydayDialogue[];
  onClose: () => void;
};

const OrderDialogueExercise: FC<OrderDialogueExerciseProps> = ({
  language,
  lessonTitle,
  dialogues,
  onClose,
}) => {
  const { t } = useTranslation(everydayFrenchText);
  const translationLanguage = useTranslationLanguage()(language);

  const instructions = translator(everydayFrenchText, translationLanguage);

  const exerciseText = useTranslation(exercises);
  const commonText = useTranslation(common);
  const [rounds, setRounds] = useState<OrderDialogueRound[]>(() =>
    buildOrderDialogueRounds(practiceRound(dialogues, language))
  );
  const [roundIndex, setRoundIndex] = useState(0);
  const [placed, setPlaced] = useState<OrderDialogueLine[]>([]);
  const [results, setResults] = useState<boolean[] | null>(null);
  const [totalRight, setTotalRight] = useState(0);
  const [totalLines, setTotalLines] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => () => stopSpeaking(), []);

  const current = rounds[roundIndex];

  const restart = () => {
    stopSpeaking();
    setRounds(buildOrderDialogueRounds(practiceRound(dialogues, language)));
    setRoundIndex(0);
    setPlaced([]);
    setResults(null);
    setTotalRight(0);
    setTotalLines(0);
    setFinished(false);
  };

  if (finished || !current) {
    return (
      <div className="ex">
        <ExerciseHead
          title={`${t('orderTitle')} — ${lessonTitle}`}
          onClose={onClose}
          closeLabel={t('backToTopic')}
        />
        <p className="score">
          {commonText.t('scoreLine', { score: totalRight, total: totalLines })}
        </p>
        <div className="row-actions">
          <Button variant="primary" onClick={restart}>
            {t('again')}
          </Button>
          <Button onClick={onClose}>{t('backToTopic')}</Button>
        </div>
      </div>
    );
  }

  const placedIds = new Set(placed.map((line) => line.id));
  const remaining = current.shuffled.filter((line) => !placedIds.has(line.id));
  const allPlaced = remaining.length === 0;
  const roundScore = results ? results.filter(Boolean).length : 0;
  const allRight = results !== null && roundScore === current.expected.length;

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
    setTotalRight((previous) => previous + graded.filter(Boolean).length);
    setTotalLines((previous) => previous + graded.length);
  };

  const advance = () => {
    stopSpeaking();

    if (roundIndex + 1 >= rounds.length) {
      setFinished(true);

      return;
    }

    setRoundIndex((previous) => previous + 1);
    setPlaced([]);
    setResults(null);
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
      <h3 className={styles['dialogue-title']} lang={language}>
        {current.title}
      </h3>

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
            <Button variant="primary" onClick={advance}>
              {roundIndex + 1 < rounds.length ? t('nextDialogue') : commonText.t('seeScore')}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderDialogueExercise;
