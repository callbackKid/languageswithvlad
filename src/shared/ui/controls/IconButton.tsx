import { type FC, type ReactNode } from 'react';

import Button, { type ButtonProps } from './Button';

type IconButtonProps = Pick<
  ButtonProps,
  | 'className'
  | 'disabled'
  | 'onClick'
  | 'ref'
  | 'aria-controls'
  | 'aria-expanded'
  | 'aria-haspopup'
  | 'aria-pressed'
> & {
  label: string;
  tooltip?: string;
  variant?: 'round' | 'ghost' | undefined;
  children: ReactNode;
};

// Keeps icon-only actions named. A caller can supply its own style for compact controls.
const IconButton: FC<IconButtonProps> = ({
  ref,
  className,
  variant,
  label,
  tooltip = label,
  children,
  disabled,
  onClick,
  'aria-controls': ariaControls,
  'aria-expanded': ariaExpanded,
  'aria-haspopup': ariaHasPopup,
  'aria-pressed': ariaPressed,
}) => {
  const buttonClass =
    variant === 'ghost'
      ? ['icon-button', 'ghost', className].filter(Boolean).join(' ')
      : (className ?? 'icon-button');

  return (
    <Button
      ref={ref}
      variant="unstyled"
      className={buttonClass}
      disabled={disabled}
      onClick={onClick}
      aria-controls={ariaControls}
      aria-expanded={ariaExpanded}
      aria-haspopup={ariaHasPopup}
      aria-label={label}
      aria-pressed={ariaPressed}
      data-tooltip={tooltip}
    >
      {children}
    </Button>
  );
};

export default IconButton;
