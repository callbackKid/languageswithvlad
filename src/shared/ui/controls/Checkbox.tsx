import type { FC, ReactNode } from 'react';

import Input from './Input';

export type CheckboxProps = {
  checked: boolean;
  disabled?: boolean | undefined;
  className?: string | undefined;
  'data-tooltip'?: string | undefined;
  onChange: (checked: boolean) => void;
  children: ReactNode;
};

const Checkbox: FC<CheckboxProps> = ({
  checked,
  disabled,
  className,
  'data-tooltip': tooltip,
  onChange,
  children,
}) => (
  <label className={className} data-tooltip={tooltip}>
    <Input
      type="checkbox"
      checked={checked}
      disabled={disabled}
      onChange={(event) => onChange(event.target.checked)}
    />
    {children}
  </label>
);

export default Checkbox;
