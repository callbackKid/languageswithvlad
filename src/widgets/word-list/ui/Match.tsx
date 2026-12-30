import { type FC, type ReactNode, Fragment, useState } from 'react';

import { type Word, recordWord } from '@/entities/word';
import { type Language, useTranslationLanguage } from '@/shared/config';
import { exercises, learning, useTranslation } from '@/shared/i18n';
import { shuffle } from '@/shared/lib/util';
import { Button } from '@/shared/ui/controls';
import ExerciseHead from '@/shared/ui/ExerciseHead';

import styles from './Match.module.css';

// word is set for translation pairs, so results count towards progress.
export type MatchPair = {
  id: string;
  a: string;
  b: string;
  visual?: ReactNode;
  kind?: 'synonym' | 'antonym';
  word?: Word;
};
const ROUND = 5;

type Side = 'left' | 'right';

/** The next few pairs, and the ones left for later rounds. No text appears twice in a round:
    two tiles reading the same (two words with one translation, or a word reused across pairs)
    can't be told apart. */
const makeRound = (pool: MatchPair[], mode: 'words' | 'syn') => {
  const round: MatchPair[] = [];
  const rest: MatchPair[] = [];
  const seenLeft = new Set<string>();
  const seenRight = new Set<string>();

  for (const pair of pool) {
    const leftText = pair.a.toLowerCase();
    const rightText = pair.b.toLowerCase();
    const collides =
      seenLeft.has(leftText) ||
      seenRight.has(rightText) ||
      (mode === 'syn' && (seenLeft.has(rightText) || seenRight.has(leftText)));

    if (round.length < ROUND && !collides) {
      seenLeft.add(leftText);
      seenRight.add(rightText);
      round.push(pair);
    } else {
      rest.push(pair);
    }
  }

  return {
    round,
    rest,
    leftIds: shuffle(round.map((pair) => pair.id)),
    rightIds: shuffle(round.map((pair) => pair.id)),
  };
};

type MatchProps = {
  pairs: MatchPair[];
  mode: 'words' | 'syn';
  language?: Language;
  closeLabel?: string;
  hint?: ReactNode;
  title?: string;
  completionExtra?: ReactNode;
  onComplete?: (result: { score: number; total: number }) => void;
  onClose: () => void;
  onRestart: () => void;
};

const Match: FC<MatchProps> = ({
  pairs,
  mode,
  language: defaultLanguage,
  closeLabel,
  hint,
  title: customTitle,
  completionExtra,
  onComplete,
  onClose,
  onRestart,
}) => {
  const { t, language: uiLanguage } = useTranslation(exercises);
  const names = useTranslation(learning);
  const translationOf = useTranslationLanguage();
  // key words of the lesson (★) in the first rounds
  const [{ round, rest, leftIds, rightIds }, setRound] = useState(() => {
    const shuffled = shuffle(pairs);

    return makeRound(
      [...shuffled.filter((pair) => pair.word?.key), ...shuffled.filter((pair) => !pair.word?.key)],
      mode
    );
  });
  const [done, setDone] = useState<Set<string>>(new Set());
  const [pick, setPick] = useState<Record<Side, string | null>>({ left: null, right: null });
  const [wrong, setWrong] = useState<[string, string] | null>(null);
  const [cleared, setCleared] = useState(0);
  const [mistakes, setMistakes] = useState(0);

  const language = defaultLanguage ?? pairs[0]?.word?.language ?? 'fr';
  const byId = Object.fromEntries(round.map((pair) => [pair.id, pair]));
  const roundDone = round.length > 0 && done.size === round.length;
  const title = customTitle ?? (mode === 'syn' ? t('synonyms') : t('matchTranslations'));

  const choose = (side: Side, id: string) => {
    if (done.has(id)) {
      return;
    }

    const next = { ...pick, [side]: pick[side] === id ? null : id };
    setWrong(null);
    const { left: leftId, right: rightId } = next;

    if (!leftId || !rightId) {
      setPick(next);

      return;
    }

    const word = byId[leftId]?.word;

    if (leftId === rightId) {
      const finishedRound = done.size + 1 === round.length && rest.length === 0;
      setDone((previous) => new Set(previous).add(leftId));
      setCleared((previous) => previous + 1);

      if (word) {
        recordWord(word, true);
      }

      if (finishedRound && onComplete) {
        onComplete({ score: pairs.length, total: pairs.length + mistakes });
      }
    } else {
      setWrong([leftId, rightId]);
      setMistakes((previous) => previous + 1);

      if (word) {
        recordWord(word, false);
      }
    }

    setPick({ left: null, right: null });
  };

  const nextRound = () => {
    setRound(makeRound(rest, mode));
    setDone(new Set());
    setPick({ left: null, right: null });
    setWrong(null);
  };

  const tile = (side: Side, id: string) => {
    const pair = byId[id];

    if (!pair) {
      return null;
    }

    const isDone = done.has(id);
    const tileClass = [
      styles.tile,
      (side === 'left' || mode === 'syn') && styles.fr,
      isDone && styles.done,
      pick[side] === id && styles.picked,
      wrong && wrong[side === 'left' ? 0 : 1] === id && styles.wrong,
    ]
      .filter(Boolean)
      .join(' ');
    const pairLanguage = pair.word?.language ?? language;
    const pairTranslation = translationOf(pairLanguage);

    return (
      <Button
        variant="unstyled"
        key={`${side}:${id}`}
        className={tileClass}
        disabled={isDone}
        aria-pressed={pick[side] === id}
        onClick={() => choose(side, id)}
        lang={side === 'left' || mode === 'syn' ? pairLanguage : pairTranslation}
      >
        {side === 'left' ? pair.a : (pair.visual ?? pair.b)}
        {side === 'right' && isDone && mode === 'syn' && (
          <span className={styles.kind} lang={uiLanguage}>
            {pair.kind === 'synonym' ? t('synonymTag') : t('antonymTag')}
          </span>
        )}
      </Button>
    );
  };

  const grid = (
    <div className={styles.match}>
      {leftIds.map((leftId, index) => {
        const rightId = rightIds[index];

        return (
          <Fragment key={leftId}>
            {tile('left', leftId)}
            {rightId && tile('right', rightId)}
          </Fragment>
        );
      })}
    </div>
  );

  if (roundDone && !rest.length) {
    return (
      <div className="ex">
        <ExerciseHead title={title} onClose={onClose} closeLabel={closeLabel} />
        <p className="score">{t('pairsDone', { count: pairs.length, mistakes })}</p>
        {completionExtra}
        {grid}
        <div className="row-actions">
          <Button variant="primary" onClick={onRestart}>
            {t('playAgain')}
          </Button>
          {closeLabel && <Button onClick={onClose}>{closeLabel}</Button>}
        </div>
      </div>
    );
  }

  return (
    <div className="ex">
      <ExerciseHead title={title} onClose={onClose} closeLabel={closeLabel}>
        <span className="progress">
          {cleared} / {pairs.length}
        </span>
      </ExerciseHead>
      <p className="ru-line">
        {hint ?? (mode === 'syn' ? t('connectPairs') : names.t(`tapWord.${language}`))}
      </p>
      {grid}
      {roundDone && (
        <div className="row-actions">
          <Button variant="primary" onClick={nextRound}>
            {t('nextPairs')}
          </Button>
        </div>
      )}
    </div>
  );
};

export default Match;
