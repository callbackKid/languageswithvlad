import { type FC, Fragment } from 'react';

import { common, useTranslation } from '@/shared/i18n';
import { speak, useVoiceAvailability } from '@/shared/lib/speech';
import { Button } from '@/shared/ui/controls';
import Speak from '@/shared/ui/Speak';

import { phoneticsText } from '../i18n/phonetics';
import { spokenExample } from '../model/pronunciation';
import type { MinimalPair } from '../model/types';
import styles from './Phonetics.module.css';
import PronunciationWord from './PronunciationWord';

type MinimalPairCardProps = {
  pair: MinimalPair;
  showColours: boolean;
  compareLabel: string;
};

const MinimalPairCard: FC<MinimalPairCardProps> = ({ pair, showColours, compareLabel }) => {
  const { t } = useTranslation(phoneticsText);
  const commonText = useTranslation(common);
  const hasVoice = useVoiceAvailability();

  const comparison = pair.comparison ?? `${pair.first.word}. ${pair.second.word}.`;

  return (
    <li className={styles['pair-card']}>
      {[pair.first, pair.second].map((item, index) => (
        <Fragment key={item.word}>
          {index === 1 && (
            <span className={styles['pair-vs']} aria-hidden="true">
              ≠
            </span>
          )}
          <div className={styles['pair-side']}>
            <PronunciationWord word={item.word} ipa={item.ipa} showColours={showColours} />
            <Speak
              text={spokenExample(item.word)}
              language="fr"
              label={commonText.t('listenTo', { text: item.word })}
            />
          </div>
        </Fragment>
      ))}
      {hasVoice('fr') && (
        <div className={styles.compare}>
          <Button onClick={() => speak(comparison, 'fr', 'normal')}>{compareLabel}</Button>
          <Button onClick={() => speak(comparison, 'fr', 'slow')}>{t('slowReplay')}</Button>
        </div>
      )}
    </li>
  );
};

export default MinimalPairCard;
