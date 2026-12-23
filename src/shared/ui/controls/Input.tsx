import './Input.css';

import type { ComponentProps, FC } from 'react';

export type InputProps = Pick<
  ComponentProps<'input'>,
  | 'ref'
  | 'type'
  | 'className'
  | 'id'
  | 'name'
  | 'lang'
  | 'value'
  | 'defaultValue'
  | 'checked'
  | 'defaultChecked'
  | 'placeholder'
  | 'disabled'
  | 'readOnly'
  | 'required'
  | 'hidden'
  | 'autoFocus'
  | 'autoComplete'
  | 'autoCapitalize'
  | 'autoCorrect'
  | 'inputMode'
  | 'accept'
  | 'multiple'
  | 'min'
  | 'max'
  | 'step'
  | 'maxLength'
  | 'minLength'
  | 'onChange'
  | 'onKeyDown'
  | 'aria-label'
  | 'aria-describedby'
> & {
  spellCheck?: boolean;
};

// Forward the ref so callers can focus the native input or open its file picker.
const Input: FC<InputProps> = ({
  ref,
  type,
  className,
  id,
  name,
  lang,
  value,
  defaultValue,
  checked,
  defaultChecked,
  placeholder,
  disabled,
  readOnly,
  required,
  hidden,
  autoFocus,
  autoComplete,
  autoCapitalize,
  autoCorrect,
  spellCheck,
  inputMode,
  accept,
  multiple,
  min,
  max,
  step,
  maxLength,
  minLength,
  onChange,
  onKeyDown,
  'aria-label': ariaLabel,
  'aria-describedby': ariaDescribedBy,
}) => {
  return (
    <input
      ref={ref}
      type={type}
      className={className ? `ui-input ${className}` : 'ui-input'}
      id={id}
      name={name}
      lang={lang}
      value={value}
      defaultValue={defaultValue}
      checked={checked}
      defaultChecked={defaultChecked}
      placeholder={placeholder}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      hidden={hidden}
      autoFocus={autoFocus}
      autoComplete={autoComplete}
      autoCapitalize={autoCapitalize}
      autoCorrect={autoCorrect}
      spellCheck={spellCheck}
      inputMode={inputMode}
      accept={accept}
      multiple={multiple}
      min={min}
      max={max}
      step={step}
      maxLength={maxLength}
      minLength={minLength}
      onChange={onChange}
      onKeyDown={onKeyDown}
      aria-label={ariaLabel}
      aria-describedby={ariaDescribedBy}
    />
  );
};

export default Input;
