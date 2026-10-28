/*
 * Write-up for the DIAN case. Facts come from the career story (outcome, ethics, lesson) and from the
 * dian_web_scraper2022 repo (upload and download flow behind a login, lookups with Playwright, pauses between lookups).
 */
import type { CaseNarrative } from './narrative';

export const dianNarrative: CaseNarrative = {
  lead: 'My first real web tool: upload a client list, get it back checked against the tax authority\'s records.',
  outcomeLead: 'For one full client list, from start to finished file.',
  problem: {
    title: 'Every client checked by hand, one ID at a time.',
    paragraphs: [
      'My sister\'s accounting work starts from a client list whose names have to match the official records of Colombia\'s tax authority (DIAN). Checking it meant typing each ID into DIAN\'s lookup page and comparing names by eye.',
      'Scripts for this existed, but running unknown code on clients\' private data was not an option. So I built my own.',
    ],
    callout: { kicker: 'WHY IT TOOK DAYS', title: 'One ID, one search, one comparison', text: 'Every client on the list meant a separate search on DIAN\'s site and a name checked by eye, so the work grew with every new client.' },
  },
  approach: {
    title: 'Understand, design, build.',
    lead: 'The same three steps, on my first tool with a real user.',
    flow: [
      { num: '01 · UNDERSTAND', title: 'Find where the days go', text: 'Time one full check of a client list: the days went to lookups and comparisons.' },
      { num: '02 · DESIGN', title: 'Upload a list, download the answer', text: 'A small web app behind a login: upload the client spreadsheet, get it back with the official names and every difference marked.' },
      { num: '03 · BUILD', title: 'Automation that stays polite', text: 'Playwright fills DIAN\'s lookup form for each ID, pandas builds the result and Flask serves it. A pause between lookups keeps the load on DIAN\'s site low.' },
    ],
  },
  learnedTitle: 'Two lessons from my first real tool.',
};
