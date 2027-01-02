import { Square, Volume2 } from 'lucide-react';
import { type FC, useState } from 'react';

import type { UiLanguage } from '@/shared/i18n';
import { common, exercises, translator, useTranslation } from '@/shared/i18n';
import { Button, Input, Note } from '@/shared/ui/controls';

import { dialoguePracticeText } from '../i18n/dialoguePractice';
import { isDictationCorrect } from '../model/listeningAnswer';
import type { ListeningRound } from '../model/types';
import { useDialogueAudio } from '../model/useDialogueAudio';
import styles from './DialoguePractice.module.css';
import DialogueTranscript from './DialogueTranscript';

type ListeningRoundViewProps = {
  round: ListeningRound;
  translationLanguage: UiLanguage;
  language: 'fr' | 'en';
  last: boolean;
  onAdvance: (correct: boolean | null) => void;
};

type Verdict = 'correct' | 'incorrect' | 'skipped';

const ListeningRoundView: FC<ListeningRoundViewProps> = ({
  round,
  translationLanguage,
  language,
  last,
  onAdvance,
}) => {
  const { t } = useTranslation(dialoguePracticeText);
  const commonText = useTranslation(common);
  const exerciseText = useTranslation(exercises);

  const instructions = translator(dialoguePracticeText, translationLanguage);

  const { available, playing, failed, play, stop } = useDialogueAudio(language);
  const [heard, setHeard] = useState(false);
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [written, setWritten] = useState('');
  const [picked, setPicked] = useState<number | null>(null);
  const [translations, setTranslations] = useState(false);

  const turns = round.kind === 'comprehension' ? round.dialogue.turns : [round.turn];
  const audioText = turns.map((turn) => turn.text).join(' ');
  const audioLabel = round.kind === 'comprehension' ? 'playDialogue' : 'playLine';
  const feedbackClass = { correct: 'ok', incorrect: 'bad', skipped: '' }[verdict ?? 'skipped'];
  const correctText =
    round.kind === 'comprehension' ? round.options[round.answerIndex] : round.turn.text;

  const grade = (correct: boolean) => {
    stop();
    setVerdict(correct ? 'correct' : 'incorrect');
  };

  return (
    <div className={styles['listening-round']}>
      <p className="hint" lang={translationLanguage}>
        {instructions.t('listenFirst')}
      </p>
      {available ? (
        <div className={styles['audio-actions']}>
          <Button
            variant="primary"
            onClick={() => {
              if (playing) {
                stop();
              } else {
                void play(audioText, () => setHeard(true));
              }
            }}
          >
            {playing ? (
              <Square size={16} aria-hidden="true" />
            ) : (
              <Volume2 size={16} aria-hidden="true" />
            )}
            {t(playing ? 'stopAudio' : audioLabel)}
          </Button>
          {playing && <span role="status">{t('playingAudio')}</span>}
        </div>
      ) : (
        <Note tone="warn" role="status">
          {t('listenUnavailable')}
        </Note>
      )}
      {failed && !heard && (
        <Note tone="warn" role="status">
          {t('playbackFailed')}
        </Note>
      )}
      {heard &&
        verdict === null &&
        (round.kind === 'comprehension' ? (
          <>
            <h3 className={styles.question} lang={language}>
              {round.question}
            </h3>
            <div className="choices">
              {round.options.map((option, index) => (
                <Button
                  key={option}
                  variant="unstyled"
                  className="choice"
                  lang={language}
                  onClick={() => {
                    setPicked(index);
                    grade(index === round.answerIndex);
                  }}
                >
                  {option}
                </Button>
              ))}
            </div>
          </>
        ) : (
          <form
            className={styles.dictation}
            onSubmit={(event) => {
              event.preventDefault();

              if (written.trim()) {
                grade(isDictationCorrect(written, round.turn.text, round.acceptedTranscriptions));
              }
            }}
          >
            <label htmlFor="dialogue-dictation">{t('dictationLabel')}</label>
            <p className="hint" id="dictation-hint" lang={translationLanguage}>
              {instructions.t('dictationHint')}
            </p>
            <Input
              id="dialogue-dictation"
              lang={language}
              value={written}
              onChange={(event) => setWritten(event.target.value)}
              aria-describedby="dictation-hint"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              maxLength={300}
            />
            <Button type="submit" variant="primary" disabled={!written.trim()}>
              {exerciseText.t('checkAnswers')}
            </Button>
          </form>
        ))}
      {verdict === null && (
        <Button
          variant="ghost"
          onClick={() => {
            stop();
            setVerdict('skipped');
          }}
        >
          {t('readWithoutScore')}
        </Button>
      )}
      {verdict !== null && (
        <>
          <div className={`feedback ${feedbackClass}`.trim()} role="status">
            {verdict === 'skipped' ? (
              t('skippedAudio')
            ) : (
              <>
                {verdict === 'correct'
                  ? commonText.t('right')
                  : commonText.rich(
                      'answerIs',
                      { b: (chunk) => <b lang={language}>{chunk}</b> },
                      { answer: correctText }
                    )}
                {verdict === 'correct' && <p lang={language}>{correctText}</p>}
                {verdict === 'incorrect' && (
                  <p>
                    {commonText.t('yourAnswer')}:{' '}
                    <span lang={language}>
                      {round.kind === 'comprehension' && picked !== null
                        ? round.options[picked]
                        : written}
                    </span>
                  </p>
                )}
              </>
            )}
          </div>
          <div className={styles['revealed-transcript']}>
            <Button aria-pressed={translations} onClick={() => setTranslations(!translations)}>
              {t(translations ? 'hideTranslations' : 'revealTranslations')}
            </Button>
            <DialogueTranscript
              turns={turns}
              language={language}
              translationLanguage={translationLanguage}
              showTranslations={translations}
            />
          </div>
          <Button
            variant="primary"
            onClick={() => {
              stop();
              onAdvance(verdict === 'skipped' ? null : verdict === 'correct');
            }}
          >
            {commonText.t(last ? 'seeScore' : 'next')}
          </Button>
        </>
      )}
    </div>
  );
};

export default ListeningRoundView;
