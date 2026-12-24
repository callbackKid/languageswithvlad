import type { ExcalidrawElement } from '@excalidraw/excalidraw/element/types';
import type { BinaryFileData, BinaryFiles, Collaborator } from '@excalidraw/excalidraw/types';

import { asArray, isObject } from '@/shared/lib/json';

/* What the other people on the board send (src/shared/api/boardSync.ts), checked before it reaches
   Excalidraw: a message from another device is outside data, and one malformed shape or picture
   must not break the board for everyone. Only the fields Excalidraw relies on are checked. */

// The editor and both preview exporters restore older shapes and supply missing style defaults.
const isBoardElement = (element: unknown): element is ExcalidrawElement => {
  if (
    !isObject(element) ||
    typeof element.id !== 'string' ||
    !Number.isFinite(element.version) ||
    ![element.x, element.y, element.width, element.height].every(Number.isFinite) ||
    (element.isDeleted !== undefined && typeof element.isDeleted !== 'boolean')
  ) {
    return false;
  }

  switch (element.type) {
    case 'line':
    case 'arrow':
    case 'freedraw':
      return (
        Array.isArray(element.points) &&
        element.points.every(
          (point: unknown) =>
            Array.isArray(point) && Number.isFinite(point[0]) && Number.isFinite(point[1])
        )
      );
    case 'text':
      return typeof element.text === 'string';
    case 'image':
      return element.fileId == null || typeof element.fileId === 'string';
    case 'rectangle':
    case 'diamond':
    case 'ellipse':
    case 'frame':
    case 'magicframe':
    case 'embeddable':
    case 'iframe':
      return true;
    default:
      return false;
  }
};

export const asSharedElements = (value: unknown): readonly ExcalidrawElement[] =>
  asArray(value).filter(isBoardElement);

// Only visible shapes: saved scenes also keep deleted tombstones so older peers don't restore them.
export const visibleBoardElements = <T extends { isDeleted?: unknown }>(
  elements: readonly T[]
): T[] => elements.filter((element) => element.isDeleted !== true);

const ALLOWED_IMAGE_MIME_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif']);
const MAX_BOARD_FILE_DATA_URL_LENGTH = 4_000_000;

// A picture on the board: kept only when it is a base64 raster data: URL within the size cap.
export const asSharedFiles = (value: unknown): BinaryFileData[] => {
  return (Array.isArray(value) ? value : []).filter(
    (file): file is BinaryFileData =>
      isObject(file) &&
      typeof file.id === 'string' &&
      file.id.length > 0 &&
      typeof file.mimeType === 'string' &&
      ALLOWED_IMAGE_MIME_TYPES.has(file.mimeType) &&
      typeof file.dataURL === 'string' &&
      file.dataURL.length <= MAX_BOARD_FILE_DATA_URL_LENGTH &&
      file.dataURL.startsWith(`data:${file.mimeType};base64,`)
  );
};

// Pictures still referenced by visible shapes, so deleted images aren't saved or broadcast.
export const activeBoardFiles = (
  elements: readonly { isDeleted?: unknown; fileId?: unknown }[],
  files: Record<string, BinaryFileData>
): BinaryFileData[] => {
  const referenced = new Set<string>();

  for (const element of visibleBoardElements(elements)) {
    if (typeof element.fileId === 'string' && element.fileId) {
      referenced.add(element.fileId);
    }
  }

  return asSharedFiles(
    [...referenced]
      .map((id) => files[id])
      .filter((file): file is BinaryFileData => file !== undefined)
  );
};

// Keep each broadcast payload below Supabase Realtime's ~256 KB limit, with headroom for the wrapper.
const BOARD_PAYLOAD_BYTES = 180_000;
const SENDER_ENVELOPE_SAMPLE = ',"from":"12345678"';

const batchByBytes = <T>(
  items: readonly T[],
  field: string,
  dropOversized: boolean,
  maxBytes = BOARD_PAYLOAD_BYTES
): { batches: T[][]; skipped: T[] } => {
  const encoder = new TextEncoder();
  const emptyPayloadBytes = encoder.encode(`{"${field}":[]${SENDER_ENVELOPE_SAMPLE}}`).length;
  const batches: T[][] = [];
  const skipped: T[] = [];
  let batch: T[] = [];
  let bytes = emptyPayloadBytes;

  for (const item of items) {
    const size = encoder.encode(JSON.stringify(item)).length;

    if (size + emptyPayloadBytes > maxBytes) {
      if (dropOversized) {
        skipped.push(item);
        continue;
      }

      if (batch.length) {
        batches.push(batch);
        batch = [];
        bytes = emptyPayloadBytes;
      }

      batches.push([item]);
      continue;
    }

    if (batch.length && bytes + size + 1 > maxBytes) {
      batches.push(batch);
      batch = [];
      bytes = emptyPayloadBytes;
    }

    bytes += size + (batch.length ? 1 : 0);
    batch.push(item);
  }

  if (batch.length) {
    batches.push(batch);
  }

  return { batches, skipped };
};

// Keep each pictures broadcast below the byte limit and report oversized pictures separately.
export const batchBoardFiles = (
  files: readonly BinaryFileData[],
  maxBytes = BOARD_PAYLOAD_BYTES
): { batches: BinaryFileData[][]; skipped: BinaryFileData[] } =>
  batchByBytes(files, 'files', true, maxBytes);

// Keep each shapes broadcast below the byte limit even during full-board resyncs or clears.
export const batchBoardElements = <T>(
  elements: readonly T[],
  maxBytes = BOARD_PAYLOAD_BYTES
): T[][] => batchByBytes(elements, 'elements', false, maxBytes).batches;

// Where someone's pointer is; undefined when the message has no usable position.
export const asPointer = (value: unknown): Collaborator['pointer'] => {
  if (!isObject(value) || typeof value.x !== 'number' || typeof value.y !== 'number') {
    return undefined;
  }

  return { x: value.x, y: value.y, tool: value.tool === 'laser' ? 'laser' : 'pointer' };
};

// Whether that person is pressing: Excalidraw draws the pointer differently.
export const asPointerButton = (value: unknown): NonNullable<Collaborator['button']> =>
  value === 'down' ? 'down' : 'up';

/** A board as saved on this device (one a day), with its shapes (including deletion tombstones)
    and pictures checked like the ones that come from another device. */
export type SavedBoard = {
  elements: readonly ExcalidrawElement[];
  files: BinaryFiles;
};

// Prepares a scene for local storage: retains deletion markers and drops unreferenced binary files.
export const prepareSavedBoard = (
  elements: readonly unknown[],
  files: Record<string, BinaryFileData>
): SavedBoard => {
  const savedElements = asSharedElements(elements);
  const keptFiles = activeBoardFiles(savedElements, files);

  return {
    elements: savedElements,
    files: Object.fromEntries(keptFiles.map((file) => [file.id, file])),
  };
};

// The board saved on this device; null when nothing usable was saved.
export const asSavedBoard = (raw: unknown): SavedBoard | null => {
  if (!isObject(raw)) {
    return null;
  }

  const files = asSharedFiles(Object.values(isObject(raw.files) ? raw.files : {}));

  return {
    elements: asSharedElements(raw.elements),
    files: Object.fromEntries(files.map((file) => [file.id, file])),
  };
};
