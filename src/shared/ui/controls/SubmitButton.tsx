import type { FC, ReactNode } from 'react';
import { useFormStatus } from 'react-dom';

import Button, { type ButtonProps } from './Button';

type SubmitButtonProps = {
  children: ReactNode;
  pendingChildren?: ReactNode;
  variant?: ButtonProps['variant'];
  className?: string | undefined;
  disabled?: boolean | undefined;
};

/** Submit button for <form action={…}> forms: disables itself and optionally swaps its label
    while the enclosing form action is pending. */
const SubmitButton: FC<SubmitButtonProps> = ({
  children,
  pendingChildren,
  variant,
  className,
  disabled,
}) => {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" variant={variant} className={className} disabled={pending || disabled}>
      {pending && pendingChildren !== undefined ? pendingChildren : children}
    </Button>
  );
};

export default SubmitButton;
