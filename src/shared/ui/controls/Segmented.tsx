import './Segmented.css';

import type { FC, ReactNode } from 'react';

export type SegmentedProps = {
  className?: string | undefined;
  children: ReactNode;
} & ({ label: string; labelledBy?: undefined } | { labelledBy: string; label?: undefined });

const Segmented: FC<SegmentedProps> = ({ label, labelledBy, className, children }) => (
  <div
    className={['seg', className].filter(Boolean).join(' ')}
    role="group"
    aria-label={label}
    aria-labelledby={labelledBy}
  >
    {children}
  </div>
);

export default Segmented;
