import type { FC } from 'react';

import { ALWAYS_SHOWN, SECTIONS, isStudied, updateSettings, useSettings } from '@/shared/config';
import { app, useTranslation } from '@/shared/i18n';
import { Input } from '@/shared/ui/controls';

import { settingsText } from '../../i18n/settings';
import styles from './Settings.module.css';

const MenuVisibilityCard: FC = () => {
  const { t } = useTranslation(settingsText);
  const sectionNames = useTranslation(app);
  const settings = useSettings();

  const toggleSection = (section: (typeof SECTIONS)[number]['id']) =>
    updateSettings({
      hidden: settings.hidden.includes(section)
        ? settings.hidden.filter((hidden) => hidden !== section)
        : [...settings.hidden, section],
    });

  return (
    <section className={styles.card}>
      <h2>{t('menu')}</h2>
      <p className="hint">{t('menuHint')}</p>
      <ul className={styles.sections}>
        {SECTIONS.filter(
          (entry) =>
            entry.inMenu !== false &&
            (entry.studyLanguage === undefined || isStudied(entry.studyLanguage, settings))
        ).map((entry) => {
          const fixed = ALWAYS_SHOWN.includes(entry.id);
          return (
            <li key={entry.id}>
              <label>
                <Input
                  type="checkbox"
                  checked={fixed || !settings.hidden.includes(entry.id)}
                  disabled={fixed}
                  onChange={() => toggleSection(entry.id)}
                />
                {sectionNames.t(`section.${entry.id}`)}
              </label>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default MenuVisibilityCard;
