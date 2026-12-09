import type { FC } from 'react';

import { useTranslation } from '@/shared/i18n';
import PageHead from '@/shared/ui/PageHead';

import { settingsText } from '../../i18n/settings';
import DocumentCard, { type DocumentInfo } from './DocumentCard';
import InterfaceCard from './InterfaceCard';
import LearningCard from './LearningCard';
import LessonTabsCard from './LessonTabsCard';
import MenuVisibilityCard from './MenuVisibilityCard';
import ProfileCard from './ProfileCard';
import styles from './Settings.module.css';
import TeacherCard from './TeacherCard';

type SettingsProps = {
  lessonDocument: DocumentInfo;
};

const Settings: FC<SettingsProps> = ({ lessonDocument }) => {
  const { t } = useTranslation(settingsText);

  return (
    <>
      <PageHead guide="settings" title={t('title')}>
        {t('intro')}
      </PageHead>
      <div className={styles.top}>
        <ProfileCard />
        <InterfaceCard />
      </div>
      <LearningCard />
      <MenuVisibilityCard />
      <LessonTabsCard />
      <TeacherCard />
      <DocumentCard lessonDocument={lessonDocument} />
    </>
  );
};

export default Settings;
