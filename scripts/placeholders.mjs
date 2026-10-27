// Lists what is still unfinished before the site goes out.
// Blocking: placeholder strings such as '[YOUR DATES]' in src (they would render as-is).
// To confirm: the career story's own todo list, featured cases without lessons, and 'approx' dates the case pages show.
// `--strict` (used by `pnpm build`) exits with an error when anything blocking is left.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const strict = process.argv.includes('--strict');
const root = resolve('src');

// A quoted string that starts with [CAPS…: comments that merely describe the convention are not matched.
const MARKER = /(['"`])\[[A-Z][A-Z ]{3,}[^\]]*\]/g;
const files = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? files(p) : /\.(tsx?|json)$/.test(f) ? [p] : [];
});

const blocking = [];
for (const file of files(root)) {
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    for (const m of line.matchAll(MARKER)) blocking.push(`${relative('.', file)}:${i + 1}  ${m[0].slice(1, 80)}`);
  });
}

const story = JSON.parse(readFileSync('src/content/career-story.v1.json', 'utf8'));
// The sync strips meta.todo from the public copy, so read it from the source repo when it is next door.
const source = resolve(process.env.CAREER_STORY ?? '../../career-graph-platform/data/career-story.v1.json');
const todo = existsSync(source) ? JSON.parse(readFileSync(source, 'utf8')).meta?.todo ?? [] : [];

const featured = [...readFileSync('src/content/cases.ts', 'utf8').matchAll(/project: '([a-z0-9-]+)'/g)].map((m) => m[1]);
const project = (slug) => story.projects.find((p) => p.slug === slug);
const noLessons = featured.filter((s) => !project(s)?.lessons);
const approx = featured.filter((s) => project(s)?.date_precision === 'approx').map((s) => `${s} (${project(s).start_date})`);

const section = (title, items) => {
  if (!items.length) return;
  console.log(`\n${title}`);
  items.forEach((x) => console.log(`  - ${x}`));
};

section('Blocking: placeholder text that would render on the site', blocking);
section('Career story todo (edit in career-graph-platform, then pnpm sync:story)', todo);
section('Case studies with no lessons in the story ("What I learned" stays hidden)', noLessons);
section("Case studies showing 'approx' dates (shown as the year only; confirm them in the story)", approx);

if (!blocking.length && !todo.length && !noLessons.length && !approx.length) console.log('Nothing left to fill.');
else if (!blocking.length) console.log('\nNo blocking placeholders.');
if (strict && blocking.length) process.exit(1);
