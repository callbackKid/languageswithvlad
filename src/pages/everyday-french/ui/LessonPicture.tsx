import type { FC } from 'react';

import type { UiLanguage } from '@/shared/i18n';

import styles from './EverydayFrench.module.css';

type LessonPictureProps = {
  picture: string;
  label: string;
  language: UiLanguage;
  // Set when adjacent text already names the image or when an exercise answer must stay hidden.
  decorative?: boolean;
};

const LessonPicture: FC<LessonPictureProps> = ({ picture, label, language, decorative = false }) =>
  /^[a-z-]+$/.test(picture) ? (
    <img
      className={styles.picture}
      src={'/english/' + picture + '.svg'}
      alt={decorative ? '' : label}
      lang={decorative ? undefined : language}
      width={160}
      height={108}
    />
  ) : (
    <span
      className={styles.picture}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative || undefined}
      lang={decorative ? undefined : language}
      aria-label={decorative ? undefined : label}
    >
      {picture}
    </span>
  );

export default LessonPicture;
