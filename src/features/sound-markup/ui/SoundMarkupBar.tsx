import type { FC } from 'react';

import { useTranslation } from '@/shared/i18n';
import { Checkbox } from '@/shared/ui/controls';

import { soundMarkup } from '../i18n/soundMarkup';
import { SOUND_GROUPS } from '../lib/frenchSounds';
import { setSoundColours, useSoundColours } from '../model/soundColours';
import styles from './SoundMarkup.module.css';

const SoundMarkupBar: FC = () => {
  const { t, language } = useTranslation(soundMarkup);
  const showColours = useSoundColours();

  return (
    <div className={styles.bar} lang={language}>
      <Checkbox checked={showColours} onChange={setSoundColours}>
        {t('toggle')}
      </Checkbox>
      {showColours && (
        <>
          <p className={styles.hint}>{t('hint')}</p>
          <ul className={styles.legend} aria-label={t('legendLabel')}>
            {SOUND_GROUPS.map(({ id, colour, spellings, ipa }) => (
              <li key={id} className={styles.chip} data-sound={colour}>
                <span className={styles['chip-letters']} lang="fr">
                  {spellings}
                </span>
                <span className={styles['chip-ipa']}>{ipa}</span>
              </li>
            ))}
            <li className={styles.chip}>
              <span className={styles['chip-letters']} lang="fr">
                <span data-sound="silent">e</span> · <span data-sound="silent">s</span> ·{' '}
                <span data-sound="silent">h</span>
              </span>
              <span className={styles['chip-ipa']}>{t('silentLetters')}</span>
            </li>
          </ul>
        </>
      )}
    </div>
  );
};

export default SoundMarkupBar;
