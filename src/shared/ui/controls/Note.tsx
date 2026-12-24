import './Note.css';

import type { FC, ReactNode } from 'react';

export type NoteTone = 'info' | 'warn' | 'err';

export type NoteProps = {
  tone?: NoteTone;
  role?: 'alert' | 'status' | undefined;
  className?: string | undefined;
  children: ReactNode;
};

const Note: FC<NoteProps> = ({ tone = 'info', role, className, children }) => (
  <div className={['note', tone, className].filter(Boolean).join(' ')} role={role}>
    {children}
  </div>
);

export default Note;
