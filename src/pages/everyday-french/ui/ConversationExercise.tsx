import { type FC, useEffect, useRef, useState } from 'react';

import type { UiLanguage } from '@/shared/i18n';
import { useTranslation } from '@/shared/i18n';
import { stopSpeaking, useVoiceAvailability } from '@/shared/lib/speech';
import { Button, Note } from '@/shared/ui/controls';
import ExerciseHead from '@/shared/ui/ExerciseHead';
import Speak from '@/shared/ui/Speak';

import { dialoguePracticeText } from '../i18n/dialoguePractice';
import { everydayFrenchText } from '../i18n/everydayFrench';
import type { ConversationNode, ConversationReply, ConversationScenario } from '../model/types';
import styles from './DialoguePractice.module.css';

type ConversationExerciseProps = {
  lessonTitle: string;
  scenario: ConversationScenario;
  translationLanguage: UiLanguage;
  language: 'fr' | 'en';
  onClose: () => void;
};

type Message = { role: 'partner' | 'learner'; text: string };

const ConversationExercise: FC<ConversationExerciseProps> = ({
  lessonTitle,
  scenario,
  translationLanguage,
  language,
  onClose,
}) => {
  const { t } = useTranslation(dialoguePracticeText);
  const everydayText = useTranslation(everydayFrenchText);
  const hasVoice = useVoiceAvailability();
  const [current, setCurrent] = useState<ConversationNode | null>(scenario.start);
  const [history, setHistory] = useState<Message[]>([
    { role: 'partner', text: scenario.start.prompt },
  ]);
  const [rejected, setRejected] = useState<string[]>([]);
  const heading = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => () => stopSpeaking(), []);

  useEffect(() => {
    if (history.length > 1) {
      heading.current?.focus();
    }
  }, [history.length]);

  const choose = (reply: ConversationReply) => {
    stopSpeaking();
    const response = reply.kind === 'continue' ? reply.next.prompt : reply.response;
    setHistory((previous) => [
      ...previous,
      { role: 'learner', text: reply.text },
      { role: 'partner', text: response },
    ]);

    if (reply.kind === 'retry') {
      setRejected((previous) => [...previous, reply.text]);

      return;
    }

    setRejected([]);
    setCurrent(reply.kind === 'continue' ? reply.next : null);
  };

  const restart = () => {
    stopSpeaking();
    setCurrent(scenario.start);
    setHistory([{ role: 'partner', text: scenario.start.prompt }]);
    setRejected([]);
  };

  return (
    <div className="ex">
      <ExerciseHead
        title={`${t('conversationTitle')} — ${lessonTitle}`}
        onClose={onClose}
        closeLabel={everydayText.t('backToTopic')}
      />
      <Note>
        <p lang={translationLanguage}>{scenario.goal[translationLanguage]}</p>
      </Note>
      <p className="hint">{t('conversationUnscored')}</p>
      <div className={styles.conversation}>
        <ol className={styles['conversation-log']} aria-live="polite" aria-relevant="additions">
          {history.map((message, index) => (
            <li
              className={styles['conversation-message']}
              data-role={message.role}
              key={`${index}-${message.text}`}
            >
              <span className={styles['message-role']}>
                {t(message.role === 'partner' ? 'partnerLabel' : 'youLabel')}
              </span>
              <span className={styles['message-body']}>
                <span lang={language}>{message.text}</span>
                {hasVoice(language) && <Speak text={message.text} language={language} />}
              </span>
            </li>
          ))}
        </ol>
        {current ? (
          <>
            <h3 className={styles['reply-heading']} ref={heading} tabIndex={-1}>
              {t('chooseReply')}
            </h3>
            {rejected.length > 0 && (
              <Note tone="info" role="status">
                {t('tryAnotherReply')}
              </Note>
            )}
            <div className="choices">
              {current.replies.map((reply) => (
                <Button
                  key={reply.text}
                  variant="unstyled"
                  className="choice"
                  lang={language}
                  disabled={rejected.includes(reply.text)}
                  onClick={() => choose(reply)}
                >
                  {reply.text}
                </Button>
              ))}
            </div>
          </>
        ) : (
          <>
            <h3 ref={heading} tabIndex={-1} role="status">
              {t('conversationComplete')}
            </h3>
            <div className="row-actions">
              <Button variant="primary" onClick={restart}>
                {everydayText.t('again')}
              </Button>
              <Button onClick={onClose}>{everydayText.t('backToTopic')}</Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ConversationExercise;
