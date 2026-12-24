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
    fix it, so a 🔊 that stays silent isn't a mystery. Closed with ×; gone once a read works. */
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
      <IconButton className="btn ghost dismiss" label={t('close')} onClick={dismissSpeechProblem}>
        ×
      </IconButton>
    </Note>
  );
};

export default SpeechNote;
