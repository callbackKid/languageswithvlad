import { type FC, useState } from 'react';

import { paper, useTranslation } from '@/shared/i18n';
import { load, save } from '@/shared/lib/storage';
import { Button, Segmented } from '@/shared/ui/controls';
import PageHead from '@/shared/ui/PageHead';

import HandwrittenNotes from './HandwrittenNotes';
import styles from './PhotoSection.module.css';
import PhotoTranslate from './PhotoTranslate';
import PhotoWords from './PhotoWords';

const MODES = ['underlined', 'handwritten', 'textbook', 'translate'] as const;
type Mode = (typeof MODES)[number];

type PhotoSectionProps = {
  hasClaude: boolean;
};

const PhotoSection: FC<PhotoSectionProps> = ({ hasClaude }) => {
  const { t } = useTranslation(paper);
  const [mode, setMode] = useState<Mode>(() => {
    const saved = load('photo:mode');

    return MODES.find((candidate) => candidate === saved) ?? 'underlined';
  });

  const choose = (next: Mode) => {
    setMode(next);
    save('photo:mode', next);
  };

  return (
    <>
      <PageHead guide="photo" title={t('fromPaper')} />
      <Segmented label={t('whatToRead')} className={styles['photo-mode']}>
        {MODES.map((entry) => (
          <Button
            variant="unstyled"
            key={entry}
            aria-pressed={mode === entry}
            onClick={() => choose(entry)}
          >
            {t(`mode.${entry}`)}
          </Button>
        ))}
      </Segmented>
      {mode === 'underlined' && <PhotoWords hasClaude={hasClaude} />}
      {mode === 'translate' && <PhotoTranslate hasClaude={hasClaude} />}
      {(mode === 'handwritten' || mode === 'textbook') && (
        // a separate instance per mode, so each keeps its own saved lessons
        <HandwrittenNotes key={mode} hasClaude={hasClaude} source={mode} />
      )}
    </>
  );
};

export default PhotoSection;
