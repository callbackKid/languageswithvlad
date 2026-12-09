import type { FC } from 'react';

import { paper, useTranslation } from '@/shared/i18n';
import { Button, Input } from '@/shared/ui/controls';

type PdfPageRangeFormProps = {
  fileName: string;
  pageCount: number;
  firstPage: number;
  lastPage: number;
  onFirstPageChange: (page: number) => void;
  onLastPageChange: (page: number) => void;
  onSubmit: () => void;
};

const PdfPageRangeForm: FC<PdfPageRangeFormProps> = ({
  fileName,
  pageCount,
  firstPage,
  lastPage,
  onFirstPageChange,
  onLastPageChange,
  onSubmit,
}) => {
  const { t } = useTranslation(paper);

  return (
    <form
      className="pdf-pages"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <span className="pdf-name">
        {fileName} · {t('pageCount', { count: pageCount })}
      </span>
      <label>
        {t('fromPage')}{' '}
        <Input
          type="number"
          min={1}
          max={pageCount}
          value={firstPage}
          onChange={(event) => onFirstPageChange(Number(event.target.value))}
        />
      </label>
      <label>
        {t('toPage')}
        <Input
          type="number"
          min={1}
          max={pageCount}
          value={lastPage}
          onChange={(event) => onLastPageChange(Number(event.target.value))}
        />
      </label>
      <Button variant="primary" type="submit">
        {t('readPages')}
      </Button>
    </form>
  );
};

export default PdfPageRangeForm;
