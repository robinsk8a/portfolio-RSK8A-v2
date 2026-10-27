// Copies the career story from the career-graph-platform repo into this site.
// The platform repo owns the data; never edit src/content/career-story.v1.json by hand.
// Override the source with CAREER_STORY=/path/to/career-story.v1.json.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const src = resolve(process.env.CAREER_STORY ?? '../../career-graph-platform/data/career-story.v1.json');
const out = resolve('src/content/career-story.v1.json');
const data = JSON.parse(readFileSync(src, 'utf8'));

// Internal working notes stay out of the public bundle.
delete data.meta.todo;
const strip = (list) => list?.forEach((e) => { delete e.role_status; delete e.proof_needed; strip(e.children); });
['experiences', 'educations', 'certifications', 'projects'].forEach((k) => strip(data[k]));

writeFileSync(out, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Synced ${src} -> ${out}`);
