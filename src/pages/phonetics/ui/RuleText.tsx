import type { FC } from 'react';

import type { UiLanguage } from '@/shared/i18n';

import type { ReadingRule } from '../model/types';
import styles from './Phonetics.module.css';

type RuleTextProps = {
  rule: ReadingRule;
  language: UiLanguage;
};

const RuleText: FC<RuleTextProps> = ({ rule, language }) => {
  if (rule.points) {
    return (
      <div lang={language}>
        <strong className={styles['rule-lead']}>{rule[language]}</strong>
        <ul className={styles['rule-points']}>
          {rule.points.map((point, index) => {
            const text = typeof point === 'string' ? point : point[language];

            return (
              <li key={index} lang={typeof point === 'string' ? 'fr' : language}>
                {text}
              </li>
            );
          })}
        </ul>
        {rule.sample && language !== 'fr' && (
          <span className={styles.sample} lang="fr">
            {rule.sample}
          </span>
        )}
      </div>
    );
  }

  return (
    <span lang={language}>
      {rule[language]}
      {rule.sample && language !== 'fr' && (
        <span className={styles.sample} lang="fr">
          {rule.sample}
        </span>
      )}
    </span>
  );
};

export default RuleText;
