import { useEffect, useRef, useState } from 'react';

import { common, useTranslation } from '@/shared/i18n';
import { loadText, trySave } from '@/shared/lib/storage';
import { Textarea } from '@/shared/ui/controls';

import styles from './Notes.module.css';

// A notepad, saved on this device as the student types.
const Notes = ({ storageKey }: { storageKey: string }) => {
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
          }, 500);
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
