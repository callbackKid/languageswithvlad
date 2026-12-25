import type { FC } from 'react';

import type { UiLanguage } from '@/shared/i18n';

import type { ReadingRule } from '../model/types';
import styles from './Phonetics.module.css';

type RuleTextProps = {
  rule: ReadingRule;
  language: UiLanguage;
};

const RuleText: FC<RuleTextProps> = ({ rule, language }) => (
  <span lang={language}>
    {rule[language]}
    {rule.sample && language !== 'fr' && (
      <span className={styles.sample} lang="fr">
        {rule.sample}
      </span>
    )}
  </span>
);

export default RuleText;
