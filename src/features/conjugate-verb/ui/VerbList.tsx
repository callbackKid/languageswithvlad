import { useState } from 'react';

import {
  type VerbRef,
  type VerbSort,
  VERB_SORTS,
  verbIdentity,
  verbLanguageOf,
} from '@/entities/verb';
import { type Language } from '@/shared/config';
import { type UiLanguage, exercises, useTranslation } from '@/shared/i18n';
import { Button, IconButton } from '@/shared/ui/controls';
import InlineConfirm from '@/shared/ui/InlineConfirm';

import styles from './VerbsTab.module.css';

export interface VerbSection {
  group: number | null;
  verbs: VerbRef[];
}

// A lesson's verb list with optional A–Z / by-group sorting and inline removal confirmation.
const VerbList = ({
  sections,
  hasGroups,
  showSort,
  sort,
  onSort,
  currentVerb,
  canRemove,
  translationOf,
  onOpen,
  onRemove,
}: {
  sections: VerbSection[];
  hasGroups: boolean;
  showSort: boolean;
  sort: VerbSort;
  onSort: (next: VerbSort) => void;
  currentVerb: string | null;
  canRemove: boolean;
  translationOf: (language: Language | undefined) => UiLanguage;
  onOpen: (verb: VerbRef) => void;
  onRemove: (verb: VerbRef) => void;
}) => {
  const { t } = useTranslation(exercises);
  // the verb whose ✕ was pressed: its row asks before taking it out
  const [removing, setRemoving] = useState<string | null>(null);

  return (
    <>
      {hasGroups && showSort && (
        <div className={`seg ${styles['verb-sort']}`} role="group" aria-label={t('sortVerbs')}>
          {VERB_SORTS.map((option) => (
            <Button
              variant="unstyled"
              key={option}
              aria-pressed={sort === option}
              onClick={() => onSort(option)}
            >
              {t(option === 'alphabet' ? 'sortAlphabet' : 'sortByGroup')}
            </Button>
          ))}
        </div>
      )}
      {sections.map((section) => {
        const name = section.group ? t('verbGroup', { n: section.group }) : t('noVerbGroup');
        return (
          <section
            key={section.group ?? 'none'}
            className={styles['verb-group']}
            aria-label={sort === 'group' ? name : undefined}
          >
            {sort === 'group' && <h3 className={styles['verb-group-name']}>{name}</h3>}
            <ul className={styles.verbs}>
              {section.verbs.map((verb) => {
                const identity = verbIdentity(verb);
                const language = verbLanguageOf(verb);
                return (
                  <li key={identity} className={styles['verb-row']}>
                    <Button
                      variant="unstyled"
                      className={styles.verb}
                      aria-pressed={currentVerb === identity}
                      onClick={() => onOpen(verb)}
                    >
                      <span className="fr" lang={language}>
                        {verb.inf}
                      </span>
                      <span className="ru" data-no-word-actions lang={translationOf(language)}>
                        {verb.ru}
                      </span>
                    </Button>
                    {canRemove && (
                      <IconButton
                        className="row-remove"
                        tooltip={t('removeWord')}
                        label={t('removeWordLabel', { word: verb.inf })}
                        aria-expanded={removing === identity}
                        onClick={() => setRemoving(removing === identity ? null : identity)}
                      >
                        ✕
                      </IconButton>
                    )}
                    {canRemove && removing === identity && (
                      <InlineConfirm
                        question={t('removeWordConfirm', { word: verb.inf })}
                        yesLabel={t('removeWord')}
                        onYes={() => {
                          onRemove(verb);
                          setRemoving(null);
                        }}
                        onNo={() => setRemoving(null)}
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </>
  );
};

export default VerbList;
