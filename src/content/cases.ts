/*
 * The case studies: which story projects to feature, in what order, and how to present them.
 * Only presentation lives here (tone, icon, headline, teaser, which outcome leads the card).
 * Headlines lead with the change, in the reader's words; teasers say who it was for, what changed, and how.
 * Everything factual is read from the career story, so the site cannot drift from it.
 * Adding a case is one entry in `featured`, keyed by the project's slug in the story.
 */
import {
  chapterOf, contextOf, familySlugs, getOutcome, getProject, links, outcomesFor, ownerProject,
  skillName, skillsFor, techName, technologiesFor, timeframeOf, titleOf,
  type Entity, type Outcome, type RawChapter,
} from './career';
import type { CaseNarrative } from './narrative';
import { devToolsNarrative } from './devToolsCase';
import { skillSystemNarrative } from './skillSystemCase';
import { dianNarrative } from './dianCase';
import { designSystemNarrative } from './designSystemCase';
import type { StockTone } from '../types';

type Icon = 'sheet' | 'filter' | 'tools' | 'shield' | 'layers';

interface Featured {
  project: string;
  tone: StockTone;
  icon: Icon;
  headline: string;
  /** Two or three words for the case switcher, where the full headline would not fit on a phone. */
  short: string;
  teaser: string;
  /** Outcome slug shown on the card and first on the page. */
  lead: string;
  /** Written outcome for the card instead of the lead number, when that number already appears on Home. */
  cardOutcome?: string;
  narrative?: CaseNarrative;
}

/* Order is the reading order, from interface craft to the most human story (Portfolio Story Journey doc). The teammate case leads. */
const featured: Featured[] = [
  {
    project: 'oshop-dev-tools', tone: 'clay', icon: 'tools', lead: 'oshop-update-time',
    headline: 'The side project my whole team now works in',
    short: 'Team tools',
    teaser: 'My team edited long template files by hand, where one typo was easy to miss. I built a tool anyone in the organization can use: fill in a form, see it live, copy accessible HTML that pastes straight in.',
    narrative: devToolsNarrative,
  },
  {
    project: 'ai-migration-skill-system', tone: 'paper', icon: 'filter', lead: 'skill-corrections',
    headline: 'Teaching an AI the rules of an unfinished platform',
    short: 'AI skill system',
    teaser: "Old retail pages break on the new platform, and an AI left alone improvises. I wrote the platform's rules into skills it follows (structure, brand, accessible images, exact-match links), so every migrated block comes out consistent.",
    cardOutcome: 'Fewer corrections per block, links never guessed (self-reported)',
    narrative: skillSystemNarrative,
  },
  {
    project: 'react-portfolio', tone: 'teal', icon: 'layers', lead: 'portfolio-a11y-violations',
    headline: 'A design system that proves itself on its own portfolio',
    cardOutcome: 'Every number on the site is read from one data file, never retyped',
    short: 'Design system',
    teaser: 'Robinsk8a, my own design system (Moonlit and Daylight themes, card-stock components, a night-forest journey), built into this React site, which reads every fact from my career data.',
    narrative: designSystemNarrative,
  },
  {
    project: 'dian-validation-scraper', tone: 'clay', icon: 'shield', lead: 'dian-time',
    headline: 'Three days of tax-ID checks, done in under an hour',
    short: 'Tax-ID checks',
    teaser: "Built for my sister's accounting work: it checks each client ID against Colombia's tax authority (DIAN) and flags names that don't match. Retired when DIAN added a bot check, rather than bypass it.",
    narrative: dianNarrative,
  },
];

export interface RelatedLink { slug: string; title: string; why?: string; to?: string }

export interface Case {
  slug: string;
  to: string;
  number: string;
  kicker: string;
  tone: StockTone;
  icon: Icon;
  headline: string;
  short: string;
  teaser: string;
  project: Entity;
  name: string;
  timeframe: string;
  place: string;
  role?: string;
  status?: string;
  technologies: string[];
  skills: string[];
  outcomes: Outcome[];
  lead?: Outcome;
  chapter?: RawChapter;
  related: RelatedLink[];
  narrative?: CaseNarrative;
  cardOutcome?: string;
}

export const caseRoute = (slug: string) => `/work/${slug}`;

const featuredSlugs = new Set(featured.map((f) => f.project));

/** Story links from or to this project (or its parts), shown as "same pattern" style cross-references. */
function relatedTo(project: Entity): RelatedLink[] {
  const own = new Set(familySlugs(project));
  const others = new Map<string, string | undefined>();
  links.forEach((l) => {
    // Links between two parts of the same project are internal; skip them.
    if (own.has(l.from) === own.has(l.to)) return;
    const other = own.has(l.from) ? l.to : l.from;
    if (!others.has(other)) others.set(other, l.why);
  });
  return [...others].map(([slug, why]) => {
    const owner = ownerProject(slug)?.slug;
    const linked = owner && featuredSlugs.has(owner) && owner !== project.slug ? featured.find((f) => f.project === owner) : undefined;
    // A link to a case uses the case's headline, as everywhere else on the site.
    return linked ? { slug, title: linked.headline, why, to: caseRoute(linked.project) } : { slug, title: titleOf(slug), why };
  });
}

const sentence = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const cases: Case[] = featured.flatMap((f, i) => {
  const project = getProject(f.project);
  // A slug the story no longer has drops the case instead of breaking the page.
  if (!project) return [];
  const { place, role } = contextOf(project);
  const number = String(i + 1).padStart(2, '0');
  return [{
    slug: project.slug,
    to: caseRoute(project.slug),
    number,
    kicker: `Case study ${number}`,
    tone: f.tone,
    icon: f.icon,
    headline: f.headline,
    short: f.short,
    teaser: f.teaser,
    project,
    name: project.title ?? project.slug,
    timeframe: timeframeOf(project),
    place,
    role,
    status: project.status ? sentence(project.status) : undefined,
    technologies: technologiesFor(project).map(techName),
    skills: skillsFor(project).map(skillName),
    outcomes: outcomesFor(project),
    lead: getOutcome(f.lead),
    chapter: chapterOf(project.slug),
    related: relatedTo(project),
    narrative: f.narrative,
    cardOutcome: f.cardOutcome,
  }];
});

export const getCase = (slug: string | undefined) => cases.find((c) => c.slug === slug);
