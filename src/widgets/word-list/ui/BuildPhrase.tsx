import { type FC, type KeyboardEvent, useEffect, useRef, useState } from 'react';

import { keyWordsFirst } from '@/entities/lesson';
import { type Word, recordWord } from '@/entities/word';
import { api, ApiError } from '@/shared/api';
import { getSettings, useTranslationLanguage } from '@/shared/config';
import { common, exercises, translator, useTranslation } from '@/shared/i18n';
import { stopSpeaking } from '@/shared/lib/speech';
import { shuffle } from '@/shared/lib/util';
import { Button, Note } from '@/shared/ui/controls';
import ExerciseHead from '@/shared/ui/ExerciseHead';
import Speak from '@/shared/ui/Speak';
import WaitingFact from '@/shared/ui/WaitingFact';

import { buildPhraseText } from '../i18n/buildPhrase';
import {
  type ChipZone,
  type DropTarget,
  type PhraseCheck,
  type PhraseItem,
  type PhraseLists,
  type PhraseToken,
  checkPhraseOrder,
  moveChip,
  normalizePhrases,
  shuffleTokens,
} from '../model/buildPhrase';
import { useChipDrag } from '../model/useChipDrag';
import styles from './BuildPhrase.module.css';
import PhraseBoard from './PhraseBoard';

const SAMPLE_LIMIT = 24;

type BuildPhraseProps = {
  words: Word[];
  onClose: () => void;
  onRestart: () => void;
  onRoundEnd?: () => void;
};

/** A round of drag-and-drop phrase building: see the translated sentence, drag or tap the
    shuffled word tiles into the right order, check, adjust highlighted mistakes or reveal the
    answer. */
const BuildPhrase: FC<BuildPhraseProps> = ({ words, onClose, onRestart, onRoundEnd }) => {
  const { t } = useTranslation(buildPhraseText);
  const exerciseText = useTranslation(exercises);
  const commonText = useTranslation(common);
  const translationOf = useTranslationLanguage();
  const [startingWords] = useState(words);

  const language = startingWords[0]?.language ?? 'fr';

  const [items, setItems] = useState<PhraseItem[] | null>(null);
  const [error, setError] = useState('');
  const [index, setIndex] = useState(0);
  const [lists, setLists] = useState<PhraseLists>({ placed: [], bank: [] });
  const [check, setCheck] = useState<PhraseCheck | null>(null);
  const [isRevealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const recordedIndex = useRef(-1);
  const nextButtonRef = useRef<HTMLButtonElement>(null);

  const item = items?.[index];
  const isOver = !!items?.length && index >= items.length;
  const isLocked = isRevealed || check?.ok === true;

  const latestRoundEnd = useRef(onRoundEnd);

  useEffect(() => () => stopSpeaking(), []);

  useEffect(() => {
    latestRoundEnd.current = onRoundEnd;
  }, [onRoundEnd]);

  useEffect(() => {
    if (isOver) {
      latestRoundEnd.current?.();
    }
  }, [isOver]);

  useEffect(() => {
    if (isLocked) {
      nextButtonRef.current?.focus();
    }
  }, [isLocked]);

  useEffect(() => {
    let alive = true;
    const sample = keyWordsFirst(shuffle(startingWords))
      .slice(0, SAMPLE_LIMIT)
      .map((word) => ({ fr: word.fr, ru: word.ru }));
    void api
      .phrases(sample, language, getSettings().levels[language])
      .then((response) => {
        if (!alive) {
          return;
        }

        const loaded = normalizePhrases(response);
        setItems(loaded);
        const first = loaded[0];

        if (first) {
          setLists({ placed: [], bank: shuffleTokens(first.tokens) });
        }
      })
      .catch((failure: unknown) => {
        if (alive) {
          setError(
            failure instanceof ApiError ? failure.message : translator(common).t('unreadable')
          );
        }
      });

    return () => {
      alive = false;
    };
  }, [language, startingWords]);

  const recordOnce = (currentItem: PhraseItem, right: boolean) => {
    if (recordedIndex.current === index) {
      return;
    }

    recordedIndex.current = index;
    const word = startingWords.find((candidate) => candidate.fr === currentItem.word);

    if (word) {
      recordWord(word, right);
    }
  };

  const applyMove = (chipId: string, fromZone: ChipZone, target: DropTarget) => {
    if (isLocked) {
      return;
    }

    setLists((previous) => moveChip(previous, chipId, fromZone, target));
    setCheck(null);
  };

  const { dragging, dropTarget, startPointer, consumeSuppressedClick } = useChipDrag({
    disabled: isLocked,
    placedCount: lists.placed.length,
    bankCount: lists.bank.length,
    onDrop: (chip, fromZone, target) => applyMove(chip.id, fromZone, target),
  });

  const handleChipClick = (chip: PhraseToken, zone: ChipZone) => {
    if (isLocked || consumeSuppressedClick()) {
      return;
    }

    if (zone === 'bank') {
      applyMove(chip.id, 'bank', { zone: 'answer', index: lists.placed.length });
    } else {
      applyMove(chip.id, 'answer', { zone: 'bank', index: lists.bank.length });
    }
  };

  const handleAnswerKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    chip: PhraseToken,
    position: number
  ) => {
    if (isLocked) {
      return;
    }

    if (event.key === 'ArrowLeft' && position > 0) {
      event.preventDefault();
      applyMove(chip.id, 'answer', { zone: 'answer', index: position - 1 });
    } else if (event.key === 'ArrowRight' && position < lists.placed.length - 1) {
      event.preventDefault();
      applyMove(chip.id, 'answer', { zone: 'answer', index: position + 2 });
    }
  };

  const handleCheck = () => {
    if (!item || !lists.placed.length || isLocked) {
      return;
    }

    const result = checkPhraseOrder(lists.placed, item.tokens);
    setCheck(result);

    if (result.ok) {
      recordOnce(item, true);
      setScore((previous) => previous + 1);
    } else {
      recordOnce(item, false);
    }
  };

  const handleShowAnswer = () => {
    if (!item || isLocked) {
      return;
    }

    recordOnce(item, false);
    setRevealed(true);
  };

  const handleClear = () => {
    if (!item || isLocked) {
      return;
    }

    setLists((previous) => ({ placed: [], bank: [...previous.bank, ...previous.placed] }));
    setCheck(null);
  };

  const handleNext = () => {
    if (!items) {
      return;
    }

    stopSpeaking();
    const nextIndex = index + 1;
    setIndex(nextIndex);
    setCheck(null);
    setRevealed(false);
    const nextItem = items[nextIndex];
    setLists(
      nextItem ? { placed: [], bank: shuffleTokens(nextItem.tokens) } : { placed: [], bank: [] }
    );
  };

  const head = <ExerciseHead title={exerciseText.t('buildPhrase')} onClose={onClose} />;

  if (error) {
    return (
      <div className="ex">
        {head}
        <Note tone="err" role="alert">
          <p>{error}</p>
          <Button onClick={onRestart}>{commonText.t('tryAgain')}</Button>
        </Note>
      </div>
    );
  }

  if (!items) {
    return (
      <div className="ex">
        {head}
        <WaitingFact language={language}>{t('writingPhrases')}</WaitingFact>
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="ex">
        {head}
        <p className="empty">{exerciseText.t('nothingToPractise')}</p>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="ex">
        {head}
        <p className="score">{commonText.t('scoreLine', { score, total: items.length })}</p>
        <div className="row-actions">
          <Button variant="primary" onClick={onRestart}>
            {t('newPhrases')}
          </Button>
        </div>
      </div>
    );
  }

  const fromWord =
    item.word &&
    exerciseText.rich(
      'fromWord',
      { i: (chunk) => <i lang={language}>{chunk}</i> },
      { word: item.word }
    );

  return (
    <div className="ex">
      <ExerciseHead title={exerciseText.t('buildPhrase')} onClose={onClose}>
        <span className="progress">
          {index + 1} / {items.length}
        </span>
      </ExerciseHead>
      <p className="hint">{t('instruction')}</p>
      <p className={styles.prompt} lang={translationOf(language)}>
        {item.ru}
      </p>

      <PhraseBoard
        language={language}
        lists={lists}
        check={check}
        isLocked={isLocked}
        dragging={dragging}
        dropTarget={dropTarget}
        labels={{
          dropHere: t('dropHere'),
          answerArea: t('answerArea'),
          wordBank: t('wordBank'),
        }}
        onPointerStart={startPointer}
        onChipClick={handleChipClick}
        onAnswerKeyDown={handleAnswerKeyDown}
      />

      {!isLocked && (
        <div className="row-actions">
          <Button variant="primary" disabled={lists.placed.length === 0} onClick={handleCheck}>
            {commonText.t('check')}
          </Button>
          {lists.placed.length > 0 && (
            <Button variant="ghost" onClick={handleClear}>
              {t('clear')}
            </Button>
          )}
          {check && !check.ok && (
            <Button variant="ghost" onClick={handleShowAnswer}>
              {t('showAnswer')}
            </Button>
          )}
        </div>
      )}

      {check && !check.ok && !isRevealed && (
        <p className="feedback bad" role="status">
          {t('tryAgainHint')}
        </p>
      )}

      {isLocked && (
        <div className={`feedback ${isRevealed ? 'bad' : 'ok'}`} role="status">
          <p className={styles['answer-line']}>
            <span>
              {isRevealed
                ? commonText.rich(
                    'answerIs',
                    { b: (chunk) => <b lang={language}>{chunk}</b> },
                    { answer: item.sentence }
                  )
                : commonText.t('right')}
              {fromWord}
            </span>
            <Speak text={item.sentence} language={language} />
          </p>
          {!isRevealed && (
            <p className="hint" lang={language}>
              {item.sentence}
            </p>
          )}
          <div className="row-actions">
            <Button ref={nextButtonRef} variant="primary" onClick={handleNext}>
              {index + 1 < items.length ? t('nextPhrase') : commonText.t('seeScore')}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BuildPhrase;
