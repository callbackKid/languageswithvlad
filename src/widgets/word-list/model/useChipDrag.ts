import { type PointerEvent as ReactPointerEvent, useEffect, useRef, useState } from 'react';

import { type ChipZone, type DropTarget, type PhraseToken } from './buildPhrase';

// Pointer travel in pixels before a tap turns into a drag.
const DRAG_THRESHOLD = 6;

export type ActiveDrag = {
  chip: PhraseToken;
  fromZone: ChipZone;
  x: number;
  y: number;
  width: number;
};

type UseChipDragOptions = {
  disabled: boolean;
  placedCount: number;
  bankCount: number;
  onDrop: (chip: PhraseToken, fromZone: ChipZone, target: DropTarget) => void;
};

const hitTestDropTarget = (
  clientX: number,
  clientY: number,
  draggedId: string,
  placedCount: number,
  bankCount: number
): DropTarget | null => {
  const elements = document.elementsFromPoint(clientX, clientY);

  for (const element of elements) {
    if (!(element instanceof HTMLElement)) {
      continue;
    }

    const chipZone = element.dataset.zone;
    const chipIndex = element.dataset.index;
    const chipId = element.dataset.chipId;

    if ((chipZone === 'answer' || chipZone === 'bank') && chipIndex !== undefined) {
      if (chipId === draggedId) {
        continue;
      }

      const index = Number(chipIndex);

      if (!Number.isNaN(index)) {
        const rect = element.getBoundingClientRect();
        const after = clientX >= rect.left + rect.width / 2;

        return { zone: chipZone, index: after ? index + 1 : index };
      }
    }
  }

  for (const element of elements) {
    if (!(element instanceof HTMLElement)) {
      continue;
    }

    const dropZone = element.dataset.dropZone;

    if (dropZone === 'answer') {
      return { zone: 'answer', index: placedCount };
    }

    if (dropZone === 'bank') {
      return { zone: 'bank', index: bankCount };
    }
  }

  return null;
};

/** Unified mouse + touch drag-and-drop for word chips using Pointer Events, leaving quick taps
    and clicks untouched so students can either drag or tap to arrange words. */
export const useChipDrag = ({ disabled, placedCount, bankCount, onDrop }: UseChipDragOptions) => {
  const [dragging, setDragging] = useState<ActiveDrag | null>(null);
  const [dropTarget, setDropTarget] = useState<DropTarget | null>(null);
  const suppressClickRef = useRef(false);
  const latestRef = useRef({ placedCount, bankCount, onDrop });
  useEffect(() => {
    latestRef.current = { placedCount, bankCount, onDrop };
  }, [placedCount, bankCount, onDrop]);

  const sessionRef = useRef<{
    pointerId: number;
    chip: PhraseToken;
    fromZone: ChipZone;
    startX: number;
    startY: number;
    offsetX: number;
    offsetY: number;
    width: number;
    started: boolean;
    target: DropTarget | null;
  } | null>(null);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const session = sessionRef.current;

      if (!session || event.pointerId !== session.pointerId) {
        return;
      }

      const dx = event.clientX - session.startX;
      const dy = event.clientY - session.startY;

      if (!session.started) {
        if (Math.hypot(dx, dy) < DRAG_THRESHOLD) {
          return;
        }

        session.started = true;
        suppressClickRef.current = true;
      }

      const { placedCount: placed, bankCount: bank } = latestRef.current;
      const target = hitTestDropTarget(event.clientX, event.clientY, session.chip.id, placed, bank);
      session.target = target;
      setDragging({
        chip: session.chip,
        fromZone: session.fromZone,
        x: event.clientX - session.offsetX,
        y: event.clientY - session.offsetY,
        width: session.width,
      });
      setDropTarget(target);
    };

    const finish = (event: PointerEvent, commit: boolean) => {
      const session = sessionRef.current;

      if (!session || event.pointerId !== session.pointerId) {
        return;
      }

      sessionRef.current = null;

      if (session.started) {
        if (commit && session.target) {
          latestRef.current.onDrop(session.chip, session.fromZone, session.target);
        }

        setDragging(null);
        setDropTarget(null);
        // Clear suppression after the browser dispatches (or skips) the trailing click event.
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 0);
      }
    };

    const onUp = (event: PointerEvent) => finish(event, true);
    const onCancel = (event: PointerEvent) => finish(event, false);

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onCancel);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onCancel);
    };
  }, []);

  const startPointer = (
    event: ReactPointerEvent<HTMLButtonElement>,
    chip: PhraseToken,
    fromZone: ChipZone
  ) => {
    if (disabled || (event.pointerType === 'mouse' && event.button !== 0)) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    sessionRef.current = {
      pointerId: event.pointerId,
      chip,
      fromZone,
      startX: event.clientX,
      startY: event.clientY,
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top,
      width: rect.width,
      started: false,
      target: null,
    };
  };

  const consumeSuppressedClick = (): boolean => {
    if (!suppressClickRef.current) {
      return false;
    }

    suppressClickRef.current = false;

    return true;
  };

  return { dragging, dropTarget, startPointer, consumeSuppressedClick };
};
