/*
 * The shape of a case write-up. Every case tells the same story in the same order:
 * outcome, problem, approach (understand, design, build), then what I learned.
 * Facts stay in the career story; a write-up holds only the telling. Its lesson text is the story's `lessons`.
 * Numbers are not repeated here: the outcome section shows them, from the story.
 */
export interface Step { num: string; title: string; text: string; /** Named decisions inside a step, shown as a list. */ points?: { title: string; text: string }[] }

export interface CaseNarrative {
  /** Replaces the card teaser at the top of the case page. */
  lead?: string;
  /** A sentence after the lead outcome's metric. */
  outcomeLead?: string;
  /** Before/after bars under the lead outcome. The aria labels carry the numbers the bars only show. */
  bars?: { beforeLabel: string; afterLabel: string; afterPercent: number; note: string; beforeAria: string; afterAria: string };
  problem: { title: string; paragraphs: string[]; callout?: { kicker: string; title: string; text: string } };
  approach: { title: string; lead: string; flow: [Step, Step, Step] };
  /** Sample data a visitor can switch between (before / after). */
  sheet?: { rawNote: string; orgNote: string; rawCols: string[]; rawRows: string[][]; orgCols: string[]; orgRows: string[][] };
  /** A second path for an edge case, shown with the lesson. */
  heavy?: { title: string; paragraphs: string[]; sample: { tag: string; text: string }[]; math: string };
  /** Heading of the "What I learned" section. */
  learnedTitle?: string;
  /** Extra facts for the page head. */
  meta?: { role?: string; usedBy?: string };
  /** Screenshots of the real tool. Sensitive values blurred before they are added. */
  figures?: { src: string; alt: string; caption: string; width: number; height: number }[];
  /** The story's turn: what happened after it shipped. */
  turn?: { title: string; paragraphs: string[] };
  /** Honest reflection, shown after the lesson. */
  change?: string;
  /** Replaces the lead number as the Outcome title, when the outcome is not a number. */
  outcomeTitle?: string;
  /** A short silent loop shown after the approach, with stills for visitors who prefer reduced motion. */
  video?: {
    src: string; webm?: string; poster: string; width: number; height: number; label: string; caption: string;
    stills: { src: string; alt: string }[];
  };
}
