import { useRef, useState } from 'react';

import { type DocTarget, AddToDoc } from '@/features/add-to-doc';
import { call, useTranslation } from '@/shared/i18n';
import { clockTime, dayKey } from '@/shared/lib/dates';
import { loadText, remove, save } from '@/shared/lib/storage';
import { hash } from '@/shared/lib/util';
import CallCard from '@/shared/ui/CallCard';
import { Button, Textarea } from '@/shared/ui/controls';
import InlineConfirm from '@/shared/ui/InlineConfirm';

import styles from './LessonNotesCard.module.css';

// Notes taken during the lesson, saved per day, with a button that adds them to the Google Doc.
const LessonNotesCard = ({ docId, target }: { docId: string; target: DocTarget }) => {
  const { t } = useTranslation(call);
  const storageKey = `call-notes:${docId}:${dayKey(new Date())}`;
  const [text, setText] = useState(() => loadText(storageKey) ?? '');
  const [isAskingToClear, setAskingToClear] = useState(false);
  const area = useRef<HTMLTextAreaElement>(null);

  const change = (value: string) => {
    setText(value);
    save(storageKey, value);
  };

  // "[18:05] " at the cursor, to mark when something came up
  const insertTime = () => {
    const stamp = `[${clockTime(new Date())}] `;
    const element = area.current;
    const start = element?.selectionStart ?? text.length;
    const end = element?.selectionEnd ?? text.length;
    const before = text.slice(0, start);
    const prefix = before && !before.endsWith('\n') ? '\n' : '';
    change(before + prefix + stamp + text.slice(end));
    requestAnimationFrame(() => {
      const position = start + prefix.length + stamp.length;
      element?.focus();
      element?.setSelectionRange(position, position);
    });
  };

  return (
    <CallCard
      id="notes"
      title={t('notesTitle')}
      className={styles['call-notes']}
      actions={
        <>
          <Button variant="ghost" onClick={insertTime}>
            {t('insertTime')}
          </Button>
          <Button
            variant="ghost"
            disabled={!text}
            aria-expanded={isAskingToClear}
            onClick={() => setAskingToClear(!isAskingToClear)}
          >
            {t('clearNotes')}
          </Button>
        </>
      }
    >
      {isAskingToClear && (
        <InlineConfirm
          question={t('clearConfirm')}
          yesLabel={t('clearNotes')}
          onYes={() => {
            setText('');
            remove(storageKey);
            setAskingToClear(false);
          }}
          onNo={() => setAskingToClear(false)}
        />
      )}
      <p className="hint">{t('notesHint')}</p>
      <Textarea
        ref={area}
        className="notes"
        value={text}
        placeholder={t('notesPlaceholder')}
        aria-label={t('notesTitle')}
        onChange={(event) => change(event.target.value)}
      />
      {/* a new key per text: after "Added", editing the notes makes the button live again */}
      <AddToDoc key={hash(text)} target={target} lines={text.split('\n')} />
    </CallCard>
  );
};

export default LessonNotesCard;
