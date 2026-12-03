import '@excalidraw/excalidraw/index.css';

import {
  CaptureUpdateAction,
  Excalidraw,
  exportToBlob,
  getCommonBounds,
  reconcileElements,
} from '@excalidraw/excalidraw';
import type { ExcalidrawElement } from '@excalidraw/excalidraw/element/types';
import type {
  BinaryFiles,
  Collaborator,
  ExcalidrawImperativeAPI,
  SocketId,
} from '@excalidraw/excalidraw/types';
import { useCallback, useEffect, useRef, useState } from 'react';

import {
  type SavedBoard,
  asPointer,
  asPointerButton,
  asSavedBoard,
  asSharedElements,
  asSharedFiles,
  prepareSavedBoard,
  updateBoardPreviews,
  visibleBoardElements,
} from '@/entities/board';
import { type BoardConnection, type BoardPeer, type BoardServer, connectBoard } from '@/shared/api';
import { type UiLanguage } from '@/shared/i18n';
import { loadChecked, trySave } from '@/shared/lib/storage';

import { type BoardDelivery, createBoardDelivery } from '../model/boardDelivery';

/* The drawing itself (Excalidraw, MIT). It's a big library, so LessonBoard loads this file only
   when the board is opened. With a connection, every change is sent to the other people on the
   board and theirs are merged in (see src/shared/api/boardSync.ts for the messages). */

const LANG_CODES: Record<UiLanguage, string> = {
  en: 'en',
  ru: 'ru-RU',
  fr: 'fr-FR',
  de: 'de-DE',
  es: 'es-ES',
  pt: 'pt-PT',
  it: 'it-IT',
};
/** Changes are gathered for this long before they are sent: smooth for the other person,
    and well within the realtime service's message limits. */
const SEND_EVERY = 100;
const POINTER_EVERY = 60;
// the drawing is saved on the device this many milliseconds after the last stroke
const SAVE_AFTER = 400;
// Big scenes render on demand in My notes rather than competing with editing.
const MAX_BACKGROUND_PREVIEW_ELEMENTS = 150;
const MAX_BACKGROUND_PREVIEW_SCENE_BYTES = 400_000;
const MAX_BACKGROUND_PREVIEW_PIXELS = 2_000_000;
const BACKGROUND_PREVIEW_PADDING = 10;

type RemoteElements = Parameters<typeof reconcileElements>[1];
interface Saved {
  elements: readonly ExcalidrawElement[];
  files: BinaryFiles;
}

export interface BoardHandle {
  // the drawing as a PNG, or null when the board is empty
  picture: () => Promise<Blob | null>;
  clear: () => void;
}

// The board itself: saved on this device per day, and shared live when a connection is given.
const BoardCanvas = ({
  storageKey,
  language,
  dark,
  server,
  room,
  name,
  onReady,
  onPeers,
}: {
  storageKey: string;
  language: UiLanguage;
  dark: boolean;
  // where the board is shared; null to share only between tabs in development
  server: BoardServer | null;
  // the shared room's name: the same for everyone on this document's board today
  room: string;
  // shown next to this person's pointer on the others' boards
  name: string;
  onReady: (handle: BoardHandle) => void;
  onPeers: (peers: BoardPeer[]) => void;
}) => {
  const api = useRef<ExcalidrawImperativeAPI | null>(null);
  // Wait for Excalidraw to mount before joining the room so initial syncs never race api.current.
  const [isCanvasReady, setIsCanvasReady] = useState(false);
  const [isCollaborating, setIsCollaborating] = useState(false);
  // opened and closed by the effect below, so React's double mount in development is harmless
  const connectionRef = useRef<BoardConnection | null>(null);
  const deliveryRef = useRef<BoardDelivery | null>(null);
  const timer = useRef<number>(undefined);
  const initial = useRef(loadChecked(storageKey, asSavedBoard));
  // the newest drawing not written to storage yet (saving waits for a pause in drawing)
  const unsaved = useRef<Saved | null>(null);
  const sendTimer = useRef<number>(undefined);
  const lastPointer = useRef(0);
  const collaborators = useRef(new Map<SocketId, Collaborator>());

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

  const serverUrl = server?.url ?? '';
  const serverKey = server?.key ?? '';
  useEffect(() => {
    if (!isCanvasReady) {
      return;
    }
    const controller = new AbortController();
    const { signal } = controller;
    const pointers = collaborators.current;

    const attach = (connection: BoardConnection | null) => {
      if (!connection) {
        return;
      }
      if (signal.aborted) {
        connection.close();
        return;
      }
      connectionRef.current = connection;
      setIsCollaborating(true);
      const delivery = createBoardDelivery({
        connection,
        getElements: () => api.current?.getSceneElementsIncludingDeleted() ?? [],
        getFiles: () => api.current?.getFiles() ?? {},
      });
      deliveryRef.current = delivery;
      connection.on('elements', (payload) => {
        const instance = api.current;
        if (!instance) {
          return;
        }
        // shapes from the others, in Excalidraw's own format, the malformed ones left out
        const shared = asSharedElements(payload.elements);
        if (!shared.length) {
          return;
        }
        // checked for what reconcileElements reads (id, type, version) on the line above
        const remote = shared as unknown as RemoteElements;
        delivery.noteRemoteElements(remote);
        instance.updateScene({
          elements: reconcileElements(
            instance.getSceneElementsIncludingDeleted(),
            remote,
            instance.getAppState()
          ),
          // someone else's strokes don't go on this person's undo stack
          captureUpdate: CaptureUpdateAction.NEVER,
        });
      });
      connection.on('files', (payload) => {
        const files = asSharedFiles(payload.files);
        if (!files.length) {
          return;
        }
        delivery.noteRemoteFiles(files);
        api.current?.addFiles(files);
      });
      // a newcomer gets the whole board
      connection.on('hello', () => {
        void delivery.sendChanges(true);
      });
      connection.on('pointer', (payload) => {
        const instance = api.current;
        const sender = typeof payload.from === 'string' ? payload.from : '';
        if (!instance || !sender) {
          return;
        }
        // a socket id is any non-empty text, which the check above proves
        const from = sender as SocketId;
        pointers.set(from, {
          pointer: asPointer(payload.pointer),
          button: asPointerButton(payload.button),
          username: String(payload.name ?? ''),
          id: from,
        });
        instance.updateScene({ collaborators: new Map(pointers) });
      });
      connection.onPeers((peers) => {
        if (signal.aborted) {
          return;
        }
        onPeers(peers);
        // the pointers of people who left disappear
        const here = new Set<string>(peers.map((peer) => peer.id));
        for (const id of pointers.keys()) {
          if (!here.has(id)) {
            pointers.delete(id);
          }
        }
        api.current?.updateScene({ collaborators: new Map(pointers) });
      });
      connection.onStatus((status) => {
        if (signal.aborted) {
          return;
        }
        if (status === 'offline') {
          pointers.clear();
          api.current?.updateScene({ collaborators: new Map() });
          onPeers([]);
        }
        delivery.handleStatus(status);
      });
      connection.start();
    };

    const stop = () => {
      window.clearTimeout(sendTimer.current);
      sendTimer.current = undefined;
      deliveryRef.current?.close();
      deliveryRef.current = null;
      const connection = connectionRef.current;
      connectionRef.current = null;
      connection?.close();
      pointers.clear();
      setIsCollaborating(false);
    };

    void connectBoard(serverUrl ? { url: serverUrl, key: serverKey } : null, room, name, signal)
      .then(attach)
      .catch(() => {
        if (signal.aborted) {
          return;
        }
        stop();
        onPeers([]);
      });

    return () => {
      controller.abort();
      stop();
    };
  }, [isCanvasReady, serverUrl, serverKey, room, name, onPeers]);

  return (
    <Excalidraw
      langCode={LANG_CODES[language]}
      theme={dark ? 'dark' : 'light'}
      isCollaborating={isCollaborating}
      initialData={
        initial.current
          ? {
              // shapes (including deletion tombstones) and pictures checked by asSavedBoard
              elements: initial.current.elements as never,
              files: initial.current.files as never,
              scrollToContent: true,
            }
          : null
      }
      UIOptions={{ canvasActions: { loadScene: false, saveToActiveFile: false } }}
      excalidrawAPI={(instance: ExcalidrawImperativeAPI) => {
        api.current = instance;
        setIsCanvasReady(true);
        onReady({
          picture: async () => {
            const elements = instance.getSceneElements();
            if (!elements.length) {
              return null;
            }
            return exportToBlob({
              elements,
              appState: { ...instance.getAppState(), exportBackground: true },
              files: instance.getFiles(),
              mimeType: 'image/png',
            });
          },
          clear: () => {
            // mark visible shapes deleted with a new version so peers clear too without bumping old tombstones
            const cleared = instance.getSceneElementsIncludingDeleted().map((element) =>
              element.isDeleted
                ? element
                : {
                    ...element,
                    isDeleted: true,
                    version: element.version + 1,
                    versionNonce: Math.floor(Math.random() * 2 ** 31),
                    updated: Date.now(),
                  }
            );
            instance.updateScene({
              elements: cleared,
              captureUpdate: CaptureUpdateAction.IMMEDIATELY,
            });
          },
        });
      }}
      onPointerUpdate={({ pointer, button }) => {
        const now = Date.now();
        const delivery = deliveryRef.current;
        if (!delivery || now - lastPointer.current < POINTER_EVERY) {
          return;
        }
        lastPointer.current = now;
        delivery.sendPointer(pointer, button, name);
      }}
      onChange={(elements, _appState, files: BinaryFiles) => {
        // Retain deletion tombstones so an older reconnecting peer cannot restore cleared strokes.
        unsaved.current = { elements, files };
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(flush, SAVE_AFTER);
        if (!deliveryRef.current || sendTimer.current) {
          return;
        }
        sendTimer.current = window.setTimeout(() => {
          sendTimer.current = undefined;
          void deliveryRef.current?.sendChanges();
        }, SEND_EVERY);
      }}
    />
  );
};

export default BoardCanvas;
