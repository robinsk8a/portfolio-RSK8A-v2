/*
 * Write-up for case 01, the teammate. Written from a blank page in the person-first structure
 * (Portfolio Story Journey doc, approved 2026-10-29). Facts and numbers come from the career story;
 * the lesson text lives there too, as the project's `lessons`.
 */
import type { CaseNarrative } from './narrative';

export const devToolsNarrative: CaseNarrative = {
  lead: 'My team migrated sites by running find-and-replace on long template files, where one typo was easy to miss, so I built a web tool anyone in the organization can use: each template becomes a form with a live preview.',
  outcomeLead: 'Fewer mistakes reach the page, and people outside my team build quick page pieces without waiting on a developer or designer.',
  meta: {
    role: 'Designed and built it, on my own initiative',
    usedBy: 'My team first, now people across the organization',
  },
  problem: {
    title: 'One typo, hidden in a very long file.',
    paragraphs: [
      'Every site we migrate needs the same kinds of content: partner promotions, review sections, galleries, videos. We built them from a template I had made, one long text file per piece. Each person copied it, then ran find-and-replace in VS Code to swap in the details.',
      "It worked, until it didn't. One wrong keystroke in a long file is easy to miss and hard to find later. Nobody asked for a better way; the cost just showed up as small mistakes and rework.",
    ],
  },
  approach: {
    title: 'Understand, design, build.',
    lead: 'Three decisions, in the order I made them.',
    flow: [
      { num: '01 · UNDERSTAND', title: 'The risk was in the editing, not the template', text: 'The template was fine. The problem was how we filled it: editing raw code by hand, with no way to see the result before it went live. A better template would have kept the same risk. What people needed was to enter the details and see the result at once.' },
      {
        num: '02 · DESIGN', title: 'A form in, a preview out', text: 'Four decisions shaped every tool:',
        points: [
          { title: 'One place for everything.', text: "A sidebar with two groups, partner templates and utilities, so each tool sits where you'd look for it." },
          { title: 'See it before you copy it.', text: "Every field is bound to a live preview, so a typo shows up the moment you type it. Svelte's two-way binding made this almost free." },
          { title: 'One action, everywhere.', text: 'Every tool ends the same way: copy to clipboard, or open the snippet. Learn it once.' },
          { title: 'Say what the tool expects.', text: 'The review generator lists the CSV columns it needs before you upload, and a Normalize button fixes broken characters first.' },
        ],
      },
      { num: '03 · BUILD', title: 'Output that pastes in ready', text: "The forms produce accessible HTML with the platform's own Bootstrap classes, so nothing needs fixing after you paste. One template led to the next: review showcases, galleries and video embeds, nav coloring, fixes for service and highlight sections, a CSV normalizer." },
    ],
  },
  figures: [
    { src: '/cases/devtools-review-generator.webp', width: 1404, height: 1600, alt: 'The review showcase generator. A sidebar groups the tools under Templates and Utilities. The main panel shows copy buttons for two snippets, a CSV upload that lists the columns it expects, a Normalize CSV button, fields for number of reviews and style, and a live preview of the generated reviews.', caption: 'Review showcase generator: upload, normalize, choose a style, see it live. Reviewer names and review text blurred.' },
    { src: '/cases/devtools-partner-template.webp', width: 1583, height: 1600, alt: 'A partner template form. Four fields with examples above them, buttons for Live Preview, HTML and CSS, and a live preview of the finished financing promotion.', caption: 'Partner template: four fields in, the finished promotion out. Client values blurred.' },
  ],
  turn: {
    title: 'Shared quietly, adopted widely.',
    paragraphs: [
      'I thought it was a small thing, and I shared the link almost shyly in our team chat. Management saw it and liked it, and it became the tool my team works in, and a quick way for people elsewhere in the organization to build page pieces without a developer or designer. Nobody on my team had built anything like it before.',
    ],
  },
  learnedTitle: 'Paste-ready builds trust.',
  change: "I built it fast and alone, and it shows: three button styles for actions of the same weight, a few low-contrast labels, a typo in one tool's name. Today I'd start with a small set of components and check contrast before adding features, which is how I built this site.",
};
