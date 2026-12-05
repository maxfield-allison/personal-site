// Draw the 1200x630 share cards into public/og. Run it by hand, `pnpm og:pages`,
// when a card's words change, then review the images and commit them: the
// build does not redraw them, so a font or library change cannot alter a
// reviewed card unseen. `pnpm check:og` (also part of prebuild) fails when a
// page and its committed card go out of step.
//
// Title and subtitle come from src/data/share-cards.json. The footer line is
// existing site copy: a project's `eyebrow` (or its `kind`), and for the other
// pages the eyebrow or kicker printed on the page itself.
import { mkdir, readFile, unlink } from 'node:fs/promises';
import { join } from 'node:path';
import { load } from 'js-yaml';
import sharp from 'sharp';
import shareCards from '../src/data/share-cards.json' with { type: 'json' };
import { OUT_DIR, projectFiles, staticCardNames } from './og-cards.mjs';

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

// The footer is one line of 22px monospace (0.6em a character) that starts at
// x=112 and must stay inside the 80px margin on the right. Never truncate it:
// a longer line needs a shorter source string.
const FOOTER_MAX_CHARS = Math.floor((1120 - 112) / (22 * 0.6));

function svg({ title, subtitle, footer }) {
  // Widths are set for DejaVu Sans Bold, about 0.63em a character: one line
  // of up to 20 characters at 76px, otherwise two of up to 30 at 60px.
  // A newline in the JSON text is a chosen line break; otherwise the text wraps.
  const titleLines = title.includes('\n') ? title.split('\n') : title.length <= 20 ? [title] : wrap(title, 30, 2);
  const titleSize = titleLines.length > 1 ? 60 : 76;
  const titleTop = 250;
  const titleText = titleLines
    .map((l, i) => `<text x="80" y="${titleTop + i * (titleSize + 6)}" font-family="${SANS}" font-size="${titleSize}" font-weight="700" letter-spacing="-2" fill="#f2f3f1">${escapeXml(l)}</text>`)
    .join('\n  ');
  const subTop = titleTop + (titleLines.length - 1) * (titleSize + 6) + 70;
  const subLines = subtitle.includes('\n') ? subtitle.split('\n') : wrap(subtitle, 50, 2);
  const subText = subLines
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
  <text x="112" y="556" font-family="${MONO}" font-size="22" fill="#d9ddd8">${escapeXml(footer)}</text>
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

const projects = [];
for (const { id, file, draft } of await projectFiles()) {
  if (draft) continue;
  const data = frontmatter(await readFile(file, 'utf8'));
  if (!data?.title) continue;
  const footer = data.eyebrow ?? data.kind;
  if (!footer) throw new Error(`${file} needs an eyebrow or kind for its card footer`);
  const override = shareCards[id] ?? {};
  projects.push({
    id,
    title: override.title ?? data.title,
    subtitle: override.subtitle ?? data.summary ?? '',
    footer,
  });
}

const staticCards = [];
for (const id of await staticCardNames()) {
  const entry = shareCards[id];
  if (!entry?.footer) throw new Error(`src/data/share-cards.json needs a title, subtitle and footer for "${id}"`);
  staticCards.push({ id, ...entry });
}

const cards = [...staticCards, ...projects];
for (const { id, footer } of cards) {
  if (footer.length > FOOTER_MAX_CHARS) {
    throw new Error(`The footer for "${id}" is ${footer.length} characters; the card fits ${FOOTER_MAX_CHARS}: ${footer}`);
  }
}

await mkdir(OUT_DIR, { recursive: true });

// Only delete files the generator can identify as its own: cards for a project
// that is still in the source tree but is held as a draft, and the retired
// Pets card.
const active = new Set(cards.map(({ id }) => id));
for (const { id } of [...(await projectFiles()), { id: 'pets' }]) {
  if (active.has(id)) continue;
  try {
    await unlink(join(OUT_DIR, id + '.png'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}

for (const entry of cards) await card(entry, join(OUT_DIR, entry.id + '.png'));
console.log(`Drew ${cards.length} share cards into ${OUT_DIR}`);
