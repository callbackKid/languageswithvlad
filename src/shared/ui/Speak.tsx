import { Volume2 } from 'lucide-react';
import type { FC } from 'react';

import { type Language } from '@/shared/config';
import { common, useTranslation } from '@/shared/i18n';
import { canSpeak, speak } from '@/shared/lib/speech';

import { IconButton } from './controls';
import styles from './Speak.module.css';

type SpeakProps = {
  text: string;
  language?: Language;
  label?: string;
};

/** A small speaker button that reads the text aloud; hidden where the browser has no speech.
    label replaces "Listen: {text}" for a screen reader where the text must stay hidden (an answer). */
const Speak: FC<SpeakProps> = ({ text, language = 'fr', label }) => {
  const { t } = useTranslation(common);

  if (!canSpeak) {
    return null;
  }

  return (
    <IconButton
      className={styles.speak}
      tooltip={t('listen')}
      label={label ?? t('listenTo', { text })}
      onClick={(event) => {
        event.stopPropagation();
        speak(text, language);
      }}
    >
      <Volume2 size={16} aria-hidden="true" />
    </IconButton>
  );
};

export default Speak;
