import { useState } from 'react';

import { type Word, recordWord } from '@/entities/word';
import { useTranslationLanguage } from '@/shared/config';
import { exercises, learning, useTranslation } from '@/shared/i18n';
import { shuffle } from '@/shared/lib/util';
import { Button } from '@/shared/ui/controls';
import ExerciseHead from '@/shared/ui/ExerciseHead';

import styles from './Match.module.css';

// word is set for translation pairs, so results count towards progress.
export interface MatchPair {
  id: string;
  a: string;
  b: string;
  kind?: 'synonym' | 'antonym';
  word?: Word;
}
const ROUND = 5;

type Side = 'left' | 'right';

/** The next few pairs, and the ones left for later rounds. No text appears twice in a round:
    two tiles reading the same (two words with one translation) can't be told apart. */
const makeRound = (pool: MatchPair[]) => {
  const round: MatchPair[] = [];
  const rest: MatchPair[] = [];
  const seenLeft = new Set<string>();
  const seenRight = new Set<string>();
  for (const pair of pool) {
    const leftText = pair.a.toLowerCase();
    const rightText = pair.b.toLowerCase();
    if (round.length < ROUND && !seenLeft.has(leftText) && !seenRight.has(rightText)) {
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

// Two columns to match, words and their translations or synonyms and antonyms, a few pairs at a time.
const Match = ({
  pairs,
  mode,
  onClose,
  onRestart,
}: {
  pairs: MatchPair[];
  mode: 'words' | 'syn';
  onClose: () => void;
  onRestart: () => void;
}) => {
  const { t } = useTranslation(exercises);
  const names = useTranslation(learning);
  // key words of the lesson (★) in the first rounds
  const [{ round, rest, leftIds, rightIds }, setRound] = useState(() => {
    const shuffled = shuffle(pairs);
    return makeRound([
      ...shuffled.filter((pair) => pair.word?.key),
      ...shuffled.filter((pair) => !pair.word?.key),
    ]);
  });
  const [done, setDone] = useState<Set<string>>(new Set());
  const [pick, setPick] = useState<Record<Side, string | null>>({ left: null, right: null });
  const [wrong, setWrong] = useState<[string, string] | null>(null);
  const [cleared, setCleared] = useState(0);
  const [mistakes, setMistakes] = useState(0);

  const language = pairs[0]?.word?.language ?? 'fr';
  const translation = useTranslationLanguage()(language);
  const byId = Object.fromEntries(round.map((pair) => [pair.id, pair]));
  const roundDone = round.length > 0 && done.size === round.length;
  const title = mode === 'syn' ? t('synonyms') : t('matchTranslations');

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
    // one tile picked on each side: a pair when both belong to the same entry
    const word = byId[leftId]?.word;
    if (leftId === rightId) {
      setDone((previous) => new Set(previous).add(leftId));
      setCleared((previous) => previous + 1);
      if (word) {
        recordWord(word, true);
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
    setRound(makeRound(rest));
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
    return (
      <Button
        variant="unstyled"
        key={id}
        className={tileClass}
        disabled={isDone}
        onClick={() => choose(side, id)}
        lang={side === 'left' || mode === 'syn' ? language : translation}
      >
        {side === 'left' ? pair.a : pair.b}
        {side === 'right' && isDone && mode === 'syn' && (
          <span className={styles.kind}>
            {pair.kind === 'synonym' ? t('synonymTag') : t('antonymTag')}
          </span>
        )}
      </Button>
    );
  };
  const grid = (
    <div className={styles.match}>
      <div className={styles.col}>{leftIds.map((id) => tile('left', id))}</div>
      <div className={styles.col}>{rightIds.map((id) => tile('right', id))}</div>
    </div>
  );

  if (roundDone && !rest.length) {
    return (
      <div className="ex">
        <ExerciseHead title={title} onClose={onClose} />
        <p className="score">{t('pairsDone', { count: pairs.length, mistakes })}</p>
        {grid}
        <div className="row-actions">
          <Button variant="primary" onClick={onRestart}>
            {t('playAgain')}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="ex">
      <ExerciseHead title={title} onClose={onClose}>
        <span className="progress">
          {cleared} / {pairs.length}
        </span>
      </ExerciseHead>
      <p className="ru-line">
        {mode === 'syn' ? t('connectPairs') : names.t(`tapWord.${language}`)}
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
