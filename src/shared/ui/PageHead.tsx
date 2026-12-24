import type { FC, ReactNode } from 'react';

import { type GuideId } from '@/shared/config';

import HelpLink from './HelpLink';
import styles from './PageHead.module.css';

type PageHeadProps = {
  title: string;
  guide?: GuideId | undefined;
  aside?: ReactNode;
  children?: ReactNode;
};

/** A page's title and intro; with a guide, a "?" beside the title opens its Tutorial card. aside
    sits on the right of them on a wide screen and under them on a phone (lesson mode's call). */
const PageHead: FC<PageHeadProps> = ({ title, guide, aside, children }) => {
  const hasAside = Boolean(aside);
  const heading = (
    <>
      <div className="title-row">
        <h1>{title}</h1>
        {guide && <HelpLink guide={guide} />}
      </div>
      {Boolean(children) && <p>{children}</p>}
    </>
  );

  return (
    <section className={styles['page-head'] + (hasAside ? ` ${styles['with-aside']}` : '')}>
      {hasAside ? (
        <>
          <div className={styles['page-head-text']}>{heading}</div>
          <div className={styles['page-head-aside']}>{aside}</div>
        </>
      ) : (
        heading
      )}
    </section>
  );
};

export default PageHead;
