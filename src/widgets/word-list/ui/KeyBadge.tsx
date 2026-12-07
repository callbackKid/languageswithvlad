import { exercises, useTranslation } from '@/shared/i18n';

import styles from './WordsTab.module.css';

const KeyBadge = () => {
  const { t } = useTranslation(exercises);
  return <span className={styles['key-word']}>{t('keyWord')}</span>;
};

export default KeyBadge;
