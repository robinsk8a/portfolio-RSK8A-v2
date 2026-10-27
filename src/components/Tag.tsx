import type { ReactNode } from 'react';

export function Tag({ tone = 'primary', children }: { tone?: 'primary' | 'accent' | 'neutral'; children: ReactNode }) {
  return <span className={`r8-tag r8-tag--${tone}`}>{children}</span>;
}
