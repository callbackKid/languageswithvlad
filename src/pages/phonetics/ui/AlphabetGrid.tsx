import { Volume2 } from 'lucide-react';
import { type FC, useEffect } from 'react';

import { useTranslationLanguage } from '@/shared/config';
import { common, translator, useTranslation } from '@/shared/i18n';
import { speak, stopSpeaking, useVoiceAvailability } from '@/shared/lib/speech';
import { Button } from '@/shared/ui/controls';
import Speak from '@/shared/ui/Speak';

import { phoneticsText } from '../i18n/phonetics';
import type { AlphabetLetter } from '../model/types';
import styles from './Phonetics.module.css';

type AlphabetGridProps = {
  letters: readonly AlphabetLetter[];
  fullAudio?: string;
};

const AlphabetGrid: FC<AlphabetGridProps> = ({ letters, fullAudio }) => {
  const { t } = useTranslation(phoneticsText);
  const commonText = useTranslation(common);
  const hasVoice = useVoiceAvailability();
  const language = useTranslationLanguage()('fr');

  useEffect(() => () => stopSpeaking(), []);

  const instructions = translator(phoneticsText, language);

  return (
    <section aria-labelledby="phonetics-alphabet">
      <h3 id="phonetics-alphabet">{t('alphabetHeading')}</h3>
      {hasVoice('fr') && fullAudio && (
        <div className={styles['alphabet-actions']}>
          <Button onClick={() => speak(fullAudio, 'fr', 'normal')}>
            <Volume2 size={16} aria-hidden="true" /> {t('hearAlphabet')}
          </Button>
          <Button onClick={() => speak(fullAudio, 'fr', 'slow')}>{t('slowReplay')}</Button>
        </div>
      )}
      <p className={styles['alphabet-legend']} lang={language}>
        {instructions.t('alphabetLegend')}
      </p>
      <ul className={styles.alphabet}>
        {letters.map((entry) => (
          <li
            key={entry.letter}
            className={`${styles['letter-card']} ${entry.vowel ? styles['letter-vowel'] : ''}`.trim()}
          >
            <div className={styles['letter-head']}>
              <span className={styles['letter-glyph']} lang="fr">
                {entry.letter} {entry.letter.toLowerCase()}
              </span>
              <Speak
                text={entry.spoken}
                language="fr"
                label={commonText.t('listenTo', { text: entry.letter })}
              />
            </div>
            <span className={styles.ipa}>{entry.ipa}</span>
            <div className={styles['letter-foot']}>
              <span className={styles['letter-example']} lang="fr">
                {entry.example}
              </span>
              {entry.vowel && <span className={styles['vowel-tag']}>{t('vowelTag')}</span>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default AlphabetGrid;
