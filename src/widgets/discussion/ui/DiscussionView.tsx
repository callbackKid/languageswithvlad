import { BookOpen } from 'lucide-react';
import { type FC, useEffect } from 'react';

import { GrammarRuleBox } from '@/entities/lesson';
import { Star } from '@/features/star-word';
import { type Language } from '@/shared/config';
import { common, talk, useTranslation } from '@/shared/i18n';
import { stopSpeaking } from '@/shared/lib/speech';
import { Button } from '@/shared/ui/controls';
import Speak from '@/shared/ui/Speak';

import { type Discussion } from '../model/types';
import styles from './DiscussionView.module.css';

type DiscussionViewProps = {
  discussion: Discussion;
  language: Language;
  embedded: boolean;
  showTranslation: boolean;
  onShowTranslation: () => void;
};

const DiscussionView: FC<DiscussionViewProps> = ({
  discussion,
  language,
  embedded,
  showTranslation,
  onShowTranslation,
}) => {
  const { t, language: uiLanguage } = useTranslation(talk);
  const commonText = useTranslation(common);

  useEffect(() => () => stopSpeaking(), [discussion.question]);

  // on its page the sections sit under the page's h1; in lesson mode, under its card's h2
  const SectionTitle = embedded ? 'h3' : 'h2';

  return (
    <article className={styles.discussion}>
      <p className={styles['discussion-question']} lang={language}>
        {discussion.question} <Speak text={discussion.question} language={language} />
      </p>
      {discussion.ru &&
        (showTranslation ? (
          <p
            className={styles['discussion-ru']}
            data-no-word-actions
            lang={discussion.translatedTo}
          >
            {discussion.ru}
          </p>
        ) : (
          <Button variant="ghost" onClick={onShowTranslation}>
            {commonText.t('showTranslation')}
          </Button>
        ))}

      <div className={styles['discussion-grid']}>
        {discussion.followUps.length > 0 && (
          <section>
            <SectionTitle className={styles['discussion-section-title']}>
              {t('keepGoing')}
            </SectionTitle>
            <ul lang={language}>
              {discussion.followUps.map((followUp) => (
                <li key={followUp}>{followUp}</li>
              ))}
            </ul>
          </section>
        )}
        {discussion.starters.length > 0 && (
          <section>
            <SectionTitle className={styles['discussion-section-title']}>
              {t('startWith')}
            </SectionTitle>
            <ul className={styles.starters} lang={language}>
              {discussion.starters.map((starter) => (
                <li key={starter}>{starter}</li>
              ))}
            </ul>
            {discussion.grammarTip && (
              <p className={styles['grammar-tip']} lang={uiLanguage}>
                {discussion.grammarTip}
              </p>
            )}
          </section>
        )}
      </div>

      {discussion.grammarRule && (
        <GrammarRuleBox
          rule={discussion.grammarRule}
          language={language}
          translationLanguage={discussion.translatedTo}
          level={embedded ? 3 : 2}
          label={
            <>
              <BookOpen size={15} aria-hidden="true" />{' '}
              {t('ruleSummary', { title: discussion.grammarRule.title })}
            </>
          }
        />
      )}

      {discussion.vocabulary.length > 0 && (
        <section>
          <SectionTitle className={styles['discussion-section-title']}>
            {t('usefulWords')}
          </SectionTitle>
          <ul className={styles['discussion-words']}>
            {discussion.vocabulary.map((item) => (
              <li key={item.word}>
                <span className="fr" lang={language}>
                  {item.word}
                </span>
                <span className="ru" data-no-word-actions lang={discussion.translatedTo}>
                  {item.ru}
                </span>
                <Speak text={item.word} language={language} />
                <Star
                  word={{
                    fr: item.word,
                    ru: item.ru,
                    tr: '',
                    kind: 'other',
                    added: false,
                    language,
                  }}
                />
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
};

export default DiscussionView;
