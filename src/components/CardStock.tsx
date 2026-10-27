import type { ElementType, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { StockTone } from '../types';

export interface CardStockProps {
  tone?: StockTone;
  title: string;
  /** Heading level of the title, so the card fits the page outline. */
  titleAs?: 'h2' | 'h3';
  kicker?: string;
  description?: string;
  tags?: string[];
  outcome?: string;
  badge?: ReactNode;
  /** Internal route: renders the whole card as a link. */
  to?: string;
  className?: string;
  children?: ReactNode;
}

const Noise = () => (
  <svg className="r8-stock__noise" aria-hidden="true" focusable="false">
    <rect className="r8-stock__mottle" width="100%" height="100%" filter="url(#r8mottle)" />
    <rect className="r8-stock__grain" width="100%" height="100%" filter="url(#r8grain)" />
  </svg>
);

const Leaf = () => (
  <svg className="r8-stock__leaf" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden="true">
    <path d="M10 92 C30 50 60 22 94 8 C86 44 60 78 10 92 Z" />
    <path d="M10 92 C40 66 64 40 94 8" />
    <path d="M34 74 L30 56 M48 62 L46 42 M62 48 L62 30 M44 66 L62 70 M58 52 L76 54 M70 38 L84 38" />
  </svg>
);

/** Tactile cardboard card: grain, debossed leaf, round badge, layered depth. Identical in both themes. */
export function CardStock({ tone = 'teal', title, titleAs: Title = 'h3', kicker, description, tags, outcome, badge, to, className, children }: CardStockProps) {
  const Root: ElementType = to ? Link : 'article';
  const rootProps = to ? { to } : {};
  return (
    <Root className={['r8-stock', `r8-stock--${tone}`, className].filter(Boolean).join(' ')} {...rootProps}>
      <Noise />
      <Leaf />
      {badge ? <span className="r8-stock__badge">{badge}</span> : null}
      {kicker ? <p className="label r8-stock__kicker">{`// ${kicker}`}</p> : null}
      <Title className="r8-stock__title">{title}</Title>
      {description ? <p className="r8-stock__text">{description}</p> : null}
      {tags?.length ? <div className="r8-stock__tags">{tags.map((t) => <span className="r8-stock__tag" key={t}>{t}</span>)}</div> : null}
      {outcome ? <p className="r8-stock__outcome">{outcome}</p> : null}
      {children}
    </Root>
  );
}
