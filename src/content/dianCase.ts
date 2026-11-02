/*
 * Write-up for case 04, the sister. Written from a blank page in the person-first structure
 * (Portfolio Story Journey doc, approved 2026-11-01). Facts come from the career story (outcome, lesson)
 * and Robinson's own account: manual pass first, mirrored columns, green and red formatting, every run his.
 */
import type { CaseNarrative } from './narrative';

export const dianNarrative: CaseNarrative = {
  lead: "My sister spent days checking each client's ID against the tax authority by hand, and couldn't trust strangers' scripts with private data, so I built her a tool she could: upload the list, get it back with every mismatch flagged, in 30–40 minutes instead of 3–4 days.",
  outcomeLead: 'For one full client list, from start to finished file.',
  meta: {
    role: 'Did the job by hand, then designed, built and ran the tool',
    usedBy: 'My sister: I ran every list for her and checked each result',
  },
  problem: {
    title: "Faster wasn't enough.",
    paragraphs: [
      "In May 2022 my sister, an accountant, asked me to help clean her client data. Every client's name had to match the official records of Colombia's tax authority (DIAN), and the only way to check was one ID at a time on DIAN's website: three to four full days per list.",
      "There were spreadsheet automations for this online. But they were strangers' code, and the data was her clients' tax information. She needed something she could trust, not just something faster.",
    ],
    callout: { kicker: 'THE CONSTRAINT', title: 'Code I could explain, line by line', text: "Her clients' private data would only pass through code I wrote and could stand behind." },
  },
  approach: {
    title: 'Understand, design, build.',
    lead: 'The same three steps, on my first tool with a real user.',
    flow: [
      { num: '01 · UNDERSTAND', title: 'Do the job by hand first', text: 'I did the whole check manually first, the slow way. It kept her data out of any experiment, and it showed me exactly what each check involved: find the ID, read the official record, compare it with hers, note the difference. Only then did I automate it.' },
      {
        num: '02 · DESIGN', title: 'Her spreadsheet in, her spreadsheet back', text: 'Three decisions, all about the person reading the result:',
        points: [
          { title: 'Her file, mirrored.', text: "I kept her four original columns and placed a copy of the same four, in the same order, right beside them, filled with DIAN's official data. Nothing moves, so nothing confuses." },
          { title: 'Color does the reading.', text: "Green where a field matches, red where it doesn't, so what needs fixing shows at a glance." },
          { title: 'I own every run.', text: "Tech isn't her world, so she never had to touch the tool: I ran every list, checked the result, and handled any problem before it reached her." },
        ],
      },
      { num: '03 · BUILD', title: 'Automation that stays polite', text: "Python with Playwright fills DIAN's lookup form for each ID, and pandas writes the official data into the mirrored columns. A conditional-format pass in Excel then colors every field. A pause between lookups keeps the load on DIAN's site low, which is part of why a run takes 30–40 minutes and not five." },
    ],
  },
  figures: [
    { src: '/cases/dian-validation-sample.webp', width: 1800, height: 891, alt: 'A spreadsheet titled clientes_validados.xlsx, marked as sample data with invented names and tax IDs. Columns A to D hold the original list: NIT, DV, Nombre o razón social and Estado RUT. Columns E to H repeat the same four headers with the official DIAN data. Most mirrored cells are green. Four are red, each for a different reason: a company name missing "S.A.S.", a person\'s name in a different order, a wrong check digit, and a registration marked Cancelado instead of Activo.', caption: "The result, on made-up data: her four columns, DIAN's four beside them, green where they match and red where they don't. Each red cell is a different kind of problem. Headers stay in Spanish, as in her file." },
  ],
  turn: {
    title: 'Retired on purpose.',
    paragraphs: [
      "It worked until DIAN added a bot check to its lookup page. I could have looked for a way around it; I retired the tool instead. The check was DIAN saying no to automated lookups, and a tool built on trust can't start by breaking someone else's rules.",
      'It also changed my path. To automate those lookups I had to read how a web page is built, and that curiosity pulled me into web development. Everything else on this site started there.',
    ],
  },
  learnedTitle: 'Trust is part of the design.',
  change: "Today I'd keep real and test data out of the repository from the first commit: in a folder git ignores, with made-up samples for testing. Back then I didn't know that anything committed stays readable in the history, even after you delete it.",
};
