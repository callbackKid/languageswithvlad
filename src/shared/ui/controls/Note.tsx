import './Note.css';

import { type FC, type HTMLAttributes, type ReactNode } from 'react';

export type NoteTone = 'info' | 'warn' | 'err';

export type NoteProps = {
  tone?: NoteTone;
  children: ReactNode;
} & HTMLAttributes<HTMLDivElement>;

const Note: FC<NoteProps> = ({ tone = 'info', className, children, ...rest }) => (
  <div className={['note', tone, className].filter(Boolean).join(' ')} {...rest}>
    {children}
  </div>
);

export default Note;
