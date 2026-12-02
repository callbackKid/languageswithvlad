import './Note.css';

import { type HTMLAttributes, type ReactNode } from 'react';

export type NoteTone = 'info' | 'warn' | 'err';

export interface NoteProps extends HTMLAttributes<HTMLDivElement> {
  tone?: NoteTone;
  children: ReactNode;
}

// Inline banner for hints, warnings and errors.
const Note = ({ tone = 'info', className, children, ...rest }: NoteProps) => (
  <div className={['note', tone, className].filter(Boolean).join(' ')} {...rest}>
    {children}
  </div>
);

export default Note;
