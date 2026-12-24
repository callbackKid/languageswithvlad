import type { FC } from 'react';

import { common, useTranslation } from '@/shared/i18n';

type TranscriptionProps = {
  tr: string;
};

const Transcription: FC<TranscriptionProps> = ({ tr }) => {
  const { t } = useTranslation(common);

  return (
    <span className="tr" data-tooltip={t('transcription')}>
      [{tr}]
    </span>
  );
};

export default Transcription;
