// Astro emits a minimal refresh document for retired case studies. Copy the
// destination metadata so a crawler that stops there sees the current card.
import { readFile, writeFile } from 'node:fs/promises';

const path = 'dist/projects/this-site.html';
const redirect = await readFile(path, 'utf8');
const projects = await readFile('dist/projects.html', 'utf8');
const tags = projects.match(/<meta (?:property="og:|name="twitter:)[^>]+>/g);
if (!tags?.length || !redirect.includes('url=/projects"')) {
  throw Error('Check the retired case study redirect and its destination');
}
await writeFile(path, redirect.replace('<title>', tags.join('\n') + '\n<title>'));
