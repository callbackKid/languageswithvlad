import type { ExcalidrawElement } from '@excalidraw/excalidraw/element/types';
import type { BinaryFiles } from '@excalidraw/excalidraw/types';

import { activeBoardFiles, batchBoardElements, batchBoardFiles } from '@/entities/board';
import type { BoardConnection, BoardSendResult } from '@/shared/api';

// Backoff schedule (ms) after a broadcast fails or times out while the room is live.
const RETRY_DELAYS = [500, 1000, 2000, 4000] as const;

export type BoardDelivery = {
  handleStatus: (status: 'live' | 'offline') => void;
  noteRemoteElements: (elements: readonly { id: string; version: number }[]) => void;
  noteRemoteFiles: (files: readonly { id: string }[]) => void;
  sendChanges: (everything?: boolean) => Promise<void>;
  sendPointer: (pointer: unknown, button: unknown, name: string) => void;
  close: () => void;
};

/** Tracks live-board broadcast delivery per element version and picture id: batches by encoded
    size, only marks items delivered after an "ok" response, retries failures with bounded backoff,
    and resyncs after disconnects. */
export const createBoardDelivery = ({
  connection,
  getElements,
  getFiles,
}: {
  connection: BoardConnection;
  getElements: () => readonly ExcalidrawElement[];
  getFiles: () => BinaryFiles;
}): BoardDelivery => {
  let isLive = false;
  let hasBeenLive = false;
  let closed = false;
  let pendingFullSync = false;
  let pendingHello = false;
  let retryAttempt = 0;
  let retryTimer: number | undefined;

  // Versions and picture ids confirmed delivered ("ok") or already received from a peer.
  const confirmedElements = new Map<string, number>();
  const inFlightElements = new Map<string, number>();
  const confirmedFiles = new Set<string>();
  const inFlightFiles = new Set<string>();
  // Pictures larger than one broadcast message: warned once and never retried.
  const skippedFiles = new Set<string>();

  const clearRetry = () => {
    window.clearTimeout(retryTimer);
    retryTimer = undefined;
  };

  const scheduleRetry = () => {
    if (closed || !isLive || retryTimer !== undefined) {
      return;
    }

    const delay = RETRY_DELAYS[retryAttempt];

    if (delay === undefined) {
      return;
    }

    retryAttempt += 1;
    retryTimer = window.setTimeout(() => {
      retryTimer = undefined;

      if (closed || !isLive) {
        return;
      }

      if (pendingHello) {
        void sendHello();
      }

      void sendChanges(false);
    }, delay);
  };

  const sendHello = async (): Promise<void> => {
    if (closed || !isLive) {
      pendingHello = true;

      return;
    }

    pendingHello = false;
    const result: BoardSendResult = await connection.send('hello', {});

    if (closed || !isLive) {
      return;
    }

    if (result !== 'ok') {
      pendingHello = true;
      console.warn('Board hello delivery failed:', result);
      scheduleRetry();
    }
  };

  const sendChanges = async (everything = false): Promise<void> => {
    if (closed) {
      return;
    }

    if (!isLive) {
      if (everything) {
        pendingFullSync = true;
      }

      return;
    }

    const full = everything || pendingFullSync;

    if (full) {
      pendingFullSync = false;
    }

    const elements = getElements();
    const changed = full
      ? elements
      : elements.filter(
          (element) =>
            Math.max(
              confirmedElements.get(element.id) ?? -1,
              inFlightElements.get(element.id) ?? -1
            ) < element.version
        );

    let hadFailure = false;

    for (const batch of batchBoardElements(changed)) {
      const sentVersions = batch.map((element) => ({ id: element.id, version: element.version }));

      for (const { id, version } of sentVersions) {
        inFlightElements.set(id, Math.max(inFlightElements.get(id) ?? -1, version));
      }

      const result: BoardSendResult = await connection.send('elements', { elements: batch });

      if (closed) {
        return;
      }

      for (const { id, version } of sentVersions) {
        if (inFlightElements.get(id) === version) {
          inFlightElements.delete(id);
        }
      }

      if (result === 'ok') {
        for (const { id, version } of sentVersions) {
          confirmedElements.set(id, Math.max(confirmedElements.get(id) ?? -1, version));
        }
      } else {
        hadFailure = true;

        if (full) {
          pendingFullSync = true;
        }

        console.warn('Board elements delivery failed:', result);
      }
    }

    const candidates = activeBoardFiles(elements, getFiles()).filter(
      (file) =>
        !skippedFiles.has(file.id) &&
        !inFlightFiles.has(file.id) &&
        (full || !confirmedFiles.has(file.id))
    );
    const { batches, skipped } = batchBoardFiles(candidates);

    for (const file of skipped) {
      if (!skippedFiles.has(file.id)) {
        skippedFiles.add(file.id);
        console.warn('Board picture exceeds broadcast size limit:', file.id);
      }
    }

    for (const batch of batches) {
      for (const file of batch) {
        inFlightFiles.add(file.id);
      }

      const result: BoardSendResult = await connection.send('files', { files: batch });

      if (closed) {
        return;
      }

      for (const file of batch) {
        inFlightFiles.delete(file.id);
      }

      if (result === 'ok') {
        for (const file of batch) {
          confirmedFiles.add(file.id);
        }
      } else {
        hadFailure = true;

        if (full) {
          pendingFullSync = true;
        }

        console.warn('Board files delivery failed:', result);
      }
    }

    if (hadFailure) {
      scheduleRetry();
    } else if (!pendingHello && !pendingFullSync) {
      retryAttempt = 0;
    }
  };

  return {
    handleStatus: (status) => {
      if (closed) {
        return;
      }

      if (status === 'offline') {
        isLive = false;
        clearRetry();
        inFlightElements.clear();
        inFlightFiles.clear();
        pendingFullSync = true;

        return;
      }

      const isReconnect = hasBeenLive;
      isLive = true;
      hasBeenLive = true;
      retryAttempt = 0;
      clearRetry();
      void sendHello();
      void sendChanges(isReconnect);
    },
    noteRemoteElements: (elements) => {
      for (const element of elements) {
        confirmedElements.set(
          element.id,
          Math.max(confirmedElements.get(element.id) ?? -1, element.version)
        );
      }
    },
    noteRemoteFiles: (files) => {
      for (const file of files) {
        confirmedFiles.add(file.id);
      }
    },
    sendChanges,
    sendPointer: (pointer, button, name) => {
      if (!closed && isLive) {
        void connection.send('pointer', { pointer, button, name });
      }
    },
    close: () => {
      closed = true;
      isLive = false;
      clearRetry();
      confirmedElements.clear();
      inFlightElements.clear();
      confirmedFiles.clear();
      inFlightFiles.clear();
      skippedFiles.clear();
    },
  };
};
