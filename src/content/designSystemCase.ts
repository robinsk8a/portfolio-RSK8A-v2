/*
 * Write-up for case 03, the visitor. Written from a blank page in the person-first structure
 * (Portfolio Story Journey doc, approved 2026-10-30). Facts come from the career story (outcome, lesson),
 * the Robinsk8a brand book (principles, themes, contrast targets) and the robinsk8a-v2 repo (the first 2026 version).
 */
import type { CaseNarrative } from './narrative';

export const designSystemNarrative: CaseNarrative = {
  lead: 'Anyone judging my work needs proof of design and code at once, so I built the design system before any page and a site that reads every fact from one data file, with zero automated accessibility violations across nine pages in both themes.',
  meta: {
    role: 'Designed the system, wrote the story, built the site',
    usedBy: 'You, right now: hiring teams and clients',
  },
  problem: {
    title: 'A work sample that can argue against you.',
    paragraphs: [
      "A design engineer's portfolio isn't a container for the work; it is the work. If it looks good but fails a keyboard user, or reads well but can't be updated without retyping every number, it argues against me.",
      "My first 2026 version grew piece by piece, through a lot of repetitive code and no shared rules, and I didn't like where it ended up. So I started over, from the system.",
    ],
  },
  approach: {
    title: 'Understand, design, build.',
    lead: 'The same three steps, with myself as the client.',
    flow: [
      { num: '01 · UNDERSTAND', title: 'The visitor decides in seconds, then checks everything', text: 'A recruiter gives a first screen about six seconds. A hiring manager reads a case for about a minute, looking for decisions. Both need the same two things: a page that answers fast, and claims they can check.' },
      {
        num: '02 · DESIGN', title: 'A system before any page', text: 'Six decisions, made before the first page existed:',
        points: [
          { title: 'A feeling before a palette.', text: 'Before any color, I wrote down how the site should feel: calm and warm, like a walk through a forest at night; professional first, playful second; with small details you notice the second time. Years of designing for other people\'s brands taught me how color, tone and detail make someone feel. This time the brand was me.' },
          { title: 'A brand book first.', text: 'Voice, principles ("professional first, playful second; one spark per view") and a contrast target for every text pair, written down before any component.' },
          { title: 'Two themes from one set of tokens.', text: 'Daylight is warm paper; Moonlit is a forest at night, with mist and stars. I also tried deep sea, dusk, ember, graphite and a forest palette, and dropped the ones that looked common or lost contrast.' },
          { title: 'Cards you want to touch.', text: 'Card-stock surfaces with grain and depth, so the site feels made, not templated.' },
          { title: 'Honesty as a component.', text: 'Every number carries a badge that says how I know it: measured, calculated, estimated or self-reported.' },
          { title: 'One source for every fact.', text: 'The site reads my career data like an API. Dates, outcomes and projects are never typed into a page.' },
        ],
      },
      { num: '03 · BUILD', title: "React on the system's tokens", text: "React and TypeScript on the brand book's tokens; every page audited by me for keyboard use, reduced motion and contrast, then tested with axe-core and a pixel-level contrast pass. I worked with AI as a companion to move faster; the feeling, the decisions and the review stayed mine. The career data syncs from my career-graph project, so one update reaches every page." },
    ],
  },
  figures: [
    { src: '/cases/design-system-themes.webp', width: 1600, height: 1025, alt: 'The home page of this site split diagonally down the middle. On the left, the Moonlit theme: dark forest-green background, stars, a pale moon and light text with teal emphasis. On the right, the Daylight theme: pale mint-to-paper background, a soft peach sun and dark text with deep teal emphasis. The layout, type and content are identical on both sides.', caption: 'One set of tokens, two themes: Moonlit on the left, Daylight on the right. Select the moon or sun in the header to switch.' },
  ],
  turn: {
    title: 'The page is the proof.',
    paragraphs: [
      "You're inside the case study right now. The labels on the numbers, the themes, the way this page reads on your phone: each one is a decision described above.",
    ],
  },
  learnedTitle: 'Built to change.',
  change: "I designed the system first and wrote the story last, so most of the copy had to be rewritten once the narrative was clear. Next time I'd write the story alongside the components.",
};
