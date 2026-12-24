/* Live sharing of the lesson board between the teacher and the student.
   Changes travel as broadcast messages through Supabase Realtime (nothing is stored there);
   every device keeps its own copy, and Excalidraw's reconcileElements merges the two, so
   drawing at the same time never overwrites the other person's strokes.

   Messages on a room:
   - "elements": the shapes that changed (new version numbers), including deleted ones;
   - "hello":    someone just joined; whoever is there answers with "elements" for the whole board;
   - "files":    pictures pasted on the board, sent once each;
   - "pointer":  where someone's pointer is, to draw it with their name.
   Who is on the board comes from presence. */

import type { RealtimeChannel } from '@supabase/supabase-js';

import { asObject, isObject } from '@/shared/lib/json';

// Where the board is shared: the Supabase project, from /api/health.
export type BoardServer = {
  url: string;
  // the project's public (anon / publishable) key; it is meant to be in the browser
  key: string;
};

export type BoardEvent = 'elements' | 'hello' | 'files' | 'pointer';
export type BoardSendResult = 'ok' | 'timed out' | 'error';
export type BoardPeer = {
  id: string;
  name: string;
};

// What the board needs from a connection, whichever service carries it.
export type BoardConnection = {
  // this device's id in the room
  id: string;
  send: (event: BoardEvent, payload: Record<string, unknown>) => Promise<BoardSendResult>;
  on: (event: BoardEvent, handler: (payload: Record<string, unknown>) => void) => void;
  // called with everyone in the room, this device included, whenever someone comes or goes
  onPeers: (handler: (peers: BoardPeer[]) => void) => void;
  // called once the room is joined, and when the connection drops
  onStatus: (handler: (status: 'live' | 'offline') => void) => void;
  // joins the room; call it once every handler above is in place
  start: () => void;
  close: () => void;
};

const randomId = () => Math.random().toString(36).slice(2, 10);

// Lazy-loads the Supabase client only when live board sharing is actually opened.
export const loadBoardSharing = () => import('@supabase/supabase-js');

// A room on Supabase Realtime: works between any two devices.
const supabaseConnection = (
  { createClient, REALTIME_SUBSCRIBE_STATES }: Awaited<ReturnType<typeof loadBoardSharing>>,
  server: BoardServer,
  room: string,
  name: string
): BoardConnection => {
  const id = randomId();
  const client = createClient(server.url, server.key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const channel: RealtimeChannel = client.channel(room, {
    // ack: true so channel.send() waits for server ok/error/timeout instead of resolving ok on push
    config: { broadcast: { self: false, ack: true }, presence: { key: id } },
  });
  let peersHandler: (peers: BoardPeer[]) => void = () => undefined;
  let statusHandler: (status: 'live' | 'offline') => void = () => undefined;
  channel.on('presence', { event: 'sync' }, () => {
    const state = channel.presenceState<{ name?: unknown }>();
    peersHandler(
      Object.entries(state).map(([peerId, entries]) => ({
        id: peerId,
        name: typeof entries[0]?.name === 'string' ? entries[0].name : '',
      }))
    );
  });

  return {
    id,
    send: async (event, payload) => {
      try {
        const result = await channel.send({
          type: 'broadcast',
          event,
          payload: { ...payload, from: id },
        });

        if (result === 'ok') {
          return 'ok';
        }

        if (result === 'timed out') {
          return 'timed out';
        }

        return 'error';
      } catch {
        return 'error';
      }
    },
    on: (event, handler) => {
      channel.on('broadcast', { event }, (message) => {
        if (isObject(message.payload)) {
          handler(message.payload);
        }
      });
    },
    onPeers: (handler) => {
      peersHandler = handler;
    },
    onStatus: (handler) => {
      statusHandler = handler;
    },
    start: () =>
      channel.subscribe((status) => {
        if (status === REALTIME_SUBSCRIBE_STATES.SUBSCRIBED) {
          void channel.track({ name }).catch(() => undefined);
          statusHandler('live');
        } else if (
          status === REALTIME_SUBSCRIBE_STATES.CLOSED ||
          status === REALTIME_SUBSCRIBE_STATES.CHANNEL_ERROR ||
          status === REALTIME_SUBSCRIBE_STATES.TIMED_OUT
        ) {
          statusHandler('offline');
        }
      }),
    close: () => {
      void client.removeChannel(channel);
    },
  };
};

// Tabs of one browser, for trying the board during development without Supabase.
const localConnection = (room: string, name: string): BoardConnection => {
  const id = randomId();
  const channel = new BroadcastChannel('cahier-board:' + room);
  const handlers = new Map<string, (payload: Record<string, unknown>) => void>();
  const peers = new Map<string, string>([[id, name]]);
  let peersHandler: (peers: BoardPeer[]) => void = () => undefined;
  let statusHandler: (status: 'live' | 'offline') => void = () => undefined;
  const announcePeers = () =>
    peersHandler([...peers].map(([peerId, peerName]) => ({ id: peerId, name: peerName })));

  channel.onmessage = (message: MessageEvent<unknown>) => {
    const { event, payload } = asObject(message.data);

    if (typeof event !== 'string' || !isObject(payload) || typeof payload.from !== 'string') {
      return;
    }

    if (event === 'presence') {
      const known = peers.has(payload.from);

      if (payload.leaving === true) {
        peers.delete(payload.from);
      } else {
        peers.set(payload.from, typeof payload.name === 'string' ? payload.name : '');
      }

      // answer a newcomer, so both sides know about each other
      if (!known && payload.leaving !== true) {
        channel.postMessage({ event: 'presence', payload: { from: id, name } });
      }

      announcePeers();

      return;
    }

    handlers.get(event)?.(payload);
  };

  // a closed tab says goodbye too, so it leaves the others' list of people
  const leave = () =>
    channel.postMessage({ event: 'presence', payload: { from: id, leaving: true } });
  window.addEventListener('pagehide', leave);

  return {
    id,
    send: (event, payload) => {
      try {
        channel.postMessage({ event, payload: { ...payload, from: id } });

        return Promise.resolve('ok');
      } catch {
        return Promise.resolve('error');
      }
    },
    on: (event, handler) => {
      handlers.set(event, handler);
    },
    onPeers: (handler) => {
      peersHandler = handler;
    },
    onStatus: (handler) => {
      statusHandler = handler;
    },
    start: () => {
      announcePeers();
      statusHandler('live');
      channel.postMessage({ event: 'presence', payload: { from: id, name } });
    },
    close: () => {
      window.removeEventListener('pagehide', leave);
      leave();
      channel.close();
    },
  };
};

// Opens a board room: through Supabase when it's set up, between tabs in development, or null.
export const connectBoard = async (
  server: BoardServer | null,
  room: string,
  name: string,
  signal: AbortSignal
): Promise<BoardConnection | null> => {
  if (server) {
    const supabase = await loadBoardSharing();

    return signal.aborted ? null : supabaseConnection(supabase, server, room, name);
  }

  if (import.meta.env.DEV && typeof BroadcastChannel !== 'undefined') {
    return localConnection(room, name);
  }

  return null;
};
