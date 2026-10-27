import { Link, NavLink } from 'react-router-dom';
import { cases, type Case } from '../content/cases';
import { cta } from '../content/site';

/** Switch case without leaving the page: every case as a chip, the current one marked. */
export function CaseSwitcher() {
  return (
    <nav className="case-switch" aria-label="Case studies">
      <ul className="case-switch__list" role="list">
        {cases.map((c) => (
          <li key={c.slug}>
            <NavLink className="case-switch__link" to={c.to}>
              <span className="label case-switch__num" aria-hidden="true">{c.number}</span>
              <span>{c.short}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Previous and next case at the end of a case page. Wraps around, so there is always a way forward. */
export function CasePager({ current }: { current: Case }) {
  const i = cases.findIndex((c) => c.slug === current.slug);
  if (cases.length < 2 || i < 0) return null;
  const prev = cases[(i - 1 + cases.length) % cases.length];
  const next = cases[(i + 1) % cases.length];
  const item = (c: Case, dir: 'prev' | 'next') => (
    <Link className={`pager__link pager__link--${dir}`} to={c.to} rel={dir}>
      <span className="label muted">{dir === 'prev' ? '← Previous case' : 'Next case →'}</span>
      <span className="heading-3 pager__title">{c.headline}</span>
    </Link>
  );
  return (
    <nav className="pager" aria-label={`Case ${i + 1} of ${cases.length}`}>
      <p className="label muted pager__count">{`Case ${i + 1} of ${cases.length}`}</p>
      <div className="pager__links">
        {/* With two cases, previous and next are the same page: show it once. */}
        {prev.slug !== next.slug ? item(prev, 'prev') : null}
        {item(next, 'next')}
      </div>
      <Link className="pager__all" to="/work">{cta.work}</Link>
    </nav>
  );
}
