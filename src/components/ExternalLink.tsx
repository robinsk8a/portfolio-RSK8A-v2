import type { ReactNode } from 'react';

/**
 * A link to another site. Opens in a new tab, says so to screen readers and shows a small arrow,
 * so nobody is surprised (WCAG 3.2.5). noopener keeps the new page from reaching back into this one.
 */
export function ExternalLink({ href, rel, className, children }: { href: string; rel?: string; className?: string; children: ReactNode }) {
  return (
    <a className={['ext', className].filter(Boolean).join(' ')} href={href} target="_blank" rel={['noopener noreferrer', rel].filter(Boolean).join(' ')}>
      {children}
      <svg className="ext__icon" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
        <path d="M4 2h6v6M10 2 3 9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}
