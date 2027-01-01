import type { FC } from 'react';

import { SoundText } from '@/features/sound-markup';
import type { UiLanguage } from '@/shared/i18n';
import Speak from '@/shared/ui/Speak';

import type { EverydayDialogueTurn } from '../model/types';
import styles from './EverydayFrench.module.css';

type DialogueTranscriptProps = {
  turns: readonly EverydayDialogueTurn[];
  language: 'en' | 'fr';
  translationLanguage: UiLanguage;
  showColours?: boolean;
  showTranslations?: boolean;
};

const DialogueTranscript: FC<DialogueTranscriptProps> = ({
  turns,
  language,
  translationLanguage,
  showColours = false,
  showTranslations = false,
}) => (
  <dl className={styles.transcript} lang={language}>
    {turns.map(({ who, text, translation }, index) => (
      <div className={styles.turn} key={`${index}-${text}`}>
        <dt>{who}</dt>
        <dd className={styles['turn-line']}>
          <span>
            <SoundText text={text} enabled={showColours} />
            {showTranslations && (
              <span className={styles['turn-translation']} lang={translationLanguage}>
                {translation[translationLanguage]}
              </span>
            )}
          </span>
          <Speak text={text} language={language} />
        </dd>
      </div>
    ))}
  </dl>
);

export default DialogueTranscript;
