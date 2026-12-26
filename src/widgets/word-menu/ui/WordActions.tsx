import { X } from 'lucide-react';
import { type FC, type ReactNode, useCallback, useLayoutEffect, useRef, useState } from 'react';

import { type Lesson } from '@/entities/lesson';
import { type WordCard, normalizeWordCard } from '@/entities/word';
import {
  type CardFound,
  type LookUp,
  CARD_EVENT,
  cardWord,
  docLine,
  readWordCard,
  saveWordCard,
} from '@/features/look-up-word';
import { Star } from '@/features/star-word';
import { api, ApiError } from '@/shared/api';
import { TENSES_BY_LANGUAGE, translationLanguage } from '@/shared/config';
import { common, translator, useTranslation, wordActions } from '@/shared/i18n';
import { Button, IconButton, Note, Segmented } from '@/shared/ui/controls';
import Speak from '@/shared/ui/Speak';
import WaitingFact from '@/shared/ui/WaitingFact';

import { useWordSelectionListeners } from '../model/useWordSelectionListeners';
import styles from './WordActions.module.css';
import WordCardBody, { type WordActionView, WORD_ACTION_VIEWS } from './WordCardBody';

type WordActionsProps = {
  hasClaude: boolean;
  docId: string;
  lesson: Lesson | null;
  canWrite: boolean;
};

const WordActions: FC<WordActionsProps> = ({ hasClaude, docId, lesson, canWrite }) => {
  const { t, rich } = useTranslation(wordActions);
  const commonText = useTranslation(common);
  const [picked, setPicked] = useState<LookUp | null>(null);
  const [card, setCard] = useState<WordCard | null>(null);
  const [view, setView] = useState<WordActionView | null>(null);
  const [state, setState] = useState<'idle' | 'loading' | 'error'>('idle');
  const [error, setError] = useState('');
  const [adding, setAdding] = useState<'idle' | 'saving' | 'done' | 'error'>('idle');
  const [addError, setAddError] = useState('');
  const keyboardTrigger = useRef<HTMLButtonElement | null>(null);
  const menu = useRef<HTMLDivElement>(null);
  // counts selections so an answer that arrives after a newer one is dropped
  const pickCount = useRef(0);

  const handleSelect = useCallback((next: LookUp) => {
    pickCount.current += 1;
    setPicked(next);
    setCard(
      readWordCard(next.text, next.context, translationLanguage(next.language), next.language)
    );
    setView(null);
    setState('idle');
    setError('');
    setAdding('idle');
    setAddError('');
  }, []);

  const handleDismiss = useCallback(() => {
    if (menu.current?.contains(document.activeElement)) {
      keyboardTrigger.current?.focus({ preventScroll: true });
    }

    keyboardTrigger.current = null;
    setPicked(null);
  }, []);

  useWordSelectionListeners({
    menuRef: menu,
    onSelect: handleSelect,
    onDismiss: handleDismiss,
  });

  // Position on wide screens; on phones CSS pins the menu to the bottom instead.
  useLayoutEffect(() => {
    if (!picked || !menu.current) {
      return;
    }

    menu.current.style.setProperty('--word-top', `${picked.top}px`);
    menu.current.style.setProperty('--word-left', `${picked.left}px`);

    const trigger = document.activeElement;
    const dialog = menu.current;

    if (
      trigger instanceof HTMLButtonElement &&
      trigger.matches('[data-word-source] button:focus-visible')
    ) {
      keyboardTrigger.current = trigger;
      dialog.focus({ preventScroll: true });
    }
  }, [picked]);

  const report = (found: WordCard) => {
    if (!picked?.source) {
      return;
    }

    const detail: CardFound = { card: found, source: picked.source };
    window.dispatchEvent(new CustomEvent(CARD_EVENT, { detail }));
  };

  const cardNow = async (): Promise<WordCard | null> => {
    if (card) {
      report(card);

      return card;
    }

    if (!picked) {
      return null;
    }

    const pick = pickCount.current;
    setState('loading');
    setError('');
    // Resolve once so the request and the cache key always match.
    const translation = translationLanguage(picked.language);

    try {
      const answer = normalizeWordCard(
        await api.word(picked.text, picked.context, translation, picked.language),
        picked.text
      );

      if (!answer) {
        throw new Error('empty');
      }

      saveWordCard(picked.text, picked.context, answer, translation, picked.language);
      report(answer);

      if (pick !== pickCount.current) {
        return null;
      }

      setCard(answer);
      setState('idle');

      return answer;
    } catch (failure) {
      if (pick !== pickCount.current) {
        return null;
      }

      setState('error');
      // Read at failure time so a language switch during loading is reflected.
      setError(failure instanceof ApiError ? failure.message : translator(wordActions).t('failed'));

      return null;
    }
  };

  const choose = (next: WordActionView) => {
    setView(next);
    void cardNow();
  };

  const addToLesson = async () => {
    if (!card || !lesson) {
      return;
    }

    setAdding('saving');
    setAddError('');

    try {
      await api.append(docId, docLine(card), lesson.key);
      setAdding('done');
      window.dispatchEvent(new Event('cahier:doc-changed'));
    } catch (failure) {
      setAdding('error');
      setAddError(
        failure instanceof ApiError ? failure.message : translator(common).t('addFailed')
      );
    }
  };

  if (!picked) {
    return null;
  }

  const { language } = picked;
  const hasTables = Object.hasOwn(TENSES_BY_LANGUAGE, language);
  const shownViews = WORD_ACTION_VIEWS.filter(
    (candidate) => candidate !== 'conjugate' || hasTables
  );
  const wordElement = (chunk: ReactNode) => <b lang={language}>{chunk}</b>;

  let addLabel = lesson ? t('addToLesson', { n: lesson.n }) : '';

  if (adding === 'saving') {
    addLabel = commonText.t('adding');
  } else if (adding === 'done') {
    addLabel = commonText.t('added');
  }

  // Rendered at the top of App, outside any positioned container, so coordinates stay page-relative.
  return (
    <div
      ref={menu}
      data-word-menu=""
      className={styles['word-actions']}
      role="dialog"
      tabIndex={-1}
      aria-label={t('dialogLabel', { word: picked.text })}
    >
      <div className={styles['word-actions-head']}>
        <b className={styles['word-actions-word']} lang={language}>
          {picked.text}
        </b>
        <Speak text={picked.text} language={language} />
        {card && <Star word={cardWord(card)} />}
        <IconButton label={commonText.t('close')} onClick={handleDismiss}>
          <X size={16} aria-hidden="true" />
        </IconButton>
      </div>

      {hasClaude ? (
        <Segmented label={t('actionsLabel')} className={styles['word-actions-views']}>
          {shownViews.map((candidate) => (
            <Button
              variant="unstyled"
              key={candidate}
              aria-pressed={view === candidate}
              onClick={() => choose(candidate)}
            >
              {t(candidate)}
            </Button>
          ))}
        </Segmented>
      ) : (
        <p className="hint">{commonText.t('needsClaude')}</p>
      )}

      {state === 'loading' && (
        <WaitingFact language={language}>
          {rich('asking', { b: wordElement }, { word: picked.text })}
        </WaitingFact>
      )}
      {state === 'error' && (
        <Note tone="err" role="alert">
          <p>{error}</p>
          <Button onClick={() => void cardNow()}>{commonText.t('tryAgain')}</Button>
        </Note>
      )}

      {card && view && (
        <WordCardBody
          card={card}
          view={view}
          language={language}
          hasClaude={hasClaude}
          wordElement={wordElement}
        />
      )}

      {card && lesson && (
        <div className={`row-actions ${styles['word-actions-add']}`}>
          {canWrite ? (
            <>
              <Button
                disabled={adding === 'saving' || adding === 'done'}
                onClick={() => void addToLesson()}
              >
                {addLabel}
              </Button>
              {adding === 'done' && (
                <span className="hint" role="status">
                  {t('addedToLesson', { n: lesson.n })}
                </span>
              )}
              {adding === 'error' && (
                <span className="hint err" role="alert">
                  {addError}
                </span>
              )}
            </>
          ) : (
            <p className="hint">{commonText.t('docWriterMissing')}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default WordActions;
