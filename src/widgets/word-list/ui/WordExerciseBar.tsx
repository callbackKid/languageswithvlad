import type { FC } from 'react';

import { exercises, useTranslation } from '@/shared/i18n';
import { canSpeak, unlockSpeech } from '@/shared/lib/speech';
import { Button } from '@/shared/ui/controls';

import styles from './WordsTab.module.css';

export type WordExerciseKind =
  | 'quiz'
  | 'cards'
  | 'match'
  | 'syn'
  | 'gap'
  | 'blitz'
  | 'dictation'
  | 'listen';

type WordExerciseBarProps = {
  pickedCount: number;
  shownCount: number;
  dictationCount: number;
  hasTranslations: boolean;
  hasPairs: boolean;
  hidePairs?: boolean;
  hasClaude: boolean;
  onStart: (kind: WordExerciseKind) => void;
};

const WordExerciseBar: FC<WordExerciseBarProps> = ({
  pickedCount,
  shownCount,
  dictationCount,
  hasTranslations,
  hasPairs,
  hidePairs,
  hasClaude,
  onStart,
}) => {
  const { t } = useTranslation(exercises);

  return (
    <div className={styles['ex-bar']}>
      <Button variant="primary" disabled={pickedCount < 1} onClick={() => onStart('quiz')}>
        {t('quiz')}
      </Button>
      <Button disabled={pickedCount < 1} onClick={() => onStart('cards')}>
        {t('flashcards')}
      </Button>
      <Button disabled={pickedCount < 2} onClick={() => onStart('match')}>
        {t('matchTranslations')}
      </Button>
      {!(hidePairs && !hasPairs) && (
        <Button
          disabled={!hasPairs}
          data-tooltip={hasPairs ? undefined : t('noPairs')}
          onClick={() => onStart('syn')}
        >
          {t('synonyms')}
        </Button>
      )}
      <Button disabled={pickedCount < 1 || !hasClaude} onClick={() => onStart('gap')}>
        {t('fillGap')}
      </Button>
      <Button disabled={!hasClaude || !hasTranslations} onClick={() => onStart('blitz')}>
        {t('blitz')}
      </Button>
      {canSpeak && (
        <Button disabled={!dictationCount} onClick={() => onStart('dictation')}>
          {t('dictation')}
        </Button>
      )}
      {canSpeak && (
        <Button
          disabled={pickedCount < 1}
          onClick={() => {
            // on the tap itself, so an iPhone lets the read-through speak
            unlockSpeech();
            onStart('listen');
          }}
        >
          {t('listen')}
        </Button>
      )}
      <span className="hint">{t('picked', { picked: pickedCount, total: shownCount })}</span>
    </div>
  );
};

export default WordExerciseBar;
