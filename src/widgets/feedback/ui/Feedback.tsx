import { X, Bug, Lightbulb, MessageSquare } from 'lucide-react';
import {
  type ClipboardEvent,
  type DragEvent,
  type FC,
  useCallback,
  useEffect,
  useOptimistic,
  useRef,
  useState,
  useTransition,
} from 'react';

import { type FeedbackKind, api, ApiError } from '@/shared/api';
import { getSettings, isDark } from '@/shared/config';
import { common, talk, useTranslation } from '@/shared/i18n';
import { type ImagePayload, shrinkImage } from '@/shared/lib/image';
import { asObject } from '@/shared/lib/json';
import { load, save } from '@/shared/lib/storage';
import {
  Button,
  FileButton,
  FormField,
  IconButton,
  Input,
  Note,
  Segmented,
  SubmitButton,
  Textarea,
} from '@/shared/ui/controls';

import styles from './Feedback.module.css';

const MAX_PICTURES = 3;
// the server cuts the message and the contact at the same lengths (api/feedback.ts)
const MAX_MESSAGE_LENGTH = 3000;
const MAX_CONTACT_LENGTH = 200;
// a user agent is cut here: the server keeps a little more (api/feedback.ts)
const MAX_BROWSER_LENGTH = 200;
// long side in pixels: a screenshot stays readable and three of them fit the upload limit
const MAX_SIDE = 1600;
const DRAFT_KEY = 'feedback:draft';

const KINDS: FeedbackKind[] = ['bug', 'idea', 'other'];

type Draft = {
  kind: FeedbackKind;
  message: string;
  contact: string;
};
const EMPTY_DRAFT: Draft = { kind: 'bug', message: '', contact: '' };

const asDraft = (raw: unknown): Partial<Draft> => {
  const data = asObject(raw);
  const kind = KINDS.find((known) => known === data.kind);

  return {
    ...(kind && { kind }),
    ...(typeof data.message === 'string' && { message: data.message }),
    ...(typeof data.contact === 'string' && { contact: data.contact }),
  };
};

type Picture = {
  preview: string;
} & ImagePayload;

// Where it happened, so the teacher doesn't have to ask.
const browserLine = (): string => {
  const theme = isDark() ? 'dark' : 'light';

  return `${navigator.userAgent.slice(0, MAX_BROWSER_LENGTH)} · window ${window.innerWidth}×${window.innerHeight} · ${theme} theme`;
};

type FeedbackProps = {
  docTitle: string;
};

const Feedback: FC<FeedbackProps> = ({ docTitle }) => {
  const { t } = useTranslation(talk);
  const { t: tc } = useTranslation(common);
  const dialog = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState<Draft>(() => ({
    ...EMPTY_DRAFT,
    // the name from Settings, until the student writes another contact here
    contact: getSettings().name,
    ...asDraft(load(DRAFT_KEY)),
  }));
  const [pictures, setPictures] = useState<Picture[]>([]);
  const [isSent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [shownError, setShownError] = useOptimistic(error);
  const [isShrinking, startShrinking] = useTransition();

  const update = (changes: Partial<Draft>) => {
    const next = { ...draft, ...changes };
    setDraft(next);
    save(DRAFT_KEY, next);
  };

  // previews are object URLs; let them go when the form is done with them
  const previews = useRef<string[]>([]);
  const mounted = useRef(true);
  const pendingPictures = useRef(0);
  useEffect(() => {
    previews.current = pictures.map((picture) => picture.preview);
  }, [pictures]);
  useEffect(() => {
    mounted.current = true;

    return () => {
      mounted.current = false;
      previews.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const addFiles = (files: File[]) => {
    const images = files.filter((file) => file.type.startsWith('image/'));
    const room = MAX_PICTURES - pictures.length - pendingPictures.current;

    if (!images.length) {
      return;
    }

    if (room <= 0) {
      setError(t('tooManyPictures', { count: MAX_PICTURES }));

      return;
    }

    const chosen = images.slice(0, room);
    pendingPictures.current += chosen.length;
    setError('');
    startShrinking(async () => {
      const created: string[] = [];

      try {
        const added = await Promise.all(
          chosen.map(async (file) => {
            const shrunk = await shrinkImage(file, MAX_SIDE);
            const preview = URL.createObjectURL(file);
            created.push(preview);

            return { ...shrunk, preview };
          })
        );

        if (!mounted.current) {
          created.forEach((url) => URL.revokeObjectURL(url));

          return;
        }

        setPictures((previous) => [...previous, ...added].slice(0, MAX_PICTURES));
      } catch {
        created.forEach((url) => URL.revokeObjectURL(url));

        if (mounted.current) {
          setError(t('pictureFailed'));
        }
      } finally {
        pendingPictures.current = Math.max(0, pendingPictures.current - chosen.length);
      }
    });
  };

  const removePicture = (index: number) => {
    const removed = pictures[index];

    if (removed) {
      URL.revokeObjectURL(removed.preview);
    }

    setPictures((previous) => previous.filter((_picture, position) => position !== index));
  };

  const open = () => {
    if (isSent) {
      setSent(false);
    }

    dialog.current?.showModal();
  };

  const close = () => dialog.current?.close();

  // a click on the dimmed area around the form closes it (native <dialog> handles Escape)
  const dialogRef = useCallback((element: HTMLDialogElement | null) => {
    dialog.current = element;

    if (!element) {
      return;
    }

    const onBackdropClick = (event: MouseEvent) => {
      if (event.target === element) {
        element.close();
      }
    };

    element.addEventListener('click', onBackdropClick);

    return () => element.removeEventListener('click', onBackdropClick);
  }, []);

  const send = async () => {
    setShownError('');

    try {
      await api.feedback({
        kind: draft.kind,
        message: draft.message,
        contact: draft.contact,
        images: pictures.map(({ mediaType, data }) => ({ mediaType, data })),
        page: window.location.pathname,
        docTitle,
        browser: browserLine(),
        sentAt: new Date().toLocaleString('en-GB', { timeZoneName: 'short' }),
      });
      pictures.forEach((picture) => URL.revokeObjectURL(picture.preview));
      setPictures([]);
      // the contact stays for next time; the message is done
      update({ message: '' });
      setError('');
      setSent(true);
    } catch (failure) {
      setError(failure instanceof ApiError ? failure.message : t('sendFailed'));
    }
  };

  const onPaste = (event: ClipboardEvent) => {
    const files = [...event.clipboardData.files];

    if (files.some((file) => file.type.startsWith('image/'))) {
      event.preventDefault();
      addFiles(files);
    }
  };

  const onDrop = (event: DragEvent) => {
    event.preventDefault();
    addFiles([...event.dataTransfer.files]);
  };

  return (
    <>
      <Button variant="ghost" onClick={open}>
        {t('feedback')}
      </Button>
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="report-title"
        onPaste={onPaste}
        onDragOver={(event) => event.preventDefault()}
        onDrop={onDrop}
      >
        {isSent ? (
          <div className={styles.body}>
            <h2 id="report-title">{t('thanks')}</h2>
            <p>{t('sent')}</p>
            <div className="row-actions">
              <Button variant="primary" onClick={close}>
                {tc('close')}
              </Button>
              <Button variant="ghost" onClick={() => setSent(false)}>
                {t('writeAnother')}
              </Button>
            </div>
          </div>
        ) : (
          <form className={styles.body} action={send}>
            <h2 id="report-title">{t('feedback')}</h2>
            <p className="hint">{t('feedbackIntro')}</p>

            <Segmented label={t('whatAbout')} className={styles.kinds}>
              {KINDS.map((entry) => (
                <Button
                  variant="unstyled"
                  key={entry}
                  aria-pressed={draft.kind === entry}
                  onClick={() => update({ kind: entry })}
                >
                  {entry === 'bug' && <Bug size={14} aria-hidden="true" />}
                  {entry === 'idea' && <Lightbulb size={14} aria-hidden="true" />}
                  {entry === 'other' && <MessageSquare size={14} aria-hidden="true" />}
                  {t(`kind.${entry}`)}
                </Button>
              ))}
            </Segmented>

            <FormField label={t('message')}>
              <Textarea
                required
                rows={5}
                maxLength={MAX_MESSAGE_LENGTH}
                value={draft.message}
                placeholder={t(`placeholder.${draft.kind}`)}
                onChange={(event) => update({ message: event.target.value })}
              />
            </FormField>

            <FormField
              as="div"
              label={t('pictures')}
              hint={t('picturesHint', { count: MAX_PICTURES })}
            >
              <div className={styles.pictures}>
                {pictures.map((picture, index) => (
                  <figure key={picture.preview}>
                    <img
                      src={picture.preview}
                      alt={t('attachedPicture', { count: index + 1 })}
                      decoding="async"
                    />
                    <IconButton
                      className={styles.remove}
                      label={t('removePicture', { count: index + 1 })}
                      onClick={() => removePicture(index)}
                    >
                      <X size={14} aria-hidden="true" />
                    </IconButton>
                  </figure>
                ))}
                {pictures.length < MAX_PICTURES && (
                  <FileButton accept="image/*" multiple className={styles.add} onFiles={addFiles}>
                    {t('addPicture')}
                  </FileButton>
                )}
              </div>
            </FormField>

            <FormField label={t('contact')}>
              <Input
                type="text"
                maxLength={MAX_CONTACT_LENGTH}
                value={draft.contact}
                placeholder={t('contactPlaceholder')}
                onChange={(event) => update({ contact: event.target.value })}
              />
            </FormField>

            <p className={`hint ${styles.privacy}`}>{t('privacy')}</p>

            {shownError && (
              <Note tone="err" role="alert">
                <p>{shownError}</p>
              </Note>
            )}

            <div className="row-actions">
              <SubmitButton
                variant="primary"
                disabled={isShrinking || !draft.message.trim()}
                pendingChildren={t('sending')}
              >
                {t('send')}
              </SubmitButton>
              <Button variant="ghost" onClick={close}>
                {tc('cancel')}
              </Button>
            </div>
          </form>
        )}
      </dialog>
    </>
  );
};

export default Feedback;
