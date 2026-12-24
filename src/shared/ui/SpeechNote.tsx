import { X } from 'lucide-react';
import { type FC, useSyncExternalStore } from 'react';

import { common, useTranslation } from '@/shared/i18n';
import {
  type SpeechProblem,
  dismissSpeechProblem,
  getSpeechProblem,
  subscribeSpeechProblem,
} from '@/shared/lib/speech';

import { IconButton, Note } from './controls';
import styles from './SpeechNote.module.css';

/** The note over every page when the browser couldn't read aloud: what went wrong and how to
    fix it, so a silent listen button isn't a mystery. Gone once closed or a read works. */
const SpeechNote: FC = () => {
  const { t, locale } = useTranslation(common);
  const problem = useSyncExternalStore(subscribeSpeechProblem, getSpeechProblem);

  if (!problem) {
    return null;
  }

  const describe = (value: SpeechProblem): string => {
    if (value.kind === 'noVoices') {
      return t('speechNoVoices');
    }

    if (value.kind === 'failed') {
      return t('speechFailed', { error: value.error });
    }

    const name = new Intl.DisplayNames([locale], { type: 'language' }).of(value.language);

    return t('speechNoVoice', { language: name ?? value.language });
  };

  return (
    <Note tone="warn" className={styles['speech-note']} role="alert">
      <p>{describe(problem)}</p>
      <IconButton variant="ghost" label={t('close')} onClick={dismissSpeechProblem}>
        <X size={16} aria-hidden="true" />
      </IconButton>
    </Note>
  );
};

export default SpeechNote;
