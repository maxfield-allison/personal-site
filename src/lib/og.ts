import shareCards from '../data/share-cards.json';

// Social scrapers cache by image URL. Bump with a change to a card.
export const OG_VERSION = '7';

/** Site-relative URL of a page's share card, e.g. ogCard('about'). */
export const ogCard = (name: string) => `/og/${name}.png?v=${OG_VERSION}`;

/** Text on the card itself, which can differ from the page title. */
export function ogCardAlt(pathname: string) {
  const name = pathname.match(/^\/og\/([a-z0-9-]+)\.png$/)?.[1];
  if (!name || !Object.hasOwn(shareCards, name)) return undefined;
  const { title, subtitle } = shareCards[name as keyof typeof shareCards];
  // A newline in the card text is a line break on the image, a space in prose.
  return `${title.replace(/\.$/, '')} · ${subtitle}`.replace(/\s*\n\s*/g, ' ');
}
