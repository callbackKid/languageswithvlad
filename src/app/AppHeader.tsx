import { RefreshCw, Settings } from 'lucide-react';
import { type FC, Suspense } from 'react';

import { findCall } from '@/entities/lesson';
import { type Section } from '@/shared/config';
import { type Translator, app, useTranslation } from '@/shared/i18n';
import { followLink, hrefFor } from '@/shared/lib/router';
import Avatar from '@/shared/ui/Avatar';
import { IconButton } from '@/shared/ui/controls';
import { NextLessonBadge } from '@/widgets/next-lesson-badge';

import { Feedback } from './lazyPages';
import { type CachedDocument, type SyncStatus } from './model/useDocumentSync';

const ago = (timestamp: number, { t, locale }: Translator<keyof (typeof app)['en']>): string => {
  const minutes = Math.round((Date.now() - timestamp) / 60000);

  if (minutes < 1) {
    return t('justNow');
  }

  if (minutes < 60) {
    return t('minutesAgo', { count: minutes });
  }

  const hours = Math.round(minutes / 60);

  return hours < 24
    ? t('hoursAgo', { count: hours })
    : new Date(timestamp).toLocaleDateString(locale);
};

type AppHeaderProps = {
  doc: CachedDocument | null;
  docUrl: string;
  lessonCount: number;
  sync: SyncStatus;
  section: Section;
  hasFeedback: boolean;
  onSync: () => void;
};

const AppHeader: FC<AppHeaderProps> = ({
  doc,
  docUrl,
  lessonCount,
  sync,
  section,
  hasFeedback,
  onSync,
}) => {
  const translation = useTranslation(app);

  const { t } = translation;
  const callLink = doc?.text ? findCall(doc.text) : null;

  let status: string;

  if (sync.state === 'loading') {
    status = t('syncing');
  } else if (sync.state === 'error') {
    status = sync.message;
  } else if (doc) {
    status = t('synced', { count: lessonCount, ago: ago(doc.fetchedAt, translation) });
  } else {
    status = t('notSynced');
  }

  return (
    <header className="top">
      <Avatar size={40} />
      <div className="doc">
        <div className="title-sync-container">
          <p className="doc-title">
            <a href={docUrl} target="_blank" rel="noopener noreferrer">
              {doc?.title || t('lessonNotes')}
            </a>
          </p>
          <IconButton onClick={onSync} disabled={sync.state === 'loading'} label={t('sync')}>
            <RefreshCw size={16} aria-hidden="true" />
          </IconButton>
        </div>
        <div className={'sync-line' + (sync.state === 'error' ? ' err' : '')} role="status">
          {sync.state === 'loading' && <span className="spinner" aria-hidden="true" />} {status}
        </div>
      </div>
      <div className="top-lesson">
        <NextLessonBadge
          text={doc?.text ?? ''}
          action={
            callLink && (
              <a
                className="btn primary"
                href={hrefFor('/call')}
                aria-current={section === 'call' ? 'page' : undefined}
                onClick={(event) => followLink(event, '/call')}
              >
                {t('enterLesson')}
              </a>
            )
          }
        />
      </div>
      <div className="top-actions">
        {hasFeedback && (
          <Suspense fallback={null}>
            <Feedback docTitle={doc?.title ?? ''} />
          </Suspense>
        )}
        <a
          className="icon-button"
          href={hrefFor('/settings')}
          aria-label={t('section.settings')}
          data-tooltip={t('section.settings')}
          aria-current={section === 'settings' ? 'page' : undefined}
          onClick={(event) => followLink(event, '/settings')}
        >
          <Settings size={17} aria-hidden="true" />
        </a>
      </div>
    </header>
  );
};

export default AppHeader;
