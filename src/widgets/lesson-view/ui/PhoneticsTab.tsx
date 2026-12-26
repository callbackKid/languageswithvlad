import { type FC, useEffect, useRef, useState } from 'react';

import {
  type GrammarRule,
  type LessonPhonetics,
  GrammarRuleBox,
  normalizePhonetics,
} from '@/entities/lesson';
import { normalizeExercise, RoundLoader } from '@/features/make-exercise';
import { api, ApiError } from '@/shared/api';
import { type Language, getSettings } from '@/shared/config';
import { type UiLanguage, common, paper, translator, useTranslation } from '@/shared/i18n';
import { requestOnce } from '@/shared/lib/once';
import { hasReadyVoice } from '@/shared/lib/speech';
import { save } from '@/shared/lib/storage';
import { Button, Note } from '@/shared/ui/controls';
import WaitingFact from '@/shared/ui/WaitingFact';

import { readPhonetics } from '../model/phonetics';

type PhoneticsTabProps = {
  body: string;
  storageKey: string;
  explainIn: UiLanguage;
  // the language the lesson teaches, while Claude's answer hasn't said it yet
  language: Language;
  hasClaude: boolean;
  // told how many points Claude found, when the reading arrives (the tab's count)
  onRead?: (count: number) => void;
};

/** The lesson's pronunciation points (sounds, reading rules, liaison, stress), each explained like
    a grammar rule with a round of questions. Read by Claude the first time the tab opens, apart
    from the Grammar tab's reading, and kept for this lesson text and explanation language. */
const PhoneticsTab: FC<PhoneticsTabProps> = ({
  body,
  storageKey,
  explainIn,
  language,
  hasClaude,
  onRead,
}) => {
  const { t } = useTranslation(paper);
  const commonText = useTranslation(common);
  const [phonetics, setPhonetics] = useState<LessonPhonetics | null>(() =>
    readPhonetics(storageKey)
  );
  // read when the answer arrives, so a new function from the parent doesn't ask again
  const latestOnRead = useRef(onRead);
  useEffect(() => {
    latestOnRead.current = onRead;
  });
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [practising, setPractising] = useState<GrammarRule | null>(null);
  const [round, setRound] = useState(0);

  useEffect(() => {
    if (phonetics || !hasClaude) {
      return;
    }

    let alive = true;
    void requestOnce(storageKey, () => api.lessonPhonetics(body, explainIn))
      .then((raw) => {
        const read = normalizePhonetics(raw);
        // Claude's answer as it came, so it is read back the same way; kept even if the tab was
        // left meanwhile: the answer is paid for
        save(storageKey, raw);

        if (alive) {
          latestOnRead.current?.(read.topics.length);
          setPhonetics(read);
        }
      })
      .catch((failure: unknown) => {
        if (!alive) {
          return;
        }

        setError(
          failure instanceof ApiError ? failure.message : translator(common).t('unreadable')
        );
      });

    return () => {
      alive = false;
    };
  }, [storageKey, explainIn, body, hasClaude, attempt, phonetics]);

  const lessonLanguage = phonetics?.language ?? language;

  if (practising) {
    return (
      <RoundLoader
        key={round}
        title={practising.title}
        language={lessonLanguage}
        waiting={t('writingPhonetics')}
        load={async () => {
          const made = normalizeExercise(
            await api.phoneticsPractice({
              language: lessonLanguage,
              level: getSettings().levels[lessonLanguage],
              title: practising.title,
              summary: practising.summary,
              rules: practising.formation,
              examples: practising.examples.map((example) =>
                example.transcription ? `${example.text} [${example.transcription}]` : example.text
              ),
              explainIn,
            }),
            lessonLanguage,
            explainIn
          );
          // only choices (a choice whose answer isn't among its options became a typed gap), and
          // no "what did you hear" question where nothing can be heard
          const canHear = hasReadyVoice(lessonLanguage);
          const questions = made.questions.filter(
            (question) => question.type === 'choice' && (canHear || !question.heard)
          );

          if (!questions.length) {
            throw new Error('empty');
          }

          // the questions are asked in the explanation language, the options are in the lesson's
          return { ...made, questions, promptIn: explainIn };
        }}
        onClose={() => setPractising(null)}
      />
    );
  }

  if (!phonetics && !hasClaude) {
    return <p className="empty">{commonText.t('needsClaude')}</p>;
  }

  if (error) {
    return (
      <Note tone="err" role="alert">
        <p>{error}</p>
        <Button
          onClick={() => {
            setError('');
            setAttempt((previous) => previous + 1);
          }}
        >
          {commonText.t('tryAgain')}
        </Button>
      </Note>
    );
  }

  if (!phonetics) {
    return <WaitingFact language={lessonLanguage}>{t('readingPhonetics')}</WaitingFact>;
  }

  if (!phonetics.topics.length) {
    return <p className="empty">{t('noPhonetics')}</p>;
  }

  return (
    <div className="grammar-rules">
      {phonetics.topics.map((topic, index) => (
        <GrammarRuleBox
          key={topic.title}
          rule={topic}
          explanationLanguage={explainIn}
          language={lessonLanguage}
          label={topic.title}
          // right under the lesson's title
          level={2}
          open={index === 0}
          formationLabel={t('phoneticsRules')}
        >
          <div className="row-actions" lang={commonText.language}>
            <Button
              variant="primary"
              disabled={!hasClaude}
              onClick={() => {
                setPractising(topic);
                setRound((previous) => previous + 1);
              }}
            >
              {t('practisePhonetics')}
            </Button>
          </div>
        </GrammarRuleBox>
      ))}
    </div>
  );
};

export default PhoneticsTab;
