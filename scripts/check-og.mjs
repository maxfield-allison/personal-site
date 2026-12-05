// Fail the build when the committed share cards and the pages disagree.
//
// The cards in public/og are drawn by `pnpm og:pages` and committed, so a
// reviewed image does not change because a font or library did. This is the
// cheap half of that promise: every card a page references exists, and no
// committed card is left without a page (a draft project does not count as a
// page). It does not check that a card shows the current copy; redraw with
// `pnpm og:pages` after changing a title, summary or eyebrow.
//
// Runs from prebuild.
import { readdir } from 'node:fs/promises';
import { OUT_DIR, expectedCardNames } from './og-cards.mjs';

const expected = await expectedCardNames();
const committed = new Set(
  (await readdir(OUT_DIR).catch(() => []))
    .filter((name) => name.endsWith('.png'))
    .map((name) => name.slice(0, -'.png'.length)),
);

const missing = [...expected].filter((name) => !committed.has(name)).sort();
const orphaned = [...committed].filter((name) => !expected.has(name)).sort();

if (missing.length || orphaned.length) {
  for (const name of missing) console.error(`share cards: a page references /og/${name}.png but ${OUT_DIR}/${name}.png is not committed`);
  for (const name of orphaned) console.error(`share cards: ${OUT_DIR}/${name}.png has no published page`);
  console.error('Run `pnpm og:pages`, review the images, and commit the result.');
  process.exit(1);
}
console.log(`share cards: ${expected.size} pages, ${committed.size} committed cards`);
