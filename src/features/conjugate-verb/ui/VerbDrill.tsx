import { type FC, useEffect, useRef, useState } from 'react';

import { type Form } from '@/entities/verb';
import { recordForm } from '@/entities/word';
import { type Tense, type VerbLanguage } from '@/shared/config';
import { common, exercises, useTranslation } from '@/shared/i18n';
import { type Grade, grade } from '@/shared/lib/grade';
import { keepBracketsTogether } from '@/shared/lib/util';
import { Button, Input } from '@/shared/ui/controls';

import styles from './VerbsTab.module.css';

type VerbDrillProps = {
  inf: string;
  tense: Tense;
  language: VerbLanguage;
  isNegative: boolean;
  rows: Form[];
  onStop: () => void;
};

const VerbDrill: FC<VerbDrillProps> = ({ inf, tense, language, isNegative, rows, onStop }) => {
  const { t, language: uiLanguage } = useTranslation(exercises);
  const commonText = useTranslation(common);
  const [values, setValues] = useState<string[]>(() => rows.map(() => ''));
  const [checked, setChecked] = useState(false);
  const [round, setRound] = useState(0);
  const first = useRef<HTMLInputElement>(null);
  useEffect(() => {
    first.current?.focus();
  }, [round]);

  const results: Grade[] = checked
    ? rows.map((row, index) => grade(values[index] ?? '', row.f, row.p))
    : [];
  const score = results.filter((result) => result === 'ok').length;

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();

        if (checked) {
          return;
        }

        setChecked(true);
        // blank rows and accent slips don't count either way
        rows.forEach((row, index) => {
          const result = grade(values[index] ?? '', row.f, row.p);

          if (result === 'ok' || result === 'bad') {
            recordForm(inf, tense, row.p, row.f, result === 'ok', isNegative);
          }
        });
      }}
    >
      <table className="conj" lang={language}>
        <tbody>
          {rows.map((row, index) => {
            const result = results[index];
            const inputClass = result === 'empty' ? 'bad' : result || '';

            return (
              <tr key={index}>
                <td className="p">{row.p}</td>
                <td>
                  <Input
                    ref={index === 0 ? first : undefined}
                    className={inputClass}
                    value={values[index]}
                    aria-label={row.p}
                    autoComplete="off"
                    autoCapitalize="off"
                    autoCorrect="off"
                    spellCheck={false}
                    readOnly={checked}
                    onChange={(event) =>
                      setValues((previous) =>
                        previous.map((value, position) =>
                          position === index ? event.target.value : value
                        )
                      )
                    }
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' && index < rows.length - 1) {
                        event.preventDefault();
                        event.currentTarget
                          .closest('tbody')
                          ?.querySelectorAll('input')
                          [index + 1]?.focus();
                      }
                    }}
                  />
                  {(result === 'bad' || result === 'empty') && (
                    <div className={`${styles.fix} bad`}>{keepBracketsTogether(row.f)}</div>
                  )}
                  {result === 'accent' && (
                    <div className={`${styles.fix} accent`} lang={uiLanguage}>
                      {t('mindAccents', { form: row.f })}
                    </div>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div className="row-actions">
        {checked ? (
          <>
            <span className="score">
              {commonText.t('scoreLine', { score, total: rows.length })}
            </span>
            <Button
              variant="primary"
              onClick={() => {
                setValues(rows.map(() => ''));
                setChecked(false);
                setRound((previous) => previous + 1);
              }}
            >
              {commonText.t('tryAgain')}
            </Button>
          </>
        ) : (
          <Button type="submit" variant="primary">
            {t('checkAnswers')}
          </Button>
        )}
        <Button variant="ghost" onClick={onStop}>
          {t('showTable')}
        </Button>
      </div>
    </form>
  );
};

export default VerbDrill;
