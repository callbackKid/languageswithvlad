import { type FC, useEffect, useRef, useState } from 'react';

import { useTranslation } from '@/shared/i18n';
import { Button, Note } from '@/shared/ui/controls';

import { b1PreparationText } from '../i18n/b1Preparation';
import type { B1ListeningDocument } from '../model/b1Preparation';
import styles from './B1Preparation.module.css';

type B1AudioDocumentProps = { document: B1ListeningDocument; checked: boolean };

const B1AudioDocument: FC<B1AudioDocumentProps> = ({ document, checked }) => {
  const { t } = useTranslation(b1PreparationText);
  const audio = useRef<HTMLAudioElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const player = audio.current;

    return () => player?.pause();
  }, []);

  const stop = () => {
    const player = audio.current;

    if (player) {
      player.pause();

      if (player.readyState > 0) {
        player.currentTime = 0;
      }
    }
  };

  return (
    <div className={styles['audio-panel']}>
      <audio
        ref={audio}
        controls
        preload="metadata"
        src={document.file}
        lang="fr"
        aria-label={document.title}
        onError={() => setFailed(true)}
      >
        <track
          kind="captions"
          src={checked ? document.file.replace(/\.m4a$/u, '.vtt') : undefined}
          srcLang="fr"
          label="Français"
        />
      </audio>
      <Button variant="ghost" disabled={failed} onClick={stop}>
        {t('stopAudio')}
      </Button>
      {failed && (
        <Note tone="err" role="alert">
          {t('audioLoadError')}
        </Note>
      )}
      {checked && (
        <details className={styles.source}>
          <summary>{t('transcript')}</summary>
          <div lang="fr">
            {document.turns.map((turn, index) => (
              <p key={index}>
                <strong>{turn.speaker} :</strong> {turn.text}
              </p>
            ))}
          </div>
        </details>
      )}
    </div>
  );
};

export default B1AudioDocument;
