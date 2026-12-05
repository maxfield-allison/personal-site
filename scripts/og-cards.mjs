// Which share cards the site needs, worked out from its own source. Used by
// the generator (gen-page-og.mjs) and the build guard (check-og.mjs), so the
// two cannot disagree. Dependency-free: it runs in prebuild before anything
// else is trusted.
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

export const PROJECTS_DIR = 'src/content/projects';
export const OUT_DIR = 'public/og';

// Pages name their card with ogCard('name'); the project page names it from
// the project id, so every published project needs one too.
const PAGE_DIRS = ['src/pages', 'src/layouts', 'src/components'];
const NAMED_CARD = /ogCard\(\s*'([a-z0-9-]+)'\s*\)/g;

async function sourceFiles(dir) {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) found.push(...(await sourceFiles(path)));
    else if (/\.(astro|ts|mjs)$/.test(entry.name)) found.push(path);
  }
  return found;
}

/** Cards that pages name directly, such as 'home' or '404'. */
export async function staticCardNames() {
  const names = new Set();
  for (const dir of PAGE_DIRS) {
    for (const file of await sourceFiles(dir)) {
      for (const match of (await readFile(file, 'utf8')).matchAll(NAMED_CARD)) names.add(match[1]);
    }
  }
  return [...names].sort();
}

/** Every project file with its id and whether its frontmatter says `draft: true`. */
export async function projectFiles() {
  const files = (await readdir(PROJECTS_DIR, { withFileTypes: true }))
    .filter((entry) => entry.isFile() && /\.mdx?$/.test(entry.name));
  const projects = [];
  for (const { name } of files) {
    const text = await readFile(join(PROJECTS_DIR, name), 'utf8');
    const block = text.match(/^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/)?.[1] ?? '';
    projects.push({
      id: name.replace(/\.mdx?$/, ''),
      file: join(PROJECTS_DIR, name),
      draft: /^draft:[ \t]*true\b/m.test(block),
    });
  }
  return projects;
}

/** Every card the published site references. */
export async function expectedCardNames() {
  const published = (await projectFiles()).filter(({ draft }) => !draft).map(({ id }) => id);
  return new Set([...(await staticCardNames()), ...published]);
}
