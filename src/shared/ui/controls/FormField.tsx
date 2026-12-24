import './FormField.css';

import type { FC, ReactNode } from 'react';

export type FormFieldProps = {
  label: ReactNode;
  as?: 'label' | 'div';
  hint?: ReactNode;
  className?: string | undefined;
  children: ReactNode;
};

const FormField: FC<FormFieldProps> = ({ label, as = 'label', hint, className, children }) => {
  const Tag = as;

  return (
    <Tag className={['form-field', className].filter(Boolean).join(' ')}>
      <span>{label}</span>
      {children}
      {hint !== undefined && hint !== null && hint !== '' && <small className="hint">{hint}</small>}
    </Tag>
  );
};

export default FormField;
