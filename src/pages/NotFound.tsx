import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button, Scene, TrailSign } from '../components';
import { Layout } from '../components/Layout';
import { Footer } from '../components/Footer';
import { cta, navItems } from '../content/site';

/**
 * Shown for any URL the site does not have, instead of silently showing Home.
 * A single-page app cannot send a real 404 status itself; the noindex tag keeps these URLs out of search results,
 * and the host's fallback rule (every path -> index.html) is what lets this page load at all.
 */
export default function NotFound({ title = "This path isn't on the map.", lead }: { title?: string; lead?: string }) {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  return (
    <Layout title="Page not found · Robinson Ochoa" footer={<Footer />}>
      <Scene as="header" tone="dusk" silhouette="trees" blend="dawn" stars={60} seed={20261022} maxY={66} fireflies className="page-head page-head--trees">
        <div className="wrap not-found">
          <div className="stack">
          <p className="label hero__kicker">{`// 404 · Off the trail`}</p>
          <h1 className="hero__title hero__title--md">{title}</h1>
          <p className="body-lg hero__lead">
            {lead ?? <>Nothing lives at <code className="not-found__path">{pathname}</code>. It may have moved, or the link has a typo. These trails are marked:</>}
          </p>
          <div className="row">
            <Button variant="primary" to="/">{cta.home}</Button>
            <Button variant="secondary" to="/work">{cta.work}</Button>
          </div>
          <nav aria-label="Other pages">
            <ul className="row not-found__links" role="list">
              {navItems.map((item) => <li key={item.to}><Link to={item.to}>{item.label}</Link></li>)}
            </ul>
          </nav>
          </div>
          <TrailSign className="not-found__art" />
        </div>
      </Scene>
    </Layout>
  );
}
