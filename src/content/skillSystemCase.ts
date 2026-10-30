/*
 * Write-up for case 02, the shopper (Portfolio Story Journey doc, approved 2026-10-29).
 * Facts come from the career story and the real skill files. The before/after video and stills live in public/cases/.
 */
import type { CaseNarrative } from './narrative';

export const skillSystemNarrative: CaseNarrative = {
  lead: "Shoppers on 100+ retail sites needed pages that work on every screen, on a platform still being built, so I wrote the platform's rules into an AI skill system, and every migrated block comes out consistent.",
  outcomeTitle: 'Fewer corrections, on every block.',
  outcomeLead: "Colors match the site the moment a block goes in, no layout bugs from old floats pushing text off the screen, image paths already updated, and the retailer's copy left untouched.",
  meta: {
    role: 'Designed and wrote the skill system',
    usedBy: 'Me, offered to anyone on the team who wants it',
  },
  problem: {
    title: 'A page that breaks the moment it moves.',
    paragraphs: [
      'The retailers we migrate run on old Bootstrap 2, 3 and 4 markup. The new platform runs Bootstrap 5 with its own brand classes, a new link structure and a CDN for images. Move an old block across as it is and it breaks: images vanish, rows snag and jump, buttons lose their styling, links point nowhere.',
      "Each block has to be rebuilt to the platform's rules, and there are many: class names, heading styles, button pairs, more than 130 link mappings, image paths per site. An AI can rewrite markup fast, but on its own it improvises. Autocomplete invented names and text nobody asked for, and once it wrote extra copy into a retailer's section that I had to roll back.",
    ],
    callout: { kicker: 'WHAT THE AI DID NOT KNOW', title: '130+ links, 4 jobs, 1 brand', text: "The platform's link index, its class names, its heading and button rules, and where each site keeps its images." },
  },
  approach: {
    title: 'Understand, design, build.',
    lead: 'Three decisions, in the order I made them.',
    flow: [
      { num: '01 · UNDERSTAND', title: 'The AI needed what a new teammate needs', text: "The model didn't lack skill; it lacked context. It didn't know the platform's classes, its link index or its limits. So I treated it like a new teammate: write the rules down, give it examples, and draw a clear line it must not cross." },
      {
        num: '02 · DESIGN', title: "Rules it can follow, a line it can't cross", text: 'Six decisions shaped the system:',
        points: [
          { title: 'One skill per job.', text: 'Structure, brand, links and images are separate skills, so each loads only when it is needed.' },
          { title: 'Blocks that follow the brand.', text: "Custom blocks use the platform's own color and font classes instead of hard-coded values, so if a retailer changes its brand, every custom block changes with it." },
          { title: 'Data shaped for its reader.', text: 'A 30 KB link spreadsheet became a hierarchical reference (category, subcategory, product, path) the AI reads in a fraction of the space.' },
          { title: 'Never guess.', text: 'A link is rewritten only when its text exactly matches the index. Anything else is left alone and listed for a person to check.' },
          { title: 'Structure, not words.', text: 'The skills touch classes, links and HTML attributes, and skip the text unless I ask. One less thing to review, and light on tokens.' },
          { title: 'Accessibility built in.', text: 'Heading order, alt text, lazy loading and image dimensions are part of every migration, not a later pass.' },
        ],
      },
      { num: '03 · BUILD', title: 'Four skills, two rules, one report', text: "Bootstrap migration, brand layer, link migration and image updater, plus two always-on rules for headings and per-site variables. Each run ends with a short report: what was updated, what was skipped and why. The rules aren't tied to one tool: I wrote them for Gemini in Antigravity, and GitHub Copilot's agent in VS Code follows them just as well." },
    ],
  },
  video: {
    src: '/cases/home-transformation.mp4', webm: '/cases/home-transformation.webm', poster: '/cases/home-before.webp', width: 1200, height: 984,
    label: 'A retailer home section wiping from its legacy version to the version after the skills',
    caption: 'Sample retailer home section, before and after the skills: legacy Bootstrap 3 markup moved as-is (broken hero image, duplicate text, oversized icons and logos, unstyled buttons), then the same content with platform classes, CDN images and the brand. The retailer and its brands are invented.',
    stills: [
      { src: '/cases/home-before.webp', alt: 'Before: a broken hero image, both the desktop and mobile phone lines showing, unstyled buttons, three oversized icons overlapping and brand logos stacked at full size.' },
      { src: '/cases/home-after.webp', alt: 'After: a hero with a living room illustration, a headline and two branded buttons, three aligned promotion cards with small icons, and a row of four brand logos.' },
    ],
  },
  turn: {
    title: 'Rules written once, for machines and people.',
    paragraphs: [
      'The same standards reached my team another way. When accessibility became a company priority, my manager let me research WCAG, and I turned it into a training series: 30 to 60 minute sessions over 4+ months, about 10 to 15 people each, covering semantic HTML, ARIA labels and accessible images. The skills follow the same rules the team learned.',
    ],
  },
  learnedTitle: 'Shape the tool to the job.',
  change: 'I never measured a block before and after the skills, so I can show fewer corrections but not how many. Next time I would log a baseline first.',
};
