import './HelpLink.css';

import type { FC } from 'react';

import { type GuideId, guidePath } from '@/shared/config';
import { common, useTranslation } from '@/shared/i18n';
import { followLink, hrefFor } from '@/shared/lib/router';

type HelpLinkProps = {
  guide: GuideId;
};

const HelpLink: FC<HelpLinkProps> = ({ guide }) => {
  const { t } = useTranslation(common);
  const path = guidePath(guide);
  return (
    <a
      className="help-link"
      href={hrefFor(path)}
      onClick={(event) => followLink(event, path)}
      aria-label={t('howItWorks')}
      data-tooltip={t('howItWorks')}
    >
      ?
    </a>
  );
};

export default HelpLink;
