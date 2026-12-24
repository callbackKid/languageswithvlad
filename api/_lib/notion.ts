import { setTimeout as pause } from 'node:timers/promises';

import { asFields, HttpError, isRecord } from './http.js';
import { type LessonTarget, findLesson } from './lessons.js';

/* Reads a Notion page as plain text in the same shape as the Google Doc export, so the app finds
   lessons in it the same way ("12.11.2026 1 Leçon" and the lines under it), and appends new
   lessons back. NOTION_TOKEN is the secret of an internal integration (notion.so/my-integrations);
   every page the app reads has to be connected to it (••• → Connections). */

const API_URL = 'https://api.notion.com/v1';
// a stable API version: newer ones moved databases to "data sources"
const NOTION_VERSION = '2022-06-28';
// deep enough for toggles in columns in a sub-page, shallow enough to stay fast
const MAX_DEPTH = 4;
const MAX_BLOCKS = 4000;
// Notion's own limits: items in one page of a listing, blocks added in one request, characters
// in one text run
const PAGE_SIZE = 100;
const BLOCKS_PER_REQUEST = 100;
const MAX_TEXT_RUN = 2000;
// rows of a lesson database read at most: years of lessons
const MAX_ROWS = 500;

export const NOTION_ID = /^notion-([0-9a-f]{32})$/;
const RAW_NOTION_ID = /^[0-9a-f]{32}$/;

const requireNotionId = (id: string): string => {
  if (!RAW_NOTION_ID.test(id)) {
    throw new NotionError(400, 'bad_id');
  }

  return encodeURIComponent(id);
};

// Ends up as the error code the app translates (notion_not_shared and so on).
export class NotionError extends HttpError {}

export const notionConfigured = (): boolean => {
  return !!process.env.NOTION_TOKEN;
};

const NOTION_TIMEOUT_MS = 15_000;
const MIN_RETRY_DELAY_MS = 1_000;
const MAX_RETRY_DELAY_MS = 10_000;

const notionRetryDelayMs = (retryAfterHeader: string | null): number => {
  const seconds = retryAfterHeader ? Number(retryAfterHeader) : Number.NaN;

  if (!Number.isFinite(seconds) || seconds <= 0) {
    return MIN_RETRY_DELAY_MS;
  }

  return Math.min(MAX_RETRY_DELAY_MS, Math.max(MIN_RETRY_DELAY_MS, Math.round(seconds * 1000)));
};

type NotionRequest = { method?: 'POST' | 'PATCH'; body?: unknown; ignoreResponse?: boolean };

const notion = async (path: string, init: NotionRequest = {}): Promise<Record<string, unknown>> => {
  const token = process.env.NOTION_TOKEN;

  if (!token) {
    throw new NotionError(501, 'notion_off');
  }

  for (let attempt = 0; ; attempt++) {
    let response: Response;

    try {
      response = await fetch(API_URL + path, {
        method: init.method ?? 'GET',
        signal: AbortSignal.timeout(NOTION_TIMEOUT_MS),
        headers: {
          authorization: `Bearer ${token}`,
          'notion-version': NOTION_VERSION,
          'content-type': 'application/json',
        },
        body: init.body === undefined ? null : JSON.stringify(init.body),
      });
    } catch (error) {
      console.error('Notion network error', path, error instanceof Error ? error.name : 'unknown');
      throw new NotionError(502, 'notion_unreachable');
    }

    // Notion allows about 3 requests a second; wait as long as it asks (clamped), twice at most
    if (response.status === 429 && attempt < 2) {
      await response.body?.cancel().catch(() => {});
      await pause(notionRetryDelayMs(response.headers.get('retry-after')));
      continue;
    }

    // A write has succeeded once Notion confirms it. Losing an unused body must not prompt a retry.
    if (response.ok && init.ignoreResponse) {
      await response.body?.cancel().catch(() => {});

      return {};
    }

    const data: unknown = await response.json().catch(() => null);

    if (response.ok) {
      if (!isRecord(data)) {
        throw new NotionError(502, 'notion_unreachable');
      }

      return data;
    }

    const code = isRecord(data) && typeof data.code === 'string' ? data.code : '';

    if (response.status === 401) {
      throw new NotionError(401, 'notion_token');
    }

    if (response.status === 404 || code === 'object_not_found') {
      throw new NotionError(404, 'notion_not_shared');
    }

    if (response.status === 403 || code === 'restricted_resource') {
      throw new NotionError(403, 'notion_no_write');
    }

    // "is a database, not a page" and similar: the caller may try the other kind
    if (code === 'validation_error') {
      throw new NotionError(400, 'notion_validation');
    }

    console.error('Notion', path, response.status, code);
    throw new NotionError(502, 'notion_unreachable');
  }
};

type List<T> = { results: T[]; nextCursor: string | null };

const notionList = async <T>(
  path: string,
  normalize: (value: unknown) => T,
  init?: NotionRequest
): Promise<List<T>> => {
  const { results, has_more: hasMore, next_cursor: cursor } = await notion(path, init);

  if (!Array.isArray(results) || typeof hasMore !== 'boolean') {
    throw new NotionError(502, 'notion_unreachable');
  }

  const nextCursor = hasMore && typeof cursor === 'string' ? cursor : null;

  if (hasMore && (!nextCursor || !results.length)) {
    throw new NotionError(502, 'notion_unreachable');
  }

  return { results: results.map(normalize), nextCursor };
};

// The text of a rich-text run; a call link hidden behind other words is kept, so "Join call" finds it.
const plain = (texts: unknown): string => {
  if (texts == null) {
    return '';
  }

  if (!Array.isArray(texts)) {
    throw new NotionError(502, 'notion_unreachable');
  }

  return texts
    .map((text: unknown) => {
      const { plain_text: plainText, href } = asFields(text);

      if (typeof plainText !== 'string') {
        throw new NotionError(502, 'notion_unreachable');
      }

      const isCall = typeof href === 'string' && /meet\.google\.com|zoom\.us/.test(href);

      return isCall && !plainText.includes(href) ? `${plainText} ${href}` : plainText;
    })
    .join('');
};

const normalizeBlock = (value: unknown) => {
  const block = asFields(value);
  const { id, type } = block;

  if (typeof id !== 'string' || !id || typeof type !== 'string' || !type) {
    throw new NotionError(502, 'notion_unreachable');
  }

  return { id, type, hasChildren: block.has_children === true, content: asFields(block[type]) };
};

type Block = ReturnType<typeof normalizeBlock>;

const normalizePage = (value: unknown) => {
  const { id, properties } = asFields(value);

  if (typeof id !== 'string' || !id || !isRecord(properties)) {
    throw new NotionError(502, 'notion_unreachable');
  }

  const fields = Object.values(properties).map(asFields);
  const title = plain(fields.find((property) => property.type === 'title')?.title);
  const start = fields
    .filter((property) => property.type === 'date')
    .map((property) => asFields(property.date).start)
    .find((date): date is string => typeof date === 'string' && !!date);

  return { id, title, start };
};

type Page = ReturnType<typeof normalizePage>;

const children = async (blockId: string): Promise<Block[]> => {
  const blocks: Block[] = [];
  let cursor: string | null = null;

  do {
    const query = `page_size=${PAGE_SIZE}${cursor ? `&start_cursor=${encodeURIComponent(cursor)}` : ''}`;
    const page: List<Block> = await notionList(
      `/blocks/${encodeURIComponent(blockId)}/children?${query}`,
      normalizeBlock
    );
    blocks.push(...page.results);
    cursor = page.nextCursor;
  } while (cursor && blocks.length < MAX_BLOCKS);

  return blocks;
};

const databaseRows = (databaseId: string, cursor?: string | null): Promise<List<Page>> =>
  notionList(`/databases/${encodeURIComponent(databaseId)}/query`, normalizePage, {
    method: 'POST',
    body: {
      page_size: PAGE_SIZE,
      // Oldest first, like lessons written one under another in a document.
      sorts: [{ timestamp: 'created_time', direction: 'ascending' }],
      ...(cursor ? { start_cursor: cursor } : {}),
    },
  });

const pad = (value: number) => String(value).padStart(2, '0');
const HEADING = /^\s*\d{1,2}\.\d{1,2}\.\d{4}\s+\d+/;

// A database row's title; when it isn't a lesson heading but the row has a date, one is made from it.
const rowTitle = ({ title, start }: Page, position: number): string => {
  if (HEADING.test(title) || !start) {
    return title;
  }

  // Notion gives "2026-11-22", or "2026-11-22T10:00:00.000+02:00" when the date has a time
  const [date = ''] = start.split('T');
  const [year, month, day] = date.split('-').map(Number);

  if (!year || !month || !day) {
    return title;
  }

  return `${pad(day)}.${pad(month)}.${year} ${position + 1} Leçon${title ? `\n${title}` : ''}`;
};

class Reader {
  private count = 0;

  // The lines of a list of blocks, with their children indented one level deeper.
  async lines(blocks: Block[], depth: number): Promise<string[]> {
    const out: string[] = [];

    for (const block of blocks) {
      if (++this.count > MAX_BLOCKS) {
        break;
      }

      const { content } = block;

      switch (block.type) {
        case 'child_page':
          out.push('', blockLine(block));
          break;
        case 'child_database':
          out.push(...(await this.database(block.id, depth + 1)));
          continue;
        case 'table_row': {
          // tables often hold "word | translation | transcription": one line per row
          if (!Array.isArray(content.cells)) {
            throw new NotionError(502, 'notion_unreachable');
          }

          out.push(content.cells.map(plain).filter(Boolean).join(' — '));
          break;
        }
        case 'bookmark':
        case 'embed':
        case 'link_preview':
        case 'video':
          if (typeof content.url === 'string' && content.url) {
            out.push(content.url);
          }

          break;
        case 'divider':
          out.push('');
          break;
        default:
          if (content.rich_text != null) {
            out.push(plain(content.rich_text));
          }
      }

      if (block.hasChildren && depth < MAX_DEPTH) {
        out.push(...(await this.lines(await children(block.id), depth + 1)));
      }
    }

    return out;
  }

  // Every row of a database as its own part: the title line (a lesson heading), then its page.
  async database(databaseId: string, depth: number): Promise<string[]> {
    const rows: Page[] = [];
    let cursor: string | null = null;

    do {
      const page: List<Page> = await databaseRows(databaseId, cursor);
      rows.push(...page.results);
      cursor = page.nextCursor;
    } while (cursor && rows.length < MAX_ROWS);

    const out: string[] = [];

    for (const [position, row] of rows.entries()) {
      out.push('', rowTitle(row, position));

      if (depth < MAX_DEPTH) {
        out.push(...(await this.lines(await children(row.id), depth + 1)));
      }
    }

    return out;
  }
}

const NOT_A_PAGE = new Set(['notion_validation', 'notion_not_shared']);

const tidy = (lines: string[]) =>
  lines
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

export const readNotion = async (id: string): Promise<{ title: string; text: string }> => {
  const safeId = requireNotionId(id);
  const reader = new Reader();

  try {
    const { title } = normalizePage(await notion(`/pages/${safeId}`));

    return { title, text: tidy(await reader.lines(await children(id), 0)) };
  } catch (error) {
    // A link to a full-page database, whose rows are the lessons. Notion answers "validation
    // error" for a database id on the pages endpoint; "not found" is tried too, in case a
    // database the integration can see is reported that way.
    if (!(error instanceof NotionError) || !NOT_A_PAGE.has(error.message)) {
      throw error;
    }

    try {
      const database = await notion(`/databases/${safeId}`);

      return { title: plain(database.title), text: tidy(await reader.database(id, 0)) };
    } catch (databaseError) {
      // neither a page nor a database the app can read: report the first, clearer problem
      throw error.message === 'notion_not_shared' ? error : databaseError;
    }
  }
};

const paragraph = (text: string, type = 'paragraph') => ({
  object: 'block',
  type,
  // Notion takes at most MAX_TEXT_RUN characters per text run
  [type]: { rich_text: [{ type: 'text', text: { content: text.slice(0, MAX_TEXT_RUN) } }] },
});

const blockLine = ({ type, content }: Block): string => {
  if (type === 'child_page') {
    return typeof content.title === 'string' ? content.title : '';
  }

  return plain(content.rich_text);
};

/** Adds the lines at the end of one lesson: inside its sub-page or database row, or after its
    last block on the page. False when the lesson isn't found at the page's top level. */
export const insertIntoNotionLesson = async (
  id: string,
  target: LessonTarget,
  text: string
): Promise<boolean> => {
  requireNotionId(id);
  const blocks = text
    .trim()
    .split('\n')
    .map((line) => paragraph(line.trimEnd()));

  const add = async (parentId: string, after?: string) => {
    // Notion adds at most BLOCKS_PER_REQUEST blocks per request; later chunks follow the ones just added
    let previous = after;

    for (let start = 0; start < blocks.length; start += BLOCKS_PER_REQUEST) {
      const needsAnchor = !!previous && start + BLOCKS_PER_REQUEST < blocks.length;
      const added = await notion(`/blocks/${encodeURIComponent(parentId)}/children`, {
        method: 'PATCH',
        ignoreResponse: !needsAnchor,
        body: {
          children: blocks.slice(start, start + BLOCKS_PER_REQUEST),
          ...(previous ? { after: previous } : {}),
        },
      });

      if (needsAnchor) {
        const last = Array.isArray(added.results) ? asFields(added.results.at(-1)) : {};

        if (typeof last.id !== 'string' || !last.id) {
          throw new NotionError(502, 'notion_unreachable');
        }

        previous = last.id;
      }
    }
  };

  let topLevel: Block[];

  try {
    topLevel = await children(id);
  } catch (error) {
    if (!(error instanceof NotionError) || error.message !== 'notion_validation') {
      throw error;
    }

    // a database: every row is a lesson
    const rows = await databaseRows(id);
    const titles = rows.results.map(
      (row, position) => rowTitle(row, position).split('\n')[0] ?? ''
    );
    const lesson = findLesson(titles, target);
    const row = lesson && rows.results[lesson.start];

    if (!row) {
      return false;
    }

    await add(row.id);

    return true;
  }

  const lesson = findLesson(topLevel.map(blockLine), target);
  const heading = lesson && topLevel[lesson.start];

  if (!lesson || !heading) {
    return false;
  }

  if (heading.type === 'child_page') {
    await add(heading.id);
  } else {
    const last = lesson.next === null ? undefined : topLevel[lesson.next - 1]?.id;
    await add(id, last);
  }

  return true;
};

// Adds a new lesson (its heading and lines) at the end of a Notion page, or as a row of a lesson database.
export const appendToNotion = async (id: string, text: string): Promise<void> => {
  const safeId = requireNotionId(id);
  const lines = text.split('\n').map((line) => line.trimEnd());
  const headingIndex = lines.findIndex((line) => line.trim());
  const heading = lines[headingIndex]?.trim() ?? '';
  const body = lines.slice(headingIndex + 1).filter((line, index, all) => line || all[index - 1]);

  try {
    // Notion adds at most BLOCKS_PER_REQUEST blocks per request
    const blocks = [paragraph(heading, 'heading_2'), ...body.map((line) => paragraph(line))];

    for (let start = 0; start < blocks.length; start += BLOCKS_PER_REQUEST) {
      await notion(`/blocks/${safeId}/children`, {
        method: 'PATCH',
        ignoreResponse: true,
        body: { children: blocks.slice(start, start + BLOCKS_PER_REQUEST) },
      });
    }
  } catch (error) {
    if (!(error instanceof NotionError) || error.message !== 'notion_validation') {
      throw error;
    }

    const database = await notion(`/databases/${safeId}`);
    const titleName = Object.entries(asFields(database.properties)).find(
      ([, property]) => asFields(property).type === 'title'
    )?.[0];

    if (!titleName) {
      throw error;
    }

    await notion('/pages', {
      method: 'POST',
      ignoreResponse: true,
      body: {
        parent: { database_id: id },
        properties: { [titleName]: { title: [{ text: { content: heading } }] } },
        children: body.slice(0, BLOCKS_PER_REQUEST).map((line) => paragraph(line)),
      },
    });
  }
};
