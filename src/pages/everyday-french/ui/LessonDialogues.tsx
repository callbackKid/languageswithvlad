import { type FC, useEffect, useState } from 'react';

import { type UiLanguage, translator, useTranslation } from '@/shared/i18n';
import { stopSpeaking } from '@/shared/lib/speech';
import { Button } from '@/shared/ui/controls';

import { frenchLibraryText } from '../i18n/frenchLibrary';
import type { EverydayDialogue } from '../model/types';
import DialogueTranscript from './DialogueTranscript';
import styles from './EverydayFrench.module.css';
import ModelDialogue from './ModelDialogue';

type LessonDialoguesProps = {
  dialogues: readonly EverydayDialogue[];
  language: 'en' | 'fr';
  translationLanguage: UiLanguage;
  showColours: boolean;
};

const LessonDialogues: FC<LessonDialoguesProps> = ({
  dialogues,
  language,
  translationLanguage,
  showColours,
}) => {
  const { t } = translator(frenchLibraryText, translationLanguage);

  const ui = useTranslation(frenchLibraryText);
  const [level, setLevel] = useState<'all' | 'A1' | 'A2'>('all');

  const levels = ['all', 'A1', 'A2'] as const;
  const hasLevels = dialogues.some((dialogue) => dialogue.level);
  const visibleDialogues =
    level === 'all' ? dialogues : dialogues.filter((dialogue) => dialogue.level === level);

  useEffect(() => () => stopSpeaking(), []);

  return (
    <div className={styles.dialogues}>
      {hasLevels && (
        <div role="group" aria-label={ui.t('levelFilter')} className={styles['category-filters']}>
          {levels.map((option) => (
            <Button
              key={option}
              aria-pressed={level === option}
              variant={level === option ? 'primary' : 'ghost'}
              onClick={() => {
                stopSpeaking();
                setLevel(option);
              }}
            >
              {option === 'all' ? ui.t('allLevels') : option}
            </Button>
          ))}
        </div>
      )}
      {visibleDialogues.map((dialogue, index) => (
        <details
          className={styles.dialogue}
          key={dialogue.title}
          open={index === 0}
          onToggle={(event) => {
            if (!event.currentTarget.open) {
              stopSpeaking();
            }
          }}
        >
          <summary lang={language}>
            {dialogue.level && `${dialogue.level} · `}
            {dialogue.title}
          </summary>
          {dialogue.context && (
            <p className={styles['dialogue-context']} lang={translationLanguage}>
              {dialogue.level && <strong>{t('situation')} — </strong>}
              {dialogue.context[translationLanguage]}
            </p>
          )}
          {language === 'en' || dialogue.level ? (
            <ModelDialogue
              dialogue={dialogue}
              language={language}
              translationLanguage={translationLanguage}
              showColours={showColours}
            />
          ) : (
            <DialogueTranscript
              turns={dialogue.turns}
              language={language}
              translationLanguage={translationLanguage}
              showColours={showColours}
            />
          )}
          {dialogue.task && (
            <p className={styles['dialogue-task']} lang={translationLanguage}>
              {dialogue.level && <strong>{t('goal')} — </strong>}
              {dialogue.task[translationLanguage]}
            </p>
          )}
        </details>
      ))}
    </div>
  );
};

export default LessonDialogues;
