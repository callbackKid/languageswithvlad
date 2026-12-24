import {
  type CSSProperties,
  type FC,
  type KeyboardEvent,
  type ReactNode,
  useId,
  useRef,
  useState,
} from 'react';

import type { Word } from '@/entities/word';
import { type Language, useTranslationLanguage } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';
import { Button } from '@/shared/ui/controls';

import { games as gamesMessages } from '../../i18n/games';
import {
  type CrosswordEntry,
  type Direction,
  generateCrossword,
  toCrosswordLetters,
} from '../../lib/crossword';
import styles from './Crossword.module.css';

const cellKey = (row: number, col: number) => `${row},${col}`;

type CrosswordWidgetProps = {
  words: Word[];
  language: Language;
  empty?: ReactNode;
};

const CrosswordWidget: FC<CrosswordWidgetProps> = ({ words, language, empty = null }) => {
  const { t } = useTranslation(gamesMessages);
  const getTranslationLanguage = useTranslationLanguage();
  const titleId = useId();
  // generated once: the same words always give the same grid, and typing must not rebuild it
  const [puzzle] = useState(() => generateCrossword(words));
  const [typed, setTyped] = useState<Record<string, string>>({});
  const direction = useRef<Direction>('across');
  const [isChecked, setIsChecked] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const inputs = useRef<Record<string, HTMLInputElement | null>>({});

  if (!puzzle) {
    return empty;
  }

  const hasLetter = (row: number, col: number) => puzzle.cells[row]?.[col] != null;
  const getStep = () => (direction.current === 'down' ? { row: 1, col: 0 } : { row: 0, col: 1 });

  const focusCell = (row: number, col: number) => inputs.current[cellKey(row, col)]?.focus();

  const edit = (row: number, col: number, letter: string) => {
    setTyped({ ...typed, [cellKey(row, col)]: letter });
    setIsChecked(false);
    setIsRevealed(false);
  };

  const handleChange = (row: number, col: number, value: string) => {
    const letters = toCrosswordLetters(value);

    if (value && !letters) {
      return;
    }

    const step = getStep();

    if (!letters) {
      edit(row, col, '');

      return;
    }

    const nextTyped = { ...typed };
    let targetRow = row;
    let targetCol = col;

    for (const letter of letters) {
      if (!hasLetter(targetRow, targetCol)) {
        break;
      }

      nextTyped[cellKey(targetRow, targetCol)] = letter;
      targetRow += step.row;
      targetCol += step.col;
    }

    setTyped(nextTyped);
    setIsChecked(false);
    setIsRevealed(false);

    if (hasLetter(targetRow, targetCol)) {
      focusCell(targetRow, targetCol);
    }
  };

  const handleKeyDown = (event: KeyboardEvent, row: number, col: number) => {
    const arrows: Record<string, [number, number]> = {
      ArrowRight: [0, 1],
      ArrowLeft: [0, -1],
      ArrowDown: [1, 0],
      ArrowUp: [-1, 0],
    };
    const arrow = arrows[event.key];

    if (arrow) {
      event.preventDefault();
      direction.current = arrow[0] === 0 ? 'across' : 'down';

      if (hasLetter(row + arrow[0], col + arrow[1])) {
        focusCell(row + arrow[0], col + arrow[1]);
      }
    } else if (event.key === 'Backspace' && !typed[cellKey(row, col)]) {
      const step = getStep();

      if (hasLetter(row - step.row, col - step.col)) {
        event.preventDefault();
        edit(row - step.row, col - step.col, '');
        focusCell(row - step.row, col - step.col);
      }
    }
  };

  // A cell with a word only one way along makes that way the current one.
  const handleFocus = (row: number, col: number) => {
    const canAcross = hasLetter(row, col - 1) || hasLetter(row, col + 1);
    const canDown = hasLetter(row - 1, col) || hasLetter(row + 1, col);

    if (direction.current === 'across' && !canAcross) {
      direction.current = 'down';
    } else if (direction.current === 'down' && !canDown) {
      direction.current = 'across';
    }
  };

  const goToEntry = (entry: CrosswordEntry) => {
    direction.current = entry.direction;
    focusCell(entry.row, entry.col);
  };

  const showAnswers = () => {
    const answers: Record<string, string> = {};
    puzzle.cells.forEach((cells, row) =>
      cells.forEach((letter, col) => {
        if (letter) {
          answers[cellKey(row, col)] = letter;
        }
      })
    );
    setTyped(answers);
    setIsChecked(false);
    setIsRevealed(true);
  };

  const startOver = () => {
    setTyped({});
    setIsChecked(false);
    setIsRevealed(false);
  };

  let wrongCount = 0;
  let isSolved = true;
  puzzle.cells.forEach((cells, row) =>
    cells.forEach((letter, col) => {
      if (letter == null) {
        return;
      }

      const entered = typed[cellKey(row, col)] ?? '';

      if (entered !== letter) {
        isSolved = false;
      }

      if (entered && entered !== letter) {
        wrongCount += 1;
      }
    })
  );

  const numberAt = (row: number, col: number) =>
    puzzle.entries.find((entry) => entry.row === row && entry.col === col)?.number;

  const gridStyle: CSSProperties & { '--columns': number } = { '--columns': puzzle.columns };
  const clueLists: { direction: Direction; title: string }[] = [
    { direction: 'across', title: t('across') },
    { direction: 'down', title: t('down') },
  ];

  return (
    <section className={styles.crossword} aria-labelledby={titleId}>
      <h2 id={titleId}>{t('title')}</h2>
      <p className={styles.hint}>{t('hint')}</p>
      <div className={styles.layout}>
        <div className={styles.grid} style={gridStyle}>
          {puzzle.cells.flatMap((cells, row) =>
            cells.map((letter, col) => {
              const key = cellKey(row, col);

              if (letter == null) {
                return <span key={key} className={styles.blank} />;
              }

              const entered = typed[key] ?? '';
              const number = numberAt(row, col);
              const isRight = isChecked && entered !== '' && entered === letter;
              const isWrong = isChecked && entered !== '' && entered !== letter;
              let state = '';

              if (isRight) {
                state = styles.ok ?? '';
              } else if (isWrong) {
                state = styles.bad ?? '';
              }

              return (
                <div key={key} className={[styles.cell, state].join(' ')}>
                  {number != null && (
                    <span className={styles.number} aria-hidden="true">
                      {number}
                    </span>
                  )}
                  <input
                    ref={(element) => {
                      inputs.current[key] = element;
                    }}
                    className={styles.letter}
                    lang={language}
                    value={entered}
                    maxLength={2}
                    autoCapitalize="characters"
                    autoComplete="off"
                    autoCorrect="off"
                    spellCheck={false}
                    aria-invalid={isWrong || undefined}
                    aria-label={
                      t('cell', { row: row + 1, column: col + 1 }) +
                      (number != null ? ` (${number})` : '')
                    }
                    onChange={(event) => handleChange(row, col, event.target.value)}
                    onKeyDown={(event) => handleKeyDown(event, row, col)}
                    onFocus={() => handleFocus(row, col)}
                    onClick={(event) => event.currentTarget.select()}
                  />
                </div>
              );
            })
          )}
        </div>
        <div className={styles.clues}>
          {clueLists.map((list) => {
            const entries = puzzle.entries.filter((entry) => entry.direction === list.direction);

            return entries.length > 0 ? (
              <div key={list.direction}>
                <h3>{list.title}</h3>
                <ul>
                  {entries.map((entry) => (
                    <li key={entry.number + list.direction}>
                      <Button
                        variant="unstyled"
                        className={styles.clue}
                        onClick={() => goToEntry(entry)}
                      >
                        <b>{entry.number}</b>
                        <span lang={getTranslationLanguage(language)}>{entry.clue}</span>
                        <span className={styles.length}>
                          {t('letters', { count: entry.answer.length })}
                        </span>
                      </Button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null;
          })}
        </div>
      </div>
      <div className={styles.actions}>
        <Button variant="primary" onClick={() => setIsChecked(true)}>
          {t('check')}
        </Button>
        <Button variant="ghost" onClick={showAnswers}>
          {t('showAnswers')}
        </Button>
        <Button variant="ghost" onClick={startOver}>
          {t('startOver')}
        </Button>
        {isSolved && !isRevealed ? (
          <span className={styles.solved} role="status">
            {t('solved')}
          </span>
        ) : (
          isChecked &&
          wrongCount > 0 && (
            <span className={styles.mistakes} role="status">
              {t('wrong', { count: wrongCount })}
            </span>
          )
        )}
      </div>
    </section>
  );
};

export default CrosswordWidget;
