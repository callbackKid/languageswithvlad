import './Segmented.css';

import { type FC, type ReactNode } from 'react';

export type SegmentedProps = {
  label: string;
  className?: string | undefined;
  children: ReactNode;
};

const Segmented: FC<SegmentedProps> = ({ label, className, children }) => (
  <div className={['seg', className].filter(Boolean).join(' ')} role="group" aria-label={label}>
    {children}
  </div>
);

export default Segmented;
