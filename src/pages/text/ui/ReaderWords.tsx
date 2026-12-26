import { type FC, type KeyboardEvent, type MouseEvent } from 'react';

import { lookUp, menuPlace, sentenceAround } from '@/features/look-up-word';
import { type Language } from '@/shared/config';
import { Button } from '@/shared/ui/controls';

import styles from './Reader.module.css';

type ReaderWordsProps = {
  parts: string[];
  asked: Set<string>;
  language: Language;
  source: string;
};

// One tab stop per paragraph keeps long texts traversable. Leave modified keys for selection.
const moveBetweenWords = (event: KeyboardEvent<HTMLButtonElement>) => {
  if (
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')
  ) {
    return;
  }

  const current = event.currentTarget;
  const paragraph = current.closest('p');

  if (!paragraph) {
    return;
  }

  event.preventDefault();
  const words = Array.from(paragraph.querySelectorAll('button'));
  const next = words[words.indexOf(current) + (event.key === 'ArrowRight' ? 1 : -1)];

  if (next) {
    next.focus();
  }
};

const ReaderWords: FC<ReaderWordsProps> = ({ parts, asked, language, source }) => {
  const lookUpWord = (event: MouseEvent<HTMLButtonElement>) => {
    if (event.detail && !window.getSelection()?.isCollapsed) {
      return;
    }

    const target = event.currentTarget;
    const word = target.textContent ?? '';
    lookUp({
      text: word,
      context: sentenceAround(target.closest('p')?.textContent ?? '', word),
      language,
      ...menuPlace(target.getBoundingClientRect()),
      source,
    });
  };

  return (
    <p>
      {parts.map((part, position) =>
        // The capturing group in the tokenizer puts words at odd positions.
        position % 2 ? (
          <Button
            key={position}
            variant="unstyled"
            tabIndex={position === 1 ? 0 : -1}
            onKeyDown={moveBetweenWords}
            onClick={lookUpWord}
            className={
              styles['reader-word'] + (asked.has(part.toLowerCase()) ? ` ${styles.asked}` : '')
            }
          >
            {part}
          </Button>
        ) : (
          part
        )
      )}
    </p>
  );
};

export default ReaderWords;
