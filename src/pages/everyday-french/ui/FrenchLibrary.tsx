import { type FC, useState } from 'react';

import { useTranslation } from '@/shared/i18n';
import { followLink, hrefFor } from '@/shared/lib/router';
import { Button, Input } from '@/shared/ui/controls';

import { frenchLibraryText } from '../i18n/frenchLibrary';
import { EVERYDAY_LESSON_CARDS } from '../model/lessons';
import styles from './EverydayFrench.module.css';

const categories = [
  { id: 'daily', topics: ['introduce-yourself', 'weather'] },
  { id: 'social', topics: ['politeness', 'small-talk', 'dating'] },
  { id: 'shopping', topics: ['drinks', 'groceries', 'clothes-shopping', 'flea-market'] },
  { id: 'travel', topics: ['taxi', 'transport', 'airport', 'border-customs'] },
  { id: 'living', topics: ['pharmacy', 'delivery'] },
  { id: 'culture', topics: ['museum-cinema'] },
] as const;

type Category = 'all' | (typeof categories)[number]['id'];

const searchable = (value: string) =>
  value.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('fr');

const FrenchLibrary: FC = () => {
  const { t } = useTranslation(frenchLibraryText);
  const [selected, setSelected] = useState<Category>('all');
  const [query, setQuery] = useState('');

  const groups = categories
    .filter((category) => selected === 'all' || selected === category.id)
    .map((category) => ({
      ...category,
      cards: category.topics.flatMap((id) =>
        EVERYDAY_LESSON_CARDS.filter(
          (card) =>
            card.id === id &&
            searchable(
              `${card.title} ${card.cardSummary} ${card.eyebrow} ${t(category.id)}`
            ).includes(searchable(query.trim()))
        )
      ),
    }))
    .filter((category) => category.cards.length > 0);

  return (
    <div className={styles['french-library']}>
      <Input
        type="search"
        aria-label={t('search')}
        placeholder={t('search')}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <div className={styles['category-filters']} role="group" aria-label={t('all')}>
        <Button
          aria-pressed={selected === 'all'}
          variant={selected === 'all' ? 'primary' : 'ghost'}
          onClick={() => setSelected('all')}
        >
          {t('all')}
        </Button>
        {categories.map(({ id }) => (
          <Button
            key={id}
            aria-pressed={selected === id}
            variant={selected === id ? 'primary' : 'ghost'}
            onClick={() => setSelected(id)}
          >
            {t(id)}
          </Button>
        ))}
      </div>
      {groups.length === 0 && <p role="status">{t('empty')}</p>}
      {groups.map(({ id, cards }) => (
        <section key={id} aria-labelledby={`lexique-${id}`}>
          <h2 id={`lexique-${id}`}>{t(id)}</h2>
          <div className={styles.lessons}>
            {cards.map((card) => (
              <a
                key={card.id}
                className={styles.lesson}
                lang="fr"
                href={hrefFor(card.path)}
                onClick={(event) => followLink(event, card.path)}
              >
                <span className={styles.eyebrow}>{card.eyebrow}</span>
                <strong>{card.title}</strong>
                <span className={styles['lesson-summary']}>{card.cardSummary}</span>
              </a>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default FrenchLibrary;
