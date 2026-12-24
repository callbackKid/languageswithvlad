import type { FC, ReactNode } from 'react';

import { common, useTranslation } from '@/shared/i18n';

import { Button } from './controls';
import styles from './ExerciseHead.module.css';

type ExerciseHeadProps = {
  title: string;
  isPageTitle?: boolean;
  children?: ReactNode;
  onClose?: (() => void) | undefined;
  closeLabel?: string | undefined;
};

const ExerciseHead: FC<ExerciseHeadProps> = ({
  title,
  isPageTitle,
  children,
  onClose,
  closeLabel,
}) => {
  const { t } = useTranslation(common);

  const Heading = isPageTitle ? 'h1' : 'h2';

  return (
    <div className={styles['ex-head']}>
      <Heading>{title}</Heading>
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
