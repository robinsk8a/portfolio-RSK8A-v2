/** One layered pine silhouette: three tiers narrowing to a tip. x is the trunk, base the ground line. */
export function pine(x: number, base: number, h: number, w: number): string {
  const t = (k: number) => (base - h * k).toFixed(1);
  const side = (s: 1 | -1) => [
    `${(x + s * w * 0.3).toFixed(1)},${t(0.62)}`, `${(x + s * w * 0.14).toFixed(1)},${t(0.62)}`,
    `${(x + s * w * 0.4).toFixed(1)},${t(0.32)}`, `${(x + s * w * 0.18).toFixed(1)},${t(0.32)}`,
    `${(x + s * w * 0.5).toFixed(1)},${t(0.04)}`,
  ];
  const right = side(1);
  const left = side(-1).reverse();
  return `M${x},${t(1)} L${right.join(' L')} L${left.join(' L')} Z`;
}
