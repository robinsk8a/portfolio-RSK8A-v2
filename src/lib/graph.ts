export interface Point { x: number; y: number }

/** Neighbour lookup for a set of undirected edges. */
export function neighbours(ids: string[], edges: ReadonlyArray<readonly [string, string]>): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  ids.forEach((id) => { out[id] = []; });
  edges.forEach(([a, b]) => {
    out[a]?.push(b);
    out[b]?.push(a);
  });
  return out;
}

/**
 * Orders `ids` by the mean position of their neighbours in an already ordered column (the barycenter heuristic),
 * which keeps lines between two columns from crossing more than they must. Ties keep the incoming order.
 */
export function barycenterOrder(ids: string[], nbrs: Record<string, string[]>, positionOf: Map<string, number>): string[] {
  const score = (id: string) => {
    const ps = (nbrs[id] ?? []).map((n) => positionOf.get(n)).filter((p): p is number => p !== undefined);
    return ps.length ? ps.reduce((a, b) => a + b, 0) / ps.length : Number.POSITIVE_INFINITY;
  };
  return ids.map((id, i) => ({ id, i, s: score(id) })).sort((a, b) => a.s - b.s || a.i - b.i).map((x) => x.id);
}

/** A horizontal S-curve from a (right edge of a left node) to b (left edge of a right node). */
export function edgePath(a: Point, b: Point) {
  const mx = (a.x + b.x) / 2;
  return `M${a.x},${a.y} C${mx},${a.y} ${mx},${b.y} ${b.x},${b.y}`;
}
