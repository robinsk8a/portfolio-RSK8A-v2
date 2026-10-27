import { lcg } from './random';

/** A jagged tree line along a 440x160 box. */
export function treePath(seed: number, minHeight: number, maxHeight: number, step: number): string {
  const rnd = lcg(seed);
  const base = 160;
  let d = `M0 ${base}`;
  let x = 0;
  while (x < 440 + step) {
    const h = minHeight + Math.round(rnd() * (maxHeight - minHeight));
    const top = base - h;
    d += ` L${x} ${base - 8 - Math.round(rnd() * 14)}`;
    d += ` L${(x + step * 0.12).toFixed(1)} ${(base - h * 0.45).toFixed(0)} L${(x + step * 0.25).toFixed(1)} ${(base - h * 0.45).toFixed(0)}`;
    d += ` L${(x + step * 0.4).toFixed(1)} ${(top + h * 0.15).toFixed(0)} L${(x + step * 0.5).toFixed(1)} ${top} L${(x + step * 0.6).toFixed(1)} ${(top + h * 0.15).toFixed(0)}`;
    d += ` L${(x + step * 0.75).toFixed(1)} ${(base - h * 0.45).toFixed(0)} L${(x + step * 0.88).toFixed(1)} ${(base - h * 0.45).toFixed(0)}`;
    x += step;
  }
  return `${d} L${440 + step} ${base} Z`;
}

/** Back and front ridge paths in a 1440x130 box. */
export const ridges = {
  hills: {
    back: 'M0 130 L0 70 C160 40 320 52 470 74 C640 100 800 44 980 56 C1140 66 1300 92 1440 64 L1440 130 Z',
    front: 'M0 130 L0 92 C200 62 380 70 560 92 C760 116 920 66 1110 78 C1260 88 1360 104 1440 90 L1440 130 Z',
    backOpacity: 0.7,
    backShift: -14,
  },
  peaks: {
    back: 'M0 130 L0 86 L130 50 L230 76 L350 30 L470 78 L590 56 L720 94 L840 40 L960 72 L1080 48 L1200 86 L1320 44 L1440 76 L1440 130 Z',
    front: 'M0 130 L0 100 L160 74 L300 96 L460 66 L620 100 L780 78 L940 104 L1100 72 L1260 98 L1440 80 L1440 130 Z',
    backOpacity: 0.6,
    backShift: -10,
  },
} as const;

/** Fixed firefly spots (percent). The last one is the single warm (accent) firefly. */
export const fireflies: ReadonlyArray<readonly [number, number, boolean?]> = [
  [10, 38],
  [46, 24],
  [90, 58],
  [38, 64, true],
];
