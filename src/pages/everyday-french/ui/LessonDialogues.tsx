import type { FC } from 'react';

import { SoundText } from '@/features/sound-markup';
import type { UiLanguage } from '@/shared/i18n';
import Speak from '@/shared/ui/Speak';

import type { EverydayDialogue } from '../model/types';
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
}) => (
  <div className={styles.dialogues} lang={language}>
    {dialogues.map(({ title: dialogueTitle, turns, context, task }, index) => (
      <details className={styles.dialogue} key={dialogueTitle} open={index === 0}>
        <summary>{dialogueTitle}</summary>
        {context && (
          <p className={styles['dialogue-context']} lang={translationLanguage}>
            {context[translationLanguage]}
          </p>
        )}
        <dl>
          {turns.map(({ who, text }, turnIndex) => (
            <div className={styles.turn} key={`${turnIndex}-${text}`}>
              <dt>{who}</dt>
              <dd className={styles['turn-line']}>
                <span>
                  <SoundText text={text} enabled={showColours} />
                </span>
                <Speak text={text} language={language} />
              </dd>
            </div>
          ))}
        </dl>
        {task && (
          <p className={styles['dialogue-task']} lang={translationLanguage}>
            {task[translationLanguage]}
          </p>
        )}
      </details>
    ))}
  </div>
);
export default LessonDialogues;
