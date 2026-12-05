import { getCollection } from 'astro:content';

// The published notes, newest first, shaped for the two feeds. Drafts are left
// out by the same rule the notes page uses.
export const FEED_TITLE = 'Notes · Maxfield Allison';
export const FEED_DESCRIPTION = 'Short notes from Maxfield Allison\'s work.';
const AUTHOR = 'Maxfield Allison';

export async function feedItems(site: URL) {
  const notes = (await getCollection('notes', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );
  return notes.map((note) => ({
    id: new URL(`/notes/${note.id}`, site).href,
    title: note.data.title,
    summary: note.data.summary,
    date: note.data.date,
  }));
}

const xml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function rssFeed(site: URL): Promise<string> {
  const items = await feedItems(site);
  const home = new URL('/notes', site).href;
  const self = new URL('/notes/rss.xml', site).href;
  const newest = items[0]?.date;
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '<channel>',
    `<title>${xml(FEED_TITLE)}</title>`,
    `<link>${xml(home)}</link>`,
    `<description>${xml(FEED_DESCRIPTION)}</description>`,
    '<language>en-us</language>',
    ...(newest ? [`<lastBuildDate>${newest.toUTCString()}</lastBuildDate>`] : []),
    `<atom:link href="${xml(self)}" rel="self" type="application/rss+xml" />`,
    ...items.map((i) =>
      [
        '<item>',
        `<title>${xml(i.title)}</title>`,
        `<link>${xml(i.id)}</link>`,
        `<guid isPermaLink="true">${xml(i.id)}</guid>`,
        `<pubDate>${i.date.toUTCString()}</pubDate>`,
        `<description>${xml(i.summary)}</description>`,
        '</item>',
      ].join(''),
    ),
    '</channel>',
    '</rss>',
    '',
  ].join('\n');
}

export async function jsonFeed(site: URL) {
  const items = await feedItems(site);
  return {
    version: 'https://jsonfeed.org/version/1.1',
    title: FEED_TITLE,
    home_page_url: new URL('/notes', site).href,
    feed_url: new URL('/notes/feed.json', site).href,
    description: FEED_DESCRIPTION,
    language: 'en-US',
    authors: [{ name: AUTHOR, url: site.href }],
    items: items.map((i) => ({
      id: i.id,
      url: i.id,
      title: i.title,
      summary: i.summary,
      date_published: i.date.toISOString(),
      authors: [{ name: AUTHOR }],
    })),
  };
}
