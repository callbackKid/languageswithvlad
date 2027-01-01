import { type FC, type ReactNode, useEffect, useRef, useState } from 'react';

import { keyWordsFirst } from '@/entities/lesson';
import { type Word, recordWord } from '@/entities/word';
import { api, ApiError } from '@/shared/api';
import { type Language, getSettings, useTranslationLanguage } from '@/shared/config';
import { common, exercises, translator, useTranslation } from '@/shared/i18n';
import { shuffle } from '@/shared/lib/util';
import { Button, Note } from '@/shared/ui/controls';
import ExerciseHead from '@/shared/ui/ExerciseHead';
import WaitingFact from '@/shared/ui/WaitingFact';

import { formatGapSentence } from '../model/elision';
import { normalizeGaps } from '../model/normalize';
import { type GapItem } from '../model/types';
import styles from './GapFill.module.css';

type GapFillProps = {
  words: Word[];
  onClose: () => void;
  onRestart: () => void;
  onRoundEnd?: () => void;
};

const GapFill: FC<GapFillProps> = ({ words, onClose, onRestart, onRoundEnd }) => {
  const { t, rich } = useTranslation(exercises);
  // Asked for once, with the words the exercise started with: the parent may hand over a new
  // list while it runs (another lesson finishes preparing), and that must not restart it or
  // pay for a second set of sentences. A new round remounts the exercise.
  const [startingWords] = useState(words);

  const language = startingWords[0]?.language ?? 'fr';

  return (
    <GapRound
      title={t('fillGap')}
      language={language}
      waiting={t('writingSentences')}
      load={() => {
        const sample = keyWordsFirst(shuffle(startingWords))
          .slice(0, 24)
          .map((word) => ({ fr: word.fr, ru: word.ru }));

        return api.gaps(sample, language, getSettings().levels[language]);
      }}
      onAnswer={(item, right) => {
        const word = startingWords.find((candidate) => candidate.fr === item.word);

        if (word) {
          recordWord(word, right);
        }
      }}
      explain={(item) =>
        item.word &&
        rich('fromWord', { i: (chunk) => <i lang={language}>{chunk}</i> }, { word: item.word })
      }
      onClose={onClose}
      onRestart={onRestart}
      onRoundEnd={onRoundEnd}
    />
  );
};

export default GapFill;

type GapRoundProps = {
  title: string;
  language: Language;
  waiting: string;
  load: () => Promise<unknown>;
  onAnswer?: (item: GapItem, right: boolean) => void;
  // said after the answer, next to right or wrong
  explain?: (item: GapItem) => ReactNode;
  onClose: () => void;
  onRestart: () => void;
  onRoundEnd?: GapFillProps['onRoundEnd'];
};

/** A round of gap sentences: pick the right answer for each, then see the score. The
    sentences are loaded once, when the round starts; a new round remounts it. */
export const GapRound: FC<GapRoundProps> = ({
  title,
  language,
  waiting,
  load,
  onAnswer,
  explain,
  onClose,
  onRestart,
  onRoundEnd,
}) => {
  const { t, rich } = useTranslation(exercises);
  const commonText = useTranslation(common);
  const translationOf = useTranslationLanguage();
  const [items, setItems] = useState<GapItem[] | null>(null);
  const [error, setError] = useState('');
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [showRu, setShowRu] = useState(false);
  const [score, setScore] = useState(0);
  const [loadOnce] = useState(() => load);

  const over = !!items?.length && index >= items.length;

  const latestRoundEnd = useRef(onRoundEnd);
  useEffect(() => {
    latestRoundEnd.current = onRoundEnd;
  }, [onRoundEnd]);
  useEffect(() => {
    if (over) {
      latestRoundEnd.current?.();
    }
  }, [over]);

  useEffect(() => {
    let alive = true;
    void loadOnce()
      .then((response) => {
        if (alive) {
          setItems(normalizeGaps(response));
        }
      })
      .catch((failure: unknown) => {
        if (alive) {
          // read at the moment of failure, so the effect doesn't depend on the language
          setError(
            failure instanceof ApiError ? failure.message : translator(common).t('unreadable')
          );
        }
      });

    return () => {
      alive = false;
    };
  }, [loadOnce]);

  if (error) {
    return (
      <div className="ex">
        <ExerciseHead title={title} onClose={onClose} />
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
        <ExerciseHead title={title} onClose={onClose} />
        <WaitingFact language={language}>{waiting}</WaitingFact>
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="ex">
        <ExerciseHead title={title} onClose={onClose} />
        <p className="empty">{t('nothingToPractise')}</p>
      </div>
    );
  }

  const item = items[index];

  if (!item) {
    return (
      <div className="ex">
        <ExerciseHead title={title} onClose={onClose} />
        <p className="score">{commonText.t('scoreLine', { score, total: items.length })}</p>
        <div className="row-actions">
          <Button variant="primary" onClick={onRestart}>
            {t('newSentences')}
          </Button>
        </div>
      </div>
    );
  }

  const right = picked === item.answer;
  let gapState = '';

  if (picked != null) {
    gapState = right ? ' ok' : ' bad';
  }

  const sentence = formatGapSentence(item, language, picked != null);

  return (
    <div className="ex">
      <ExerciseHead title={title} onClose={onClose}>
        <span className="progress">
          {index + 1} / {items.length}
        </span>
      </ExerciseHead>
      <p className="sentence" lang={language}>
        {sentence.before}
        {sentence.spaceBefore ? ' ' : ''}
        <span className={'gap' + gapState}>{picked == null ? '\u00a0' : item.answer}</span>
        {sentence.spaceAfter ? ' ' : ''}
        {sentence.after}
      </p>
      {/* folded so it doesn't give the answer away; it opens by itself once the student answers */}
      <details
        className="translation-peek"
        open={showRu}
        onToggle={(event) => setShowRu(event.currentTarget.open)}
      >
        <summary>{commonText.t('translation')}</summary>
        <p lang={translationOf(language)}>{item.ru}</p>
      </details>
      <div className="choices">
        {item.choices.map((choice) => {
          let stateClass = '';

          if (picked != null) {
            if (choice === item.answer) {
              stateClass = ' ok';
            } else if (choice === picked) {
              stateClass = ' bad';
            }
          }

          return (
            <Button
              variant="unstyled"
              key={choice}
              className={'choice' + stateClass}
              lang={language}
              disabled={picked != null}
              onClick={() => {
                setPicked(choice);
                setShowRu(true);

                if (choice === item.answer) {
                  setScore((previous) => previous + 1);
                }

                onAnswer?.(item, choice === item.answer);
              }}
            >
              {choice}
            </Button>
          );
        })}
      </div>
      {picked != null && (
        <>
          <p className={'feedback ' + (right ? 'ok' : 'bad')} role="status">
            {right
              ? commonText.t('right')
              : rich(
                  'gapAnswer',
                  { b: (chunk) => <b lang={language}>{chunk}</b> },
                  { answer: item.answer }
                )}
            {explain?.(item)}
          </p>
          {item.why && (
            <p className={`hint ${styles['gap-why']}`} lang={translationOf(language)}>
              {item.why}
            </p>
          )}
          <div className="row-actions">
            <Button
              variant="primary"
              autoFocus
              onClick={() => {
                setIndex((previous) => previous + 1);
                setPicked(null);
                setShowRu(false);
              }}
            >
              {index + 1 < items.length ? t('nextSentence') : commonText.t('seeScore')}
            </Button>
          </div>
        </>
      )}
    </div>
  );
};
