import type { FC } from 'react';

import { type Word, setHard, useProgressValue, wordKey } from '@/entities/word';
import { common, useTranslation } from '@/shared/i18n';
import { IconButton } from '@/shared/ui/controls';

type StarProps = {
  word: Word;
};

const Star: FC<StarProps> = ({ word }) => {
  const { t } = useTranslation(common);
  const identity = wordKey(word.fr);
  const isStarred = useProgressValue(({ words }) => words[identity]?.hard === true);
  return (
    <IconButton
      className={'star' + (isStarred ? ' on' : '')}
      aria-pressed={isStarred}
      onClick={() => setHard(word, !isStarred)}
      tooltip={isStarred ? t('removeFromMyWords') : t('addToMyWords')}
      label={t(isStarred ? 'starLabelRemove' : 'starLabelAdd', { word: word.fr })}
    >
      {isStarred ? '★' : '☆'}
    </IconButton>
  );
};

export default Star;
