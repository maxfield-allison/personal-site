// Refresh src/data/releases.json from GitHub's public releases API.
//
// The case studies show each project's recent releases from this committed
// file, so a build never depends on the network. Run `pnpm releases:refresh`
// after publishing a release, review the diff and commit it.
//
// Per project with a GitHub repository in its links: the 8 most recent
// releases, drafts and prereleases skipped unless nothing else exists. A repo
// with no releases falls back to dated tags; with neither, it is left out.
// Requests carry no credentials and a generic User-Agent.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';

const ROOT = new URL('../', import.meta.url);
const PROJECTS = new URL('src/content/projects/', ROOT);
const OUT = fileURLToPath(new URL('src/data/releases.json', ROOT));
const LIMIT = 8;
const HEADERS = { Accept: 'application/vnd.github+json', 'User-Agent': 'site-build' };

async function api(path) {
  const res = await fetch(`https://api.github.com${path}`, { headers: HEADERS, signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
  return res.json();
}

/** The project's own repository: the link labelled GitHub, as the study page reads it. */
function repoOf(data) {
  const link = (data.links ?? []).find((l) => l.label === 'GitHub' && /github\.com/i.test(l.url));
  const m = link?.url.match(/github\.com\/([^/]+)\/([^/#?]+)/i);
  return m ? { owner: m[1], repo: m[2].replace(/\.git$/, '') } : null;
}

async function releasesFor({ owner, repo }) {
  const all = await api(`/repos/${owner}/${repo}/releases?per_page=100`);
  const published = all.filter((r) => !r.draft && r.published_at);
  const stable = published.filter((r) => !r.prerelease);
  const pick = stable.length ? stable : published;
  if (pick.length) {
    return pick
      .sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at))
      .slice(0, LIMIT)
      .map((r) => ({ version: r.tag_name, date: r.published_at.slice(0, 10), url: r.html_url }));
  }
  // No releases: tags count only when they carry a date, taken from the commit.
  const tags = await api(`/repos/${owner}/${repo}/tags?per_page=${LIMIT}`);
  const dated = [];
  for (const t of tags) {
    const c = await api(`/repos/${owner}/${repo}/commits/${t.commit.sha}`);
    const date = c.commit?.committer?.date ?? c.commit?.author?.date;
    if (date) dated.push({ version: t.name, date: date.slice(0, 10), url: `https://github.com/${owner}/${repo}/releases/tag/${encodeURIComponent(t.name)}` });
  }
  return dated.sort((a, b) => b.date.localeCompare(a.date)).slice(0, LIMIT);
}

const result = {};
for (const file of (await readdir(PROJECTS)).filter((f) => /\.mdx?$/.test(f)).sort()) {
  const text = await readFile(new URL(file, PROJECTS), 'utf8');
  const front = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!front) continue;
  const data = yaml.load(front[1]);
  const repo = data && repoOf(data);
  if (!repo || data.draft) continue;
  const id = file.replace(/\.mdx?$/, '');
  const releases = await releasesFor(repo);
  console.log(`${id}: ${releases.length} release${releases.length === 1 ? '' : 's'} from ${repo.owner}/${repo.repo}`);
  if (releases.length) result[id] = releases;
}

await writeFile(OUT, JSON.stringify(result, null, 2) + '\n');
