import './Segmented.css';

import { type ReactNode } from 'react';

export interface SegmentedProps {
  label: string;
  className?: string;
  children: ReactNode;
}

const Segmented = ({ label, className, children }: SegmentedProps) => (
  <div className={['seg', className].filter(Boolean).join(' ')} role="group" aria-label={label}>
    {children}
  </div>
);

export default Segmented;
