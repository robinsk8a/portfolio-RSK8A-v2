import { rng } from './random';
import type { Point } from './graph';

/** The hero map is drawn in a 100 × 75 box (4:3); the container keeps the same ratio so percentages and units agree. */
export const SKY = { w: 100, h: 75, pad: 7 } as const;

/**
 * Seeded, deterministic layout: same data, same sky, on every load and every screen.
 * Projects are spread first (best-candidate sampling: each takes the spot farthest from the others and the edges).
 * Every other node settles near the projects it belongs to, so a skill shared by two projects sits between them.
 * A short relaxation pass then pushes apart anything closer than `gap`, with projects pinned.
 */
export function layoutSky(
  projects: string[],
  others: string[],
  nbrs: Record<string, string[]>,
  seed = 20261106,
  gap = 5,
  /** How far a project's own stars fan out from it, in sky units. */
  spread: [number, number] = [12, 22],
): Map<string, Point> {
  const r = rng(seed);
  const { w, h, pad } = SKY;
  const pos = new Map<string, Point>();
  const clamp = (p: Point) => ({ x: Math.min(w - pad, Math.max(pad, p.x)), y: Math.min(h - pad, Math.max(pad, p.y)) });

  // 1. Projects: best candidate of 40, scored by distance to placed projects and to the padded edge.
  const inner = 4; // projects keep a little more room from the edge than the rest
  projects.forEach((id) => {
    let best: Point = { x: w / 2, y: h / 2 };
    let bestScore = -Infinity;
    for (let i = 0; i < 40; i++) {
      const c = { x: pad + inner + r() * (w - 2 * (pad + inner)), y: pad + inner + r() * (h - 2 * (pad + inner)) };
      let score = Infinity;
      pos.forEach((p) => { score = Math.min(score, Math.hypot(p.x - c.x, p.y - c.y)); });
      if (score > bestScore) { bestScore = score; best = c; }
    }
    pos.set(id, best);
  });

  // 2. Everything else. Owned by one project -> fanned evenly around it, far enough out to draw an open figure.
  //    Shared by several -> near the middle of its projects.
  const isProject = new Set(projects);
  const ownersOf = (id: string) => (nbrs[id] ?? []).filter((n) => isProject.has(n));
  projects.forEach((pid) => {
    const own = others.filter((id) => { const o = ownersOf(id); return o.length === 1 && o[0] === pid; });
    const c = pos.get(pid)!;
    const start = r() * Math.PI * 2;
    own.forEach((id, i) => {
      const angle = start + (i / own.length) * Math.PI * 2 + (r() - 0.5) * 0.6;
      const radius = spread[0] + r() * (spread[1] - spread[0]);
      pos.set(id, clamp({ x: c.x + Math.cos(angle) * radius, y: c.y + Math.sin(angle) * radius }));
    });
  });
  others.forEach((id) => {
    if (pos.has(id)) return;
    const owners = ownersOf(id).map((n) => pos.get(n)!);
    const base = owners.length
      ? { x: owners.reduce((s, p) => s + p.x, 0) / owners.length, y: owners.reduce((s, p) => s + p.y, 0) / owners.length }
      : { x: pad + r() * (w - 2 * pad), y: pad + r() * (h - 2 * pad) };
    const angle = r() * Math.PI * 2;
    const radius = 2 + r() * 5;
    pos.set(id, clamp({ x: base.x + Math.cos(angle) * radius, y: base.y + Math.sin(angle) * radius }));
  });

  // 3. Relax: separate pairs closer than `gap`; projects never move.
  const ids = [...pos.keys()];
  for (let iter = 0; iter < 160; iter++) {
    let moved = false;
    for (let i = 0; i < ids.length; i++) {
      for (let j = i + 1; j < ids.length; j++) {
        const a = pos.get(ids[i])!;
        const b = pos.get(ids[j])!;
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        let d = Math.hypot(dx, dy);
        const min = isProject.has(ids[i]) || isProject.has(ids[j]) ? gap * 1.3 : gap;
        if (d >= min) continue;
        if (d < 1e-6) { dx = r() - 0.5; dy = r() - 0.5; d = Math.hypot(dx, dy); }
        const push = (min - d) / 2;
        const ux = dx / d;
        const uy = dy / d;
        const pa = isProject.has(ids[i]);
        const pb = isProject.has(ids[j]);
        if (pa && pb) continue;
        if (!pa) pos.set(ids[i], clamp({ x: a.x - ux * push * (pb ? 2 : 1), y: a.y - uy * push * (pb ? 2 : 1) }));
        if (!pb) pos.set(ids[j], clamp({ x: b.x + ux * push * (pa ? 2 : 1), y: b.y + uy * push * (pa ? 2 : 1) }));
        moved = true;
      }
    }
    if (!moved) break;
  }
  return pos;
}

/**
 * The figure a selection draws: the shortest set of lines that joins the selected star and everything it connects to
 * (a minimum spanning tree, Prim's algorithm). Open, branching lines read as a constellation; a closed outline reads as a shape.
 */
export function figureFor(points: Point[]): string {
  if (points.length < 2) return '';
  const inTree = new Array(points.length).fill(false);
  const dist = new Array(points.length).fill(Infinity);
  const from = new Array(points.length).fill(-1);
  dist[0] = 0;
  const segments: string[] = [];
  const f = (n: number) => n.toFixed(2);
  for (let k = 0; k < points.length; k++) {
    let u = -1;
    for (let i = 0; i < points.length; i++) if (!inTree[i] && (u < 0 || dist[i] < dist[u])) u = i;
    inTree[u] = true;
    if (from[u] >= 0) segments.push(`M${f(points[from[u]].x)},${f(points[from[u]].y)} L${f(points[u].x)},${f(points[u].y)}`);
    for (let v = 0; v < points.length; v++) {
      if (inTree[v]) continue;
      const d = Math.hypot(points[u].x - points[v].x, points[u].y - points[v].y);
      if (d < dist[v]) { dist[v] = d; from[v] = u; }
    }
  }
  return segments.join(' ');
}
