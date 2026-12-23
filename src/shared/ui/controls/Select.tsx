import './Select.css';

import type { ComponentProps, FC } from 'react';

export type SelectProps = Pick<
  ComponentProps<'select'>,
  | 'ref'
  | 'children'
  | 'className'
  | 'id'
  | 'name'
  | 'value'
  | 'defaultValue'
  | 'disabled'
  | 'required'
  | 'autoFocus'
  | 'form'
  | 'multiple'
  | 'size'
  | 'role'
  | 'tabIndex'
  | 'lang'
  | 'onChange'
  | 'onFocus'
  | 'onBlur'
  | 'aria-label'
  | 'aria-labelledby'
  | 'aria-describedby'
  | 'aria-invalid'
  | 'aria-live'
  | 'aria-errormessage'
> & {
  'data-tooltip'?: string | undefined;
};

// Forward the ref to the native select so callers can focus or inspect the field.
const Select: FC<SelectProps> = ({
  ref,
  children,
  className,
  id,
  name,
  value,
  defaultValue,
  disabled,
  required,
  autoFocus,
  form,
  multiple,
  size,
  role,
  tabIndex,
  lang,
  onChange,
  onFocus,
  onBlur,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledby,
  'aria-describedby': ariaDescribedby,
  'aria-invalid': ariaInvalid,
  'data-tooltip': tooltip,
  'aria-live': ariaLive,
  'aria-errormessage': ariaErrorMessage,
}) => {
  return (
    <select
      ref={ref}
      className={className ? `ui-select ${className}` : 'ui-select'}
      id={id}
      name={name}
      value={value}
      defaultValue={defaultValue}
      disabled={disabled}
      required={required}
      autoFocus={autoFocus}
      form={form}
      multiple={multiple}
      size={size}
      role={role}
      tabIndex={tabIndex}
      lang={lang}
      onChange={onChange}
      onFocus={onFocus}
      onBlur={onBlur}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledby}
      aria-describedby={ariaDescribedby}
      aria-invalid={ariaInvalid}
      aria-live={ariaLive}
      aria-errormessage={ariaErrorMessage}
      data-tooltip={tooltip}
    >
      {children}
    </select>
  );
};

export default Select;
