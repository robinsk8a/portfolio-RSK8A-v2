/* Everything marked [LIKE THIS] is a placeholder still to fill. `pnpm run placeholders` lists them. */
import { languages, primaryPath, profile } from './career';

/* Name, location and GitHub come from the career story; email and LinkedIn are not in it yet. */
export const site = {
  name: profile.full_name,
  handle: 'Robinson 8a',
  role: 'Design engineer',
  email: 'robinsk8a@gmail.com',
  linkedin: 'https://www.linkedin.com/in/robinson8a/',
  github: profile.social_links.github ?? 'https://github.com/robinsk8a',
  location: profile.location,
  /* A WhatsApp username link (wa.me/<username>), never the phone number. Shown to clients on /contact only. */
  whatsapp: { handle: '@robinsk8a', url: 'https://wa.me/robinsk8a' },
};

/* One contact block, used in the footer of every page and on /contact. Written for hiring teams first. */
export const contact = {
  kicker: "Let's talk",
  title: 'Hiring a frontend or design engineer?',
  lead: 'Tell me about the role, the team and what you need built. I read every message myself and usually reply within a day, in English or Spanish.',
  /* /contact only: the motif's third and last appearance, turned toward the reader's own users. "Personal" plays on "person". */
  page: {
    title: 'Want to make it personal?',
    lead: "Let's build something for the person on the other side of your screen. I read every message myself and usually reply within a day, in English or Spanish.",
    nudge: { before: 'No reply in two days? My spam filter may have caught it. A nudge on ', after: ' reaches me too.' },
  },
  subject: 'Frontend / design engineer role',
  /* What makes a first message easy to answer: understand the problem first, as in every project. */
  prompts: [
    { title: 'The role', text: 'Title, scope, and full-time or contract.' },
    { title: 'The team', text: 'Who I would work with day to day: designers, engineers, or both.' },
    { title: 'The problems', text: 'What you need designed, built or fixed first.' },
  ],
  /* The secondary audience: one line, not a second page. */
  other: {
    title: 'Not hiring, but have something to build?',
    text: "A website, a tool your team needs, or a system that has grown messy. Tell me who it's for and what gets in their way, and I'll help you see the full picture and decide what to design and build first.",
    subject: 'A project to talk about',
    link: 'Write about a project',
    chat: 'Prefer to chat? Message me on WhatsApp:',
  },
};

/*
 * About: the person behind the cases, introduced like a character. The Story page carries the details.
 * `photo` and `quote` are optional: each appears once it is filled in.
 */
export const about: {
  title: string;
  subtitle?: string;
  paragraphs: string[];
  photo?: { src: string; alt: string; width: number; height: number };
  quote?: { text: string; name: string; role: string; url?: string };
} = {
  title: 'I build for the person on the other side of the screen,',
  subtitle: "with an engineer's mind and a designer's eye.",
  /* A character introduction, not a summary: two or three hooks that make the reader want the Story page. Details live there. */
  paragraphs: [
    "I trained as an industrial engineer, started out designing billboards, and learned to build for the web because my sister needed help checking her clients' records. Odd route, I know. But it taught me what I still work by: the people who will use what I build are always on my mind.",
    'Off screen: volleyball, good coffee, long walks in nature, and a habit of looking at places as if I were taking a picture.',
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
  /* Lead-in before the About section's story link. */
  storyInvite: 'Want to know more about me?',
  chapter: 'Read this chapter',
  contact: 'Get in touch',
};

/* Said once, in every footer: the numbers are mine and labeled; the example data is invented. */
export const honesty = 'Every number here is my own measurement or estimate, labeled with how far to trust it. Example data in the case studies is made up; no client data is shown.';

/* Home is the brand mark, as on most sites; "Work" is the case-study index and stays active on each case. */
export const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'Story', to: '/story' },
  { label: 'Evidence', to: '/evidence' },
  { label: 'Contact', to: '/contact' },
];

/*
 * Home hero, written for hiring teams. The headline is the promise (design and build, for people who are not developers);
 * the lead is the difference (industrial engineering: see the whole process first). Time saved is the proof, shown below, not the pitch.
 */
export const hero = {
  kicker: primaryPath.title,
  before: 'I design and build complete experiences for ',
  emphasis: 'the person on the other side of the screen.',
  lead: "I'm Robinson Ochoa. Engineering taught me to find the problem, marketing what people value, design how things connect. Now I build all of it in code: websites, tools and the systems behind them.",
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
 * Proof at a glance: outcomes from the career story, so the numbers always match it. Each one names who it was for.
 * None of these is a case card's lead number, so Home never shows the same figure twice.
 * `big` shortens the headline figure; `text` replaces the story's metric where it needs context on its own.
 */
export const statOutcomes: { slug: string; big?: string; text?: string }[] = [
  /* The one measured number on the site, and proof of craft anyone can check here. */
  { slug: 'portfolio-a11y-violations', big: '0', text: "automated accessibility violations (WCAG 2.2 AA) across this site's 9 pages, in both themes" },
  { slug: 'migrations-count', text: 'retail sites shoppers use today, each one migrated by me' },
  { slug: 'a11y-reach', text: 'teammates and designers in each accessibility session I ran' },
];

/* The case studies, introduced on Home and on /work with the same line: each case starts with a person, and the last one is the reader. */
export const casesIntro = {
  title: 'Four people, four problems.',
  line: 'A teammate, a shopper, my sister, and you. Each case starts with the person, then shows what I decided and why.',
};

export const steps = [
  { num: '01 · UNDERSTAND', title: 'See the full picture', text: "Find what people really need, including what they haven't put into words yet." },
  { num: '02 · DESIGN', title: 'Make it obvious', text: 'Give it a shape people understand at first sight: clear groups, the next step always in view, nothing they have to learn twice.' },
  { num: '03 · BUILD', title: 'Make it last', text: 'Accessible, reliable and easy to change, so it keeps working for everyone who uses it, not just the first person.' },
];
