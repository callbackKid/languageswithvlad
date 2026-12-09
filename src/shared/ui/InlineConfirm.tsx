import { type FC, useEffect, useRef } from 'react';

import { common, useTranslation } from '@/shared/i18n';

import { IconButton } from './controls';
import styles from './InlineConfirm.module.css';

type InlineConfirmProps = {
  question: string;
  yesLabel: string;
  onYes: () => void;
  onNo: () => void;
};

/** A question asked in place, under the row it is about, instead of the browser's alert: ✓ does
    it, the red ✕ (or Escape) doesn't. Focus moves to ✕, so Enter by habit changes nothing. */
const InlineConfirm: FC<InlineConfirmProps> = ({ question, yesLabel, onYes, onNo }) => {
  const { t } = useTranslation(common);
  const noButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    noButton.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onNo();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onNo]);

  return (
    <div className={styles['inline-confirm']} role="group" aria-label={question}>
      <p>{question}</p>
      <IconButton className={styles['inline-confirm-yes']} label={yesLabel} onClick={onYes}>
        ✓
      </IconButton>
      <IconButton
        ref={noButton}
        className={styles['inline-confirm-no']}
        label={t('cancel')}
        onClick={onNo}
      >
        ✕
      </IconButton>
    </div>
  );
};

export default InlineConfirm;
