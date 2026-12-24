import type { FC } from 'react';

import { common, useTranslation } from '@/shared/i18n';
import { Note, Spinner } from '@/shared/ui/controls';

import { type Bank } from '../model/bank';

type BankNoteProps = {
  bank: Bank;
};

// Says when some lessons aren't in the cross-lesson pages yet: still preparing, failed, or never opened.
const BankNote: FC<BankNoteProps> = ({ bank }) => {
  const { t } = useTranslation(common);

  if (bank.pending) {
    return (
      <Note tone="info">
        <Spinner />
        <p>{t('preparingMore', { count: bank.pending })}</p>
      </Note>
    );
  }

  if (bank.failed) {
    return (
      <Note tone="err" role="alert">
        <p>{t('failedLessons', { count: bank.failed })}</p>
      </Note>
    );
  }

  if (bank.waiting) {
    return (
      <Note tone="info">
        <p>{t('waitingLessons', { count: bank.waiting })}</p>
      </Note>
    );
  }

  return null;
};

export default BankNote;
