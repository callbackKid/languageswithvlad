import type { FC } from 'react';

import { Button } from '@/shared/ui/controls';

import styles from './EverydayExercises.module.css';

export type RoundStatus = 'ok' | 'bad';

type DialoguePickerProps = {
  label: string;
  titles: readonly string[];
  currentIndex: number;
  statuses: ReadonlyMap<number, RoundStatus>;
  onSelect: (index: number) => void;
};

const STATUS_CLASS: Record<RoundStatus, string | undefined> = {
  ok: styles['dialogue-pill-ok'],
  bad: styles['dialogue-pill-bad'],
};

const DialoguePicker: FC<DialoguePickerProps> = ({
  label,
  titles,
  currentIndex,
  statuses,
  onSelect,
}) => {
  if (titles.length <= 1) {
    return null;
  }

  return (
    <div className={styles['dialogue-picker']} role="group" aria-label={label}>
      {titles.map((title, index) => {
        const isCurrent = index === currentIndex;
        const status = statuses.get(index);
        const pillClass = [
          styles['dialogue-pill'],
          status ? STATUS_CLASS[status] : undefined,
          isCurrent && styles['dialogue-pill-active'],
        ]
          .filter(Boolean)
          .join(' ');
        const caption = `${index + 1}. ${title}`;

        return (
          <Button
            key={`${index}-${title}`}
            variant="unstyled"
            className={pillClass}
            aria-pressed={isCurrent}
            aria-label={caption}
            data-tooltip={caption}
            onClick={() => onSelect(index)}
          >
            {index + 1}
          </Button>
        );
      })}
    </div>
  );
};

export default DialoguePicker;
