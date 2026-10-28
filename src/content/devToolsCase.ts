/*
 * Write-up for the dev tools case. Facts come from the career story (outcomes, tool list, lesson)
 * and from the o-shop-devtools repo history (sidebar grouping, copy buttons, Bootstrap output, CSV decoding).
 */
import type { CaseNarrative } from './narrative';

export const devToolsNarrative: CaseNarrative = {
  outcomeLead: 'Partner promotions, review sections, galleries and videos stopped waiting in an engineer\'s queue.',
  problem: {
    title: 'Small page updates, stuck behind engineers.',
    paragraphs: [
      'Retailer sites on the platform get the same kinds of content again and again: partner financing and warranty promotions, review sections, galleries, embedded videos. Each one meant hand-writing HTML and CSS that fit the platform.',
      'Teammates who don\'t write code had to ask an engineer every time, for work that was mostly copy, adjust and paste.',
    ],
  },
  approach: {
    title: 'Understand, design, build.',
    lead: 'The same three steps, pointed at my own team\'s week.',
    flow: [
      { num: '01 · UNDERSTAND', title: 'List what keeps coming back', text: 'Collect the page changes requested every week, and how long each one takes by hand.' },
      { num: '02 · DESIGN', title: 'One sidebar, two kinds of tools', text: 'Partner templates in one group, utilities in another, with clear visual breaks between them. Every tool ends in a copy button.' },
      { num: '03 · BUILD', title: 'Output that pastes in ready', text: 'SvelteKit forms that produce accessible HTML with the platform\'s own Bootstrap classes, plus a CSV normalizer that fixes broken characters before import.' },
    ],
  },
  learnedTitle: 'Paste-ready builds trust.',
};
