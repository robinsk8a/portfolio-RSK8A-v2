/*
 * Write-up for the design system case. Facts come from the career story (outcome, lesson), the Robinsk8a
 * brand book (principles, themes, contrast targets) and the robinsk8a-v2 repo (the first 2026 version).
 */
import type { CaseNarrative } from './narrative';

export const designSystemNarrative: CaseNarrative = {
  lead: 'This site is the case study: a brand book, tokens and components first, then a React build that reads my career data like an API.',
  problem: {
    title: 'A portfolio has to prove the design and the code at once.',
    paragraphs: [
      'My first 2026 version grew piece by piece, through a lot of repetitive code, and I didn\'t like where it ended up. This time I started from the system.',
      'A design engineer\'s portfolio is also the work sample. If it looks good but fails a keyboard user, or reads well but can\'t be updated without retyping every number, it argues against me.',
    ],
    callout: { kicker: 'THE BRIEF', title: 'Professional first, playful second', text: 'From the brand book: clear over clever, one spark per view, and every claim tied to the work that proves it.' },
  },
  approach: {
    title: 'Understand, design, build.',
    lead: 'The same three steps, with myself as the client.',
    flow: [
      { num: '01 · UNDERSTAND', title: 'Start from what went wrong', text: 'Why the first version stalled (repetition, no shared rules), and what a hiring team needs to find in five seconds.' },
      { num: '02 · DESIGN', title: 'A brand book before any page', text: 'Voice, two themes with a contrast target for every text pair, tokens, card-stock components, motion rules and the R8a monogram.' },
      { num: '03 · BUILD', title: 'One source for every fact', text: 'React and TypeScript on the system\'s tokens. Every outcome, date and project is read from my career data, and every page is checked for keyboard use, reduced motion and high contrast.' },
    ],
  },
  learnedTitle: 'Built to change.',
};
