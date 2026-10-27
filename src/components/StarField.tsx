import { useMemo, type CSSProperties } from 'react';
import { generateStars } from '../lib/stars';

export interface StarFieldProps { count?: number; seed?: number; maxY?: number; className?: string }

/** Calm, twinkling stars over the nearest positioned ancestor. Decorative only. */
export function StarField({ count = 60, seed = 20261022, maxY = 70, className }: StarFieldProps) {
  const stars = useMemo(() => generateStars(count, seed, maxY), [count, seed, maxY]);
  return (
    <div className={['r8-stars', className].filter(Boolean).join(' ')} aria-hidden="true">
      {stars.map((s, i) => (
        <i
          key={i}
          className={s.big ? 'r8-star r8-star--big' : 'r8-star'}
          style={{
            left: `${s.x.toFixed(1)}%`, top: `${s.y.toFixed(1)}%`, width: s.size, height: s.size,
            animationDuration: `${s.duration.toFixed(1)}s`, animationDelay: `${s.delay.toFixed(1)}s`,
            '--lo': s.lo.toFixed(2), '--hi': s.hi.toFixed(2),
          } as CSSProperties}
        />
      ))}
    </div>
  );
}
