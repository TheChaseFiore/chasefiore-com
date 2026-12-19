import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// Built once at build time (output: 'static'), so every page the site makes,
// including each collection entry, is listed without a hand-kept file.
const staticPaths = [
  '/',
  '/portfolio/',
  '/projects/',
  '/projects/audio-mastering/',
  '/projects/photography/',
  '/resume/',
  '/contact/',
];

const collectionRoutes = [
  ['portfolio', '/portfolio/'],
  ['lighting-design', '/projects/lighting-design/'],
  ['drawing', '/projects/drawing/'],
  ['programing', '/projects/programing/'],
] as const;

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://www.chasefiore.com');
  const paths = [...staticPaths];
  for (const [name, prefix] of collectionRoutes) {
    const entries = await getCollection(name);
    for (const entry of entries) paths.push(`${prefix}${entry.id}/`);
  }
  const urls = paths
    .map((p) => `  <url>\n    <loc>${new URL(p, base).href}</loc>\n  </url>`)
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
