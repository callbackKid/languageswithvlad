import { Star as StarIcon } from 'lucide-react';
import type { FC } from 'react';

import { type Word, setHard, useProgressValue, wordStatOf } from '@/entities/word';
import { common, useTranslation } from '@/shared/i18n';
import { IconButton } from '@/shared/ui/controls';

type StarProps = {
  word: Word;
};

const Star: FC<StarProps> = ({ word }) => {
  const { t } = useTranslation(common);
  const isStarred = useProgressValue((progress) => wordStatOf(progress, word)?.hard === true);

  return (
    <IconButton
      className={'star' + (isStarred ? ' on' : '')}
      aria-pressed={isStarred}
      onClick={() => setHard(word, !isStarred)}
      tooltip={isStarred ? t('removeFromMyWords') : t('addToMyWords')}
      label={t(isStarred ? 'starLabelRemove' : 'starLabelAdd', { word: word.fr })}
    >
      <StarIcon size={16} fill={isStarred ? 'currentColor' : 'none'} aria-hidden="true" />
    </IconButton>
  );
};

export default Star;
