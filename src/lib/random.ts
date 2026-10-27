/** Small deterministic generator (Park-Miller). Same seed, same sky. Pure: ports to Svelte unchanged. */
export function rng(seed: number): () => number {
  let q = seed;
  return () => {
    q = (q * 16807) % 2147483647;
    return q / 2147483647;
  };
}

/** The generator used for tree lines (different constants, kept for the same silhouettes as the design system). */
export function lcg(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}
