import { type FC, useId, useState } from 'react';

import { type Word } from '@/entities/word';
import { GapFill } from '@/features/gap-fill';
import { type Language } from '@/shared/config';
import { exercises, learning, useTranslation } from '@/shared/i18n';
import { Button } from '@/shared/ui/controls';
import ExerciseHead from '@/shared/ui/ExerciseHead';

import BuildPhrase from './BuildPhrase';
import TranslateSentence from './TranslateSentence';

type GeneratedWordRoundKind = 'gap' | 'phrase' | 'translate';

const ROUND_TITLE: Record<GeneratedWordRoundKind, 'fillGap' | 'buildPhrase' | 'translateSentence'> =
  {
    gap: 'fillGap',
    phrase: 'buildPhrase',
    translate: 'translateSentence',
  };

type GeneratedWordRoundProps = {
  kind: GeneratedWordRoundKind;
  words: Word[];
  onClose: () => void;
};

// Keep the chosen words and their language together for the round and any retries.
const GeneratedWordRound: FC<GeneratedWordRoundProps> = ({ kind, words, onClose }) => {
  const { t } = useTranslation(exercises);
  const names = useTranslation(learning);
  const choiceLabel = useId();
  const [byLanguage] = useState(() => {
    const groups = new Map<Language, Word[]>();

    for (const word of words) {
      const language = word.language ?? 'fr';
      const group = groups.get(language);

      if (group) {
        group.push(word);
      } else {
        groups.set(language, [word]);
      }
    }

    return groups;
  });
  const [language, setLanguage] = useState(() =>
    byLanguage.size === 1 ? [...byLanguage.keys()][0] : undefined
  );
  const [round, setRound] = useState(0);

  const selected = language && byLanguage.get(language);
  const restart = () => setRound((previous) => previous + 1);

  if (selected) {
    if (kind === 'phrase') {
      return <BuildPhrase key={round} words={selected} onClose={onClose} onRestart={restart} />;
    }

    if (kind === 'translate') {
      return (
        <TranslateSentence key={round} words={selected} onClose={onClose} onRestart={restart} />
      );
    }

    return <GapFill key={round} words={selected} onClose={onClose} onRestart={restart} />;
  }

  return (
    <div className="ex">
      <ExerciseHead title={t(ROUND_TITLE[kind])} onClose={onClose} />
      <p id={choiceLabel}>{t(byLanguage.size ? 'chooseRoundLanguage' : 'noVocabulary')}</p>
      {byLanguage.size > 0 && (
        <div className="row-actions" role="group" aria-labelledby={choiceLabel}>
          {[...byLanguage.keys()].map((option, index) => (
            <Button key={option} autoFocus={index === 0} onClick={() => setLanguage(option)}>
              {names.t(`name.${option}`)}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
};

export default GeneratedWordRound;
