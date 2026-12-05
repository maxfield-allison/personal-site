import type { APIRoute } from 'astro';
import { jsonFeed } from '../../lib/notes-feed';

export const GET: APIRoute = async ({ site }) =>
  new Response(JSON.stringify(await jsonFeed(site ?? new URL('https://maxfieldallison.com')), null, 2) + '\n', {
    headers: { 'Content-Type': 'application/feed+json; charset=utf-8' },
  });
