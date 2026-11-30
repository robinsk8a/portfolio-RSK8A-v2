import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { pageMeta } from './src/content/pageMeta';
import { site } from './src/content/site';
import { languages, profile } from './src/content/career';

/* Must match the canonical and og:url already in index.html. */
const SITE = 'https://robinsk8a.com';
const attr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/**
 * schema.org Person for search engines, built from the same content files as the pages so it cannot drift.
 * Added to index.html, so every prerendered page carries it. The email is left out on purpose: it is on /contact
 * for people, and structured data is what scrapers read first.
 */
function personJsonLd(): Plugin {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE}/#person`,
    name: site.name,
    alternateName: site.handle,
    jobTitle: site.role,
    description: profile.positioning_line,
    url: SITE,
    image: `${SITE}/robinson-ochoa.jpg`,
    address: { '@type': 'PostalAddress', addressLocality: profile.location.split(' (')[0] },
    knowsLanguage: languages.map((l) => l.language),
    sameAs: [site.github, site.linkedin],
  };
  // "<" is escaped so no string value can ever close the script tag.
  const json = JSON.stringify(person).replace(/</g, '\\u003c');
  return {
    name: 'person-json-ld',
    transformIndexHtml: () => [{ tag: 'script', attrs: { type: 'application/ld+json' }, children: json, injectTo: 'head' }],
  };
}

/**
 * Writes a copy of index.html for each page in pageMeta, with that page's title, description, canonical URL
 * and preview image, so shared links show the right card. The app itself is unchanged: every copy loads the
 * same bundle, and React Router renders the page from the URL as before.
 */
function pagePreviews(): Plugin {
  return {
    name: 'page-previews',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const index = bundle['index.html'];
      if (!index || index.type !== 'asset') return;
      const html = String(index.source);
      /* The empty app shell, for addresses with no prerendered page (unknown URLs, old redirected paths): see vercel.json. */
      this.emitFile({ type: 'asset', fileName: 'shell.html', source: html });
      for (const p of pageMeta) {
        const url = `${SITE}${p.path}`;
        const set = (out: string, pattern: RegExp, value: string) => out.replace(pattern, (_m, start: string) => `${start}${value}`);
        let out = html.replace(/<title>[^<]*<\/title>/, `<title>${attr(p.title)}</title>`);
        out = set(out, /(<meta name="description" content=")[^"]*/, attr(p.description));
        out = set(out, /(<link rel="canonical" href=")[^"]*/, url);
        out = set(out, /(<meta property="og:title" content=")[^"]*/, attr(p.title));
        out = set(out, /(<meta property="og:description" content=")[^"]*/, attr(p.description));
        out = set(out, /(<meta property="og:url" content=")[^"]*/, url);
        if (p.image) {
          out = set(out, /(<meta property="og:image" content=")[^"]*/, `${SITE}${p.image}`);
          out = set(out, /(<meta property="og:image:alt" content=")[^"]*/, attr(p.imageAlt ?? p.title));
        }
        this.emitFile({ type: 'asset', fileName: `${p.path.slice(1)}/index.html`, source: out });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), personJsonLd(), pagePreviews()],
  server: { port: 5174 },
});
