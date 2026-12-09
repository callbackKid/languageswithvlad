import type { FC } from 'react';

import { type LessonTab, LESSON_TABS, updateSettings, useSettings } from '@/shared/config';
import { paper, useTranslation } from '@/shared/i18n';
import { Input } from '@/shared/ui/controls';

import { settingsText } from '../../i18n/settings';
import styles from './Settings.module.css';

const TAB_NAMES = {
  words: 'words',
  verbs: 'verbs',
  grammar: 'grammar',
  phonetics: 'phonetics',
  homework: 'homework',
  book: 'book',
  notes: 'myNotes',
  source: 'original',
} as const satisfies Record<LessonTab, string>;

const LessonTabsCard: FC = () => {
  const { t } = useTranslation(settingsText);
  const tabNames = useTranslation(paper);
  const settings = useSettings();

  const shownTabCount = LESSON_TABS.length - settings.hiddenTabs.length;

  const toggleTab = (tab: LessonTab) =>
    updateSettings({
      hiddenTabs: settings.hiddenTabs.includes(tab)
        ? settings.hiddenTabs.filter((hidden) => hidden !== tab)
        : [...settings.hiddenTabs, tab],
    });

  return (
    <section className={styles.card}>
      <h2>{t('lessonTabs')}</h2>
      <p className="hint">{t('lessonTabsHint')}</p>
      <ul className={styles.sections}>
        {LESSON_TABS.map((tab) => {
          const shown = !settings.hiddenTabs.includes(tab);
          return (
            <li key={tab}>
              <label>
                <Input
                  type="checkbox"
                  checked={shown}
                  // the last tab shown stays
                  disabled={shown && shownTabCount === 1}
                  onChange={() => toggleTab(tab)}
                />
                {tabNames.t(TAB_NAMES[tab])}
              </label>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default LessonTabsCard;
