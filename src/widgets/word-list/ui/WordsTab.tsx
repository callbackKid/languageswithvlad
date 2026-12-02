import { useState } from 'react';

import {
  type Analysis,
  buildDictation,
  buildQuiz,
  pickWords,
  removedCount,
  removeWord,
  restore,
  useRemoved,
} from '@/entities/lesson';
import { type Word, LEARNED_STREAK, getProgress, wordIdentity } from '@/entities/word';
import {
  MIN_GROUP_WORDS,
  canMakeGroupExercise,
  GroupExercise,
  makeExerciseText,
} from '@/features/make-exercise';
import { WordQuiz } from '@/features/quiz';
import { useTranslationLanguage } from '@/shared/config';
import { common, exercises, useTranslation } from '@/shared/i18n';
import { downloadText } from '@/shared/lib/util';
import { Button } from '@/shared/ui/controls';

import { useWordSelection } from '../model/useWordSelection';
import { groupWords, useWordGroups } from '../model/wordGroups';
import Flashcards from './Flashcards';
import GeneratedWordRound from './GeneratedWordRound';
import KeyBadge from './KeyBadge';
import Listen from './Listen';
import Match, { type MatchPair } from './Match';
import WordExerciseBar, { type WordExerciseKind } from './WordExerciseBar';
import WordFilterBar from './WordFilterBar';
import WordRow from './WordRow';
import styles from './WordsTab.module.css';

type Exercise = null | WordExerciseKind | 'group';

// The button next to a group's name: a round by Claude on its ticked words, once there are enough.
const GroupButton = ({
  name,
  words,
  onStart,
}: {
  name: string;
  words: Word[];
  onStart: (round: { name: string; words: Word[] }) => void;
}) => {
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

// Tab-separated text Anki imports as cards: word, translation, transcription.
const ankiText = (words: Analysis['words']): string => {
  const clean = (text: string) => text.replace(/[\t\r\n]+/g, ' ').trim();
  return words.map((word) => [word.fr, word.ru, word.tr].map(clean).join('\t')).join('\n') + '\n';
};

// A lesson's words, with the exercises on the ones ticked.
const WordsTab = ({
  analysis,
  hasClaude,
  onRefresh,
  hidePairs,
  showProgress = false,
  grouped = false,
  lessonKey,
  pageSize,
}: {
  analysis: Analysis;
  hasClaude: boolean;
  onRefresh?: () => void;
  hidePairs?: boolean;
  // Words to learn: each word shows its right answers in a row towards leaving the list
  showProgress?: boolean;
  // the words under groups by meaning, which Claude makes, with a group to choose in the filters
  grouped?: boolean;
  // one lesson's own list: its words can be taken out of it (✕) and brought back
  lessonKey?: string;
  // A long vocabulary list can render one page while its actions use the full selection.
  pageSize?: number;
}) => {
  const { t, rich, locale, language: uiLanguage } = useTranslation(exercises);
  const commonText = useTranslation(common);
  const exerciseText = useTranslation(makeExerciseText);
  const translationOf = useTranslationLanguage();
  const [exercise, setExercise] = useState<Exercise>(null);
  const [run, setRun] = useState(0);
  // the word whose ✕ was pressed: its row asks before taking it out
  const [removing, setRemoving] = useState<string | null>(null);
  // the group a round by Claude is on: its words as they were ticked when the button was pressed
  const [groupRound, setGroupRound] = useState<{ name: string; words: Word[] } | null>(null);
  const removedWords = removedCount(useRemoved(), 'words', lessonKey ? [lessonKey] : []);
  const grouping = useWordGroups(analysis.words, grouped && hasClaude, uiLanguage);
  const selection = useWordSelection({
    words: analysis.words,
    grouped,
    hasClaude,
    groupOf: grouping.groupOf,
    pageSize,
  });

  const hasPairs = analysis.pairs.length >= 2;
  const start = (kind: Exercise) => {
    setExercise(kind);
    setRun((previous) => previous + 1);
  };
  const close = () => setExercise(null);

  if (exercise === 'quiz') {
    return (
      <WordQuiz
        key={run}
        title={t('quiz')}
        onClose={close}
        make={() => buildQuiz(pickWords(selection.picked, getProgress(), 10), analysis.words)}
      />
    );
  }
  if (exercise === 'dictation') {
    return (
      <WordQuiz
        key={run}
        title={t('dictation')}
        onClose={close}
        make={() => buildDictation(pickWords(selection.dictationWords, getProgress(), 10))}
      />
    );
  }
  if (exercise === 'cards') {
    return (
      <Flashcards
        key={run}
        words={selection.picked}
        onClose={close}
        onRestart={() => start('cards')}
      />
    );
  }
  if (exercise === 'match' || exercise === 'syn') {
    const pairs: MatchPair[] =
      exercise === 'syn'
        ? analysis.pairs.map((pair, index) => ({
            id: 'p' + index,
            a: pair.a,
            b: pair.b,
            kind: pair.kind,
          }))
        : selection.picked.map((word, index) => ({
            id: 'w' + index,
            a: word.fr,
            b: word.ru,
            word,
          }));
    return (
      <Match
        key={run}
        pairs={pairs}
        mode={exercise === 'syn' ? 'syn' : 'words'}
        onClose={close}
        onRestart={() => start(exercise)}
      />
    );
  }
  if (exercise === 'gap' || exercise === 'blitz') {
    return (
      <GeneratedWordRound key={run} kind={exercise} words={selection.picked} onClose={close} />
    );
  }
  if (exercise === 'group' && groupRound) {
    return (
      <GroupExercise key={run} words={groupRound.words} name={groupRound.name} onClose={close} />
    );
  }
  if (exercise === 'listen') {
    return <Listen key={run} words={selection.picked} onClose={close} />;
  }

  const displayedGroups = selection.hasGroups
    ? groupWords(selection.list, grouping.groupOf)
    : [{ name: '', words: selection.list }];

  return (
    <>
      <WordExerciseBar
        pickedCount={selection.picked.length}
        shownCount={selection.shown.length}
        dictationCount={selection.dictationWords.length}
        hasTranslations={selection.picked.some((word) => word.ru)}
        hasPairs={hasPairs}
        hidePairs={hidePairs}
        hasClaude={hasClaude}
        onStart={start}
      />
      <WordFilterBar
        filter={selection.filter}
        groups={selection.groups}
        hasGroups={selection.hasGroups}
        selectedGroup={selection.group}
        onPickAll={selection.pickAll}
        onClearAll={selection.clearAll}
        onFilterChange={selection.setFilter}
        onGroupChange={selection.setChosenGroup}
      />
      {selection.hasSmallGroup && (
        <p className={`hint ${styles['word-group-note']}`}>
          {exerciseText.t('groupNote', { count: MIN_GROUP_WORDS })}
        </p>
      )}
      {grouping.state === 'loading' && (
        <p className={`hint ${styles['grouping-status']}`} role="status">
          <span className="spinner" aria-hidden="true" /> {t('grouping')}
        </p>
      )}
      {grouping.state === 'error' && (
        <div className="note err" role="alert">
          <p>{t('groupingFailed')}</p>
          <Button onClick={grouping.retry}>{commonText.t('tryAgain')}</Button>
        </div>
      )}
      {selection.pageCount > 1 && (
        <div className={styles['word-list-pages']} role="group" aria-label={t('wordListPages')}>
          <Button
            variant="ghost"
            disabled={selection.page === 1}
            onClick={() => selection.setRequestedPage(selection.page - 1)}
          >
            {t('previousPage')}
          </Button>
          <span className="hint" role="status">
            {t('pageOf', {
              page: selection.page.toLocaleString(locale),
              total: selection.pageCount.toLocaleString(locale),
            })}
          </span>
          <Button
            variant="ghost"
            disabled={selection.page === selection.pageCount}
            onClick={() => selection.setRequestedPage(selection.page + 1)}
          >
            {t('nextPage')}
          </Button>
        </div>
      )}
      {selection.list.length ? (
        displayedGroups.map((listed) => (
          <section
            key={listed.name}
            className={styles['word-group']}
            aria-label={selection.hasGroups ? listed.name || t('otherGroup') : undefined}
          >
            {selection.hasGroups && (
              <div className={styles['word-group-head']}>
                <h2 className={styles['word-group-name']}>
                  {listed.name || t('otherGroup')}
                  <span className="count">{listed.words.length}</span>
                </h2>
                {hasClaude && (
                  <GroupButton
                    name={listed.name || t('otherGroup')}
                    // the whole group's ticked words, not only those Filter words shows
                    words={selection.tickedOf(listed.name)}
                    onStart={(round) => {
                      setGroupRound(round);
                      start('group');
                    }}
                  />
                )}
              </div>
            )}
            <ul className={styles.words}>
              {listed.words.map((word) => {
                const identity = wordIdentity(word);
                return (
                  <WordRow
                    key={identity}
                    word={word}
                    picked={selection.isPicked(word)}
                    translationLanguage={translationOf(word.language)}
                    showProgress={showProgress}
                    canRemove={!!lessonKey}
                    isRemoving={removing === identity}
                    onToggle={() => selection.toggle(word)}
                    onToggleRemove={() => setRemoving(removing === identity ? null : identity)}
                    onConfirmRemove={() => {
                      if (lessonKey) {
                        removeWord(lessonKey, word.fr);
                      }
                      setRemoving(null);
                    }}
                    onCancelRemove={() => setRemoving(null)}
                  />
                );
              })}
            </ul>
          </section>
        ))
      ) : (
        <p className="empty">{analysis.words.length ? t('noMatch') : t('noVocabulary')}</p>
      )}
      {analysis.words.some((word) => word.added) && (
        <p className="legend">
          {rich('addedLegend', {}, { mark: <span className="added">✱</span> })}
        </p>
      )}
      {analysis.words.some((word) => word.key) && (
        <p className="legend">{rich('keyLegend', {}, { mark: <KeyBadge /> })}</p>
      )}
      {/* on Words to learn every word is starred already: the dots need explaining instead */}
      {analysis.words.length > 0 && (
        <p className="legend">
          {showProgress ? t('progressLegend', { total: LEARNED_STREAK }) : t('starLegend')}
        </p>
      )}
      <p className="legend legend-actions">
        {selection.picked.length > 0 && (
          <Button
            variant="ghost"
            onClick={() => downloadText('words.txt', ankiText(selection.picked))}
            data-tooltip={t('ankiTitle')}
          >
            {t('ankiExport', { count: selection.picked.length })}
          </Button>
        )}
        {lessonKey && removedWords > 0 && (
          <Button variant="ghost" onClick={() => restore('words', [lessonKey])}>
            {t('restoreWords', { count: removedWords })}
          </Button>
        )}
        {onRefresh && (
          <Button variant="ghost" onClick={onRefresh} data-tooltip={t('refreshTitle')}>
            {t('refresh')}
          </Button>
        )}
      </p>
    </>
  );
};

export default WordsTab;
