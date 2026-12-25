import { Eye, EyeOff } from 'lucide-react';
import { type FC, useState } from 'react';

import { SoundText } from '@/features/sound-markup';
import { type UiLanguage, useTranslation } from '@/shared/i18n';
import { IconButton } from '@/shared/ui/controls';
import Speak from '@/shared/ui/Speak';

import { everydayFrenchText } from '../i18n/everydayFrench';
import { type EverydayWord, wordTranslation } from '../model/types';
import styles from './EverydayFrench.module.css';

type WordCardProps = {
  item: EverydayWord;
  translationLanguage: UiLanguage;
  showColours: boolean;
};

const WordCard: FC<WordCardProps> = ({ item, translationLanguage, showColours }) => {
  const { t } = useTranslation(everydayFrenchText);
  const [isFlipped, setIsFlipped] = useState(false);

  const translation = wordTranslation(item, translationLanguage);

  return (
    <li className={`${styles['word-card']} ${isFlipped ? styles['word-card-flipped'] : ''}`}>
      <div className={styles['word-inner']}>
        <div className={styles['word-face']} inert={isFlipped}>
          <div className={styles['word-term']}>
            <span lang="fr">
              <SoundText text={item.word} enabled={showColours} />
            </span>
            <Speak text={item.word} language="fr" />
          </div>
          <p className={styles['word-meaning']} lang={translationLanguage}>
            {item.meaning[translationLanguage]}
          </p>
          <div className={styles['word-footer']}>
            <IconButton
              className={styles['word-flip']}
              label={t('showTranslation')}
              aria-pressed={false}
              onClick={() => setIsFlipped(true)}
            >
              <Eye size={16} aria-hidden="true" />
            </IconButton>
          </div>
        </div>

        <div className={`${styles['word-face']} ${styles['word-back']}`} inert={!isFlipped}>
          <div className={styles['word-term']}>
            <span className={styles['word-back-term']} lang="fr">
              <SoundText text={item.word} enabled={showColours} />
            </span>
            <Speak text={item.word} language="fr" />
          </div>
          <p className={styles['word-translation']} lang={translationLanguage}>
            {translation}
          </p>
          <div className={styles['word-footer']}>
            <IconButton
              className={styles['word-flip']}
              label={t('hideTranslation')}
              aria-pressed={true}
              onClick={() => setIsFlipped(false)}
            >
              <EyeOff size={16} aria-hidden="true" />
            </IconButton>
          </div>
        </div>
      </div>
    </li>
  );
};

export default WordCard;
