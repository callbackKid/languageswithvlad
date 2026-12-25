import { type FC } from 'react';

import { SoundMarkupBar, SoundText, useSoundColours } from '@/features/sound-markup';
import { useTranslationLanguage } from '@/shared/config';
import { translator, useTranslation } from '@/shared/i18n';
import Speak from '@/shared/ui/Speak';

import { phoneticsText } from '../i18n/phonetics';
import { READINGS } from '../model/readings';
import styles from './Phonetics.module.css';

const ReadTogether: FC = () => {
  const language = useTranslationLanguage()('fr');
  const { t } = useTranslation(phoneticsText);
  const showColours = useSoundColours();

  const instructions = translator(phoneticsText, language);

  return (
    <section aria-labelledby="read-together">
      <h2 id="read-together">{t('readingTitle')}</h2>
      <p lang={language}>{instructions.t('readingHint')}</p>
      <SoundMarkupBar />
      <div className={styles.readings}>
        {READINGS.map(({ title, lines }) => (
          <details key={title} className={styles.box}>
            <summary lang="fr">
              <SoundText text={title} enabled={showColours} />
            </summary>
            <div className={styles.passage}>
              <Speak
                text={lines.map((line) => line.parts.join('')).join(' ')}
                language="fr"
                label={t('hearReading')}
              />
              <ul className={styles.sentences}>
                {lines.map(({ speaker, parts }, lineIndex) => {
                  const text = parts.join('');

                  return (
                    <li key={`${lineIndex}-${speaker}`} className={styles['sentence-row']}>
                      <span lang="fr">
                        {speaker && <strong>{speaker} — </strong>}
                        <SoundText text={text} enabled={showColours} />
                      </span>
                      <Speak text={text} language="fr" />
                    </li>
                  );
                })}
              </ul>
              {language !== 'fr' && (
                <details>
                  <summary>{t('showMeaning')}</summary>
                  {lines.map(({ speaker, translation }, lineIndex) => (
                    <p lang={language} key={`${lineIndex}-${speaker}`}>
                      {speaker && <strong>{speaker} — </strong>}
                      {translation[language]}
                    </p>
                  ))}
                </details>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
};

export default ReadTogether;
