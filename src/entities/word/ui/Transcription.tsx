import { common, useTranslation } from '@/shared/i18n';

const Transcription = ({ tr }: { tr: string }) => {
  const { t } = useTranslation(common);
  return (
    <span className="tr" data-tooltip={t('transcription')}>
      [{tr}]
    </span>
  );
};

export default Transcription;
