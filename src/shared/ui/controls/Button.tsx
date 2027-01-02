import type { ComponentProps, FC } from 'react';

export type ButtonProps = Pick<
  ComponentProps<'button'>,
  | 'ref'
  | 'children'
  | 'className'
  | 'id'
  | 'lang'
  | 'role'
  | 'tabIndex'
  | 'autoFocus'
  | 'disabled'
  | 'onClick'
  | 'onFocus'
  | 'onKeyDown'
  | 'aria-controls'
  | 'aria-expanded'
  | 'aria-haspopup'
  | 'aria-label'
  | 'aria-pressed'
  | 'aria-selected'
> & {
  type?: 'button' | 'submit';
  variant?: 'primary' | 'ghost' | 'unstyled' | undefined;
  'data-tooltip'?: string | undefined;
};

// Forward the ref to the native button so callers can move keyboard focus to it.
const Button: FC<ButtonProps> = ({
  ref,
  type = 'button',
  variant,
  children,
  className,
  id,
  lang,
  role,
  tabIndex,
  autoFocus,
  disabled,
  onClick,
  onFocus,
  onKeyDown,
  'aria-controls': ariaControls,
  'aria-expanded': ariaExpanded,
  'aria-haspopup': ariaHasPopup,
  'aria-label': ariaLabel,
  'aria-pressed': ariaPressed,
  'aria-selected': ariaSelected,
  'data-tooltip': tooltip,
}) => {
  const button = (
    <button
      ref={ref}
      type={type === 'submit' ? 'submit' : 'button'}
      className={
        variant === 'unstyled' ? className : ['btn', variant, className].filter(Boolean).join(' ')
      }
      id={id}
      lang={lang}
      role={role}
      tabIndex={tabIndex}
      autoFocus={autoFocus}
      disabled={disabled}
      onClick={onClick}
      onFocus={onFocus}
      onKeyDown={onKeyDown}
      aria-controls={ariaControls}
      aria-expanded={ariaExpanded}
      aria-haspopup={ariaHasPopup}
      aria-label={ariaLabel}
      aria-pressed={ariaPressed}
      aria-selected={ariaSelected}
      data-tooltip={disabled ? undefined : tooltip}
    >
      {children}
    </button>
  );

  // Disabled buttons suppress pointer events in browsers, so attach the tooltip to a hoverable wrapper.
  if (disabled && tooltip) {
    return (
      <span className="btn-tooltip-wrap" data-tooltip={tooltip}>
        {button}
      </span>
    );
  }

  return button;
};

export default Button;
