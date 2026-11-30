import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './styles/tokens.css';
import './styles/components.css';
import './styles/app.css';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

/*
 * Pages are prerendered at build time (scripts/prerender.mjs), so crawlers and link previews get real content.
 * Hydrate only when the HTML in the page is for this exact address. Otherwise (a URL with ?project=…, an old
 * redirected path, a 404) render from scratch, as before, so a stale or mismatched shell can never show.
 */
const trim = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p);
if (root.hasChildNodes() && root.dataset.path === trim(location.pathname) && !location.search) {
  hydrateRoot(root, app);
} else {
  root.replaceChildren();
  createRoot(root).render(app);
}
