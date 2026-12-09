import type { FC } from 'react';

import { exercises, useTranslation } from '@/shared/i18n';
import { Button, Input, Select } from '@/shared/ui/controls';

import { type WordGroup } from '../model/wordGroups';
import styles from './WordsTab.module.css';

type WordFilterBarProps = {
  filter: string;
  groups: WordGroup[];
  hasGroups: boolean;
  selectedGroup: string | null;
  onPickAll: () => void;
  onClearAll: () => void;
  onFilterChange: (next: string) => void;
  onGroupChange: (next: string | null) => void;
};

const WordFilterBar: FC<WordFilterBarProps> = ({
  filter,
  groups,
  hasGroups,
  selectedGroup,
  onPickAll,
  onClearAll,
  onFilterChange,
  onGroupChange,
}) => {
  const { t } = useTranslation(exercises);

  return (
    <div className={styles['sel-bar']}>
      <Button variant="ghost" onClick={onPickAll}>
        {t('pickAll')}
      </Button>
      <Button variant="ghost" onClick={onClearAll}>
        {t('clear')}
      </Button>
      <Input
        type="search"
        placeholder={t('filterWords')}
        aria-label={t('filterWords')}
        value={filter}
        onChange={(event) => onFilterChange(event.target.value)}
      />
      {hasGroups && (
        <Select
          aria-label={t('groupFilter')}
          value={
            selectedGroup === null
              ? ''
              : String(groups.findIndex((listed) => listed.name === selectedGroup))
          }
          onChange={(event) => {
            const index = event.target.value;
            onGroupChange(index === '' ? null : (groups[Number(index)]?.name ?? null));
          }}
        >
          <option value="">{t('allGroups')}</option>
          {groups.map((listed, index) => (
            <option key={listed.name} value={index}>
              {t('groupOption', {
                name: listed.name || t('otherGroup'),
                count: listed.words.length,
              })}
            </option>
          ))}
        </Select>
      )}
    </div>
  );
};

export default WordFilterBar;
