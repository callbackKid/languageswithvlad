import './Avatar.css';

import type { FC } from 'react';

import { useSettings } from '@/shared/config';

type AvatarProps = {
  size?: number;
};

const Avatar: FC<AvatarProps> = ({ size = 32 }) => {
  const { avatar, name } = useSettings();

  return avatar ? (
    <img className="avatar" src={avatar} alt="" width={size} height={size} />
  ) : (
    <span className="avatar letter" style={{ width: size, height: size }} aria-hidden="true">
      {name.trim().charAt(0).toUpperCase() || '🙂'}
    </span>
  );
};

export default Avatar;
