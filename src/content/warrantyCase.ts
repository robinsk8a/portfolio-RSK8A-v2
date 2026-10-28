/*
 * Long-form narrative for the warranty case. Facts (title, dates, stack, outcomes, context) come from
 * the career story through cases.ts; this file holds only the telling, which the story does not have yet.
 */
import type { CaseNarrative } from './narrative';

export const warrantyNarrative: CaseNarrative = {
  lead: 'Hours of copy-and-paste per site became a short, checkable sheet.',
  outcomeLead: 'Smaller sites, with one year and a few ranges, drop even further.',
  bars: {
    beforeLabel: 'BEFORE · TYPED BY HAND',
    afterLabel: 'AFTER · ORGANIZED SHEET',
    afterPercent: 11,
    note: 'Bars use the midpoints of the ranges I timed on the biggest sites. Fewer input errors are a second benefit, not measured.',
    beforeAria: 'Before: about 270 minutes, shown as a full-width bar',
    afterAria: 'After: about 30 minutes, shown as an eleventh of the width',
  },
  problem: {
    title: 'The same data, typed by hand, again and again.',
    paragraphs: [
      'Each site needs its warranty information entered into the platform. A large site can have up to five years of coverage, each with 9 to 12 price-band ranges and 2 to 5 variations: around 300 values at the top end.',
      'Typing them one by one is slow and easy to get wrong, and it landed on a team that had better things to do.',
    ],
    callout: { kicker: 'WHY IT GROWS FAST', title: '5 years × 12 ranges × 5 variations', text: 'Upper bound for one site: 300 entries. Most sites are smaller, but the shape of the work is always the same.' },
  },
  approach: {
    title: 'Understand, design, build.',
    lead: 'The same three steps I use everywhere.',
    flow: [
      { num: '01 · UNDERSTAND', title: 'Measure the manual work', text: 'Time a full import, count ranges and variations per site, and find where mistakes creep in.' },
      { num: '02 · DESIGN', title: 'Shape one sheet', text: 'One table per price band, with each warranty year side by side, in the order the platform expects, so nothing is decided at entry time.' },
      { num: '03 · BUILD', title: 'Make it checkable', text: 'Organize the exported ranges in an Excel sheet a teammate can review before importing. Most sites are small, so this simple path is the everyday one.' },
    ],
  },
  sheet: {
    rawNote: 'As it exports: each warranty cell is one long RANGE formula, price bands packed into a single string.',
    orgNote: 'After unpacking: one row per price band, with the warranty price beside it, easy to scan for gaps.',
    rawCols: ['Category', 'Warranty column', 'Formula'],
    rawRows: [
      ['Category A', 'WARRANTY1', '=RANGE(COL_FINAL_SALE,$0,$199,$20,$200,$399,$35,$400,$799,$55)'],
      ['Category A', 'WARRANTY2', '=RANGE(COL_FINAL_SALE,$0,$199,$30,$200,$399,$50,$400,$799,$75)'],
      ['Category B', 'WARRANTY1', '=RANGE(COL_FINAL_SALE,$0,$299,$25,$300,$699,$45)'],
    ],
    orgCols: ['Category', 'Warranty', 'Price from', 'Price to', 'Warranty price'],
    orgRows: [
      ['Category A', 'Year 1', '$0', '$199', '$20'],
      ['Category A', 'Year 1', '$200', '$399', '$35'],
      ['Category A', 'Year 1', '$400', '$799', '$55'],
      ['Category A', 'Year 2', '$0', '$199', '$30'],
    ],
  },
  heavy: {
    title: 'A second path for the biggest sites.',
    paragraphs: [
      'Massive-data sites are rare, so the Excel sheet stays the everyday tool. For the heavy ones I built a small web app (FastAPI and pandas) that does the same organizing and also tells the team what to migrate.',
      "Checking a column with the platform's filters takes 3 seconds to a minute to load, and longer when the servers struggle. I export every needed column once and let pandas do the checking: up to 30 seconds, depending on the file. It flags content with no products assigned, so colleagues only check the columns they know will have content, instead of opening 20+ one by one.",
    ],
    sample: [
      { tag: 'Migrate', text: 'Category A, 14 products assigned' },
      { tag: 'Skip', text: 'Category B, no products assigned' },
      { tag: 'Migrate', text: 'Category C, 3 products assigned' },
    ],
    math: 'Rough math, 20 columns: about 1 to 20 minutes of filter loads by hand, versus one export and up to 30 seconds of processing. Estimate; slow servers make the gap larger.',
  },
  learnedTitle: 'Measure first, then automate.',
};
