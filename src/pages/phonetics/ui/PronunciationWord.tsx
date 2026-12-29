import { type FC, Fragment } from 'react';

import { colouredSounds } from '../model/soundColours';
import type { WordHighlight } from '../model/types';
import styles from './Phonetics.module.css';

type PronunciationWordProps = {
  word: string;
  ipa: string;
  highlight?: WordHighlight;
  showColours: boolean;
};

const renderHighlighted = (word: string, highlight: WordHighlight) => {
  const focusClass = highlight.silent ? styles['letter-silent'] : styles['letter-focus'];

  if (highlight.all && highlight.focus) {
    const segments = word.split(highlight.focus);

    return segments.map((segment, index) => (
      <Fragment key={index}>
        {index > 0 && <span className={focusClass}>{highlight.focus}</span>}
        {segment}
      </Fragment>
    ));
  }

  return (
    <>
      {highlight.before}
      <span className={focusClass}>{highlight.focus}</span>
      {highlight.after}
    </>
  );
};

const PronunciationWord: FC<PronunciationWordProps> = ({ word, ipa, highlight, showColours }) => {
  const parts = showColours ? colouredSounds(word, ipa, highlight) : null;

  const plainWord = highlight ? renderHighlighted(word, highlight) : word;

  return (
    <div className={styles['example-word']}>
      <span className={styles['word-text']} lang="fr">
        {parts
          ? parts.word.map(({ text, colour, sound, focused }, index) => (
              <span
                key={index}
                data-sound={colour}
                className={focused ? styles.focused : undefined}
                data-tooltip={sound ? `[${sound}]` : undefined}
              >
                {text}
              </span>
            ))
          : plainWord}
      </span>
      <span className={styles.ipa}>
        {parts
          ? parts.ipa.map(({ text, colour }, index) => (
              <span key={index} data-sound={colour}>
                {text}
              </span>
            ))
          : ipa}
      </span>
    </div>
  );
};

export default PronunciationWord;
