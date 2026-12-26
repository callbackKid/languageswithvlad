import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { type Plugin } from 'vite';

// Share crawlers read the initial HTML before React runs. Use the production domain on previews too.
const publicOrigin = () => {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  const url = new URL(
    process.env.SITE_ORIGIN ?? (host ? `https://${host}` : 'http://localhost:4173')
  );

  if (url.protocol !== 'https:' && url.hostname !== 'localhost') {
    throw new Error('SITE_ORIGIN must be an HTTPS URL.');
  }

  return url.origin;
};

export const publicPages = (): Plugin => ({
  name: 'public-pages',
  apply: 'build',
  writeBundle({ dir }) {
    if (!dir) {
      throw new Error('A build directory is required for public pages.');
    }

    const origin = publicOrigin();
    const entry = join(dir, 'index.html');
    const html = readFileSync(entry, 'utf8');
    const pageUrl = origin + '/level-test';
    const title = 'French level test (A1–B1) | Cahier de français';
    const description =
      'Check your French grammar and vocabulary in six free tests. See which topics to practise next.';
    const levelTest = html
      .replace(/<title>.*?<\/title>/u, `<title>${title}</title>`)
      .replace(/((?:og|twitter):title" content=")[^"]+"/gu, `$1${title}"`)
      .replace(/(description"\s+content=")[^"]+"/gu, `$1${description}"`)
      .replaceAll('content="/icon-512.png"', `content="${origin}/level-test.png"`)
      .replace('content="summary"', 'content="summary_large_image"')
      .replace('</head>', `<meta property="og:url" content="${pageUrl}" /></head>`);

    writeFileSync(
      entry,
      html.replaceAll('content="/icon-512.png"', `content="${origin}/icon-512.png"`)
    );
    writeFileSync(join(dir, 'level-test.html'), levelTest);
    // The home route opens a notebook by default. Only the standalone test is public.
    writeFileSync(
      join(dir, 'sitemap.xml'),
      `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${pageUrl}</loc></url></urlset>
`
    );
    const robots = join(dir, 'robots.txt');
    writeFileSync(robots, readFileSync(robots, 'utf8') + `\nSitemap: ${origin}/sitemap.xml\n`);
  },
});
