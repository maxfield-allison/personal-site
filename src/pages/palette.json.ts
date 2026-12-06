import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { readdirSync } from 'node:fs';
import { join, relative } from 'node:path';

// The list /js/palette.js searches: every page, project study and note, built
// at build time into one small same-origin file. Each item is { t: title,
// u: path, k: kind, g: extra words the search also reads }. Drafts are left out
// by the same rule the pages themselves use.

type Item = { t: string; u: string; k: string; g?: string[] };

// The fixed pages, in the order the empty palette lists them. A page added
// under src/pages must be added here too: the check below fails the build when
// the two lists disagree, so a new page cannot be missing from the palette.
const PAGES: Record<string, Omit<Item, 'u'>> = {
  '/': { t: 'Home', k: 'Page', g: ['start', 'front page'] },
  '/about': { t: 'About', k: 'Page', g: ['biography', 'who'] },
  '/projects': { t: 'Work', k: 'Page', g: ['projects', 'case studies'] },
  '/uses': { t: 'Uses', k: 'Page', g: ['tools', 'setup', 'hardware'] },
  '/resume': { t: 'Résumé', k: 'Page', g: ['cv', 'experience', 'jobs'] },
  '/notes': { t: 'Notes', k: 'Page', g: ['field notes', 'writing'] },
};

// Routes the page tree really contains: .astro files without a dynamic
// segment, minus the 404 page and the unlinked /prototypes pages. Dynamic routes
// come from the collections below.
function builtRoutes(): string[] {
  const root = join(process.cwd(), 'src/pages');
  const found: string[] = [];
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (entry.name.endsWith('.astro') && !path.includes('[')) {
        const route = '/' + relative(root, path).replace(/\.astro$/, '').replace(/(^|\/)index$/, '');
        if (route !== '/404' && !route.startsWith('/prototypes/')) found.push(route.replace(/\/$/, '') || '/');
      }
    }
  };
  walk(root);
  return found;
}

function checkPageList() {
  const built = new Set(builtRoutes());
  const listed = new Set(Object.keys(PAGES));
  const missing = [...built].filter((route) => !listed.has(route));
  const stale = [...listed].filter((route) => !built.has(route));
  if (missing.length || stale.length) {
    throw new Error(
      `palette.json: PAGES in src/pages/palette.json.ts disagrees with src/pages. ` +
        `Add: ${missing.join(', ') || 'nothing'}. Remove: ${stale.join(', ') || 'nothing'}.`,
    );
  }
}

export const GET: APIRoute = async () => {
  checkPageList();

  const projects = (await getCollection('projects', ({ data }) => !data.draft)).sort(
    (a, b) => a.data.order - b.data.order,
  );
  const notes = (await getCollection('notes', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );

  const items: Item[] = [
    ...Object.entries(PAGES).map(([u, page]) => ({ ...page, u })),
    ...projects.map(({ id, data }) => ({
      t: data.title,
      u: `/projects/${id}`,
      k: 'Project',
      g: [...(data.kind ? [data.kind] : []), ...data.stack],
    })),
    ...notes.map(({ id, data }) => ({ t: data.title, u: `/notes/${id}`, k: 'Note', g: [] })),
  ];

  const body = {
    site: 'maxfieldallison.com',
    search: null,
    other: { title: 'probablyfine.dev', url: 'https://probablyfine.dev/' },
    items,
  };
  return new Response(JSON.stringify(body), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
