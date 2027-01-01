import { type FC, useEffect } from 'react';

import type { UiLanguage } from '@/shared/i18n';
import { stopSpeaking } from '@/shared/lib/speech';

import type { EverydayDialogue } from '../model/types';
import DialogueTranscript from './DialogueTranscript';
import EnglishModelDialogue from './EnglishModelDialogue';
import styles from './EverydayFrench.module.css';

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
  useEffect(() => () => stopSpeaking(), []);

  return (
    <div className={styles.dialogues}>
      {dialogues.map((dialogue, index) => (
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
          <summary lang={language}>{dialogue.title}</summary>
          {dialogue.context && (
            <p className={styles['dialogue-context']} lang={translationLanguage}>
              {dialogue.context[translationLanguage]}
            </p>
          )}
          {language === 'en' ? (
            <EnglishModelDialogue dialogue={dialogue} translationLanguage={translationLanguage} />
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
              {dialogue.task[translationLanguage]}
            </p>
          )}
        </details>
      ))}
    </div>
  );
};

export default LessonDialogues;
