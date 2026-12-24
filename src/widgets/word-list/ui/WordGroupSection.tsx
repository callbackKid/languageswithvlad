import type { FC } from 'react';

import { type Word, wordIdentity } from '@/entities/word';
import { canMakeGroupExercise, makeExerciseText } from '@/features/make-exercise';
import { useTranslationLanguage } from '@/shared/config';
import { exercises, useTranslation } from '@/shared/i18n';
import { Button } from '@/shared/ui/controls';

import WordRow from './WordRow';
import styles from './WordsTab.module.css';

type GroupButtonProps = {
  name: string;
  words: Word[];
  onStart: (round: { name: string; words: Word[] }) => void;
};

const GroupButton: FC<GroupButtonProps> = ({ name, words, onStart }) => {
  const { t } = useTranslation(makeExerciseText);

  // too few: one note over the list says why (groupNote), rather than one under every group
  if (!canMakeGroupExercise(words)) {
    return null;
  }

  return (
    <Button
      variant="ghost"
      className={styles['word-group-exercise']}
      aria-label={t('groupLabel', { name })}
      data-tooltip={t('groupTooltip')}
      onClick={() => onStart({ name, words })}
    >
      {t('groupButton')}
    </Button>
  );
};

type WordGroupSectionProps = {
  name: string;
  words: Word[];
  tickedWords: Word[];
  hasGroups: boolean;
  hasClaude: boolean;
  showProgress: boolean;
  canRemove: boolean;
  removingIdentity: string | null;
  isPicked: (word: Word) => boolean;
  onStartGroup: (round: { name: string; words: Word[] }) => void;
  onToggleWord: (word: Word) => void;
  onToggleRemove: (identity: string) => void;
  onConfirmRemove: (word: Word) => void;
  onCancelRemove: () => void;
};

const WordGroupSection: FC<WordGroupSectionProps> = ({
  name,
  words,
  tickedWords,
  hasGroups,
  hasClaude,
  showProgress,
  canRemove,
  removingIdentity,
  isPicked,
  onStartGroup,
  onToggleWord,
  onToggleRemove,
  onConfirmRemove,
  onCancelRemove,
}) => {
  const { t } = useTranslation(exercises);
  const translationOf = useTranslationLanguage();

  const groupTitle = name || t('otherGroup');

  return (
    <section className={styles['word-group']} aria-label={hasGroups ? groupTitle : undefined}>
      {hasGroups && (
        <div className={styles['word-group-head']}>
          <h2 className={styles['word-group-name']}>
            {groupTitle}
            <span className="count">{words.length}</span>
          </h2>
          {hasClaude && (
            <GroupButton name={groupTitle} words={tickedWords} onStart={onStartGroup} />
          )}
        </div>
      )}
      <ul className={styles.words}>
        {words.map((word) => {
          const identity = wordIdentity(word);

          return (
            <WordRow
              key={identity}
              word={word}
              picked={isPicked(word)}
              translationLanguage={translationOf(word.language)}
              showProgress={showProgress}
              canRemove={canRemove}
              isRemoving={removingIdentity === identity}
              onToggle={() => onToggleWord(word)}
              onToggleRemove={() => onToggleRemove(identity)}
              onConfirmRemove={() => onConfirmRemove(word)}
              onCancelRemove={onCancelRemove}
            />
          );
        })}
      </ul>
    </section>
  );
};

export default WordGroupSection;
