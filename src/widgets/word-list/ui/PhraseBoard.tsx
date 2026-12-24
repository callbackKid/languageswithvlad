import { type FC, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react';

import { type Language } from '@/shared/config';

import {
  type ChipZone,
  type DropTarget,
  type PhraseCheck,
  type PhraseLists,
  type PhraseToken,
} from '../model/buildPhrase';
import { type ActiveDrag } from '../model/useChipDrag';
import styles from './BuildPhrase.module.css';

type PhraseBoardProps = {
  language: Language;
  lists: PhraseLists;
  check: PhraseCheck | null;
  isLocked: boolean;
  dragging: ActiveDrag | null;
  dropTarget: DropTarget | null;
  labels: {
    dropHere: string;
    answerArea: string;
    wordBank: string;
  };
  onPointerStart: (
    event: ReactPointerEvent<HTMLButtonElement>,
    chip: PhraseToken,
    zone: ChipZone
  ) => void;
  onChipClick: (chip: PhraseToken, zone: ChipZone) => void;
  onAnswerKeyDown: (
    event: KeyboardEvent<HTMLButtonElement>,
    chip: PhraseToken,
    position: number
  ) => void;
};

/** The two drop zones (assembled phrase + shuffled word bank) and the floating ghost chip shown
    while dragging with mouse or touch. */
const PhraseBoard: FC<PhraseBoardProps> = ({
  language,
  lists,
  check,
  isLocked,
  dragging,
  dropTarget,
  labels,
  onPointerStart,
  onChipClick,
  onAnswerKeyDown,
}) => {
  const chipClass = (chip: PhraseToken, zone: ChipZone, position: number): string => {
    const classes = [styles.chip];

    if (dragging?.chip.id === chip.id) {
      classes.push(styles['chip-dragging']);
    }

    if (zone === 'answer' && check) {
      const status = check.statuses[position];

      if (status === 'ok') {
        classes.push(styles['chip-ok']);
      } else if (status === 'bad') {
        classes.push(styles['chip-bad']);
      }
    }

    if (dragging && dropTarget?.zone === zone) {
      const length = zone === 'answer' ? lists.placed.length : lists.bank.length;

      if (dropTarget.index === position) {
        classes.push(styles['chip-insert-before']);
      } else if (dropTarget.index === position + 1 && position === length - 1) {
        classes.push(styles['chip-insert-after']);
      }
    }

    return classes.join(' ');
  };

  return (
    <>
      <div
        className={`${styles['drop-zone']}${dropTarget?.zone === 'answer' ? ` ${styles['drop-zone-active']}` : ''}`}
        data-drop-zone="answer"
        role="group"
        aria-label={labels.answerArea}
      >
        {lists.placed.length === 0 ? (
          <span className={styles.placeholder}>{labels.dropHere}</span>
        ) : (
          lists.placed.map((chip, position) => (
            <button
              key={chip.id}
              type="button"
              className={chipClass(chip, 'answer', position)}
              lang={language}
              disabled={isLocked}
              data-zone="answer"
              data-index={position}
              data-chip-id={chip.id}
              onPointerDown={(event) => onPointerStart(event, chip, 'answer')}
              onClick={() => onChipClick(chip, 'answer')}
              onKeyDown={(event) => onAnswerKeyDown(event, chip, position)}
            >
              {chip.text}
            </button>
          ))
        )}
      </div>

      <div
        className={`${styles.bank}${dropTarget?.zone === 'bank' ? ` ${styles['drop-zone-active']}` : ''}`}
        data-drop-zone="bank"
        role="group"
        aria-label={labels.wordBank}
      >
        {lists.bank.map((chip, position) => (
          <button
            key={chip.id}
            type="button"
            className={chipClass(chip, 'bank', position)}
            lang={language}
            disabled={isLocked}
            data-zone="bank"
            data-index={position}
            data-chip-id={chip.id}
            onPointerDown={(event) => onPointerStart(event, chip, 'bank')}
            onClick={() => onChipClick(chip, 'bank')}
          >
            {chip.text}
          </button>
        ))}
      </div>

      {dragging && (
        <div
          className={styles['chip-ghost']}
          lang={language}
          aria-hidden="true"
          style={{
            transform: `translate(${dragging.x}px, ${dragging.y}px)`,
            minWidth: `${dragging.width}px`,
          }}
        >
          {dragging.chip.text}
        </div>
      )}
    </>
  );
};

export default PhraseBoard;
