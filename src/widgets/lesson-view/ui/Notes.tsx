import { type FC, useEffect, useRef, useState } from 'react';

import { common, useTranslation } from '@/shared/i18n';
import { loadText, trySave } from '@/shared/lib/storage';
import { Textarea } from '@/shared/ui/controls';

import styles from './Notes.module.css';

// Wait briefly after the last keystroke before persisting notes to localStorage.
const NOTES_SAVE_DELAY_MS = 500;

type NotesProps = {
  storageKey: string;
};

const Notes: FC<NotesProps> = ({ storageKey }) => {
  const { t } = useTranslation(common);
  const [text, setText] = useState(() => loadText(storageKey) || '');
  const [status, setStatus] = useState<'' | 'saving' | 'saved' | 'error'>('');
  const timer = useRef<number>(undefined);
  const pending = useRef<string | null>(null);

  // Save anything still pending when the student switches lesson or tab.
  useEffect(
    () => () => {
      window.clearTimeout(timer.current);

      if (pending.current !== null) {
        trySave(storageKey, pending.current);
        pending.current = null;
      }
    },
    [storageKey]
  );

  return (
    <>
      <Textarea
        className="notes"
        value={text}
        aria-label={t('notesLabel')}
        placeholder={t('notesPlaceholder')}
        onChange={(event) => {
          const value = event.target.value;
          setText(value);
          setStatus('saving');
          pending.current = value;
          window.clearTimeout(timer.current);
          timer.current = window.setTimeout(() => {
            if (trySave(storageKey, value)) {
              pending.current = null;
              setStatus('saved');
            } else {
              setStatus('error');
            }
          }, NOTES_SAVE_DELAY_MS);
        }}
      />
      <div
        className={styles['notes-status'] + (status === 'error' ? ` ${styles.error}` : '')}
        role={status === 'error' ? 'alert' : 'status'}
      >
        {status === 'saving' && t('saving')}
        {status === 'saved' && t('savedHere')}
        {status === 'error' && t('saveFailed')}
      </div>
    </>
  );
};

export default Notes;
