import { type FC, Fragment } from 'react';

import { type Language, useTranslationLanguage } from '@/shared/config';
import { useTranslation } from '@/shared/i18n';

import { translateSentenceText } from '../i18n/translateSentence';
import { type WordMark, joinsNext } from '../model/translateCompare';
import { hintPieces } from '../model/translateHints';
import styles from './TranslateSentence.module.css';

type AttemptFeedbackProps = {
  marks: WordMark[];
  failedTries: number;
  tip: string;
  language: Language;
};

const MARK_CLASS: Record<WordMark['kind'], string> = {
  ok: styles['mark-ok'] ?? '',
  accent: styles['mark-accent'] ?? '',
  bad: styles['mark-bad'] ?? '',
  extra: styles['mark-extra'] ?? '',
  missing: styles['mark-missing'] ?? '',
};

const AttemptFeedback: FC<AttemptFeedbackProps> = ({ marks, failedTries, tip, language }) => {
  const { t } = useTranslation(translateSentenceText);
  const translationOf = useTranslationLanguage();

  const pieces = hintPieces(marks, failedTries);

  return (
    <div className={styles.attempt} role="status">
      <p className={styles.marks} lang={language}>
        {marks.map((mark, index) => {
          const text = mark.kind === 'missing' ? '___' : mark.typed;
          const next = marks[index + 1];
          const needsSpace =
            !!next &&
            (mark.kind === 'missing' ? !joinsNext(mark.expected) : !joinsNext(mark.typed));

          return (
            <Fragment key={`${mark.kind}-${index}`}>
              <span
                className={MARK_CLASS[mark.kind]}
                aria-label={mark.kind === 'missing' ? t('missingWord') : undefined}
              >
                {text}
              </span>
              {needsSpace ? ' ' : ''}
            </Fragment>
          );
        })}
      </p>
      {tip ? (
        <p className={styles.tip} lang={translationOf(language)}>
          {tip}
        </p>
      ) : (
        <p className={styles.tip}>{t('tryAgainHint')}</p>
      )}
      {pieces.length > 0 && (
        <p className={styles['progressive-hint']}>
          <span>{t('hintLabel')}</span>
          <span className={styles['hint-words']} lang={language}>
            {pieces.map((piece, index) => {
              const needsSpace = index < pieces.length - 1 && !joinsNext(piece.text);
              let pieceClass = '';

              if (piece.state === 'masked') {
                pieceClass = styles['hint-masked'] ?? '';
              } else if (piece.state === 'revealed') {
                pieceClass = styles['hint-revealed'] ?? '';
              }

              return (
                <Fragment key={`${piece.state}-${index}`}>
                  <span className={pieceClass}>{piece.text}</span>
                  {needsSpace ? ' ' : ''}
                </Fragment>
              );
            })}
          </span>
        </p>
      )}
    </div>
  );
};

export default AttemptFeedback;
