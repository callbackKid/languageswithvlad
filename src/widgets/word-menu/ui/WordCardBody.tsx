import { type FC, type ReactNode } from 'react';

import { type WordCard } from '@/entities/word';
import { VerbsTab } from '@/features/conjugate-verb';
import { type Language, useTranslationLanguage } from '@/shared/config';
import { useTranslation, wordActions } from '@/shared/i18n';
import Speak from '@/shared/ui/Speak';

import styles from './WordActions.module.css';

export const WORD_ACTION_VIEWS = ['translate', 'define', 'examples', 'conjugate'] as const;
export type WordActionView = (typeof WORD_ACTION_VIEWS)[number];

type WordCardBodyProps = {
  card: WordCard;
  view: WordActionView;
  language: Language;
  hasClaude: boolean;
  wordElement: (chunk: ReactNode) => ReactNode;
};

const WordCardBody: FC<WordCardBodyProps> = ({ card, view, language, hasClaude, wordElement }) => {
  const { t, rich } = useTranslation(wordActions);
  const translationOf = useTranslationLanguage();

  return (
    <div className={styles['word-actions-body']}>
      {view === 'translate' && (
        <>
          <p className={styles['word-actions-ru']} lang={translationOf(card.language)}>
            {card.ru}
          </p>
          {card.base && card.base !== card.fr && (
            <p className="hint">
              {rich('dictionaryForm', { b: wordElement }, { base: card.base })}
            </p>
          )}
          {card.tense && (
            <p className="hint" lang={language}>
              {card.tense}
            </p>
          )}
          {card.explanation && <p lang={translationOf(card.language)}>{card.explanation}</p>}
        </>
      )}
      {view === 'define' && (
        <>
          <p lang={language}>{card.definition || '—'}</p>
          {card.definitionRu && (
            <p className="hint" lang={translationOf(card.language)}>
              {card.definitionRu}
            </p>
          )}
        </>
      )}
      {view === 'examples' &&
        (card.examples.length ? (
          <ul className={styles['word-actions-examples']}>
            {card.examples.map((example) => (
              <li key={example.text}>
                <span lang={language}>{example.text}</span>
                <Speak text={example.text} language={language} />
                <span className="ru" lang={translationOf(card.language)}>
                  {example.ru}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p>—</p>
        ))}
      {view === 'conjugate' &&
        (card.kind === 'verb' ? (
          <VerbsTab
            verbs={[{ inf: card.base || card.fr, ru: card.baseRu, language }]}
            hasClaude={hasClaude}
            waiting={false}
            openFirst
          />
        ) : (
          <p className="hint">{t('notAVerb', { word: card.base || card.fr })}</p>
        ))}
    </div>
  );
};

export default WordCardBody;
