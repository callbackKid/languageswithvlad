import type { FC } from 'react';

// the round buttons' icons, drawn on a 16×16 grid around its centre (8, 8): text characters
// (« ☰ ↻) sat off-centre in the circle, by an amount that depends on the font
const ICON_PATHS = {
  fold: 'M7.5 4 3.5 8l4 4M12.5 4l-4 4 4 4',
  menu: 'M3 4.5h10M3 8h10M3 11.5h10',
  sync: 'M14 8a6 6 0 1 1-6-6c1.68 0 3.29.67 4.49 1.83L14 5.33M14 2v3.33h-3.33',
};

type ButtonIconProps = {
  name: keyof typeof ICON_PATHS;
};

const ButtonIcon: FC<ButtonIconProps> = ({ name }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 16 16"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={ICON_PATHS[name]} />
  </svg>
);

export default ButtonIcon;
