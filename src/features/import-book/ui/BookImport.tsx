import { type FC, useState, useTransition } from 'react';

import { type BookPart, BOOK_PARTS, api, ApiError } from '@/shared/api';
import { common, paper, translator, useTranslation } from '@/shared/i18n';
import { shrinkImage } from '@/shared/lib/image';
import { asObjectText } from '@/shared/lib/json';
import { extractPages, pdfPageCount } from '@/shared/lib/pdf';
import { useCopyFeedback } from '@/shared/lib/useCopyFeedback';
import { Button, Checkbox, FileButton, Input, Textarea } from '@/shared/ui/controls';
import WaitingFact from '@/shared/ui/WaitingFact';

import styles from './BookImport.module.css';

// keep in step with MAX_HANDWRITTEN_PAGES in api/paper.ts
const MAX_PHOTOS = 4;
const MAX_SIDE = 1600;

type Step = 'idle' | 'review';

type BookImportProps = {
  // inside a card that already has the title (lesson mode)
  embedded?: boolean;
};

/** Pages of the student's book, photographed or picked from a PDF: Claude copies out the parts
    ticked (the exercises, the text, the grammar) without any answers for the teacher or student
    to check and copy. */
const BookImport: FC<BookImportProps> = ({ embedded = false }) => {
  const { t } = useTranslation(paper);
  const commonText = useTranslation(common);
  const { isCopied, copy } = useCopyFeedback();
  const [step, setStep] = useState<Step>('idle');
  const [isReading, startReading] = useTransition();
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [parts, setParts] = useState<BookPart[]>(['exercises']);
  const [pdf, setPdf] = useState<{ file: File; pageCount: number } | null>(null);
  const [firstPage, setFirstPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);

  const failed = (failure: unknown, fallback: string) => {
    setStep('idle');
    setError(failure instanceof ApiError ? failure.message : fallback);
  };

  const readPages = async (pages: Parameters<typeof api.bookExercises>[0]) => {
    try {
      const { text: copied } = asObjectText(await api.bookExercises(pages, parts));

      if (!copied) {
        throw new Error('empty');
      }

      setText(copied);
      setPdf(null);
      setStep('review');
    } catch (failure) {
      failed(failure, translator(paper).t('bookFailed'));
    }
  };

  const readPhotos = (files: File[]) => {
    if (files.length > MAX_PHOTOS) {
      setError(t('tooManyPhotos', { count: MAX_PHOTOS }));

      return;
    }

    setError('');
    startReading(async () => {
      try {
        await readPages({
          images: await Promise.all(files.map((file) => shrinkImage(file, MAX_SIDE))),
        });
      } catch (failure) {
        failed(failure, translator(paper).t('photosFailed'));
      }
    });
  };

  const openPdf = async (file: File) => {
    setError('');

    try {
      const pageCount = await pdfPageCount(file);
      setPdf({ file, pageCount });
      setFirstPage(1);
      setLastPage(Math.min(pageCount, 2));
    } catch {
      setError(t('pdfFailed'));
    }
  };

  const readPdf = () => {
    if (!pdf) {
      return;
    }

    setError('');
    startReading(async () => {
      const pages = await extractPages(pdf.file, firstPage, lastPage).catch(() => null);

      if (!pages) {
        setError(t('pdfFailed'));
      } else if ('error' in pages) {
        setError(pages.error);
      } else {
        await readPages({ data: pages.data });
      }
    });
  };

  return (
    <section className={styles['book-import'] + (embedded ? ` ${styles.embedded}` : '')}>
      {!embedded && <h2>{t('importBook')}</h2>}
      <p className="hint">{t('importBookHint', { count: MAX_PHOTOS })}</p>
      {!isReading && step === 'idle' && (
        <fieldset className={styles['book-parts']}>
          <legend>{t('takeFromPage')}</legend>
          {BOOK_PARTS.map((part) => (
            <Checkbox
              key={part}
              className="check"
              checked={parts.includes(part)}
              onChange={(checked) =>
                setParts(
                  checked
                    ? BOOK_PARTS.filter((kept) => kept === part || parts.includes(kept))
                    : parts.filter((kept) => kept !== part)
                )
              }
            >
              {t(`part.${part}`)}
            </Checkbox>
          ))}
          {!parts.length && <span className="hint">{t('pickPart')}</span>}
        </fieldset>
      )}
      {!isReading && step === 'idle' && parts.length > 0 && (
        <div className="row-actions">
          <FileButton accept="image/*" multiple onFiles={readPhotos}>
            {t('choosePhotos')}
          </FileButton>
          <FileButton
            accept="application/pdf"
            onFiles={(files) => {
              const file = files[0];

              if (file) {
                void openPdf(file);
              }
            }}
          >
            {pdf ? t('anotherPdf') : t('choosePdf')}
          </FileButton>
        </div>
      )}
      {pdf && !isReading && step === 'idle' && (
        <form className="pdf-pages" action={readPdf}>
          <span className="pdf-name">
            {pdf.file.name} · {t('pageCount', { count: pdf.pageCount })}
          </span>
          <label>
            {t('fromPage')}{' '}
            <Input
              type="number"
              min={1}
              max={pdf.pageCount}
              value={firstPage}
              onChange={(event) => setFirstPage(Number(event.target.value))}
            />
          </label>
          <label>
            {t('toPage')}{' '}
            <Input
              type="number"
              min={1}
              max={pdf.pageCount}
              value={lastPage}
              onChange={(event) => setLastPage(Number(event.target.value))}
            />
          </label>
          <Button variant="primary" type="submit">
            {t('readPages')}
          </Button>
        </form>
      )}
      {isReading && <WaitingFact>{t('readingBook')}</WaitingFact>}
      {!isReading && step === 'review' && (
        <>
          <p className="hint">{t('checkBook')}</p>
          <Textarea
            className={`notes ${styles['book-text']}`}
            value={text}
            aria-label={t('importBook')}
            onChange={(event) => setText(event.target.value)}
          />
          <div className="row-actions">
            <Button variant="primary" disabled={!text.trim()} onClick={() => void copy(text)}>
              {commonText.t(isCopied ? 'copied' : 'copy')}
            </Button>
            <Button variant="ghost" onClick={() => setStep('idle')}>
              {commonText.t('close')}
            </Button>
          </div>
        </>
      )}
      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
};

export default BookImport;
