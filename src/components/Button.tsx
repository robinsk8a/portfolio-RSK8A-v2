import type { MouseEventHandler, ReactNode } from 'react';
import { Link } from 'react-router-dom';

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost';
  /** Internal route (client-side navigation). */
  to?: string;
  /** External or in-page link. */
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
}

/** Primary (with the pop on hover), secondary, ghost. Renders a link when `to` or `href` is set. */
export function Button({ variant = 'primary', to, href, onClick, disabled, className, children }: ButtonProps) {
  const cls = ['r8-btn', `r8-btn--${variant}`, className].filter(Boolean).join(' ');
  if (to) return <Link className={cls} to={to} onClick={onClick}>{children}</Link>;
  if (href) return <a className={cls} href={href} onClick={onClick}>{children}</a>;
  return <button type="button" className={cls} onClick={onClick} disabled={disabled}>{children}</button>;
}
