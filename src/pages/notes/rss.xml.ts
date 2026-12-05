import type { APIRoute } from 'astro';
import { rssFeed } from '../../lib/notes-feed';

export const GET: APIRoute = async ({ site }) =>
  new Response(await rssFeed(site ?? new URL('https://maxfieldallison.com')), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
