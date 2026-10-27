# Portfolio (React + TypeScript)

Design system: **Robinsk8a** (Moonlit / Daylight). Run `pnpm install`, then `pnpm dev`. `pnpm build` type-checks and builds. This project uses pnpm only; do not run `npm install` (it would create a second lockfile).

## Structure
- `src/styles/tokens.css`, `components.css`: copied from the design system; theme via `data-theme="dark|light"` on `<html>`.
- `src/components`: typed pieces (Button, Tag, SectionLabel, GraphNode, CardStock, ThemeToggle, StarField, Scene, Nav, EvidenceExplorer).
- `src/lib`: pure functions (stars, tree/ridge paths, graph geometry, seeded random). No React inside, so they port to Svelte as-is.
- `src/content`: all copy and data. Pages only render it.
- `src/hooks/useTheme.tsx`: theme context (OS preference first, then the visitor's choice).

## Career story data
`src/content/career-story.v1.json` is synced from the career-graph-platform repo (`data/career-story.v1.json`), which owns it. Edit the data there, then run `pnpm sync:story` (expects both repos side by side under `~/dev/projects/`; override with `CAREER_STORY=/path/to/file.json`). The sync strips internal notes before they reach the public bundle.

The story is the source of truth for facts. Read it through `src/content/career.ts`, which works like a small API (`getProject`, `outcomesFor`, `timeframeOf`, `contextOf`…); don't copy numbers or names into other files. On top of it:
- `src/content/story.ts`: typed chapters for the Story page and the home teaser.
- `src/content/cases.ts`: which story projects are case studies, in order, plus presentation only (tone, icon, headline, teaser, lead outcome). Adding a case is one entry keyed by the project's story slug; it gets `/work/<slug>`, a card, a place in the case switcher and pager. Long-form write-ups (such as `warrantyCase.ts`) are optional; without one the page uses the short form from the story.

## Placeholders to fill
Run `pnpm placeholders`. It lists placeholder strings like `'[YOUR DATES]'` (blocking: `pnpm build` fails while any are left), the career story's own todo list, case studies with no `lessons` in the story (their "What I learned" section stays hidden until written), and `approx` dates the case pages show. Facts are filled in the career story, not here.

## Svelte port
Keep `lib/` and `content/` unchanged; rewrite each component as a `.svelte` file with the same props and class names.
