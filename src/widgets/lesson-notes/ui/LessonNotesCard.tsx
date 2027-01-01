import { Clock } from 'lucide-react';
import { type FC, useRef, useState } from 'react';

import { call, useTranslation } from '@/shared/i18n';
import { clockTime } from '@/shared/lib/dates';
import { loadText, remove, save } from '@/shared/lib/storage';
import CallCard from '@/shared/ui/CallCard';
import { Button, Textarea } from '@/shared/ui/controls';
import InlineConfirm from '@/shared/ui/InlineConfirm';

import styles from './LessonNotesCard.module.css';

type LessonNotesCardProps = {
  storageKey: string;
  cardId?: string;
  hint?: string;
  placeholder?: string;
  className?: string | undefined;
};

const LessonNotesCard: FC<LessonNotesCardProps> = ({
  storageKey,
  cardId = 'notes',
  hint,
  placeholder,
  className = '',
}) => {
  const { t } = useTranslation(call);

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
      id={cardId}
      title={t('notesTitle')}
      className={`${styles['call-notes']} ${className}`.trim()}
      actions={
        <div className={styles.actions}>
          <Button variant="ghost" onClick={insertTime}>
            <Clock size={14} aria-hidden="true" />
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
        </div>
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
      <p className="hint">{hint ?? t('notesHint')}</p>
      <Textarea
        ref={area}
        className="notes"
        value={text}
        placeholder={placeholder ?? t('notesPlaceholder')}
        aria-label={t('notesTitle')}
        onChange={(event) => change(event.target.value)}
      />
    </CallCard>
  );
};

export default LessonNotesCard;
