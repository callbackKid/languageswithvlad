import type { FC, ReactNode } from 'react';

import { common, useTranslation } from '@/shared/i18n';

import { Button } from './controls';
import styles from './ExerciseHead.module.css';

type ExerciseHeadProps = {
  title: string;
  children?: ReactNode;
  onClose?: (() => void) | undefined;
  closeLabel?: string | undefined;
};

const ExerciseHead: FC<ExerciseHeadProps> = ({ title, children, onClose, closeLabel }) => {
  const { t } = useTranslation(common);
  return (
    <div className={styles['ex-head']}>
      <h2>{title}</h2>
      {children}
      {onClose && (
        <Button variant="ghost" onClick={onClose}>
          {closeLabel ?? t('backToWords')}
        </Button>
      )}
    </div>
  );
};

export default ExerciseHead;
