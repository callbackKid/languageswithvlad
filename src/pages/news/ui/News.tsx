import { type FC, useEffect, useState } from 'react';

import { markNewsSeen } from '@/entities/news';
import { type Language, useSettings, useTeacher } from '@/shared/config';
import { app, common, learning, useTranslation } from '@/shared/i18n';
import { isOneOf } from '@/shared/lib/util';
import {
  Button,
  Note,
  Segmented,
  Select,
  Spinner,
  Tab,
  TabList,
  TabPanel,
  Tabs,
} from '@/shared/ui/controls';
import PageHead from '@/shared/ui/PageHead';

import { newsText } from '../i18n/news';
import {
  type NewsAudience,
  type NewsTab,
  NEWS_AUDIENCES,
  NEWS_TABS,
  newsFor,
} from '../model/filter';
import { useNewsDays } from '../model/useNewsDays';
import styles from './News.module.css';

type NewsProps = {
  onSeen: () => void;
};

const News: FC<NewsProps> = ({ onSeen }) => {
  const { t, language: uiLanguage, locale } = useTranslation(newsText);
  const sectionNames = useTranslation(app);
  const commonText = useTranslation(common);
  const names = useTranslation(learning);
  const { data: newsDays, failed, retry } = useNewsDays(uiLanguage);
  const { isTeacher } = useTeacher();
  const { studying } = useSettings();
  const [tab, setTab] = useState<NewsTab>('new');
  // a student of one language sees that language's news at once
  const [chosenLanguage, setLanguage] = useState<Language | 'all'>(() =>
    studying.length === 1 ? (studying[0] ?? 'all') : 'all'
  );
  const [chosenAudience, setAudience] = useState<NewsAudience>('all');

  useEffect(() => {
    markNewsSeen();
    onSeen();
  }, [onSeen]);

  if (!newsDays) {
    return (
      <>
        <PageHead guide="news" title={sectionNames.t('section.news')}>
          {t('intro')}
        </PageHead>
        {failed ? (
          <Note tone="err" role="alert">
            <p>{commonText.t('somethingWrong')}</p>
            <Button onClick={retry}>{commonText.t('tryAgain')}</Button>
          </Note>
        ) : (
          <p className="hint" role="status">
            <Spinner /> {sectionNames.t('section.news')}…
          </p>
        )}
      </>
    );
  }

  // a language dropped in Settings is no longer offered
  const shownLanguage: Language | 'all' =
    chosenLanguage !== 'all' && studying.includes(chosenLanguage) ? chosenLanguage : 'all';
  // the teacher's tools are news only for the teacher
  const audience: NewsAudience = isTeacher ? chosenAudience : 'student';
  const choice = { language: shownLanguage, audience };
  const days = newsFor(newsDays, { ...choice, tab });
  const countOf = (shown: NewsTab) =>
    newsFor(newsDays, { ...choice, tab: shown }).reduce((sum, day) => sum + day.items.length, 0);

  const dateFormat = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const dateOf = (date: string) => {
    const [year = 0, month = 1, day = 1] = date.split('-').map(Number);

    return new Date(year, month - 1, day);
  };

  return (
    <>
      <PageHead guide="news" title={sectionNames.t('section.news')}>
        {t('intro')}
      </PageHead>
      <div className={styles['news-filters']}>
        {studying.length > 1 && (
          <label className={styles['news-filter']}>
            <span>{t('filterLanguage')}</span>
            <Select
              value={shownLanguage}
              onChange={(event) => {
                const value = event.target.value;
                setLanguage(studying.find((language) => language === value) ?? 'all');
              }}
            >
              <option value="all">{t('allLanguages')}</option>
              {studying.map((language) => (
                <option key={language} value={language}>
                  {names.t(`name.${language}`)}
                </option>
              ))}
            </Select>
          </label>
        )}
        {isTeacher && (
          <Segmented label={t('filterAudience')}>
            {NEWS_AUDIENCES.map((shown) => (
              <Button
                variant="unstyled"
                key={shown}
                aria-pressed={chosenAudience === shown}
                onClick={() => setAudience(shown)}
              >
                {t(`audience.${shown}`)}
              </Button>
            ))}
          </Segmented>
        )}
      </div>
      <Tabs
        value={tab}
        onChange={(next) => {
          if (isOneOf(NEWS_TABS, next)) {
            setTab(next);
          }
        }}
      >
        <TabList label={sectionNames.t('section.news')} className={styles['news-tabs']}>
          {NEWS_TABS.map((shown) => (
            <Tab key={shown} id={shown} count={countOf(shown)}>
              {t(`tab.${shown}`)}
            </Tab>
          ))}
        </TabList>
        {NEWS_TABS.map((shown) => (
          <TabPanel key={shown} id={shown}>
            {shown === tab &&
              (days.length ? (
                <ol className={styles.news}>
                  {days.map((day) => (
                    <li key={day.date} className={styles['news-day']}>
                      <h2>
                        <time dateTime={day.date}>{dateFormat.format(dateOf(day.date))}</time>
                      </h2>
                      <ul>
                        {day.items.map((item) => (
                          <li key={`${day.date}:${item.id}`} className={styles['news-item']}>
                            {/* on the fixes tab every item is a fix: the label would say nothing */}
                            {tab === 'new' && (
                              <span className={`${styles['news-kind']} ${styles[item.kind]}`}>
                                {t(`kind.${item.kind}`)}
                              </span>
                            )}
                            <span>
                              {item.text}
                              {item.languages && shownLanguage === 'all' && (
                                <span className={styles['news-languages']}>
                                  {item.languages
                                    .map((language) => names.t(`name.${language}`))
                                    .join(', ')}
                                </span>
                              )}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="empty">{t('empty')}</p>
              ))}
          </TabPanel>
        ))}
      </Tabs>
    </>
  );
};

export default News;
