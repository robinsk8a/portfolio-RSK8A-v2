/* Typed chapters for the Story page and the home teaser, built from the career story (see career.ts). */
import { certifications, educations, experiences, formatPeriod, outcomesFor, projects, story, type Entity, type Outcome, type RawChapter } from './career';

export type { Confidence, Outcome, Period } from './career';
export { formatPeriod };

export interface StoryEntity {
  slug: string;
  title: string;
  subtitle?: string;
  description?: string;
  lessons?: string;
  url?: string;
  outcomes: Outcome[];
}

export interface Chapter extends Omit<RawChapter, 'entities'> { entities: StoryEntity[] }

const view = (e: Entity, title: string, subtitle?: string): StoryEntity => ({
  slug: e.slug, title, subtitle, description: e.description, lessons: e.lessons, url: e.url, outcomes: outcomesFor(e),
});

const entities = new Map<string, StoryEntity>();
experiences.forEach((e) => entities.set(e.slug, view(e, e.company ?? e.slug, e.role)));
educations.forEach((e) => entities.set(e.slug, view(e, e.degree ?? e.slug, e.institution)));
certifications.forEach((e) => entities.set(e.slug, view(e, e.name ?? e.slug, e.issuing_organization)));
projects.forEach((e) => entities.set(e.slug, view(e, e.title ?? e.slug)));

export const throughLine = story.through_line;

export const chapters: Chapter[] = [...story.chapters]
  .sort((a, b) => a.order - b.order)
  .map((c) => ({
    ...c,
    entities: c.entities.map((slug) => entities.get(slug)).filter((e): e is StoryEntity => Boolean(e)),
  }));
