import { useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Mark } from './marks';
import { ThemeToggle } from './ThemeToggle';

export interface NavItem { label: string; to: string; end?: boolean }

/** Width at which every link fits in one row; below it the links fold into a menu. Keep in step with components.css. */
const WIDE = '(min-width: 40em)';

/**
 * Site header, sticky at the top. On wide screens the links sit in a row; on narrow ones they fold behind a "Menu" button
 * (the WAI-ARIA disclosure pattern: a button with aria-expanded that shows and hides the list).
 */
export function Nav({ items, name = 'Robinson 8a' }: { items: NavItem[]; name?: string }) {
  const [open, setOpen] = useState(false);
  const listId = useId();
  const root = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const { pathname, hash } = useLocation();

  // Following a link closes the menu.
  useEffect(() => { setOpen(false); }, [pathname, hash]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    // Clicking or focusing anywhere outside the header closes it too.
    const onOutside = (e: Event) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    // Growing past the breakpoint shows the row, so a menu left open would come back stale on the next shrink.
    const wide = window.matchMedia(WIDE);
    const onWide = () => { if (wide.matches) setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('focusin', onOutside);
    wide.addEventListener('change', onWide);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('focusin', onOutside);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  return (
    <header className="r8-nav" ref={root} data-open={open}>
      <Link className="r8-nav__brand" to="/" aria-label={`${name}, home`}>
        <Mark className="r8-nav__mark" />
        <span className="r8-nav__name">{name}</span>
      </Link>
      <nav aria-label="Main">
        <button
          ref={button}
          type="button"
          className="r8-nav__toggle"
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="r8-nav__burger" aria-hidden="true" />
          <span className="r8-nav__toggle-text">Menu</span>
        </button>
        <ul className="r8-nav__links" id={listId} role="list">
          {items.map((item) => (
            <li key={item.to}>
              {/* onClick as well as the route effect: a link to the current URL changes no route. */}
              <NavLink className="r8-nav__link" to={item.to} end={item.end} onClick={() => setOpen(false)}>{item.label}</NavLink>
            </li>
          ))}
        </ul>
      </nav>
      {/* Outside <nav>: it is a setting, not a destination. Outside the menu too, so phones reach it in one tap. */}
      <ThemeToggle className="r8-nav__theme" size="sm" />
    </header>
  );
}
