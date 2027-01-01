import { Volume2 } from 'lucide-react';
import { type FC, useState } from 'react';

import type { UiLanguage } from '@/shared/i18n';
import { useTranslation } from '@/shared/i18n';
import { speak, stopSpeaking, useVoiceAvailability } from '@/shared/lib/speech';
import { Button } from '@/shared/ui/controls';

import { dialoguePracticeText } from '../i18n/dialoguePractice';
import type { EverydayDialogue } from '../model/types';
import DialogueTranscript from './DialogueTranscript';
import styles from './EverydayFrench.module.css';

type ModelDialogueProps = {
  dialogue: EverydayDialogue;
  translationLanguage: UiLanguage;
  language: 'en' | 'fr';
  showColours: boolean;
};

const ModelDialogue: FC<ModelDialogueProps> = ({
  dialogue,
  translationLanguage,
  language,
  showColours,
}) => {
  const { t } = useTranslation(dialoguePracticeText);
  const hasVoice = useVoiceAvailability();

  const available = hasVoice(language);

  const [revealed, setRevealed] = useState(false);
  const [translations, setTranslations] = useState(false);

  const transcriptVisible = revealed || !available;

  return (
    <>
      <div className={styles['transcript-actions']}>
        {available && (
          <>
            <Button
              onClick={() => speak(dialogue.turns.map((turn) => turn.text).join(' '), language)}
            >
              <Volume2 size={16} aria-hidden="true" />
              {t('playDialogue')}
            </Button>
            <Button
              aria-expanded={transcriptVisible}
              onClick={() => {
                stopSpeaking();
                setRevealed(!transcriptVisible);
              }}
            >
              {t(transcriptVisible ? 'hideTranscript' : 'revealTranscript')}
            </Button>
          </>
        )}
        {transcriptVisible && (
          <Button aria-pressed={translations} onClick={() => setTranslations(!translations)}>
            {t(translations ? 'hideTranslations' : 'revealTranslations')}
          </Button>
        )}
      </div>
      {transcriptVisible && (
        <DialogueTranscript
          turns={dialogue.turns}
          language={language}
          translationLanguage={translationLanguage}
          showTranslations={translations}
          showColours={showColours}
        />
      )}
    </>
  );
};

export default ModelDialogue;
