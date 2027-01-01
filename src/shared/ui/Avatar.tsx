import './Avatar.css';

import { User } from 'lucide-react';
import type { FC } from 'react';

import { useSettings } from '@/shared/config';

type AvatarProps = {
  size?: number;
};

const Avatar: FC<AvatarProps> = ({ size = 32 }) => {
  const { avatar, name } = useSettings();

  const initial = name.trim().charAt(0).toUpperCase();

  return avatar ? (
    <img className="avatar" src={avatar} alt="" width={size} height={size} />
  ) : (
    <span className="avatar letter" style={{ width: size, height: size }} aria-hidden="true">
      {initial || <User size={Math.round(size * 0.55)} aria-hidden="true" />}
    </span>
  );
};

export default Avatar;
