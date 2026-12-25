import type { FC } from 'react';

import { colouredSounds } from '../model/soundColours';
import type { WordHighlight } from '../model/types';
import styles from './Phonetics.module.css';

type PronunciationWordProps = {
  word: string;
  ipa: string;
  highlight?: WordHighlight;
  showColours: boolean;
};

const PronunciationWord: FC<PronunciationWordProps> = ({ word, ipa, highlight, showColours }) => {
  const parts = showColours ? colouredSounds(word, ipa, highlight) : null;

  const plainWord = highlight ? (
    <>
      {highlight.before}
      <span className={highlight.silent ? styles['letter-silent'] : styles['letter-focus']}>
        {highlight.focus}
      </span>
      {highlight.after}
    </>
  ) : (
    word
  );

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
