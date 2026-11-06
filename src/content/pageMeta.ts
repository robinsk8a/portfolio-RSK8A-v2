/*
 * Link previews, one per address. LinkedIn, Slack and search crawlers do not run JavaScript, so each page
 * needs its own title, description and image in the HTML itself. vite.config.ts reads this list at build
 * time and writes one index.html per path; Vercel serves those files before the SPA rewrite.
 * Copy comes from the same content files as the pages, so a preview can't drift from its page.
 */
import { cases } from './cases';
import { casesIntro, contact } from './site';
import { throughLine } from './story';

export interface PageMeta { path: string; title: string; description: string; image?: string; imageAlt?: string }

const name = 'Robinson Ochoa';

export const pageMeta: PageMeta[] = [
  { path: '/work', title: `Work · ${name}`, description: casesIntro.line },
  { path: '/story', title: `Story · ${name}`, description: throughLine },
  { path: '/evidence', title: `Evidence graph · ${name}`, description: 'Every claim, tied to the work that proves it: each outcome, the project behind it, and the skills and tools that project used.' },
  { path: '/contact', title: `Contact · ${name}`, description: contact.page.lead },
  ...cases.map((c) => ({
    path: c.to,
    title: `${c.headline} · ${name}`,
    description: c.teaser,
    image: `/og/${c.slug}.jpg`,
    imageAlt: `Case study ${c.number}: ${c.headline}`,
  })),
];
