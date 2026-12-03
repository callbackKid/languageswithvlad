import { type ReactNode, useEffect, useState } from 'react';

import { type Language } from '@/shared/config';
import { common, useTranslation } from '@/shared/i18n';
import type { Fact } from '@/shared/lib/facts';

import { Button } from './controls';
import styles from './WaitingFact.module.css';

// long enough to read a phrase and its note; "Next fact" is there for faster readers
const ROTATE_EVERY = 20_000;
// Loaded on demand so the 7-language trivia table stays out of the startup bundle.
let loadedFacts: Record<Language, Fact[]> | null = null;
const loadFacts = async (): Promise<Record<Language, Fact[]>> => {
  if (!loadedFacts) {
    const { FACTS } = await import('@/shared/lib/facts');
    loadedFacts = FACTS;
  }
  return loadedFacts;
};
// "Did you know?" in the language being learned
const LABELS: Record<Language, string> = {
  fr: 'Le saviez-vous ?',
  en: 'Did you know?',
  de: 'Schon gewusst?',
  es: '¿Sabías que…?',
  pt: 'Sabias que…?',
  it: 'Lo sapevi?',
};

// What's happening, plus a fact about the language that changes every 20 seconds, while the student waits for Claude.
const WaitingFact = ({
  children,
  language = 'fr',
}: {
  children: ReactNode;
  language?: Language;
}) => {
  const { t, language: uiLanguage } = useTranslation(common);
  const [factsByLanguage, setFactsByLanguage] = useState<Record<Language, Fact[]> | null>(
    loadedFacts
  );
  useEffect(() => {
    if (factsByLanguage) {
      return;
    }
    let alive = true;
    void loadFacts()
      .then((facts) => {
        if (alive) {
          setFactsByLanguage(facts);
        }
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [factsByLanguage]);
  const facts = factsByLanguage?.[language] ?? [];
  // a different first fact each time, so waiting twice doesn't show the same one
  const [seed] = useState(Math.random);
  const [offset, setOffset] = useState(0);
  const next = () => setOffset((previous) => previous + 1);
  // restarted with every fact, so one picked with "Next fact" also gets its full time
  useEffect(() => {
    if (!facts.length) {
      return;
    }
    const timer = window.setTimeout(() => setOffset((previous) => previous + 1), ROTATE_EVERY);
    return () => window.clearTimeout(timer);
  }, [offset, facts.length]);
  const fact = facts.length
    ? facts[(Math.floor(seed * facts.length) + offset) % facts.length]
    : undefined;

  return (
    <div className={styles.waiting} role="status">
      <p className={styles['waiting-line']}>
        <span className="spinner" /> {children}
      </p>
      {fact && (
        <figure className={styles.fact}>
          <span className={styles['fact-label']} lang={language}>
            {LABELS[language]}
          </span>
          <b className={styles['fact-phrase']} lang={language}>
            {fact.phrase}
          </b>
          <figcaption>{fact.note[uiLanguage]}</figcaption>
          <Button variant="ghost" className={styles['fact-next']} onClick={next}>
            {t('nextFact')}
          </Button>
        </figure>
      )}
    </div>
  );
};

export default WaitingFact;
