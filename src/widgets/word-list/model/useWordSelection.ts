import { useDeferredValue, useState } from 'react';

import { type Word, wordIdentity } from '@/entities/word';
import { canMakeGroupExercise } from '@/features/make-exercise';
import { useVoiceAvailability } from '@/shared/lib/speech';

import { type WordGroup, groupWords } from './wordGroups';

export const useWordSelection = ({
  words,
  grouped,
  hasClaude,
  groupOf,
  pageSize,
}: {
  words: Word[];
  grouped: boolean;
  hasClaude: boolean;
  groupOf: (word: Word) => string;
  pageSize: number | undefined;
}) => {
  // Tracks the words left out, so words that arrive later (more lessons prepared) start picked.
  const [unpicked, setUnpicked] = useState<Set<string>>(() => new Set());
  const [filter, setFilterValue] = useState('');
  const deferredFilter = useDeferredValue(filter);
  const [requestedPage, setRequestedPage] = useState(1);
  const [chosenGroup, setChosenGroupValue] = useState<string | null>(null);
  const hasVoice = useVoiceAvailability();

  const isPicked = (word: Word) => !unpicked.has(wordIdentity(word));
  const groups: WordGroup[] = grouped ? groupWords(words, groupOf) : [];
  // no group to show before the first answer, or without Claude
  const hasGroups = groups.some((group) => group.name);
  // a group's ticked words: the whole group, not only those Filter words shows
  const tickedOf = (name: string) =>
    (groups.find((candidate) => candidate.name === name)?.words ?? []).filter(isPicked);
  // some group has too few ticked words for its Exercise: one note over the list says why
  const hasSmallGroup =
    hasClaude && hasGroups && groups.some((listed) => !canMakeGroupExercise(tickedOf(listed.name)));
  // a group that is gone (its words left the list) stops filtering
  const group =
    hasGroups && groups.some((listed) => listed.name === chosenGroup) ? chosenGroup : null;
  // the chosen group's words are the ones the exercises use
  const shown =
    group === null ? words : (groups.find((listed) => listed.name === group)?.words ?? []);
  const picked = shown.filter(isPicked);
  const translatable = picked.filter((word) => word.ru.trim());
  const dictationWords = translatable.filter(
    (word) => word.fr.trim() && hasVoice(word.language ?? 'fr')
  );
  const listenWords = picked.filter((word) => word.fr.trim() && hasVoice(word.language ?? 'fr'));
  const query = deferredFilter.toLowerCase();
  const matches = query
    ? shown.filter(
        (word) => word.fr.toLowerCase().includes(query) || word.ru.toLowerCase().includes(query)
      )
    : shown;
  const pageCount = pageSize ? Math.max(1, Math.ceil(matches.length / pageSize)) : 1;
  const page = Math.min(requestedPage, pageCount);
  const list = pageSize ? matches.slice((page - 1) * pageSize, page * pageSize) : matches;

  const toggle = (word: Word) => {
    const identity = wordIdentity(word);
    setUnpicked((previous) => {
      const updated = new Set(previous);

      if (updated.has(identity)) {
        updated.delete(identity);
      } else {
        updated.add(identity);
      }

      return updated;
    });
  };

  const pickAll = () => setUnpicked(new Set());
  const clearAll = () => setUnpicked(new Set(words.map(wordIdentity)));

  const setFilter = (next: string) => {
    setFilterValue(next);
    setRequestedPage(1);
  };

  const setChosenGroup = (next: string | null) => {
    setChosenGroupValue(next);
    setRequestedPage(1);
  };

  return {
    groups,
    hasGroups,
    hasSmallGroup,
    group,
    shown,
    picked,
    translatable,
    dictationWords,
    listenWords,
    list,
    page,
    pageCount,
    filter,
    isPicked,
    tickedOf,
    toggle,
    pickAll,
    clearAll,
    setFilter,
    setChosenGroup,
    setRequestedPage,
  };
};
