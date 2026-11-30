/*
 * Prerender: fills <div id="root"> in each built page with the page's real HTML, so crawlers and link previews
 * (which do not run JavaScript) see the content. The browser then hydrates it (src/main.tsx).
 * Runs after `vite build` and `vite build --ssr src/entry-server.tsx --outDir dist-ssr` (see package.json).
 * Pages: "/" plus every page vite.config.ts wrote from pageMeta. shell.html stays empty on purpose.
 */
import { readFile, writeFile, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const { render, paths } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const MARK = '<div id="root"></div>';

for (const p of paths) {
  const file = path.join(dist, p === '/' ? 'index.html' : `${p.slice(1)}/index.html`);
  if (!existsSync(file)) throw new Error(`prerender: ${file} was not built`);
  const html = await readFile(file, 'utf8');
  if (!html.includes(MARK)) throw new Error(`prerender: no empty root in ${file}`);
  const body = render(p);
  await writeFile(file, html.replace(MARK, `<div id="root" data-path="${p}">${body}</div>`));
  console.log(`prerendered ${p} (${(body.length / 1024).toFixed(0)} kB)`);
}

await rm(ssrDir, { recursive: true, force: true });
