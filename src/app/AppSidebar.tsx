import { ChevronsLeft, Menu } from 'lucide-react';
import type { FC } from 'react';

import { type Section, SECTIONS, isStudied, sectionPath, useSettings } from '@/shared/config';
import { app, useTranslation } from '@/shared/i18n';
import { followLink, hrefFor } from '@/shared/lib/router';
import { IconButton } from '@/shared/ui/controls';

// phones show the menu as a list that drops down, so it starts closed there
const PHONE = '(max-width: 760px)';
export const onPhone = () => window.matchMedia(PHONE).matches;

type AppSidebarProps = {
  menuOpen: boolean;
  menuSection: Section;
  hiddenSections: readonly Section[];
  hardCount: number;
  unseenNews: boolean;
  onToggle: () => void;
  onClosePhone: () => void;
};

const AppSidebar: FC<AppSidebarProps> = ({
  menuOpen,
  menuSection,
  hiddenSections,
  hardCount,
  unseenNews,
  onToggle,
  onClosePhone,
}) => {
  const { t } = useTranslation(app);
  const settings = useSettings();

  return (
    <aside className="sidebar">
      <div className="sidebar-inner">
        <IconButton
          className="sidebar-toggle"
          aria-expanded={menuOpen}
          aria-controls="sections-menu"
          label={menuOpen ? t('hideMenu') : t('showMenu')}
          onClick={onToggle}
        >
          <span className="icon-button" aria-hidden="true">
            {menuOpen ? (
              <ChevronsLeft size={16} aria-hidden="true" />
            ) : (
              <Menu size={16} aria-hidden="true" />
            )}
          </span>
          {/* on a phone the closed menu says where you are */}
          <span className="sidebar-current">{t(`section.${menuSection}`)}</span>
        </IconButton>
        <nav
          id="sections-menu"
          className="sections"
          aria-label={t('sectionsLabel')}
          hidden={!menuOpen}
        >
          {SECTIONS.filter(
            (entry) =>
              entry.inMenu !== false &&
              !hiddenSections.includes(entry.id) &&
              (entry.studyLanguages === undefined ||
                entry.studyLanguages.some((language) => isStudied(language, settings)))
          ).map((entry, index, shown) => {
            const targetPath = sectionPath(entry, settings);

            return (
              <a
                key={entry.id}
                // a line above the first section of each group
                data-group-start={
                  index > 0 && shown[index - 1]?.group !== entry.group ? '' : undefined
                }
                className="section-link"
                href={hrefFor(targetPath)}
                aria-current={menuSection === entry.id ? 'page' : undefined}
                onClick={(event) => {
                  if (onPhone()) {
                    onClosePhone();
                  }

                  followLink(event, targetPath);
                }}
              >
                {t(`section.${entry.id}`)}
                {entry.id === 'mine' && hardCount > 0 && <span className="count">{hardCount}</span>}
                {entry.id === 'news' && unseenNews && (
                  <span
                    className="news-dot"
                    role="img"
                    aria-label={t('newsUnseen')}
                    data-tooltip={t('newsUnseen')}
                  />
                )}
              </a>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};

export default AppSidebar;
