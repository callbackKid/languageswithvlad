import { type FC, Fragment, useEffect, useState } from 'react';

import { useTranslationLanguage } from '@/shared/config';
import { common, exercises, translator, useTranslation } from '@/shared/i18n';
import { stopSpeaking } from '@/shared/lib/speech';
import { shuffle } from '@/shared/lib/util';
import { Button } from '@/shared/ui/controls';
import ExerciseHead from '@/shared/ui/ExerciseHead';
import Speak from '@/shared/ui/Speak';

import { everydayFrenchText } from '../i18n/everydayFrench';
import { collectDialogueBlanks, formatCompleteTurn, gradeDialogueGaps } from '../model/gapDialogue';
import {
  type RoundScore,
  nextUncheckedRound,
  practiceDialogueRound,
  totalRoundScores,
} from '../model/round';
import type { EverydayGapDialogue } from '../model/types';
import DialoguePicker, { type RoundStatus } from './DialoguePicker';
import styles from './EverydayExercises.module.css';
import ExerciseOutcome, { type NextLessonLink } from './ExerciseOutcome';
import LessonPicture from './LessonPicture';

type DialogueGapExerciseProps = {
  language: 'en' | 'fr';
  lessonTitle: string;
  dialogues: readonly EverydayGapDialogue[];
  masteredBanner?: string;
  nextLesson?: NextLessonLink;
  onComplete?: (result: { score: number; total: number }) => void;
  onClose: () => void;
};

type WordChoice = {
  id: number;
  text: string;
};

const buildWordChoices = (dialogue: EverydayGapDialogue | undefined): WordChoice[] => {
  if (!dialogue) {
    return [];
  }

  return shuffle(dialogue.wordBank.map((text, index) => ({ id: index, text })));
};

const DialogueGapExercise: FC<DialogueGapExerciseProps> = ({
  language,
  lessonTitle,
  dialogues: source,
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
  const [roundIndex, setRoundIndex] = useState(0);

  const [dialogues, setDialogues] = useState(() => practiceDialogueRound(source, language));

  const current = dialogues[roundIndex];
  const blanks = current ? collectDialogueBlanks(current) : [];

  const [choices, setChoices] = useState<WordChoice[]>(() => buildWordChoices(current));
  // Choice id placed in each blank, or null while empty.
  const [filledIds, setFilledIds] = useState<(number | null)[]>(() => blanks.map(() => null));
  const [activeBlank, setActiveBlank] = useState(0);
  const [results, setResults] = useState<boolean[] | null>(null);
  const [scores, setScores] = useState<Map<number, RoundScore>>(() => new Map());
  const [finished, setFinished] = useState(false);

  useEffect(() => () => stopSpeaking(), []);

  const loadRound = (nextIndex: number, rounds = dialogues) => {
    stopSpeaking();
    const nextDialogue = rounds[nextIndex];
    const nextBlanks = nextDialogue ? collectDialogueBlanks(nextDialogue) : [];
    setRoundIndex(nextIndex);
    setChoices(buildWordChoices(nextDialogue));
    setFilledIds(nextBlanks.map(() => null));
    setActiveBlank(0);
    setResults(null);
  };

  const retryRound = () => {
    setScores((previous) => {
      const next = new Map(previous);
      next.delete(roundIndex);

      return next;
    });
    loadRound(roundIndex);
  };

  const restart = () => {
    setScores(new Map());
    setFinished(false);
    const next = practiceDialogueRound(source, language);
    setDialogues(next);
    loadRound(0, next);
  };

  if (finished || !current) {
    const totals = totalRoundScores(scores);

    return (
      <ExerciseOutcome
        title={`${t('gapTitle')} — ${lessonTitle}`}
        score={totals.right}
        total={totals.total}
        {...(masteredBanner ? { masteredBanner } : {})}
        {...(nextLesson ? { nextLesson } : {})}
        onRestart={restart}
        onClose={onClose}
      />
    );
  }

  const choiceById = new Map(choices.map((choice) => [choice.id, choice.text]));
  const usedIds = new Set(filledIds.filter((id): id is number => id !== null));
  const allFilled = filledIds.every((id) => id !== null);
  const roundScore = results ? results.filter(Boolean).length : 0;
  const allRight = results !== null && roundScore === blanks.length;
  const nextIndex = nextUncheckedRound(dialogues.length, roundIndex, scores);
  const statuses = new Map<number, RoundStatus>(
    [...scores].map(([index, { right, total }]) => [index, right === total ? 'ok' : 'bad'])
  );

  const pickWord = (choiceId: number) => {
    if (results !== null || usedIds.has(choiceId)) {
      return;
    }

    const target =
      filledIds[activeBlank] === null ? activeBlank : filledIds.findIndex((id) => id === null);

    if (target < 0) {
      return;
    }

    const next = [...filledIds];
    next[target] = choiceId;
    setFilledIds(next);
    const nextEmpty = next.findIndex((id) => id === null);

    if (nextEmpty >= 0) {
      setActiveBlank(nextEmpty);
    }
  };

  const handleBlankClick = (globalIndex: number) => {
    if (results !== null) {
      return;
    }

    if (filledIds[globalIndex] !== null) {
      const next = [...filledIds];
      next[globalIndex] = null;
      setFilledIds(next);
    }

    setActiveBlank(globalIndex);
  };

  const check = () => {
    if (!allFilled || results !== null) {
      return;
    }

    const filledWords = filledIds.map((id) => (id === null ? null : (choiceById.get(id) ?? null)));
    const graded = gradeDialogueGaps(filledWords, blanks);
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

    loadRound(nextIndex);
  };

  const blankIndexMap = new Map(
    blanks.map((blank) => [`${blank.turnIndex}:${blank.blankInTurn}`, blank])
  );

  return (
    <div className="ex">
      <ExerciseHead
        title={`${t('gapTitle')} — ${lessonTitle}`}
        onClose={onClose}
        closeLabel={t('backToTopic')}
      >
        <span className="progress">
          {t('progress', { current: roundIndex + 1, total: dialogues.length })}
        </span>
      </ExerciseHead>
      <p className="hint" lang={translationLanguage}>
        {instructions.t('gapHint')}
      </p>
      <DialoguePicker
        label={t('chooseDialogue')}
        titles={dialogues.map((dialogue) => dialogue.title)}
        currentIndex={roundIndex}
        statuses={statuses}
        onSelect={(index) => loadRound(index)}
      />
      <h3 className={styles['dialogue-title']} lang={language}>
        {current.title}
      </h3>
      {current.context && (
        <p className="hint" lang={translationLanguage}>
          {current.context[translationLanguage]}
        </p>
      )}

      {current.picture && (
        <LessonPicture
          picture={current.picture}
          label={current.pictureLabel?.[translationLanguage] ?? current.title}
          language={translationLanguage}
          decorative={results === null}
        />
      )}
      {results === null && (
        <section aria-label={t('gapWordBank')} className={styles.block}>
          <p className={styles.label}>{t('gapWordBank')}</p>
          <div className={styles['word-bank']}>
            {choices.map((choice) => {
              const isUsed = usedIds.has(choice.id);

              return (
                <Button
                  key={choice.id}
                  variant="unstyled"
                  className={`${styles['word-chip']} ${isUsed ? styles['word-chip-used'] : ''}`.trim()}
                  disabled={isUsed}
                  onClick={() => pickWord(choice.id)}
                  lang={language}
                >
                  {choice.text}
                </Button>
              );
            })}
          </div>
        </section>
      )}

      <dl className={styles['gap-dialogue']} lang={language}>
        {current.turns.map((turn, turnIndex) => {
          const fullLine = formatCompleteTurn(turn);
          const isCorrect =
            results !== null &&
            turn.answers.length > 0 &&
            turn.answers.every((_answer, index) => {
              const blank = blankIndexMap.get(`${turnIndex}:${index}`);

              return blank !== undefined && results[blank.globalIndex] === true;
            });

          return (
            <div key={`${turnIndex}-${turn.who}`} className={styles['gap-turn']}>
              <dt>{turn.who}</dt>
              <dd className={styles['gap-turn-line']}>
                <p className={styles['gap-sentence']}>
                  {turn.segments.map((segment, segmentIndex) => {
                    const blank = blankIndexMap.get(`${turnIndex}:${segmentIndex}`);

                    if (!blank) {
                      return <Fragment key={segmentIndex}>{segment}</Fragment>;
                    }

                    const choiceId = filledIds[blank.globalIndex] ?? null;
                    const value = choiceId === null ? null : (choiceById.get(choiceId) ?? null);
                    const verdict = results?.[blank.globalIndex];
                    let stateClass = '';

                    if (verdict === true) {
                      stateClass = styles['slot-ok'] ?? '';
                    } else if (verdict === false) {
                      stateClass = styles['slot-bad'] ?? '';
                    } else if (activeBlank === blank.globalIndex) {
                      stateClass = styles['slot-active'] ?? '';
                    }

                    return (
                      <Fragment key={segmentIndex}>
                        {segment}
                        <span className={styles['slot-wrap']}>
                          <Button
                            variant="unstyled"
                            className={`${styles['gap-slot']} ${stateClass}`.trim()}
                            disabled={results !== null}
                            onClick={() => handleBlankClick(blank.globalIndex)}
                            aria-label={
                              value
                                ? t('gapClearSlot', { index: blank.globalIndex + 1 })
                                : t('gapSlotLabel', { index: blank.globalIndex + 1 })
                            }
                            lang={language}
                          >
                            {value ?? '___'}
                          </Button>
                          {verdict === false && (
                            <span className={styles['slot-answer']}>({blank.answer})</span>
                          )}
                        </span>
                      </Fragment>
                    );
                  })}
                  {isCorrect && (
                    <span className={styles.translation} lang={translationLanguage}>
                      {turn.translation[translationLanguage]}
                    </span>
                  )}
                </p>
                {results !== null && <Speak text={fullLine} language={language} />}
              </dd>
            </div>
          );
        })}
      </dl>

      {results === null ? (
        <div className="row-actions">
          <Button variant="primary" disabled={!allFilled} onClick={check}>
            {exerciseText.t('checkAnswers')}
          </Button>
        </div>
      ) : (
        <div className="feedback" role="status">
          <p className="score">
            {commonText.t('scoreLine', { score: roundScore, total: blanks.length })}
          </p>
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

export default DialogueGapExercise;
