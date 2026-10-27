import type { ReactNode } from 'react';

export interface SectionLabelProps {
  label: string;
  title?: string;
  accent?: boolean;
  as?: 'h1' | 'h2' | 'h3';
  children?: ReactNode;
}

/** Mono kicker ("// LABEL"), heading and optional lead. */
export function SectionLabel({ label, title, accent, as: Heading = 'h2', children }: SectionLabelProps) {
  return (
    <div className="r8-section">
      <p className={`label r8-kicker${accent ? ' r8-kicker--accent' : ''}`}>{`// ${label}`}</p>
      {title ? <Heading className="heading-1 r8-section__title">{title}</Heading> : null}
      {children ? <p className="body-lg r8-section__lead">{children}</p> : null}
    </div>
  );
}
