import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
import { pageMeta } from './content/pageMeta';

export const paths = ['/', ...pageMeta.map((p) => p.path)];

/** Used by scripts/prerender.mjs at build time: the page's HTML for a URL, as the browser will first render it. */
export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );
}
