import { useState } from 'react';

import styles from './Crossword.module.css';
import type { CrosswordGrid } from './generator';

const CrosswordWidget = ({ grid }: { grid: CrosswordGrid }) => {
  const [answers, setAnswers] = useState<Record<string, string>>({});

  if (!grid.grid.length || !grid.words.length) {
    return <p className="empty">Not enough words for a crossword</p>;
  }

  const handleCellChange = (row: number, col: number, value: string) => {
    const key = `${row},${col}`;
    setAnswers((prev) => ({
      ...prev,
      [key]: value.toUpperCase(),
    }));
  };

  const getCellContent = (row: number, col: number): string => {
    if (grid.grid[row]?.[col] === null) return '';
    return answers[`${row},${col}`] ?? '';
  };

  const getCellNumber = (row: number, col: number): number | null => {
    const word = grid.words.find(
      (foundWord) => foundWord.startRow === row && foundWord.startCol === col
    );
    return word?.number ?? null;
  };

  const isBlack = (row: number, col: number): boolean => {
    return grid.grid[row]?.[col] === null;
  };

  return (
    <div className={styles.crossword}>
      <h3>Crossword</h3>
      <div className={styles.container}>
        <div className={styles['grid-and-clues']}>
          <div className={styles.grid}>
            {grid.grid.map((row, rowIdx) => (
              <div key={rowIdx} className={styles['grid-row']}>
                {Array.from(row.entries()).map(([colIdx]) => {
                  const number = getCellNumber(rowIdx, colIdx);
                  const black = isBlack(rowIdx, colIdx);
                  return (
                    <div
                      key={`${rowIdx}-${colIdx}`}
                      className={`${styles.cell} ${black ? styles.black : ''}`}
                    >
                      {!black && (
                        <>
                          {number && <span className={styles.number}>{number}</span>}
                          <input
                            type="text"
                            maxLength={1}
                            value={getCellContent(rowIdx, colIdx)}
                            onChange={(event) =>
                              handleCellChange(rowIdx, colIdx, event.target.value)
                            }
                            className={styles.input}
                          />
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          <div className={styles.clues}>
            {grid.clues.across.length > 0 && (
              <div className={styles['clue-section']}>
                <h4>Across</h4>
                <ul>
                  {grid.clues.across.map((clue) => (
                    <li key={clue.number}>
                      <strong>{clue.number}</strong> {clue.text}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {grid.clues.down.length > 0 && (
              <div className={styles['clue-section']}>
                <h4>Down</h4>
                <ul>
                  {grid.clues.down.map((clue) => (
                    <li key={clue.number}>
                      <strong>{clue.number}</strong> {clue.text}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CrosswordWidget;
