import { type FC, type ReactNode, useEffect, useRef, useState } from 'react';

import {
  type Bank,
  type Lesson,
  keyWordsFirst,
  languageOfLesson,
  previousLesson,
  usePreparedLesson,
  warmUpRound,
} from '@/entities/lesson';
import { getProgress } from '@/entities/word';
import { type DocTarget } from '@/features/add-to-doc';
import { BookImport } from '@/features/import-book';
import { MakeExercise, makeExerciseText } from '@/features/make-exercise';
import { WordQuiz } from '@/features/quiz';
import { type BoardServer } from '@/shared/api';
import { getSettings } from '@/shared/config';
import { call, paper, talk, useTranslation } from '@/shared/i18n';
import { dayKey } from '@/shared/lib/dates';
import { loadText, save } from '@/shared/lib/storage';
import { hash, isOneOf } from '@/shared/lib/util';
import CallCard from '@/shared/ui/CallCard';
import { Button, Tab, TabList, TabPanel, Tabs } from '@/shared/ui/controls';
import PageHead from '@/shared/ui/PageHead';
import { Discuss } from '@/widgets/discussion';

import { game } from '../i18n/game';
import CallBar, { type JoinedCall } from './CallBar';
import HomeworkNotesCard from './HomeworkNotesCard';
import JitsiCall from './JitsiCall';
import LessonBoard from './LessonBoard';
import styles from './LessonMode.module.css';
import LessonNotesCard from './LessonNotesCard';
import LessonWordsCard from './LessonWordsCard';
import QuizGame, {
  GAME_QUESTIONS,
  GAME_SECONDS,
  gameWords,
  readRecords,
  RecordsTable,
} from './QuizGame';
import WrittenHomeworkCard from './WrittenHomeworkCard';
import ZoomCall from './ZoomCall';

// the lesson's words an exercise practises at most; keep in step with MAX_EXERCISE_WORDS in api/analyze.ts
const MAX_EXERCISE_WORDS = 30;
const CALL_TABS = ['lesson', 'activities'] as const;
type CallTab = (typeof CALL_TABS)[number];
const TAB_KEY = 'call:tab';

const utcDay = () => new Date().toISOString().slice(0, 10);
const readCallTab = (): CallTab => CALL_TABS.find((tab) => tab === loadText(TAB_KEY)) ?? 'lesson';

type ActivityPlaceProps = {
  children: ReactNode;
};

/** Where the warm-up or the game opens: above the call, scrolled into view, since the button
    that opened it may be further down. */
const ActivityPlace: FC<ActivityPlaceProps> = ({ children }) => {
  const place = useRef<HTMLElement>(null);
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    place.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }, []);

  return (
    <section ref={place} className={styles['warm-up']}>
      {children}
    </section>
  );
};

type MakeExerciseCardProps = {
  bank: Bank;
  lesson: Lesson | null;
};

const MakeExerciseCard: FC<MakeExerciseCardProps> = ({ bank, lesson }) => {
  const { t } = useTranslation(makeExerciseText);

  const words = keyWordsFirst(lesson ? bank.words.filter((word) => word.lesson === lesson.key) : [])
    .map((word) => word.fr)
    .slice(0, MAX_EXERCISE_WORDS);

  return (
    <CallCard id="exercise" title={t('title')} className="exercise-card">
      <MakeExercise
        language={lesson ? languageOfLesson(lesson) : (getSettings().studying[0] ?? 'fr')}
        words={words}
        lessonNumber={lesson?.n ?? null}
      />
    </CallCard>
  );
};

type BookCardProps = {
  docId: string;
  lesson: Lesson;
  canWrite: boolean;
};

const BookCard: FC<BookCardProps> = ({ docId, lesson, canWrite }) => {
  const { t } = useTranslation(paper);
  const callText = useTranslation(call);

  return (
    <CallCard id="book" title={t('importBook')}>
      <p className="hint">
        {callText.t('bookUnder', { lesson: lesson.title ?? `${lesson.word} ${lesson.n}` })}
      </p>
      <BookImport docId={docId} lessonKey={lesson.key} docWriter={canWrite} embedded />
    </CallCard>
  );
};

type DiscussCardProps = {
  bank: Bank;
  hasClaude: boolean;
};

const DiscussCard: FC<DiscussCardProps> = ({ bank, hasClaude }) => {
  const { t } = useTranslation(talk);

  return (
    <CallCard id="discuss" title={t('discussTitle')}>
      <Discuss bank={bank} hasClaude={hasClaude} embedded />
    </CallCard>
  );
};

type GameCardProps = {
  docId: string;
  onStart: () => void;
};

const GameCard: FC<GameCardProps> = ({ docId, onStart }) => {
  const { t } = useTranslation(game);

  return (
    <CallCard id="game" title={t('title')}>
      <p className="hint">{t('hint', { count: GAME_QUESTIONS, seconds: GAME_SECONDS })}</p>
      <RecordsTable records={readRecords(docId)} />
      <div className="row-actions">
        <Button variant="primary" onClick={onStart}>
          {t('play')}
        </Button>
      </div>
    </CallCard>
  );
};

type WarmUpCardProps = {
  lesson: Lesson | null;
  preparing: boolean;
  onStart: () => void;
};

const WarmUpCard: FC<WarmUpCardProps> = ({ lesson, preparing, onStart }) => {
  const { t, locale } = useTranslation(call);

  const date = (value: Date) =>
    new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long' }).format(value);

  return (
    <CallCard id="warm-up" title={t('warmUpTitle')}>
      <p className="hint">
        {lesson
          ? t('warmUpHint', { n: lesson.n, date: date(lesson.date) })
          : t('warmUpHintNoLesson')}
      </p>
      <div className="row-actions">
        <Button variant="primary" disabled={preparing} onClick={onStart}>
          {preparing && lesson ? t('preparingWarmUp', { n: lesson.n }) : t('startWarmUp')}
        </Button>
      </div>
    </CallCard>
  );
};

type WarmUpProps = {
  bank: Bank;
  lesson: Lesson | null;
  onClose: () => void;
};

const WarmUp: FC<WarmUpProps> = ({ bank, lesson, onClose }) => {
  const { t } = useTranslation(call);

  return (
    <ActivityPlace>
      <WordQuiz
        title={lesson ? t('warmUpRound', { n: lesson.n }) : t('warmUpTitle')}
        make={() => warmUpRound(bank, lesson, getProgress())}
        onClose={onClose}
        closeLabel={t('backToLesson')}
        empty={t('warmUpEmpty')}
        review={{ title: t('missedTitle'), none: t('allStuck') }}
      />
    </ActivityPlace>
  );
};

type LessonModeProps = {
  docText: string;
  docId: string;
  bank: Bank;
  lessons: Lesson[];
  target: DocTarget;
  zoomReady: boolean;
  jitsiAppId: string | null;
  boardServer: BoardServer | null;
  hasClaude: boolean;
};

const LessonMode: FC<LessonModeProps> = ({
  docText,
  docId,
  bank,
  lessons,
  target,
  zoomReady,
  jitsiAppId,
  boardServer,
  hasClaude,
}) => {
  const { t } = useTranslation(call);
  const [activity, setActivity] = useState<'warm-up' | 'game' | null>(null);

  const earlier = previousLesson(lessons);

  const preparing = usePreparedLesson(earlier, bank, hasClaude);

  const newest = lessons[lessons.length - 1] ?? null;

  const [tab, setTab] = useState<CallTab>(readCallTab);
  // the call running in the page (Jitsi or Zoom); its video sits above the tabs, so a tab never closes it
  const [joined, setJoined] = useState<JoinedCall | null>(null);

  const chooseTab = (chosen: CallTab) => {
    setTab(chosen);
    save(TAB_KEY, chosen);
  };

  return (
    <>
      <PageHead
        guide="call"
        title={t('title')}
        aside={
          <CallBar
            docText={docText}
            zoomReady={zoomReady}
            hasJitsi={!!jitsiAppId}
            joined={joined}
            onJoin={setJoined}
            onLeave={() => setJoined(null)}
          />
        }
      >
        {t('intro')}
      </PageHead>
      {/* above the call rather than instead of it: closing a Zoom call's panel would end the call */}
      {activity === 'warm-up' && (
        <WarmUp bank={bank} lesson={earlier} onClose={() => setActivity(null)} />
      )}
      {activity === 'game' && newest && (
        <ActivityPlace>
          <QuizGame
            words={gameWords(lessons, bank, hasClaude)}
            pool={bank.words}
            lessonNumber={newest.n}
            lessonKey={newest.key}
            docId={docId}
            onClose={() => setActivity(null)}
          />
        </ActivityPlace>
      )}
      <div className={styles['lesson-mode']}>
        <div className={styles['lesson-mode-side']}>
          {joined?.kind === 'jitsi' && jitsiAppId && (
            <CallCard id="jitsi" title={t('jitsiTitle')}>
              <JitsiCall
                appId={jitsiAppId}
                room={`lesson-${hash(docId)}-${utcDay()}`}
                userName={joined.name}
                onLeave={() => setJoined(null)}
              />
            </CallCard>
          )}
          {joined?.kind === 'zoom' && (
            <CallCard id="zoom" title={t('zoomTitle')}>
              <ZoomCall
                meetingNumber={joined.meetingNumber}
                passcode={joined.passcode}
                userName={joined.name}
                onLeave={() => setJoined(null)}
              />
            </CallCard>
          )}
          {/* under the call, so switching never closes it; both tabs stay on the page, hidden in
              turn, so an exercise or a discussion question in progress isn't lost */}
          <Tabs
            value={tab}
            onChange={(next) => {
              if (isOneOf(CALL_TABS, next)) {
                chooseTab(next);
              }
            }}
          >
            <TabList label={t('callTabs')} className={styles['call-tabs']}>
              {CALL_TABS.map((id) => (
                <Tab key={id} id={id}>
                  {id === 'lesson' ? t('lessonTab') : t('activitiesTab')}
                </Tab>
              ))}
            </TabList>
            <TabPanel id="lesson" className={styles['call-tab-panel']} keepMounted>
              {hasClaude && <MakeExerciseCard bank={bank} lesson={newest} />}
              <WrittenHomeworkCard lesson={earlier} docId={docId} />
              <LessonWordsCard bank={bank} lesson={newest} />
              {hasClaude && newest && (
                <BookCard docId={docId} lesson={newest} canWrite={!!target.docWriter} />
              )}
            </TabPanel>
            <TabPanel id="activities" className={styles['call-tab-panel']} keepMounted>
              {!activity && (
                <WarmUpCard
                  lesson={earlier}
                  preparing={preparing}
                  onStart={() => setActivity('warm-up')}
                />
              )}
              {!activity && newest && (
                <GameCard docId={docId} onStart={() => setActivity('game')} />
              )}
              <DiscussCard bank={bank} hasClaude={hasClaude} />
            </TabPanel>
          </Tabs>
        </div>
        <LessonNotesCard docId={docId} target={target} />
      </div>
      {/* the room is the same for the teacher and the student on this document today; the day is
          counted in UTC, so people in different time zones still meet on one board. This device
          keeps its copy under its own day, like the notes, so the lesson page finds it. */}
      <LessonBoard
        storageKey={`board:${docId}:${dayKey(new Date())}`}
        room={`board:${hash(docId)}:${utcDay()}`}
        server={boardServer}
      />
      <HomeworkNotesCard docId={docId} target={target} lessons={lessons} />
    </>
  );
};

export default LessonMode;
