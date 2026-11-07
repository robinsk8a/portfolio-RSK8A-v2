/*
 * The evidence graph, built from the career story: every outcome, the project it belongs to,
 * and the skills and tools that project used. Nothing here is typed by hand, so a story sync updates it.
 * A project is included when it has a measured outcome or is a case study.
 */
import {
  chapterOf, contextOf, outcomesFor, outcomeValue, projects, skillName, skillsFor, techName, technologiesFor,
  timeframeOf, typeset, type Confidence,
} from './career';
import { caseRoute, cases } from './cases';
import { cta } from './site';
import { barycenterOrder, neighbours } from '../lib/graph';

export type EvidenceKind = 'outcome' | 'project' | 'skill' | 'tool';

export interface EvidenceNode {
  /** `kind:slug`; kinds keep equal slugs apart. In the URL it reads ?project=warranty-workflow. */
  id: string;
  kind: EvidenceKind;
  /** Text on the pill. */
  label: string;
  /** An outcome's number, shown as the pill's small prefix and large in the card. */
  value?: string;
  /** Heading in the detail card. */
  title: string;
  text?: string;
  meta?: string;
  confidence?: Confidence;
  link?: { to: string; label: string };
}

export interface EvidenceColumn { key: string; title: string; groups: { title?: string; ids: string[] }[] }

const featured = new Map(cases.map((c) => [c.slug, c]));
const shown = projects.filter((p) => featured.has(p.slug) || outcomesFor(p).length > 0);

const nodes = new Map<string, EvidenceNode>();
const edges: [string, string][] = [];
const add = (n: EvidenceNode) => { if (!nodes.has(n.id)) nodes.set(n.id, n); return n.id; };

shown.forEach((p) => {
  const c = featured.get(p.slug);
  const chapter = chapterOf(p.slug);
  const { place } = contextOf(p);
  const pid = add({
    id: `project:${p.slug}`,
    kind: 'project',
    label: p.title ?? p.slug,
    title: p.title ?? p.slug,
    text: p.description,
    meta: [timeframeOf(p), place].filter(Boolean).join(' · '),
    link: c
      ? { to: caseRoute(p.slug), label: cta.caseStudy }
      : chapter ? { to: `/story#${chapter.slug}`, label: `Read chapter ${chapter.order}: ${chapter.title}` } : undefined,
  });
  outcomesFor(p).forEach((o) => {
    edges.push([add({
      id: `outcome:${o.slug}`,
      kind: 'outcome',
      label: typeset(o.metric),
      value: outcomeValue(o),
      title: typeset(o.metric),
      text: [o.basis, o.benchmark && `Benchmark: ${o.benchmark}`, o.duration && `Over ${o.duration}`].filter(Boolean).join('. ') || undefined,
      confidence: o.confidence,
    }), pid]);
  });
  skillsFor(p).forEach((s) => edges.push([pid, add({ id: `skill:${s}`, kind: 'skill', label: skillName(s), title: skillName(s) })]));
  technologiesFor(p).forEach((t) => edges.push([pid, add({ id: `tool:${t}`, kind: 'tool', label: techName(t), title: techName(t) })]));
});

const ids = [...nodes.keys()];
const nbrs = neighbours(ids, edges);
const ofKind = (k: EvidenceKind) => ids.filter((id) => nodes.get(id)!.kind === k);

// Projects lead: case studies in their order, then the rest by most connections. The other columns follow them.
const projectOrder = ofKind('project').sort((a, b) => {
  const ca = cases.findIndex((c) => `project:${c.slug}` === a);
  const cb = cases.findIndex((c) => `project:${c.slug}` === b);
  if (ca !== cb) return (ca < 0 ? Infinity : ca) - (cb < 0 ? Infinity : cb);
  return nbrs[b].length - nbrs[a].length;
});
const position = new Map(projectOrder.map((id, i) => [id, i]));

const columns: EvidenceColumn[] = [
  { key: 'outcome', title: 'Outcomes', groups: [{ ids: barycenterOrder(ofKind('outcome'), nbrs, position) }] },
  { key: 'project', title: 'Projects', groups: [{ ids: projectOrder }] },
  {
    key: 'skill', title: 'Skills and tools', groups: [
      { title: 'Skills', ids: barycenterOrder(ofKind('skill'), nbrs, position) },
      { title: 'Tools', ids: barycenterOrder(ofKind('tool'), nbrs, position) },
    ],
  },
];

export const evidence = {
  nodes,
  edges: edges as ReadonlyArray<readonly [string, string]>,
  neighbours: nbrs,
  columns,
  /** Where the graph opens when the URL names no node: the first case study. */
  start: projectOrder[0],
  counts: { outcome: ofKind('outcome').length, project: projectOrder.length, skill: ofKind('skill').length + ofKind('tool').length },
};

export const EVIDENCE_KINDS: EvidenceKind[] = ['outcome', 'project', 'skill', 'tool'];

/** `project:warranty-workflow` -> `/evidence?project=warranty-workflow`: readable, shareable, no escaping. */
export const evidenceRoute = (id: string) => {
  const [kind, slug] = id.split(':');
  return `/evidence?${new URLSearchParams({ [kind]: slug })}`;
};

/** The node a URL's search params name, if it exists in the graph. */
export function nodeFromSearch(params: URLSearchParams) {
  for (const kind of EVIDENCE_KINDS) {
    const slug = params.get(kind);
    if (slug && nodes.has(`${kind}:${slug}`)) return `${kind}:${slug}`;
  }
  return undefined;
}

/** The search params with `id` as the only selection; every place that selects a node goes through this. */
export function withSelection(params: URLSearchParams, id: string) {
  const next = new URLSearchParams(params);
  EVIDENCE_KINDS.forEach((k) => next.delete(k));
  const [kind, slug] = id.split(':');
  next.set(kind, slug);
  return next;
}
