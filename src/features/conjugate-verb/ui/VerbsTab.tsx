import { useEffect, useRef, useState } from 'react';

import { removedCount, removeVerb, restore, useRemoved } from '@/entities/lesson';
import {
  type VerbRef,
  type VerbSort,
  VERB_SORTS,
  ConjugationTable,
  negate,
  sortVerbs,
  verbGroup,
  verbIdentity,
  verbLanguageOf,
} from '@/entities/verb';
import { ApiError } from '@/shared/api';
import { type Tense, COMPOUND_PAST, TENSES_BY_LANGUAGE } from '@/shared/config';
import { common, exercises, useTranslation } from '@/shared/i18n';
import { load, save } from '@/shared/lib/storage';
import { Button } from '@/shared/ui/controls';
import WaitingFact from '@/shared/ui/WaitingFact';

import { useVerbConjugations } from '../model/useVerbConjugations';
import VerbDrill from './VerbDrill';
import VerbList from './VerbList';
import VerbQuiz from './VerbQuiz';
import styles from './VerbsTab.module.css';

// the order of the verb list, kept on the device for every lesson
const SORT_KEY = 'verb-sort';
const savedSort = (): VerbSort => {
  const stored = load<unknown>(SORT_KEY);
  return VERB_SORTS.includes(stored as VerbSort) ? (stored as VerbSort) : 'alphabet';
};

/** A lesson's verbs as a list, in alphabetical order or by group (1, 2, 3), with a table in each
    tense, a typing drill per tense and a quick quiz. */
const VerbsTab = ({
  verbs,
  hasClaude,
  waiting,
  openFirst = false,
  lessonKey,
}: {
  verbs: VerbRef[];
  hasClaude: boolean;
  waiting: boolean;
  // open the first verb's table at once, as for the one verb looked up from a word's menu
  openFirst?: boolean;
  // one lesson's own verbs: they can be taken out of it (✕) and brought back
  lessonKey?: string;
}) => {
  const { t, rich, language: uiLanguage } = useTranslation(exercises);
  const commonText = useTranslation(common);
  const { lookup, load: loadTable, translationOf } = useVerbConjugations(verbs, hasClaude);
  const [currentVerb, setCurrentVerb] = useState<string | null>(null);
  const [tense, setTense] = useState<Tense>('présent');
  const [isNegative, setIsNegative] = useState(false);
  const [mode, setMode] = useState<'table' | 'drill' | 'quiz'>('table');
  const [sort, setSort] = useState<VerbSort>(savedSort);
  const removedVerbs = removedCount(useRemoved(), 'verbs', lessonKey ? [lessonKey] : []);

  const currentReference = verbs.find((verb) => verbIdentity(verb) === currentVerb);
  const currentTable = currentReference ? lookup(currentReference) : null;
  const shownConjugation = currentTable?.table;
  const request = currentTable?.request;
  const openedFirst = useRef(false);
  const requestedTable = useRef<string | null>(null);
  useEffect(() => {
    if (openFirst && !openedFirst.current && verbs[0]) {
      openedFirst.current = true;
      setCurrentVerb(verbIdentity(verbs[0]));
    }
  }, [openFirst, verbs]);
  useEffect(() => {
    const key = currentReference
      ? `${verbIdentity(currentReference)}:${translationOf(verbLanguageOf(currentReference))}`
      : null;
    if (key === requestedTable.current) {
      return;
    }
    requestedTable.current = key;
    if (currentReference) {
      void loadTable(currentReference);
    }
  }, [currentReference, loadTable, translationOf]);

  const open = (verb: VerbRef) => {
    setCurrentVerb(verbIdentity(verb));
    setMode('table');
  };

  // under the list, and in place of it once every verb is taken out
  const restoreLink = lessonKey && removedVerbs > 0 && (
    <p className="legend legend-actions">
      <Button variant="ghost" onClick={() => restore('verbs', [lessonKey])}>
        {t('restoreVerbs', { count: removedVerbs })}
      </Button>
    </p>
  );
  if (!verbs.length) {
    return waiting ? null : (
      <>
        <p className="empty">{hasClaude ? t('noVerbs') : commonText.t('needsClaude')}</p>
        {restoreLink}
      </>
    );
  }
  const loaded = verbs.flatMap((verb) => lookup(verb).table ?? []);

  if (mode === 'quiz') {
    return <VerbQuiz conjugations={loaded} onClose={() => setMode('table')} />;
  }

  const language =
    shownConjugation?.language ?? (currentReference ? verbLanguageOf(currentReference) : 'fr');
  const tenses: readonly Tense[] = TENSES_BY_LANGUAGE[language];
  // after a verb of another language the chosen tense may not exist here: the first one instead
  const shownTense = tenses.includes(tense) ? tense : (tenses[0] ?? tense);
  const compoundPast = COMPOUND_PAST[language];
  // negate knows French word order only
  const canNegate = language === 'fr';
  const showNegative = isNegative && canNegate;
  const affirmativeRows = shownConjugation ? shownConjugation.tenses[shownTense] || [] : [];
  const rows = showNegative
    ? affirmativeRows.map((row) => negate(row, shownTense))
    : affirmativeRows;

  // a French -ir verb whose table is loaded is placed by its nous form
  const groupOf = (verb: VerbRef) => verbGroup(verb.inf, verbLanguageOf(verb), lookup(verb).table);
  // German verbs have no groups: then the list is alphabetical, with nothing to choose
  const hasGroups = verbs.some((verb) => groupOf(verb) !== null);
  const shownSort: VerbSort = hasGroups ? sort : 'alphabet';
  const sections = sortVerbs(verbs, shownSort, groupOf, uiLanguage);

  return (
    <>
      <VerbList
        sections={sections}
        hasGroups={hasGroups}
        showSort={verbs.length > 1}
        sort={shownSort}
        onSort={(option) => {
          setSort(option);
          save(SORT_KEY, option);
        }}
        currentVerb={currentVerb}
        canRemove={!!lessonKey}
        translationOf={translationOf}
        onOpen={open}
        onRemove={(verb) => {
          if (!lessonKey) {
            return;
          }
          removeVerb(lessonKey, verb.inf);
          if (currentVerb === verbIdentity(verb)) {
            setCurrentVerb(null);
          }
        }}
      />
      {restoreLink}
      <div className={`row-actions ${styles['quiz-bar']}`}>
        <Button disabled={!loaded.length} onClick={() => setMode('quiz')}>
          {t('quickQuiz')}
        </Button>
        <span className="hint">
          {loaded.length ? t('usesVerbs', { count: loaded.length }) : t('openVerbFirst')}
        </span>
      </div>

      {!currentVerb && <p className="empty">{t('pickVerb')}</p>}
      {request?.state === 'loading' && (
        <WaitingFact>
          {rich(
            'conjugating',
            { i: (chunk) => <i lang={language}>{chunk}</i> },
            { verb: currentReference?.inf ?? '' }
          )}
        </WaitingFact>
      )}
      {request?.state === 'unavailable' && (
        <p className="note err" role="alert">
          {commonText.t('needsClaude')}
        </p>
      )}
      {request?.state === 'error' && (
        <div className="note err" role="alert">
          <p>
            {request.error instanceof ApiError ? request.error.message : commonText.t('unreadable')}
          </p>
          <Button
            onClick={() => {
              if (currentReference) {
                void loadTable(currentReference, request.fresh);
              }
            }}
          >
            {commonText.t('tryAgain')}
          </Button>
        </div>
      )}

      {shownConjugation && (
        <>
          <div className={styles['conj-head']}>
            <h2 lang={language}>{shownConjugation.inf}</h2>
            <span className="ru" data-no-word-actions lang={translationOf(language)}>
              {shownConjugation.ru}
            </span>
          </div>
          <p className={styles['conj-meta']}>
            {shownConjugation.pp &&
              rich(
                'pastParticiple',
                { i: (chunk) => <i lang={language}>{chunk}</i> },
                { pp: shownConjugation.pp }
              )}
            {shownConjugation.aux &&
              compoundPast &&
              rich(
                'withAux',
                { i: (chunk) => <i lang={language}>{chunk}</i> },
                { aux: shownConjugation.aux, tense: compoundPast }
              )}
            {hasClaude && (
              <>
                {' '}
                ·{' '}
                <Button
                  variant="ghost"
                  className="inline"
                  data-tooltip={t('conjugateAgainTitle')}
                  onClick={() => {
                    if (currentReference) {
                      void loadTable(currentReference, true);
                    }
                  }}
                >
                  {t('conjugateAgain')}
                </Button>
              </>
            )}
          </p>
          <div className={styles['tense-tabs']} role="group" aria-label={t('tense')}>
            {tenses.map((tenseOption) => (
              <Button
                variant="unstyled"
                key={tenseOption}
                aria-pressed={shownTense === tenseOption}
                disabled={!(shownConjugation.tenses[tenseOption] || []).length}
                onClick={() => setTense(tenseOption)}
              >
                {tenseOption}
              </Button>
            ))}
          </div>
          {canNegate && (
            <div className={styles['tense-tabs']} role="group" aria-label={t('sentenceType')}>
              <Button
                variant="unstyled"
                aria-pressed={!isNegative}
                onClick={() => setIsNegative(false)}
              >
                {t('affirmative')}
              </Button>
              <Button
                variant="unstyled"
                aria-pressed={isNegative}
                onClick={() => setIsNegative(true)}
              >
                {commonText.t('negative')}
              </Button>
            </div>
          )}
          {!rows.length && <p className="empty">{t('noTense', { tense: shownTense })}</p>}
          {rows.length > 0 && mode === 'drill' && (
            <VerbDrill
              key={shownConjugation.inf + shownTense + showNegative}
              inf={shownConjugation.inf}
              tense={shownTense}
              language={language}
              isNegative={showNegative}
              rows={rows}
              onStop={() => setMode('table')}
            />
          )}
          {rows.length > 0 && mode !== 'drill' && (
            <>
              <ConjugationTable rows={rows} language={language} />
              <div className="row-actions">
                <Button variant="primary" onClick={() => setMode('drill')}>
                  {t('practiseTense')}
                </Button>
              </div>
            </>
          )}
        </>
      )}
    </>
  );
};

export default VerbsTab;
