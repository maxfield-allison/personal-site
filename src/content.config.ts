import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Project case studies. One MDX/Markdown file per project in src/content/projects/.
// This is the canonical structure the site renders project cards and detail pages from.
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    // The case study's own opening line, when it reads differently from the
    // card summary, and the description search results and shares show.
    lead: z.string().optional(),
    description: z.string().optional(),
    // The kicker above the study's title. Falls back to `kind`.
    eyebrow: z.string().optional(),
    // Who did what. `role` is the short form on cards and exhibits; the study
    // may say more under its title, before the illustration.
    role: z.string().optional(),
    studyRole: z.string().optional(),
    // A project license is independent of the portfolio site's code license.
    license: z.string().url().optional(),
    // Short classifier shown on cards and exhibits, e.g. "DNS reconciliation".
    kind: z.string().optional(),
    // Where the work stands, shown as a labelled status light wherever the
    // project appears. `state` is the short plain-words detail beside it.
    signal: z.enum(['live', 'done', 'testing']).default('done'),
    state: z.string().optional(),
    // The study's status detail when it says more than the card does.
    studyState: z.string().optional(),
    // The at-a-glance figure: the case study's point as a small diagram, so a
    // reader gets it without opening the page. `flow` and `timeline` read left
    // to right, `layers` top to bottom, and `before-after` is two tracks.
    glance: z
      .object({
        kind: z.enum(['fan', 'gate', 'pages', 'flow', 'before-after', 'timeline', 'layers']),
        caption: z.string(),
        tracks: z.array(
          z.object({
            name: z.string().optional(),
            steps: z.array(
              z.object({
                when: z.string().optional(),
                title: z.string(),
                lines: z.array(z.string()).default([]),
                key: z.boolean().default(false),
              }),
            ),
          }),
        ),
        facts: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
      })
      .optional(),
    stack: z.array(z.string()).default([]),
    problem: z.string().optional(),
    outcome: z.string().optional(),
    links: z
      .array(
        z.object({
          label: z.string(),
          // Absolute, or a path under public/ for a file this site hosts.
          url: z.string().refine((u) => u.startsWith('/') || URL.canParse(u)),
          // A supporting link, shown as a chip with no host beside it.
          secondary: z.boolean().default(false),
          // Send no click event for this link (the Workshop is not tracked).
          untracked: z.boolean().default(false),
        }),
      )
      .default([]),
    featured: z.boolean().default(false),
    order: z.number().default(999),
    date: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

// Blog posts. One MDX/Markdown file per post in src/content/posts/.
const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// Field notes. Short incident write-ups: what broke, what was diagnosed, what
// changed afterwards. Shorter and tighter than a case study, and capped at three
// on the site at a time (see the content pipeline in the brain vault).
const notes = defineCollection({
  loader: glob({ base: './src/content/notes', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, notes };
