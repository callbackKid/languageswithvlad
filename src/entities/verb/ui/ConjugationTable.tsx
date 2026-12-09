import './ConjugationTable.css';

import type { FC } from 'react';

import { type Language } from '@/shared/config';
import { keepBracketsTogether } from '@/shared/lib/util';
import Speak from '@/shared/ui/Speak';

import { type Form } from '../model/types';

type ConjugationTableProps = {
  rows: Form[];
  language: Language;
};

const ConjugationTable: FC<ConjugationTableProps> = ({ rows, language }) => {
  return (
    <table className="conj" lang={language}>
      <tbody>
        {rows.map((row, index) => (
          <tr key={index}>
            <td className="p">{row.p}</td>
            <td className="f">
              <div className="conj-form">
                <span>{keepBracketsTogether(row.f)}</span>
                <Speak text={`${row.p} ${row.f}`} language={language} />
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ConjugationTable;
