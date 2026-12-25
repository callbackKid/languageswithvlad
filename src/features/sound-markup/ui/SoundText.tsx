import { type FC, useMemo } from 'react';

import { annotateFrenchSounds } from '../lib/frenchSounds';
import styles from './SoundMarkup.module.css';

type SoundTextProps = {
  text: string;
  enabled: boolean;
  className?: string;
};

const SoundText: FC<SoundTextProps> = ({ text, enabled, className }) => {
  const tokens = useMemo(() => (enabled ? annotateFrenchSounds(text) : null), [enabled, text]);

  if (!tokens) {
    return className ? <span className={className}>{text}</span> : <>{text}</>;
  }

  const rootClass = className ? `${styles['sound-text']} ${className}` : styles['sound-text'];

  return (
    <span className={rootClass}>
      {tokens.map(({ text: chunk, colour, ipa }, index) =>
        colour ? (
          <span key={index} data-sound={colour} data-tooltip={ipa}>
            {chunk}
          </span>
        ) : (
          chunk
        )
      )}
    </span>
  );
};

export default SoundText;
