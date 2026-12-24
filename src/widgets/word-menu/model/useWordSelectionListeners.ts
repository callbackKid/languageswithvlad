import { type RefObject, useEffect } from 'react';

import {
  type LookUp,
  LOOK_UP_EVENT,
  asLookUp,
  cleanSelection,
  learnedLanguage,
  menuPlace,
  sentenceAround,
} from '@/features/look-up-word';

/** Where the menu never opens on a selection: exercises (it would give the answers away), form
    fields, places marked data-no-word-actions (translations, which may be in a language being
    learned too), and the menu itself. */
const SKIPPED_SELECTOR =
  '.ex, input, textarea, select, [contenteditable], [data-no-word-actions], [data-word-menu]';
const BLOCK_SELECTOR = 'p, li, td, th, dd, dt, h1, h2, h3, h4, blockquote, pre, label, div';
// On a touch screen the selection is adjusted with handles: the menu waits until it rests this long.
const TOUCH_PAUSE_MS = 600;

const readCurrentSelection = (): LookUp | null => {
  const selection = window.getSelection();

  if (!selection || selection.isCollapsed || !selection.rangeCount) {
    return null;
  }

  const text = cleanSelection(selection.toString());

  if (!text) {
    return null;
  }

  const range = selection.getRangeAt(0);
  const node = range.commonAncestorContainer;
  const element = node instanceof Element ? node : node.parentElement;

  if (!element || element.closest(SKIPPED_SELECTOR)) {
    return null;
  }

  // the interface's own language sits on <html>; only text marked with its language counts
  const marked = element.closest('[lang]');

  if (!marked || marked === document.documentElement) {
    return null;
  }

  const language = learnedLanguage(marked.getAttribute('lang'));

  if (!language) {
    return null;
  }

  const block = element.closest(BLOCK_SELECTOR) ?? marked;
  const paragraph = (block.textContent ?? '').replace(/\s+/g, ' ');

  return {
    text,
    context: sentenceAround(paragraph, text),
    language,
    ...menuPlace(range.getBoundingClientRect()),
    source: element.closest('[data-word-source]')?.getAttribute('data-word-source') ?? null,
  };
};

export const useWordSelectionListeners = ({
  menuRef,
  onSelect,
  onDismiss,
}: {
  menuRef: RefObject<HTMLDivElement | null>;
  onSelect: (next: LookUp) => void;
  onDismiss: () => void;
}) => {
  useEffect(() => {
    let pointer = 'mouse';
    let timer = 0;
    const isInsideMenu = (target: EventTarget | null) =>
      target instanceof Node && !!menuRef.current?.contains(target);

    const open = () => {
      const next = readCurrentSelection();

      if (next) {
        onSelect(next);
      }
    };

    const onLookUp = (event: Event) => {
      const next = asLookUp(event instanceof CustomEvent ? event.detail : null);

      if (next) {
        onSelect(next);
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      pointer = event.pointerType;

      if (!isInsideMenu(event.target)) {
        onDismiss();
      }
    };

    const onMouseUp = (event: MouseEvent) => {
      // Wait one tick so the browser finalizes the selection range first.
      if (pointer === 'mouse' && !isInsideMenu(event.target)) {
        timer = window.setTimeout(open, 0);
      }
    };

    const onSelectionChange = () => {
      if (pointer === 'mouse') {
        return;
      }

      window.clearTimeout(timer);
      timer = window.setTimeout(open, TOUCH_PAUSE_MS);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onDismiss();
      }
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('mouseup', onMouseUp);
    document.addEventListener('selectionchange', onSelectionChange);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener(LOOK_UP_EVENT, onLookUp);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('selectionchange', onSelectionChange);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener(LOOK_UP_EVENT, onLookUp);
    };
  }, [menuRef, onDismiss, onSelect]);
};
