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
  | 'phrase'
  | 'translate'
  | 'dictation'
  | 'listen';

type WordExerciseBarProps = {
  pickedCount: number;
  translatableCount: number;
  shownCount: number;
  dictationCount: number;
  listenCount: number;
  hasPairs: boolean;
  hidePairs?: boolean;
  hasClaude: boolean;
  onStart: (kind: WordExerciseKind) => void;
};

const WordExerciseBar: FC<WordExerciseBarProps> = ({
  pickedCount,
  translatableCount,
  shownCount,
  dictationCount,
  listenCount,
  hasPairs,
  hidePairs,
  hasClaude,
  onStart,
}) => {
  const { t } = useTranslation(exercises);

  return (
    <div className={styles['ex-bar']}>
      <Button variant="primary" disabled={translatableCount < 1} onClick={() => onStart('quiz')}>
        {t('quiz')}
      </Button>
      <Button disabled={translatableCount < 1} onClick={() => onStart('cards')}>
        {t('flashcards')}
      </Button>
      <Button disabled={translatableCount < 2} onClick={() => onStart('match')}>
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
      <Button disabled={pickedCount < 1 || !hasClaude} onClick={() => onStart('phrase')}>
        {t('buildPhrase')}
      </Button>
      <Button disabled={pickedCount < 1 || !hasClaude} onClick={() => onStart('translate')}>
        {t('translateSentence')}
      </Button>
      {canSpeak && (
        <Button
          disabled={!dictationCount}
          data-tooltip={!dictationCount && translatableCount > 0 ? t('noVoice') : undefined}
          onClick={() => onStart('dictation')}
        >
          {t('dictation')}
        </Button>
      )}
      {canSpeak && (
        <Button
          disabled={!listenCount}
          data-tooltip={!listenCount && pickedCount > 0 ? t('noVoice') : undefined}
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
