import { exportToBlob, getCommonBounds } from '@excalidraw/excalidraw';
import type { ExcalidrawElement } from '@excalidraw/excalidraw/element/types';
import type { BinaryFiles } from '@excalidraw/excalidraw/types';
import { useCallback, useEffect, useRef } from 'react';

import {
  type SavedBoard,
  asSavedBoard,
  prepareSavedBoard,
  updateBoardPreviews,
  visibleBoardElements,
} from '@/entities/board';
import { loadChecked, trySave } from '@/shared/lib/storage';

// The drawing is saved on the device this many milliseconds after the last stroke.
const SAVE_AFTER = 400;
// Big scenes render on demand in My notes rather than competing with editing.
const MAX_BACKGROUND_PREVIEW_ELEMENTS = 150;
const MAX_BACKGROUND_PREVIEW_SCENE_BYTES = 400_000;
const MAX_BACKGROUND_PREVIEW_PIXELS = 2_000_000;
const BACKGROUND_PREVIEW_PADDING = 10;

interface SavedScene {
  elements: readonly ExcalidrawElement[];
  files: BinaryFiles;
}

// Debounced local persistence and idle background PNG preview updates for an Excalidraw board.
export const useBoardPersistence = (storageKey: string) => {
  const initial = useRef(loadChecked(storageKey, asSavedBoard));
  const timer = useRef<number>(undefined);
  // the newest drawing not written to storage yet (saving waits for a pause in drawing)
  const unsaved = useRef<SavedScene | null>(null);
  const lastSavedScene = useRef<string>(undefined);

  const flush = useCallback(() => {
    window.clearTimeout(timer.current);
    const pending = unsaved.current;
    unsaved.current = null;
    if (!pending) {
      return;
    }
    const board = prepareSavedBoard(pending.elements, pending.files);
    const scene = JSON.stringify(board);
    if (
      (lastSavedScene.current === scene &&
        JSON.stringify(loadChecked(storageKey, asSavedBoard)) === scene) ||
      !trySave(storageKey, board)
    ) {
      return;
    }
    lastSavedScene.current = scene;
    const visible = visibleBoardElements(pending.elements);
    if (visible.length) {
      if (
        visible.length > MAX_BACKGROUND_PREVIEW_ELEMENTS ||
        new TextEncoder().encode(scene).length > MAX_BACKGROUND_PREVIEW_SCENE_BYTES
      ) {
        return;
      }
      const [left, top, right, bottom] = getCommonBounds(visible);
      const padding = 2 * BACKGROUND_PREVIEW_PADDING;
      if ((right - left + padding) * (bottom - top + padding) > MAX_BACKGROUND_PREVIEW_PIXELS) {
        return;
      }
    }
    const render = (saved: SavedBoard, isDarkMode: boolean) =>
      exportToBlob({
        elements: visibleBoardElements(saved.elements) as never,
        files: saved.files,
        appState: { exportBackground: true, exportWithDarkMode: isDarkMode },
        exportPadding: BACKGROUND_PREVIEW_PADDING,
        mimeType: 'image/png',
      });
    // Preview work can finish after the editor closes. Only the current revision is written.
    const update = () => void updateBoardPreviews(storageKey, scene, render);
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(update, { timeout: 1500 });
    } else {
      setTimeout(update, 0);
    }
  }, [storageKey]);

  // the last strokes are kept even when the board closes during the short save delay
  useEffect(() => flush, [flush]);

  const scheduleSave = useCallback(
    (elements: readonly ExcalidrawElement[], files: BinaryFiles) => {
      // Retain deletion tombstones so an older reconnecting peer cannot restore cleared strokes.
      unsaved.current = { elements, files };
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(flush, SAVE_AFTER);
    },
    [flush]
  );

  return { initialData: initial.current, scheduleSave };
};
