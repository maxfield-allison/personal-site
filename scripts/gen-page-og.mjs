// Publish the fixed share imagery and render cards for new case studies.
// public/og is generated. The checked-in cards keep their encoding and
// typography across hosts with different font and image libraries.
import { copyFile, mkdir, readFile, readdir, unlink } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { load } from 'js-yaml';
import sharp from 'sharp';
import shareCards from '../src/data/share-cards.json' with { type: 'json' };

const PROJECTS_DIR = 'src/content/projects';
const OUT_DIR = 'public/og';
const SOURCE_DIR = 'src/assets/share-cards';

function frontmatter(md) {
  const block = md.match(/^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/);
  return block ? load(block[1]) : null;
}

function wrap(text, maxChars = 40, maxLines = 2) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = '';
  for (const w of words) {
    if ((line + ' ' + w).trim().length > maxChars && line) {
      lines.push(line.trim());
      line = w;
    } else {
      line = (line + ' ' + w).trim();
    }
  }
  if (line) lines.push(line.trim());
  if (lines.length > maxLines) {
    lines.length = maxLines;
    lines[maxLines - 1] = lines[maxLines - 1].replace(/\.*$/, '') + '...';
  }
  return lines;
}

function escapeXml(s) {
  return s.replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c]);
}

// The card follows the site: a dark frame over the arrival photograph, a sage
// kicker with its rule, a heavy sans title and a status light at the foot.
// Text is drawn on a transparent layer and composited over the photo, so the
// photo never passes through librsvg.
//
// Fonts are the ones fontconfig can see inside the build container
// (ttf-dejavu), not the site's webfonts: librsvg resolves by family name
// against installed system fonts. DejaVu Sans Bold stands in for Archivo.
const SANS = "'DejaVu Sans', 'Liberation Sans', sans-serif";
const MONO = "'DejaVu Sans Mono', 'Liberation Mono', monospace";
const PHOTO = 'public/images/arrival/hybrid-wide-1600.webp';

function svg({ title, subtitle }) {
  // Widths are set for DejaVu Sans Bold, about 0.63em a character: one line
  // of up to 20 characters at 76px, otherwise two of up to 30 at 60px.
  const titleLines = title.length <= 20 ? [title] : wrap(title, 30, 2);
  const titleSize = titleLines.length > 1 ? 60 : 76;
  const titleTop = 250;
  const titleText = titleLines
    .map((l, i) => `<text x="80" y="${titleTop + i * (titleSize + 6)}" font-family="${SANS}" font-size="${titleSize}" font-weight="700" letter-spacing="-2" fill="#f2f3f1">${escapeXml(l)}</text>`)
    .join('\n  ');
  const subTop = titleTop + (titleLines.length - 1) * (titleSize + 6) + 70;
  const subText = wrap(subtitle, 50, 2)
    .map((l, i) => `<text x="80" y="${subTop + i * 46}" font-family="${SANS}" font-size="32" fill="#c3c8c2">${escapeXml(l)}</text>`)
    .join('\n  ');
  return `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#0e0f11" stop-opacity="0.97"/>
      <stop offset="0.48" stop-color="#0e0f11" stop-opacity="0.86"/>
      <stop offset="1" stop-color="#0e0f11" stop-opacity="0.25"/>
    </linearGradient>
    <linearGradient id="foot" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.6" stop-color="#0e0f11" stop-opacity="0"/>
      <stop offset="1" stop-color="#0e0f11" stop-opacity="0.9"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#fade)"/>
  <rect width="1200" height="630" fill="url(#foot)"/>
  <rect x="80" y="129" width="36" height="2" fill="#a4d2ae"/>
  <text x="132" y="138" font-family="${MONO}" font-size="22" letter-spacing="4" fill="#a4d2ae">MAXFIELDALLISON.COM</text>
  ${titleText}
  ${subText}
  <circle cx="88" cy="548" r="7" fill="#a4d2ae"/>
  <circle cx="88" cy="548" r="13" fill="#a4d2ae" fill-opacity="0.2"/>
  <text x="112" y="556" font-family="${MONO}" font-size="22" fill="#d9ddd8">Architecture / Platforms / Open source</text>
</svg>`;
}

let photo;
async function card(entry, out) {
  photo ??= await sharp(PHOTO).resize(1200, 630, { fit: 'cover', position: 'right' }).modulate({ brightness: 0.85 }).toBuffer();
  await sharp(photo)
    .composite([{ input: Buffer.from(svg(entry)) }])
    .png()
    .toFile(out);
}

const files = (await readdir(PROJECTS_DIR, { withFileTypes: true }))
  .filter((entry) => entry.isFile() && /\.mdx?$/.test(entry.name));
const projects = [];
const projectNames = new Set();
for (const { name } of files) {
  const data = frontmatter(await readFile(join(PROJECTS_DIR, name), 'utf8'));
  const id = basename(name).replace(/\.mdx?$/, '');
  projectNames.add(id);
  if (!data?.title || data.draft === true) continue;
  projects.push({ id, title: data.title, subtitle: data.summary ?? '' });
}

const published = new Set(projects.map(({ id }) => id));
const staticCards = ['404', 'about', 'home', 'notes', 'projects', 'resume', 'uses'];
const activeCards = new Set([...staticCards, ...published]);
await mkdir(OUT_DIR, { recursive: true });

// Only delete files the generator can identify as its own: cards for a known
// project that is still in the source tree and the retired Pets card.
for (const id of [...projectNames, 'pets']) {
  if (activeCards.has(id)) continue;
  try {
    await unlink(join(OUT_DIR, id + '.png'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}

for (const id of staticCards) {
  await copyFile(join(SOURCE_DIR, id + '.png'), join(OUT_DIR, id + '.png'));
}
for (const project of projects) {
  const { id } = project;
  const dest = join(OUT_DIR, id + '.png');
  if (Object.hasOwn(shareCards, id)) {
    await copyFile(join(SOURCE_DIR, id + '.png'), dest);
  } else {
    await card(project, dest);
  }
}
console.log(`Published ${activeCards.size} share cards`);
