import { type FC, useState } from 'react';

import { useTranslation } from '@/shared/i18n';
import { Button, Input } from '@/shared/ui/controls';
import {
  type RoadmapNextLesson,
  type RoadmapStageSummary,
  type RoadmapStopItem,
  SerpentineRoadmap,
} from '@/widgets/course-roadmap';

import { everydayFrenchText } from '../i18n/everydayFrench';
import { frenchLibraryText } from '../i18n/frenchLibrary';
import { EVERYDAY_LESSON_CARDS } from '../model/lessons';
import styles from './EverydayFrench.module.css';

// The order is for browsing, not a prerequisite chain: every topic remains accessible.
const categories = [
  {
    id: 'social',
    topics: ['introduce-yourself', 'politeness', 'small-talk'],
    cefr: 'A0–B1',
    goal: 'Se présenter, saluer et discuter avec naturel.',
  },
  {
    id: 'travel',
    topics: ['weather', 'taxi', 'transport', 'airport', 'border-customs'],
    cefr: 'A1',
    goal: 'Parler du temps, se déplacer et demander des renseignements.',
  },
  {
    id: 'living',
    topics: ['pharmacy', 'delivery', 'groceries', 'clothes-shopping', 'flea-market'],
    cefr: 'A1–B1',
    goal: 'Faire des achats et résoudre des situations de la vie courante.',
  },
  {
    id: 'food',
    topics: ['drinks', 'restaurant', 'primeur', 'cuisine'],
    cefr: 'A1–A2',
    goal: 'Commander à boire et à manger, choisir des fruits et légumes et préparer un repas.',
  },
  {
    id: 'culture',
    topics: ['museum-cinema', 'dating', 'compliments'],
    cefr: 'A1–B1',
    goal: 'Organiser une sortie, découvrir des activités culturelles, faire des rencontres et échanger des compliments.',
  },
] as const;

type Category = 'all' | (typeof categories)[number]['id'];
const totalTopics = categories.reduce((total, category) => total + category.topics.length, 0);
const searchable = (value: string) =>
  value.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('fr');

const FrenchLibrary: FC = () => {
  const { t } = useTranslation(frenchLibraryText);
  const everydayText = useTranslation(everydayFrenchText);
  const [selected, setSelected] = useState<Category>('all');
  const [query, setQuery] = useState('');

  const groups = categories
    .map((category, index) => ({
      ...category,
      number: index + 1,
      cards: category.topics
        .flatMap((id, topicIndex) => {
          const step =
            categories.slice(0, index).reduce((total, item) => total + item.topics.length, 0) +
            topicIndex +
            1;
          const card = EVERYDAY_LESSON_CARDS.find((item) => item.id === id);

          return card ? [{ card, step }] : [];
        })
        .filter(
          ({ card }) =>
            (selected === 'all' || selected === category.id) &&
            searchable(
              `${card.title} ${card.cardSummary} ${card.eyebrow} ${t(category.id)}`
            ).includes(searchable(query.trim()))
        ),
    }))
    .filter((category) => category.cards.length > 0);
  const firstGroup = groups[0];
  const firstCard = firstGroup?.cards[0]?.card;
  const featured: RoadmapNextLesson | null =
    firstGroup && firstCard
      ? {
          path: firstCard.path,
          title: firstCard.title,
          titleLang: 'fr',
          badge: everydayText.t('badgeVocabulary'),
          badgeTone: 'vocab',
          stageCefrLabel: `${t(firstGroup.id)} · ${firstGroup.cefr}`,
          summary: <span lang="fr">{firstCard.cardSummary}</span>,
          ctaLabel: everydayText.t('startLesson'),
        }
      : null;

  const stops: RoadmapStopItem[] = groups.flatMap((group) =>
    group.cards.map(({ card, step: position }, index) => ({
      id: card.id,
      step: position,
      path: card.path,
      title: card.title,
      titleLang: 'fr',
      badge: everydayText.t('badgeVocabulary'),
      badgeTone: 'vocab',
      countText: `${card.eyebrow.split(' · ').at(-1) ?? card.eyebrow} · ${everydayText.t('wordCount', { count: card.wordCount })}`,
      stageNumber: group.number - 1,
      stageLabel: t('categoryNumber', { number: group.number }),
      isStageStart: index === 0,
      mastered: false,
      isNext: card.id === firstCard?.id,
    }))
  );
  const stages: RoadmapStageSummary[] = groups.map((group) => ({
    id: group.id,
    stageLabel: t('categoryNumber', { number: group.number }),
    cefr: group.cefr,
    title: t(group.id),
    progressText: t('topicCount', { count: group.cards.length }),
    goal: group.goal,
    goalLang: 'fr',
    focusText: group.cards.map(({ card }) => card.title).join(' · '),
    focusLang: 'fr',
  }));

  return (
    <div className={styles['french-library']}>
      <div className={styles['library-controls']}>
        <Input
          type="search"
          className={styles['library-search']}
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
      </div>
      {featured ? (
        <div>
          <SerpentineRoadmap
            browse
            heroHeadingId="french-roadmap-heading"
            stagesHeadingId="french-categories-heading"
            eyebrow={t('roadmapEyebrow')}
            nextStepLabel={t('featured')}
            completeTitle={t('empty')}
            completeHint={t('empty')}
            nextLesson={featured}
            masteredLabel={t('topicsShown')}
            masteredCount={stops.length}
            totalCount={totalTopics}
            nextBadgeLabel={t('featured')}
            finishLabel={t('all')}
            finishRangeLabel="A0–B1"
            stops={stops}
            stagesHeading={t('categoriesHeading')}
            focusLabel={t('browseFocus')}
            stages={stages}
          />
        </div>
      ) : (
        <p role="status">{t('empty')}</p>
      )}
    </div>
  );
};

export default FrenchLibrary;
