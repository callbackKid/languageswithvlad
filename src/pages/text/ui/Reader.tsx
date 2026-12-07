import { type MouseEvent, useMemo } from 'react';

import { lookUp, menuPlace, sentenceAround } from '@/features/look-up-word';
import { useTranslationLanguage } from '@/shared/config';
import { common, useTranslation } from '@/shared/i18n';
import { Button, Select, Textarea } from '@/shared/ui/controls';
import InlineConfirm from '@/shared/ui/InlineConfirm';
import PageHead from '@/shared/ui/PageHead';
import WaitingFact from '@/shared/ui/WaitingFact';
import { WordNotesTable } from '@/widgets/word-notes';

import { reader } from '../i18n/reader';
import { MAX_TEXT_LENGTH, WORD_SOURCE, useReaderTexts } from '../model/useReaderTexts';
import styles from './Reader.module.css';
import ReaderStudy from './ReaderStudy';

// a word: letters, with apostrophes and hyphens inside (l'ami, peut-être)
const WORD = /(\p{L}[\p{L}\p{M}'’-]*)/u;

/** A pasted text to read: any word or phrase explained by the word menu (a click on a word, or a
    selection) and kept in a list under the text, a translation of the whole text, and words,
    questions and a true-or-false exercise built from it. */
const Reader = ({ hasClaude }: { hasClaude: boolean }) => {
  const { t } = useTranslation(reader);
  const translationOf = useTranslationLanguage();
  const commonText = useTranslation(common);
  const {
    texts,
    currentId,
    current,
    language,
    draft,
    translating,
    studying,
    error,
    showTranslation,
    deleting,
    setDraft,
    setError,
    setShowTranslation,
    setDeleting,
    open,
    addText,
    removeCurrent,
    translate,
    study,
  } = useReaderTexts();

  const paragraphs = useMemo(
    () => (current ? current.text.split(/\n+/).filter((paragraph) => paragraph.trim()) : []),
    [current]
  );
  // single words the student already asked about are underlined in the text
  const asked = new Set((current?.notes ?? []).map((note) => note.fr.toLowerCase()));

  const lookUpWord = (event: MouseEvent<HTMLElement>) => {
    const target = event.target;
    if (!(target instanceof HTMLElement) || !target.hasAttribute('data-reader-word')) {
      return;
    }
    if (!window.getSelection()?.isCollapsed) {
      return;
    }
    const word = target.textContent ?? '';
    lookUp({
      text: word,
      context: sentenceAround(target.closest('p')?.textContent ?? '', word),
      language,
      ...menuPlace(target.getBoundingClientRect()),
      source: WORD_SOURCE + currentId,
    });
  };

  if (!hasClaude) {
    return (
      <>
        <PageHead guide="text" title={t('title')}>
          {t('intro')}
        </PageHead>
        <p className="empty">{commonText.t('needsClaude')}</p>
      </>
    );
  }

  // the translation sits under each paragraph when Claude kept the paragraphs apart
  const translation = current?.translation;
  const aligned = !!translation && translation.length === paragraphs.length;

  return (
    <>
      <PageHead guide="text" title={t('title')}>
        {t('intro')}
      </PageHead>

      {!current ? (
        <form
          className={styles['reader-form']}
          onSubmit={(event) => {
            event.preventDefault();
            addText();
          }}
        >
          <label className="form-field">
            <span>{t('pasteLabel')}</span>
            <Textarea
              rows={10}
              value={draft}
              placeholder={t('pastePlaceholder')}
              onChange={(event) => {
                setDraft(event.target.value);
                setError('');
              }}
            />
          </label>
          <div className="row-actions">
            <Button type="submit" variant="primary" disabled={!draft.trim()}>
              {t('read')}
            </Button>
            {texts.length > 0 && (
              <Button variant="ghost" onClick={() => open(texts[0]?.id ?? null)}>
                {commonText.t('cancel')}
              </Button>
            )}
            <span className="hint">
              {draft.length} / {MAX_TEXT_LENGTH}
            </span>
          </div>
        </form>
      ) : (
        <>
          <div className="row-actions lead">
            {texts.length > 1 && (
              <Select
                className={styles['reader-select']}
                aria-label={t('savedTexts')}
                value={current.id}
                onChange={(event) => open(event.target.value)}
              >
                {texts.map((entry) => (
                  <option key={entry.id} value={entry.id}>
                    {entry.title}
                  </option>
                ))}
              </Select>
            )}
            <Button onClick={() => open(null)}>{t('newText')}</Button>
            <Button
              disabled={translating === 'loading'}
              onClick={() =>
                translation ? setShowTranslation(!showTranslation) : void translate()
              }
            >
              {(() => {
                if (!translation) {
                  return t('translate');
                }
                return showTranslation ? t('hideTranslation') : t('showTranslation');
              })()}
            </Button>
            <Button
              variant="ghost"
              aria-expanded={deleting === current.id}
              onClick={() => setDeleting(deleting === current.id ? null : current.id)}
            >
              {t('delete')}
            </Button>
            {deleting === current.id && (
              <InlineConfirm
                question={t('deleteConfirm', { title: current.title })}
                yesLabel={t('delete')}
                onYes={removeCurrent}
                onNo={() => setDeleting(null)}
              />
            )}
          </div>

          <section className="panel solo">
            <div className="body">
              <h2 className="sub-h" lang={language}>
                {current.title}
              </h2>
              <p className="hint">{t('readingHint')}</p>
              {translating === 'loading' && (
                <WaitingFact language={language}>{t('translating')}</WaitingFact>
              )}
              {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- delegated word-click handler; words stay spans so phrase selection works */}
              <div
                className={styles['reader-text']}
                lang={language}
                data-word-source={WORD_SOURCE + current.id}
                onClick={lookUpWord}
              >
                {paragraphs.map((paragraph, index) => (
                  <div key={index} className={styles['reader-paragraph']}>
                    <p>
                      {paragraph.split(WORD).map((part, position) =>
                        // split() with a capturing group puts the words at the odd positions
                        position % 2 ? (
                          <span
                            key={position}
                            data-reader-word=""
                            className={
                              styles['reader-word'] +
                              (asked.has(part.toLowerCase()) ? ` ${styles.asked}` : '')
                            }
                          >
                            {part}
                          </span>
                        ) : (
                          part
                        )
                      )}
                    </p>
                    {showTranslation && aligned && (
                      <p
                        className={styles['reader-translation']}
                        data-no-word-actions
                        lang={translationOf(language)}
                      >
                        {translation[index]}
                      </p>
                    )}
                  </div>
                ))}
                {showTranslation && translation && !aligned && (
                  <div
                    className={styles['reader-translation']}
                    data-no-word-actions
                    lang={translationOf(language)}
                  >
                    {translation.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                )}
              </div>

              {error && (
                <div className="note err" role="alert">
                  <p>{error}</p>
                </div>
              )}

              {current.notes.length > 0 && (
                <>
                  <h3 className={styles['reader-heading']}>{t('askedTitle')}</h3>
                  <WordNotesTable items={current.notes} firstColumn={t('colMarked')} />
                </>
              )}
            </div>
          </section>

          <ReaderStudy
            current={current}
            language={language}
            hasClaude={hasClaude}
            studying={studying}
            onStudy={() => void study()}
          />
        </>
      )}
      {!current && error && (
        <div className="note err" role="alert">
          <p>{error}</p>
        </div>
      )}
    </>
  );
};

export default Reader;
