import { X } from 'lucide-react';
import { type FC, useState } from 'react';

import { type Bank } from '@/entities/lesson';
import { api, ApiError } from '@/shared/api';
import {
  type Language,
  LEVELS,
  asLanguage,
  translationLanguage,
  useSettings,
} from '@/shared/config';
import { common, learning, talk, useTranslation } from '@/shared/i18n';
import { asObject } from '@/shared/lib/json';
import { asFields, load, loadChecked, save } from '@/shared/lib/storage';
import { isOneOf, shownTopic } from '@/shared/lib/util';
import { Button, IconButton, Input, Note, Segmented, Select } from '@/shared/ui/controls';
import PageHead from '@/shared/ui/PageHead';
import WaitingFact from '@/shared/ui/WaitingFact';

import { normalizeDiscussion } from '../model/normalize';
import { CUSTOM, GRAMMAR, MAX_TOPIC_LENGTH, TOPICS } from '../model/topics';
import { type Discussion } from '../model/types';
import styles from './Discuss.module.css';
import DiscussionView from './DiscussionView';

type Choice = {
  language: Language;
  level: string;
  topic: string;
  customTopic: string;
  grammar: string;
  customGrammar: string;
};

const DEFAULT_CHOICE: Choice = {
  language: 'fr',
  level: 'A2',
  topic: TOPICS.fr[0] ?? '',
  customTopic: '',
  grammar: '',
  customGrammar: '',
};

type TopicSelectProps = {
  label: string;
  options: string[];
  extra?: { label: string; options: string[] };
  value: string;
  custom: string;
  noneLabel?: string;
  allowCustom?: boolean;
  dimmed?: boolean;
  onChange: (value: string) => void;
  onCustom: (value: string) => void;
};

const TopicSelect: FC<TopicSelectProps> = ({
  label,
  options,
  extra,
  value,
  custom,
  noneLabel,
  allowCustom = true,
  dimmed = false,
  onChange,
  onCustom,
}) => {
  const { t } = useTranslation(talk);
  return (
    <label className={styles['discuss-field'] + (dimmed ? ` ${styles.dimmed}` : '')}>
      <span>{label}</span>
      <Select value={value} onChange={(event) => onChange(event.target.value)}>
        {noneLabel !== undefined && <option value="">{noneLabel}</option>}
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
        {extra && extra.options.length > 0 && (
          <optgroup label={extra.label}>
            {extra.options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </optgroup>
        )}
        {allowCustom && <option value={CUSTOM}>{t('other')}</option>}
      </Select>
      {value === CUSTOM && (
        <Input
          type="text"
          value={custom}
          maxLength={MAX_TOPIC_LENGTH}
          placeholder={t('typeYourOwn')}
          onChange={(event) => onCustom(event.target.value)}
        />
      )}
    </label>
  );
};

type DiscussProps = {
  bank: Bank;
  hasClaude: boolean;
  embedded?: boolean;
};

/** A discussion question for the start of a lesson: chosen level, vocabulary topic and grammar
    point. Embedded, it leaves out the page heading: lesson mode shows it in a card of its own. */
const Discuss: FC<DiscussProps> = ({ bank, hasClaude, embedded = false }) => {
  const { t, language: uiLanguage } = useTranslation(talk);
  const commonText = useTranslation(common);
  const names = useTranslation(learning);
  const settings = useSettings();
  const [choice, setChoice] = useState<Choice>(() => {
    const raw = asObject(load('discuss:choice'));
    const fields = asFields(raw, {
      level: 'string',
      topic: 'string',
      customTopic: 'string',
      grammar: 'string',
      customGrammar: 'string',
    });
    const stored: Choice | null = fields && {
      ...fields,
      language: asLanguage(raw.language),
    };
    const first = settings.studying[0] ?? 'fr';
    const saved = stored
      ? { ...DEFAULT_CHOICE, ...stored }
      : {
          ...DEFAULT_CHOICE,
          language: first,
          level: settings.levels[first],
          topic: TOPICS[first][0] ?? '',
        };
    // the topic list no longer has "Other…": an own topic lives in its own field
    return saved.topic === CUSTOM ? { ...saved, topic: TOPICS[saved.language][0] ?? '' } : saved;
  });
  // a language taken out in Settings falls back to the first one still studied
  const language: Language = settings.studying.includes(choice.language)
    ? choice.language
    : (settings.studying[0] ?? 'fr');
  const [discussion, setDiscussion] = useState<Discussion | null>(() =>
    // one saved without its translation language was made in Russian
    loadChecked('discuss:last', (raw) => normalizeDiscussion(raw, 'ru'))
  );
  const [state, setState] = useState<'idle' | 'loading' | 'error'>('idle');
  const [error, setError] = useState('');
  const [showTranslation, setShowTranslation] = useState(false);

  const update = (changes: Partial<Choice>) => {
    const next = { ...choice, ...changes };
    setChoice(next);
    save('discuss:choice', next);
  };
  const lessonTopics = [
    ...new Set(bank.lessons.map((lesson) => shownTopic(lesson.topic, uiLanguage)).filter(Boolean)),
  ];
  // a topic of their own ("the TV series Dexter") wins over the list
  const ownTopic = choice.customTopic.trim();
  const listTopic =
    TOPICS[language].includes(choice.topic) || lessonTopics.includes(choice.topic)
      ? choice.topic
      : (TOPICS[language][0] ?? '');
  const listGrammar =
    choice.grammar === CUSTOM || GRAMMAR[language].includes(choice.grammar) ? choice.grammar : '';
  const topic = ownTopic || listTopic;
  const grammar = listGrammar === CUSTOM ? choice.customGrammar : listGrammar;

  const generate = async () => {
    setState('loading');
    setError('');
    try {
      const next = normalizeDiscussion(
        await api.discussion({
          language,
          level: choice.level,
          topic,
          grammar,
          explainIn: uiLanguage,
        }),
        translationLanguage(language)
      );
      if (!next) {
        throw new ApiError(0, 'empty', t('noQuestion'));
      }
      setDiscussion(next);
      save('discuss:last', next);
      setShowTranslation(false);
      setState('idle');
    } catch (failure) {
      setState('error');
      setError(failure instanceof ApiError ? failure.message : t('questionFailed'));
    }
  };

  return (
    <>
      {!embedded && (
        <PageHead guide="discuss" title={t('discussTitle')}>
          {t('discussIntro')}
        </PageHead>
      )}
      {!hasClaude ? (
        <p className="empty">{commonText.t('needsClaude')}</p>
      ) : (
        <>
          <form
            className={styles['discuss-form'] + (embedded ? ` ${styles.embedded}` : '')}
            onSubmit={(event) => {
              event.preventDefault();
              void generate();
            }}
          >
            <label className={styles['discuss-field']}>
              <span>{t('language')}</span>
              <Select
                value={language}
                onChange={(event) => {
                  const next = event.target.value;
                  if (!isOneOf(settings.studying, next)) {
                    return;
                  }
                  // the lists differ per language, so start them over
                  update({
                    language: next,
                    level: settings.levels[next],
                    topic: TOPICS[next][0] ?? '',
                    grammar: '',
                  });
                }}
              >
                {settings.studying.map((code) => (
                  <option key={code} value={code}>
                    {names.t(`name.${code}`)}
                  </option>
                ))}
              </Select>
            </label>
            <div className={styles['discuss-field']}>
              <span>{t('level')}</span>
              <Segmented label={t('level')}>
                {LEVELS.map((level) => (
                  <Button
                    variant="unstyled"
                    key={level}
                    aria-pressed={choice.level === level}
                    onClick={() => update({ level })}
                  >
                    {level}
                  </Button>
                ))}
              </Segmented>
            </div>
            <TopicSelect
              label={t('vocabularyTopic')}
              options={TOPICS[language]}
              extra={{ label: t('fromLessons'), options: lessonTopics }}
              value={listTopic}
              custom={choice.customTopic}
              allowCustom={false}
              dimmed={!!ownTopic}
              onChange={(value) => update({ topic: value })}
              onCustom={(value) => update({ customTopic: value })}
            />
            <TopicSelect
              label={t('grammarTopic')}
              options={GRAMMAR[language]}
              noneLabel={t('any')}
              value={listGrammar}
              custom={choice.customGrammar}
              onChange={(value) => update({ grammar: value })}
              onCustom={(value) => update({ customGrammar: value })}
            />
            <div className={`${styles['discuss-field']} ${styles['discuss-own']}`}>
              <label htmlFor="discuss-own-topic">
                <span>{t('ownTopic')}</span>
              </label>
              <div className={styles['discuss-own-input']}>
                <Input
                  id="discuss-own-topic"
                  type="text"
                  value={choice.customTopic}
                  maxLength={MAX_TOPIC_LENGTH}
                  placeholder={t('ownTopicPlaceholder')}
                  onChange={(event) => update({ customTopic: event.target.value })}
                />
                {ownTopic && (
                  <IconButton
                    variant="ghost"
                    label={t('clearOwnTopic')}
                    onClick={() => update({ customTopic: '' })}
                  >
                    <X size={16} aria-hidden="true" />
                  </IconButton>
                )}
              </div>
              <small className="hint">{t('ownTopicHint')}</small>
            </div>
            <div className="row-actions">
              <Button variant="primary" type="submit" disabled={state === 'loading'}>
                {discussion ? t('askQuestion') : t('writeQuestion')}
              </Button>
            </div>
          </form>

          {state === 'loading' && (
            <WaitingFact language={language}>{t('writingQuestion')}</WaitingFact>
          )}
          {state === 'error' && (
            <Note tone="err" role="alert">
              <p>{error}</p>
            </Note>
          )}

          {discussion && state !== 'loading' && (
            <DiscussionView
              discussion={discussion}
              language={language}
              embedded={embedded}
              showTranslation={showTranslation}
              onShowTranslation={() => setShowTranslation(true)}
            />
          )}
        </>
      )}
    </>
  );
};

export default Discuss;
