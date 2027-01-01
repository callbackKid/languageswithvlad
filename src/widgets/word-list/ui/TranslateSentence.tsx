import { type FC, type KeyboardEvent, useEffect, useRef } from 'react';

import { type Word } from '@/entities/word';
import { useTranslationLanguage } from '@/shared/config';
import { common, exercises, useTranslation } from '@/shared/i18n';
import { stopSpeaking } from '@/shared/lib/speech';
import { Button, Note } from '@/shared/ui/controls';
import ExerciseHead from '@/shared/ui/ExerciseHead';
import Speak from '@/shared/ui/Speak';
import WaitingFact from '@/shared/ui/WaitingFact';

import { translateSentenceText } from '../i18n/translateSentence';
import { compareTranslation } from '../model/translateCompare';
import { useTranslateRound } from '../model/useTranslateRound';
import AttemptFeedback from './AttemptFeedback';
import styles from './TranslateSentence.module.css';

type TranslateSentenceProps = {
  words: Word[];
  onClose: () => void;
  onRestart: () => void;
  onRoundEnd?: () => void;
};

const TranslateSentence: FC<TranslateSentenceProps> = ({
  words,
  onClose,
  onRestart,
  onRoundEnd,
}) => {
  const { t } = useTranslation(translateSentenceText);
  const exerciseText = useTranslation(exercises);
  const commonText = useTranslation(common);
  const translationOf = useTranslationLanguage();
  const round = useTranslateRound(words, onRoundEnd);

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => () => stopSpeaking(), [round.index]);

  useEffect(() => {
    if (round.isLocked) {
      nextButtonRef.current?.focus();
    } else if (round.item) {
      inputRef.current?.focus();
    }
  }, [round.isLocked, round.item]);

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      round.check();
    }
  };

  const head = <ExerciseHead title={exerciseText.t('translateSentence')} onClose={onClose} />;

  if (round.error) {
    return (
      <div className="ex">
        {head}
        <Note tone="err" role="alert">
          <p>{round.error}</p>
          <Button onClick={onRestart}>{commonText.t('tryAgain')}</Button>
        </Note>
      </div>
    );
  }

  if (!round.items) {
    return (
      <div className="ex">
        {head}
        <WaitingFact language={round.language}>{exerciseText.t('writingSentences')}</WaitingFact>
      </div>
    );
  }

  if (!round.items.length) {
    return (
      <div className="ex">
        {head}
        <p className="empty">{exerciseText.t('nothingToPractise')}</p>
      </div>
    );
  }

  if (!round.item) {
    return (
      <div className="ex">
        {head}
        <p className="score">
          {commonText.t('scoreLine', { score: round.score, total: round.items.length })}
        </p>
        <div className="row-actions">
          <Button variant="primary" onClick={onRestart}>
            {exerciseText.t('newSentences')}
          </Button>
        </div>
      </div>
    );
  }

  const primaryAnswer = round.item.accepted[0] ?? '';
  const spokenSentence = round.isSolved ? round.answer.trim() || primaryAnswer : primaryAnswer;
  const matchesPrimary = compareTranslation(round.answer.trim(), [primaryAnswer]).isCorrect;
  const fromWord =
    round.item.word &&
    exerciseText.rich(
      'fromWord',
      { i: (chunk) => <i lang={round.language}>{chunk}</i> },
      { word: round.item.word }
    );

  return (
    <div className="ex">
      <ExerciseHead title={exerciseText.t('translateSentence')} onClose={onClose}>
        <span className="progress">
          {round.index + 1} / {round.items.length}
        </span>
      </ExerciseHead>
      <p className="hint">{t('instruction')}</p>
      <p className={styles.prompt} lang={translationOf(round.language)}>
        {round.item.source}
      </p>

      <form className={styles.form} action={round.check}>
        <textarea
          ref={inputRef}
          className={styles.input}
          rows={2}
          lang={round.language}
          aria-label={t('yourTranslation')}
          placeholder={t('placeholder')}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          disabled={round.isLocked || round.isChecking}
          value={round.answer}
          onChange={(event) => round.setAnswer(event.target.value)}
          onKeyDown={handleKeyDown}
        />
        {!round.isLocked && (
          <div className="row-actions">
            <Button
              type="submit"
              variant="primary"
              disabled={!round.answer.trim() || round.isChecking}
            >
              {round.isChecking ? (
                <>
                  <span className="spinner" aria-hidden="true" /> {t('checking')}
                </>
              ) : (
                commonText.t('check')
              )}
            </Button>
            {round.attempt && (
              <Button variant="ghost" disabled={round.isChecking} onClick={round.showAnswer}>
                {t('showAnswer')}
              </Button>
            )}
          </div>
        )}
      </form>

      {round.checkError && !round.isLocked && (
        <Note tone="err" role="alert">
          <p>{round.checkError}</p>
        </Note>
      )}

      {round.attempt && !round.isLocked && (
        <AttemptFeedback
          marks={round.attempt.marks}
          failedTries={round.attempt.failedTries}
          tip={round.attempt.tip}
          language={round.language}
        />
      )}

      {round.isLocked && (
        <div className={`feedback ${round.isRevealed ? 'bad' : 'ok'}`} role="status">
          <p className={styles['answer-line']}>
            <span>
              {round.isRevealed
                ? commonText.rich(
                    'answerIs',
                    { b: (chunk) => <b lang={round.language}>{chunk}</b> },
                    { answer: primaryAnswer }
                  )
                : commonText.t('right')}
              {fromWord}
            </span>
            {spokenSentence && <Speak text={spokenSentence} language={round.language} />}
          </p>
          {round.isSolved && !matchesPrimary && primaryAnswer && (
            <p className={styles['model-line']}>
              {t('alsoAccepted')}{' '}
              <span className={styles['model-text']} lang={round.language}>
                {primaryAnswer}
              </span>
            </p>
          )}
          <div className="row-actions">
            <Button ref={nextButtonRef} variant="primary" onClick={round.next}>
              {round.index + 1 < round.items.length
                ? exerciseText.t('nextSentence')
                : commonText.t('seeScore')}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TranslateSentence;
