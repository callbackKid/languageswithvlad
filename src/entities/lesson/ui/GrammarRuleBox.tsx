import { AlertTriangle } from 'lucide-react';
import type { FC, ReactNode } from 'react';

import { Transcription } from '@/entities/word/@x/lesson';
import { type Language } from '@/shared/config';
import { type UiLanguage, talk, useTranslation } from '@/shared/i18n';
import Speak from '@/shared/ui/Speak';

import { type GrammarRule } from '../model/types';
import styles from './GrammarRuleBox.module.css';

type GrammarRuleBoxProps = {
  rule: GrammarRule;
  language: Language;
  // the line that opens it, which is also the rule's heading
  label: ReactNode;
  // the heading level of that line where the box stands; its parts are one level below
  level?: 2 | 3;
  open?: boolean;
  // the language of the examples' translations, when not the interface's (Discuss: Translations in)
  translationLanguage?: UiLanguage;
  explanationLanguage?: UiLanguage;
  // the heading of the formation lines, when they aren't how a form is built (Phonetics: how it sounds)
  formationLabel?: string;
  // buttons under the explanation
  children?: ReactNode;
};

/** A grammar point explained: what it is, how it's formed, when it's used, examples and the usual
    mistake. Folded away until opened; used in Discuss and in a lesson's Grammar and Phonetics tabs. */
const GrammarRuleBox: FC<GrammarRuleBoxProps> = ({
  rule,
  language,
  label,
  level = 3,
  open = false,
  translationLanguage,
  explanationLanguage,
  formationLabel,
  children,
}) => {
  const { t, language: uiLanguage } = useTranslation(talk);

  const Title = level === 2 ? 'h2' : 'h3';
  const Part = level === 2 ? 'h3' : 'h4';

  return (
    <details className={styles['grammar-rule']} open={open}>
      <summary lang={explanationLanguage}>
        <Title className={styles['grammar-rule-title']}>{label}</Title>
      </summary>
      <div className={styles['grammar-rule-body']} lang={explanationLanguage ?? uiLanguage}>
        {rule.summary && <p>{rule.summary}</p>}
        {rule.formation.length > 0 && (
          <>
            <Part lang={uiLanguage}>{formationLabel ?? t('ruleFormation')}</Part>
            <ul>
              {rule.formation.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </>
        )}
        {rule.usage.length > 0 && (
          <>
            <Part lang={uiLanguage}>{t('ruleUsage')}</Part>
            <ul>
              {rule.usage.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </>
        )}
        {rule.examples.length > 0 && (
          <>
            <Part lang={uiLanguage}>{t('ruleExamples')}</Part>
            <ul className={styles['grammar-examples']}>
              {rule.examples.map((example) => (
                <li key={example.text}>
                  <span lang={language}>{example.text}</span>{' '}
                  {example.transcription && (
                    <>
                      <Transcription tr={example.transcription} />{' '}
                    </>
                  )}
                  <Speak text={example.text} language={language} />
                  {example.translation && (
                    // a translation, maybe in a language being learned: the word menu stays closed on it
                    <span
                      className="translation"
                      data-no-word-actions
                      lang={translationLanguage ?? explanationLanguage ?? uiLanguage}
                    >
                      {' '}
                      — {example.translation}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </>
        )}
        {rule.pitfall && (
          <p className={styles['grammar-pitfall']}>
            <b lang={uiLanguage}>
              <AlertTriangle size={14} aria-hidden="true" /> {t('rulePitfall')}:
            </b>{' '}
            {rule.pitfall}
          </p>
        )}
        {children}
      </div>
    </details>
  );
};

export default GrammarRuleBox;
