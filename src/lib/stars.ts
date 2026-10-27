import { rng } from './random';

export interface Star {
  x: number; // percent
  y: number; // percent
  size: number; // px
  big: boolean;
  duration: number; // s
  delay: number; // s (negative: the sky is alive from the first frame)
  lo: number; // opacity floor
  hi: number; // opacity peak
}

/** Calm, randomised star positions and twinkle timings. */
export function generateStars(count: number, seed: number, maxY: number): Star[] {
  const r = rng(seed);
  const out: Star[] = [];
  for (let i = 0; i < count; i++) {
    const big = r() > 0.82;
    const duration = 4 + r() * 6;
    out.push({
      big,
      duration,
      x: r() * 98 + 1,
      y: r() * maxY + 1,
      size: big ? 2.2 + r() * 0.8 : 1 + r() * 1.1,
      delay: -r() * duration,
      lo: 0.08 + r() * 0.17,
      hi: 0.5 + r() * 0.5,
    });
  }
  return out;
}
