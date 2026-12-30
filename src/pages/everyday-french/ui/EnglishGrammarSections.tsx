import { X, Check } from 'lucide-react';
import type { FC } from 'react';

import type { UiLanguage } from '@/shared/i18n';
import { useTranslation } from '@/shared/i18n';
import Speak from '@/shared/ui/Speak';

import { everydayFrenchText } from '../i18n/everydayFrench';
import type { ContrastPair, GrammarRuleCard } from '../model/types';
import styles from './EnglishGrammar.module.css';

type EnglishGrammarSectionsProps = {
  lessonId: string;
  grammarRules?: readonly GrammarRuleCard[];
  contrasts?: readonly ContrastPair[];
  translationLanguage: UiLanguage;
};

const EnglishGrammarSections: FC<EnglishGrammarSectionsProps> = ({
  lessonId,
  grammarRules,
  contrasts,
  translationLanguage,
}) => {
  const { t } = useTranslation(everydayFrenchText);

  const rulesId = `${lessonId}-rules`;
  const contrastsId = `${lessonId}-contrasts`;

  return (
    <>
      {grammarRules && grammarRules.length > 0 && (
        <section aria-labelledby={rulesId}>
          <h3 id={rulesId}>{t('rulesHeading')}</h3>
          <div className={styles['rules-grid']}>
            {grammarRules.map((rule) => (
              <div key={rule.title} className={styles['rule-card']}>
                <div className={styles['rule-head']}>
                  <h4 lang="en">{rule.title}</h4>
                  {rule.pattern && (
                    <span className={styles['rule-pattern']} lang="en">
                      {rule.pattern}
                    </span>
                  )}
                </div>
                <p className={styles['rule-explanation']} lang={translationLanguage}>
                  {rule.explanation[translationLanguage]}
                </p>
                <ul className={styles['rule-examples']}>
                  {rule.examples.map((example) => (
                    <li key={example.sentence} className={styles['rule-example']}>
                      <div className={styles['rule-example-text']}>
                        <strong lang="en">{example.sentence}</strong>
                        {translationLanguage !== 'en' && (
                          <span lang={translationLanguage}>
                            {example.translation[translationLanguage]}
                          </span>
                        )}
                      </div>
                      <Speak text={example.sentence} language="en" />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {contrasts && contrasts.length > 0 && (
        <section aria-labelledby={contrastsId}>
          <h3 id={contrastsId}>{t('contrastsHeading')}</h3>
          <div className={styles['contrast-grid']}>
            {contrasts.map((pair) => {
              const firstWrong = pair.wrong === 'first';
              const secondWrong = pair.wrong === 'second';
              const firstRight = pair.wrong === 'second';
              const secondRight = pair.wrong === 'first';

              return (
                <div key={`${pair.first}-${pair.second}`} className={styles['contrast-card']}>
                  <div className={styles['contrast-pair']}>
                    <div
                      className={`${styles['contrast-item']} ${
                        firstWrong ? styles['contrast-item-wrong'] : ''
                      } ${firstRight ? styles['contrast-item-right'] : ''}`.trim()}
                    >
                      <span className={styles['contrast-label']} lang="en">
                        {firstWrong && <X size={15} aria-hidden="true" />}
                        {firstRight && <Check size={15} aria-hidden="true" />}
                        <span>{pair.first}</span>
                      </span>
                      {!firstWrong && <Speak text={pair.first} language="en" />}
                    </div>

                    <div
                      className={`${styles['contrast-item']} ${
                        secondWrong ? styles['contrast-item-wrong'] : ''
                      } ${secondRight ? styles['contrast-item-right'] : ''}`.trim()}
                    >
                      <span className={styles['contrast-label']} lang="en">
                        {secondWrong && <X size={15} aria-hidden="true" />}
                        {secondRight && <Check size={15} aria-hidden="true" />}
                        <span>{pair.second}</span>
                      </span>
                      {!secondWrong && <Speak text={pair.second} language="en" />}
                    </div>
                  </div>
                  <p className={styles['contrast-note']} lang={translationLanguage}>
                    {pair.note[translationLanguage]}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </>
  );
};

export default EnglishGrammarSections;
