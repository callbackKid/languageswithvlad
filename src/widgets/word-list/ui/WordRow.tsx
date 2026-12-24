import { X } from 'lucide-react';
import type { FC } from 'react';

import {
  type Word,
  LEARNED_STREAK,
  Transcription,
  useProgressValue,
  wordStatOf,
} from '@/entities/word';
import { Star } from '@/features/star-word';
import { type UiLanguage, exercises, useTranslation } from '@/shared/i18n';
import { Checkbox, IconButton } from '@/shared/ui/controls';
import InlineConfirm from '@/shared/ui/InlineConfirm';
import Speak from '@/shared/ui/Speak';

import KeyBadge from './KeyBadge';
import styles from './WordsTab.module.css';

type LearnProgressProps = {
  word: Word;
};

// How close a word on Words to learn is to leaving it: ●●○ for 2 right answers in a row of the 3 needed.
const LearnProgress: FC<LearnProgressProps> = ({ word }) => {
  const { t } = useTranslation(exercises);
  const streak = useProgressValue((progress) =>
    Math.min(wordStatOf(progress, word)?.streak ?? 0, LEARNED_STREAK)
  );

  const label = t('learnProgress', { count: streak, total: LEARNED_STREAK });

  return (
    <span className={styles['learn-progress']} role="img" aria-label={label} data-tooltip={label}>
      {'●'.repeat(streak) + '○'.repeat(LEARNED_STREAK - streak)}
    </span>
  );
};

type WordRowProps = {
  word: Word;
  picked: boolean;
  translationLanguage: UiLanguage;
  showProgress: boolean;
  canRemove: boolean;
  isRemoving: boolean;
  onToggle: () => void;
  onToggleRemove: () => void;
  onConfirmRemove: () => void;
  onCancelRemove: () => void;
};

const WordRow: FC<WordRowProps> = ({
  word,
  picked,
  translationLanguage,
  showProgress,
  canRemove,
  isRemoving,
  onToggle,
  onToggleRemove,
  onConfirmRemove,
  onCancelRemove,
}) => {
  const { t } = useTranslation(exercises);

  return (
    <li className={styles['word-row']}>
      <Checkbox className={styles.word} checked={picked} onChange={onToggle}>
        <span className={styles['word-text']}>
          <span className="fr" lang={word.language ?? 'fr'}>
            {word.fr}
            {word.key && (
              <>
                {' '}
                <KeyBadge />
              </>
            )}
            {word.tr && (
              <>
                {' '}
                <Transcription tr={word.tr} />
              </>
            )}
          </span>
          <span className="ru" data-no-word-actions lang={translationLanguage}>
            {word.ru || '—'}
            {word.added && (
              <span className="added" data-tooltip={t('addedByClaude')}>
                {' '}
                ✱
              </span>
            )}
          </span>
        </span>
      </Checkbox>
      {showProgress && <LearnProgress word={word} />}
      <Speak text={word.fr} language={word.language ?? 'fr'} />
      <Star word={word} />
      {canRemove && (
        <IconButton
          className="row-remove"
          tooltip={t('removeWord')}
          label={t('removeWordLabel', { word: word.fr })}
          aria-expanded={isRemoving}
          onClick={onToggleRemove}
        >
          <X size={16} aria-hidden="true" />
        </IconButton>
      )}
      {canRemove && isRemoving && (
        <InlineConfirm
          question={t('removeWordConfirm', { word: word.fr })}
          yesLabel={t('removeWord')}
          onYes={onConfirmRemove}
          onNo={onCancelRemove}
        />
      )}
    </li>
  );
};

export default WordRow;
