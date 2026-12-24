import type { FC, ReactNode } from 'react';

import Input from './Input';

export type FileButtonProps = {
  accept: string;
  multiple?: boolean | undefined;
  disabled?: boolean | undefined;
  variant?: 'primary' | 'ghost' | undefined;
  className?: string | undefined;
  onFiles: (files: File[]) => void;
  children: ReactNode;
};

const FileButton: FC<FileButtonProps> = ({
  accept,
  multiple,
  disabled,
  variant,
  className,
  onFiles,
  children,
}) => (
  <label
    className={['btn', variant, className].filter(Boolean).join(' ')}
    data-disabled={disabled ? 'true' : undefined}
  >
    {children}
    <Input
      type="file"
      accept={accept}
      multiple={multiple}
      hidden
      disabled={disabled}
      onChange={(event) => {
        const files = Array.from(event.target.files ?? []);
        // Cleared so picking the same file again still triggers onChange.
        event.target.value = '';

        if (files.length) {
          onFiles(files);
        }
      }}
    />
  </label>
);

export default FileButton;
