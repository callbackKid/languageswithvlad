import { type FC, useEffect, useRef, useState } from 'react';

import { api, ApiError } from '@/shared/api';
import { useSettings } from '@/shared/config';
import {
  type UiLanguage,
  UI_LANGUAGES,
  common,
  isUiLanguage,
  paper,
  translator,
  useTranslation,
} from '@/shared/i18n';
import { shrinkImage } from '@/shared/lib/image';
import { loadChecked, save } from '@/shared/lib/storage';
import { useCopyFeedback } from '@/shared/lib/useCopyFeedback';
import { Button, Input, Note, Select } from '@/shared/ui/controls';
import Speak from '@/shared/ui/Speak';
import WaitingFact from '@/shared/ui/WaitingFact';

import { type PhotoTranslation, normalizePhotoTranslation } from '../model/normalize';
import pickerStyles from './PhotoPicker.module.css';
import styles from './PhotoTranslate.module.css';

const LAST_KEY = 'photo:translate:last';
// long side in pixels: sharp enough to read book print or signs without hitting upload limits
const MAX_SIDE = 2000;

type PhotoTranslateProps = {
  hasClaude: boolean;
};

const PhotoTranslate: FC<PhotoTranslateProps> = ({ hasClaude }) => {
  const { t } = useTranslation(paper);
  const commonText = useTranslation(common);
  const settings = useSettings();
  const [targetLanguage, setTargetLanguage] = useState<UiLanguage>(settings.translateTo);
  const [preview, setPreview] = useState<string | null>(null);
  const [lastFile, setLastFile] = useState<File | null>(null);
  const [result, setResult] = useState<PhotoTranslation | null>(() =>
    loadChecked(LAST_KEY, (raw) => normalizePhotoTranslation(raw, settings.translateTo))
  );
  const [state, setState] = useState<'idle' | 'loading' | 'error'>('idle');
  const [error, setError] = useState('');
  const { isCopied, copy } = useCopyFeedback();

  const previewUrl = useRef<string | null>(null);
  const reading = useRef(0);
  useEffect(
    () => () => {
      reading.current += 1;
      if (previewUrl.current) {
        URL.revokeObjectURL(previewUrl.current);
      }
    },
    []
  );

  const showPreview = (file: File) => {
    if (previewUrl.current) {
      URL.revokeObjectURL(previewUrl.current);
    }
    previewUrl.current = URL.createObjectURL(file);
    setPreview(previewUrl.current);
  };

  const translate = async (file: File, target: UiLanguage) => {
    reading.current += 1;
    const current = reading.current;
    setLastFile(file);
    setState('loading');
    setError('');
    try {
      const answer = await api.translatePhoto(await shrinkImage(file, MAX_SIDE), target);
      if (reading.current !== current) {
        return;
      }
      const normalized = normalizePhotoTranslation(answer, target);
      if (!normalized) {
        setResult(null);
        setError(translator(paper).t('noPhotoText'));
        setState('error');
        return;
      }
      const saved: PhotoTranslation = { ...normalized, translatedTo: target };
      setResult(saved);
      save(LAST_KEY, saved);
      setState('idle');
    } catch (failure) {
      if (reading.current !== current) {
        return;
      }
      setError(failure instanceof ApiError ? failure.message : translator(paper).t('photosFailed'));
      setState('error');
    }
  };

  const copyTranslation = () => {
    if (!result?.translation.length) {
      return;
    }
    void copy(result.translation.join('\n\n'));
  };

  return (
    <>
      <p className="hint">{t('translateIntro')}</p>
      {!hasClaude ? (
        <p className="empty">{commonText.t('needsClaude')}</p>
      ) : (
        <>
          <div className={pickerStyles['photo-picker']}>
            <div className={styles.controls}>
              <label className="btn primary">
                {result ? t('anotherPhoto') : t('choosePhoto')}
                <Input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    event.target.value = '';
                    if (!file) {
                      return;
                    }
                    showPreview(file);
                    void translate(file, targetLanguage);
                  }}
                />
              </label>
              <label className={styles.target}>
                <span>{t('translateInto')}</span>
                <Select
                  value={targetLanguage}
                  onChange={(event) => {
                    if (isUiLanguage(event.target.value)) {
                      setTargetLanguage(event.target.value);
                    }
                  }}
                >
                  {UI_LANGUAGES.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.name}
                    </option>
                  ))}
                </Select>
              </label>
            </div>
            {preview && (
              <div className={pickerStyles['photo-previews']}>
                <img
                  className={pickerStyles['photo-preview']}
                  src={preview}
                  alt={t('photoYouSent', { n: 1 })}
                  decoding="async"
                />
              </div>
            )}
          </div>

          {state === 'loading' && <WaitingFact>{t('translatingPhoto')}</WaitingFact>}
          {state === 'error' && (
            <Note tone="err" role="alert">
              <p>{error}</p>
              {lastFile && (
                <Button onClick={() => void translate(lastFile, targetLanguage)}>
                  {commonText.t('tryAgain')}
                </Button>
              )}
            </Note>
          )}

          {result && state !== 'loading' && (
            <>
              <Note tone="info">
                <p>{t('parseMistakesNote')}</p>
              </Note>
              <div className={styles.result}>
                <section className={styles.column}>
                  <h2>{t('photoOriginal')}</h2>
                  {result.original.map((paragraph, index) => (
                    <p key={index} className={styles.original} lang={result.language}>
                      {paragraph} <Speak text={paragraph} language={result.language} />
                    </p>
                  ))}
                </section>
                <section className={styles.column}>
                  <h2>{t('colTranslation')}</h2>
                  {result.translation.map((paragraph, index) => (
                    <p key={index} data-no-word-actions lang={result.translatedTo}>
                      {paragraph}
                    </p>
                  ))}
                </section>
              </div>
              <div className="row-actions">
                <Button variant="ghost" onClick={copyTranslation}>
                  {isCopied ? t('copied') : t('copyTranslation')}
                </Button>
              </div>
            </>
          )}
        </>
      )}
    </>
  );
};

export default PhotoTranslate;
