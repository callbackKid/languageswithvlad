import '@excalidraw/excalidraw/index.css';

import {
  CaptureUpdateAction,
  Excalidraw,
  exportToBlob,
  reconcileElements,
} from '@excalidraw/excalidraw';
import type {
  BinaryFiles,
  Collaborator,
  ExcalidrawImperativeAPI,
  SocketId,
} from '@excalidraw/excalidraw/types';
import { type FC, useEffect, useRef, useState } from 'react';

import { asPointer, asPointerButton, asSharedElements, asSharedFiles } from '@/entities/board';
import { type BoardConnection, type BoardPeer, type BoardServer, connectBoard } from '@/shared/api';
import { type UiLanguage } from '@/shared/i18n';

import { type BoardDelivery, createBoardDelivery } from '../model/boardDelivery';
import { useBoardPersistence } from '../model/useBoardPersistence';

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

type RemoteElement = Parameters<typeof reconcileElements>[1][number];

const isSocketId = (value: unknown): value is SocketId =>
  typeof value === 'string' && value.length > 0;

export type BoardHandle = {
  // the drawing as a PNG, or null when the board is empty
  picture: () => Promise<Blob | null>;
  clear: () => void;
};

type BoardCanvasProps = {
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
};

const BoardCanvas: FC<BoardCanvasProps> = ({
  storageKey,
  language,
  dark,
  server,
  room,
  name,
  onReady,
  onPeers,
}) => {
  const api = useRef<ExcalidrawImperativeAPI | null>(null);
  // Wait for Excalidraw to mount before joining the room so initial syncs never race api.current.
  const [isCanvasReady, setIsCanvasReady] = useState(false);
  const [isCollaborating, setIsCollaborating] = useState(false);
  // opened and closed by the effect below, so React's double mount in development is harmless
  const connectionRef = useRef<BoardConnection | null>(null);
  const deliveryRef = useRef<BoardDelivery | null>(null);
  const sendTimer = useRef<number>(undefined);
  const lastPointer = useRef(0);
  const collaborators = useRef(new Map<SocketId, Collaborator>());
  const { initialData, scheduleSave } = useBoardPersistence(storageKey);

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

        // Live reconciliation requires an ordering index, unlike restoring a saved scene.
        const remote = asSharedElements(payload.elements).filter(
          (element): element is RemoteElement =>
            typeof element.index === 'string' && element.index.length > 0
        );

        if (!remote.length) {
          return;
        }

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
        const { from } = payload;

        if (!instance || !isSocketId(from)) {
          return;
        }

        const pointer = asPointer(payload.pointer);
        pointers.set(from, {
          ...(pointer && { pointer }),
          button: asPointerButton(payload.button),
          username: typeof payload.name === 'string' ? payload.name : '',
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
      initialData={initialData ? { ...initialData, scrollToContent: true } : null}
      validateEmbeddable={false}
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
        scheduleSave(elements, files);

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
