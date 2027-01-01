import './NextLessonBadge.css';

import { Calendar, CheckCircle2 } from 'lucide-react';
import { type FC, type ReactNode, useEffect, useState } from 'react';

import { parseNextLesson } from '@/entities/lesson';
import { app, useTranslation } from '@/shared/i18n';
import { daysBetween } from '@/shared/lib/dates';

type NextLessonBadgeProps = {
  text: string;
  action?: ReactNode;
};

/** The next lesson's date and time, read from the newest "le cours prochain:" / "next lesson:" line in
    the document, with the button that enters the lesson: a widget in the middle of the top bar. */
const NextLessonBadge: FC<NextLessonBadgeProps> = ({ text, action }) => {
  const { t, rich, locale } = useTranslation(app);
  const [now, setNow] = useState(() => new Date());
  // keeps "today", "now" and "not confirmed" up to date while the page stays open
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000);

    return () => window.clearInterval(timer);
  }, []);

  const lesson = parseNextLesson(text, now);
  const widget = (
    variant: string,
    content: ReactNode,
    extra: { title?: string; role?: string }
  ) => (
    <div className={'next-lesson-widget' + (variant ? ' ' + variant : '')} {...extra}>
      {content}
      {action}
    </div>
  );

  // no date in the document: the button alone, when there is a call to enter
  if (lesson == null) {
    const hasAction = Boolean(action);

    return hasAction ? widget('', null, {}) : null;
  }

  if (lesson === 'unconfirmed' || lesson.state === 'past') {
    return widget(
      'muted',
      <>
        <Calendar size={17} aria-hidden="true" />
        <span className="next-lesson">{t('nextUnconfirmed')}</span>
      </>,
      { title: t('nextUnconfirmedHint') }
    );
  }

  const timeFormat = (timeZone?: string) =>
    new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', timeZone });
  const localTime = timeFormat().format(lesson.start);

  if (lesson.state === 'finished') {
    return widget(
      'muted',
      <>
        <CheckCircle2 size={17} aria-hidden="true" />
        <span className="next-lesson">{t('lessonFinished', { time: localTime })}</span>
      </>,
      { role: 'status' }
    );
  }

  if (lesson.state === 'now') {
    return widget(
      'now',
      <>
        <span className="live-dot" aria-hidden="true" />
        <span className="next-lesson">{t('lessonNow', { time: localTime })}</span>
      </>,
      // the app reads the document every minute meanwhile (useLiveSync)
      { role: 'status', title: t('liveSync') }
    );
  }

  const days = daysBetween(now, lesson.start);
  let day: string;

  if (days === 0) {
    day = t('today');
  } else if (days === 1) {
    day = t('tomorrow');
  } else {
    day = new Intl.DateTimeFormat(locale, {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    }).format(lesson.start);
  }

  // the time as written, in the city it was given in
  const writtenTime =
    lesson.zone && lesson.zoneLabel
      ? `${timeFormat(lesson.zone).format(lesson.start)} ${lesson.zoneLabel}`
      : null;

  return widget(
    '',
    <>
      <Calendar size={17} aria-hidden="true" />
      <span className="next-lesson">
        {rich(
          'nextLesson',
          { b: (chunk) => <b>{chunk}</b> },
          { when: lesson.hasTime ? `${day}, ${localTime}` : day }
        )}
        {writtenTime && (
          <span className="zone"> {t('yourTime', { written: writtenTime, time: localTime })}</span>
        )}
      </span>
    </>,
    { title: lesson.start.toLocaleString(locale) }
  );
};

export default NextLessonBadge;
