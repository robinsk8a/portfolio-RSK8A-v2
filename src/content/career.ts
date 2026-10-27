/*
 * Read-only access to career-story.v1.json, shaped like a small API.
 * Pages and other content modules ask this file for facts (projects, outcomes, names, chapters)
 * instead of copying them, so a new sync, or later a real endpoint, updates the whole site at once.
 * To swap the source, keep these function signatures and change only where `data` comes from.
 */
import raw from './career-story.v1.json';

export type Confidence = 'measured' | 'calculated' | 'estimate' | 'self_reported';

export interface Period { start?: string; end?: string }

export interface Outcome {
  slug: string;
  project: string;
  metric: string;
  before?: string;
  after: string;
  confidence: Confidence;
  basis?: string;
  benchmark?: string;
  duration?: string;
}

export interface Entity {
  slug: string;
  title?: string;
  company?: string;
  role?: string;
  institution?: string;
  degree?: string;
  name?: string;
  issuing_organization?: string;
  description?: string;
  lessons?: string;
  url?: string;
  context?: string;
  status?: string;
  start_date?: string;
  end_date?: string | null;
  date_precision?: 'year' | 'month' | 'approx';
  is_current?: boolean;
  technologies?: string[];
  skills?: string[];
  children?: Entity[];
}

export interface RawChapter { slug: string; order: number; title: string; period: Period; hook: string; summary: string; entities: string[] }

export interface StoryLink { from: string; to: string; type: string; why?: string }

interface Named { slug: string; name: string; category: string }

interface CareerStory {
  profile: { full_name: string; positioning_line: string; location: string; social_links: { website?: string | null; github?: string | null } };
  story: { through_line: string; chapters: RawChapter[] };
  master_career_paths: { slug: string; title: string; is_primary?: boolean; headline: string; summary: string }[];
  languages: { language: string; proficiency: string; note?: string }[];
  experiences: Entity[];
  educations: Entity[];
  certifications: Entity[];
  projects: Entity[];
  outcomes: Outcome[];
  links: StoryLink[];
  technologies: Named[];
  skills: Named[];
}

const data = raw as unknown as CareerStory;

export const profile = data.profile;
/** The career path the site is positioned for (the story marks one as primary). */
export const primaryPath = data.master_career_paths.find((p) => p.is_primary) ?? data.master_career_paths[0];
export const languages = data.languages;
export const story = data.story;
export const { experiences, educations, certifications, projects, links } = data;

const bySlug = <T extends { slug: string }>(list: T[]) => new Map(list.map((x) => [x.slug, x]));
const projectIndex = bySlug(data.projects);
const experienceIndex = bySlug(data.experiences);
const techIndex = bySlug(data.technologies);
const skillIndex = bySlug(data.skills);

export const getProject = (slug: string) => projectIndex.get(slug);
export const getExperience = (slug: string) => experienceIndex.get(slug);
/** Display name for a technology slug; falls back to the slug so a missing entry is visible, not silent. */
export const techName = (slug: string) => techIndex.get(slug)?.name ?? slug;
export const skillName = (slug: string) => skillIndex.get(slug)?.name ?? slug;

/** The entity and its children, flattened. */
const family = (e: Entity): Entity[] => [e, ...(e.children ?? []).flatMap(family)];
export const familySlugs = (e: Entity) => family(e).map((x) => x.slug);

/** Projects can sit inside other projects; this finds the top-level one that owns a slug. */
export const ownerProject = (slug: string) => data.projects.find((p) => familySlugs(p).includes(slug));

const titles = new Map<string, string>();
data.projects.flatMap(family).forEach((e) => titles.set(e.slug, e.title ?? e.slug));
data.experiences.forEach((e) => titles.set(e.slug, e.company ?? e.slug));
data.educations.forEach((e) => titles.set(e.slug, e.degree ?? e.slug));
data.certifications.forEach((e) => titles.set(e.slug, e.name ?? e.slug));
data.technologies.forEach((t) => titles.set(t.slug, t.name));
/** Human name for any slug in the story. */
export const titleOf = (slug: string) => titles.get(slug) ?? slug;

/** Where a project happened: the experience (company and role), the school, or a personal project. */
export function contextOf(e: Entity): { place: string; role?: string } {
  if (!e.context || e.context === 'personal') return { place: 'Personal project' };
  const exp = experienceIndex.get(e.context);
  if (exp) return { place: exp.company ?? exp.slug, role: exp.role };
  return { place: titleOf(e.context) };
}

/** Outcomes recorded against an entity or any of its children. */
/*
 * Outcomes kept in the story but left off this site. The ~40% figure is out until there is a way to show how it was
 * measured, which matches the approved LinkedIn copy. Remove a slug here to publish it again.
 */
const unpublished = new Set(['oshop-senior-dependency']);
const published = data.outcomes.filter((o) => !unpublished.has(o.slug));

export function outcomesFor(e: Entity): Outcome[] {
  const slugs = new Set(family(e).map((x) => x.slug));
  return published.filter((o) => slugs.has(o.project));
}

export const getOutcome = (slug: string) => published.find((o) => o.slug === slug);

/** Technologies used by an entity and its children, de-duplicated, in first-seen order. */
export const technologiesFor = (e: Entity) => [...new Set(family(e).flatMap((x) => x.technologies ?? []))];
export const skillsFor = (e: Entity) => [...new Set(family(e).flatMap((x) => x.skills ?? []))];

/** The chapter whose entity list names this slug. */
export const chapterOf = (slug: string) => data.story.chapters.find((c) => c.entities.includes(slug));

/** Story links that touch this slug, in either direction. */
export const linksOf = (slug: string) => data.links.filter((l) => l.from === slug || l.to === slug);

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** '2024-03' -> 'Mar 2024'; '2017' -> '2017'. */
const formatDate = (d: string) => {
  const [year, month] = d.split('-');
  return month ? `${MONTHS[Number(month) - 1]} ${year}` : year;
};

export function formatPeriod({ start, end }: Period) {
  if (start && end) return `${formatDate(start)} – ${formatDate(end)}`;
  if (start) return `${formatDate(start)} – now`;
  return end ? `Until ${formatDate(end)}` : '';
}

/**
 * When a project ran, at the precision the story allows: an 'approx' date shows only its year,
 * and an open-ended one says "now" only when the story marks it current.
 */
export function timeframeOf(e: Entity) {
  const date = (d: string) => formatDate(e.date_precision === 'approx' ? d.slice(0, 4) : d);
  if (!e.start_date) return '';
  if (e.end_date) return `${date(e.start_date)} – ${date(e.end_date)}`;
  if (e.is_current) return `${date(e.start_date)} – now`;
  // A retired project with no end date: the start is all the story knows.
  return e.status === 'retired' ? date(e.start_date) : `Since ${date(e.start_date)}`;
}

/** Number ranges written with a hyphen in the data ("4-5 h") read better with an en dash. */
export const typeset = (s: string) => s.replace(/(\d)\s?-\s?(\d)/g, '$1–$2');

/** An outcome as one line: "4–5 h → 20–40 min" or just "100+". */
export const outcomeValue = (o: Outcome) => typeset(o.before ? `${o.before} → ${o.after}` : o.after);
