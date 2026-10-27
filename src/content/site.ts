/* Everything marked [LIKE THIS] is a placeholder still to fill. `pnpm run placeholders` lists them. */
import { getOutcome, languages, primaryPath, profile, story } from './career';

/* Name, location and GitHub come from the career story; email and LinkedIn are not in it yet. */
export const site = {
  name: profile.full_name,
  handle: 'Robinson 8a',
  role: 'Design engineer',
  email: 'robinsk8a@gmail.com',
  linkedin: 'https://www.linkedin.com/in/robinson8a/',
  github: profile.social_links.github ?? 'https://github.com/robinsk8a',
  location: profile.location,
};

/* One contact block, used in the footer of every page and on /contact. Written for hiring teams first. */
export const contact = {
  kicker: "Let's talk",
  title: 'Hiring a frontend or design engineer?',
  lead: "Tell me about the role, the team and what you need built. I'll reply in English or Spanish.",
  subject: 'Frontend / design engineer role',
  /* What makes a first message easy to answer: understand the problem first, as in every project. */
  prompts: [
    { title: 'The role', text: 'Title, scope, and full-time or contract.' },
    { title: 'The team', text: 'Who I would work with day to day: designers, engineers, or both.' },
    { title: 'The problems', text: 'What you need designed, built or fixed first.' },
  ],
  /* The secondary audience: one line, not a second page. */
  other: { title: 'Not hiring, but losing hours to the same task?', text: 'Tell me where the time goes. I can help you find what to optimize, design and build first.', subject: 'A bottleneck worth fixing' },
};

/*
 * About: the person behind the cases. The title and the first two paragraphs follow the approved LinkedIn About;
 * the number comes from the career story. `photo` and `quote` are optional: each appears once it is filled in.
 */
const sites = getOutcome('migrations-count')?.after ?? '100+';
export const about: {
  title: string;
  paragraphs: string[];
  photo?: { src: string; alt: string; width: number; height: number };
  quote?: { text: string; name: string; role: string; url?: string };
} = {
  title: 'I find where teams lose time and build the tools that win it back.',
  paragraphs: [
    `Since 2024 I've migrated ${sites} retail websites to a new platform, working around its limits with custom CSS and JavaScript, and taught my team accessibility (WCAG) along the way.`,
    'My approach comes from industrial engineering: look at a process, find the bottleneck, remove it. Now I apply it to my own career data, and to this site.',
    'Off screen I skate (the "sk8" in robinsk8a) and walk in the forest at night, which is where this site\'s night-forest look comes from.',
  ],
  photo: { src: '/robinson-ochoa.jpg', alt: `${profile.full_name}, smiling, in a black shirt in a bright office`, width: 480, height: 480 },
};

/*
 * One label per destination for calls to action, so a visitor learns each one once.
 * Navigation (nav bar, breadcrumbs) uses the page names instead: Work, Story, Evidence, Contact.
 */
export const cta = {
  home: 'Go to the home page',
  work: 'See the case studies',
  caseStudy: 'Read the case study',
  evidence: 'See the evidence',
  story: 'Read the full story',
  chapter: 'Read this chapter',
  contact: 'Get in touch',
};

/* Said once, in every footer: the numbers are mine and labelled; the example data is invented. */
export const honesty = 'Every number here is my own measurement or estimate, labelled with how far to trust it. Example data in the case studies is made up; no client data is shown.';

/* Home is the brand mark, as on most sites; "Work" is the case-study index and stays active on each case. */
export const navItems = [
  { label: 'Work', to: '/work' },
  { label: 'Story', to: '/story' },
  { label: 'Evidence', to: '/evidence' },
  { label: 'Contact', to: '/contact' },
];

/*
 * Home hero, written for hiring teams: who (role), why me (the through-line from the story), what I build, how to work with me.
 * The opening line of the story's through-line is the one thing only this portfolio can say, so it leads.
 */
const throughLineOpening = story.through_line.split(/(?<=\.)\s/)[0];
export const hero = {
  kicker: primaryPath.title,
  before: 'I build tools that give people their ',
  emphasis: 'time back.',
  lead: `${throughLineOpening} Today I design and build accessible interfaces, and the automation behind them.`,
  aside: '"8a" reads "ocho-a", like Ochoa. Say it out loud :)',
};

/* How to work with me: what a recruiter checks first. Role and languages come from the story; the time zone follows from the location. */
const level = (l: { proficiency: string; note?: string }) => (l.note ?? l.proficiency.charAt(0).toUpperCase() + l.proficiency.slice(1));
export const availability = [
  /* Matches the approved LinkedIn copy: "Open to remote Frontend and Design Engineer roles." */
  { label: 'Open to', value: `Frontend and ${primaryPath.title} roles` },
  { label: 'Based in', value: `${profile.location.split(' (')[0]} · UTC−5` },
  { label: 'Works', value: 'Remote, with US teams' },
  { label: 'Languages', value: languages.map((l) => `${l.language} (${level(l)})`).join(' · ') },
];

/*
 * Proof at a glance: outcomes from the career story, so the numbers always match it.
 * None of these is a case card's lead number, so Home never shows the same figure twice.
 * `text` replaces the story's metric where it needs context on its own.
 */
export const statOutcomes: { slug: string; text?: string }[] = [
  { slug: 'migrations-count' },
  { slug: 'a11y-reach', text: 'Attendees per accessibility training session I ran' },
];

export const steps = [
  { num: '01 · OPTIMIZE', title: 'Find the bottleneck', text: 'Map where time and errors pile up, and measure it before touching anything.' },
  { num: '02 · DESIGN', title: 'Shape the solution', text: 'Decide what the tool should do and who it is for, with the smallest flow that works.' },
  { num: '03 · BUILD', title: 'Ship the interface', text: 'Accessible front end, automation and the glue behind it, handed to people who are not developers.' },
];
