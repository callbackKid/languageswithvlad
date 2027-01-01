import { Clock3 } from 'lucide-react';
import { type FC, useEffect, useState } from 'react';

import { useTranslation } from '@/shared/i18n';
import { Button } from '@/shared/ui/controls';

import { b1PreparationText } from '../i18n/b1Preparation';
import styles from './B1Preparation.module.css';

type B1TimerProps = { minutes: number };

const SECONDS_PER_MINUTE = 60;

const B1Timer: FC<B1TimerProps> = ({ minutes }) => {
  const { t } = useTranslation(b1PreparationText);

  const initialSeconds = minutes * SECONDS_PER_MINUTE;

  const [seconds, setSeconds] = useState(initialSeconds);
  const [isRunning, setRunning] = useState(false);

  useEffect(() => {
    if (!isRunning || seconds === 0) {
      return;
    }

    const timeout = window.setTimeout(
      () => setSeconds((previous) => Math.max(0, previous - 1)),
      1000
    );

    return () => window.clearTimeout(timeout);
  }, [isRunning, seconds]);

  const display = `${Math.floor(seconds / SECONDS_PER_MINUTE)}:${String(seconds % SECONDS_PER_MINUTE).padStart(2, '0')}`;

  return (
    <div className={styles.timer}>
      <strong>
        <Clock3 size={16} aria-hidden="true" /> {t('timer')}
      </strong>
      <time className={styles['timer-value']} aria-label={t('timer')}>
        {display}
      </time>
      <Button
        variant="ghost"
        disabled={seconds === 0}
        onClick={() => setRunning((previous) => !previous)}
      >
        {t(isRunning ? 'pauseTimer' : 'startTimer')}
      </Button>
      <Button
        variant="ghost"
        onClick={() => {
          setRunning(false);
          setSeconds(initialSeconds);
        }}
      >
        {t('resetTimer')}
      </Button>
      {seconds === 0 && (
        <p role="status" className={styles.muted}>
          {t('timeUp')}
        </p>
      )}
    </div>
  );
};

export default B1Timer;
