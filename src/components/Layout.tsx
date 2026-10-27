import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { NoiseDefs } from './NoiseDefs';
import { Nav } from './Nav';
import { navItems } from '../content/site';

/** Shared frame: skip link, nav, page title, scroll handling. The footer sits after <main> so it stays a contentinfo landmark. */
export function Layout({ title, footer, children }: { title: string; footer?: ReactNode; children: ReactNode }) {
  const { pathname, hash } = useLocation();

  useEffect(() => { document.title = title; }, [title]);

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <NoiseDefs />
      <Nav items={navItems} />
      <main id="main">{children}</main>
      {footer}
    </>
  );
}
