import { type FC } from 'react';

import { useTranslationLanguage } from '@/shared/config';
import { translator, useTranslation } from '@/shared/i18n';
import Speak from '@/shared/ui/Speak';

import { phoneticsText } from '../i18n/phonetics';
import { READINGS } from '../model/readings';
import styles from './Phonetics.module.css';

const ReadTogether: FC = () => {
  const language = useTranslationLanguage()('fr');
  const { t } = useTranslation(phoneticsText);

  const instructions = translator(phoneticsText, language);

  return (
    <section aria-labelledby="read-together">
      <h2 id="read-together">{t('readingTitle')}</h2>
      <p lang={language}>{instructions.t('readingHint')}</p>
      <div className={styles.readings}>
        {READINGS.map(({ title, lines }) => (
          <details key={title} className={styles.box}>
            <summary lang="fr">{title}</summary>
            <div className={styles.passage}>
              <Speak
                text={lines.map((line) => line.parts.join('')).join(' ')}
                language="fr"
                label={t('hearReading')}
              />
              <ul className={styles.sentences}>
                {lines.map(({ speaker, parts }) => (
                  <li key={speaker || title} className={styles['sentence-row']}>
                    <span lang="fr">
                      {speaker && <strong>{speaker} — </strong>}
                      {parts.map((part, index) =>
                        index % 2 === 0 ? (
                          part
                        ) : (
                          <span key={index} className={styles['letter-focus']}>
                            {part}
                          </span>
                        )
                      )}
                    </span>
                    <Speak text={parts.join('')} language="fr" />
                  </li>
                ))}
              </ul>
              {language !== 'fr' && (
                <details>
                  <summary>{t('showMeaning')}</summary>
                  {lines.map(({ speaker, translation }) => (
                    <p lang={language} key={speaker || title}>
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
