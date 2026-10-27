import type { ReactNode } from 'react';

const base = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

/** 24px outline icons, 1.5px stroke, currentColor: the only icon set in the system for now. */
export const icons: Record<'sheet' | 'filter' | 'tools' | 'shield' | 'star' | 'layers', ReactNode> = {
  sheet: (<svg {...base}><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9.5h18M3 14.5h18M9 4v16" /></svg>),
  filter: (<svg {...base}><path d="M4 5h16l-6 7.2V18l-4 2v-7.8z" /></svg>),
  tools: (<svg {...base}><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3.5 17.5l3 3 5.8-5.8a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.3-.6-.6-2.3z" /></svg>),
  shield: (<svg {...base}><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" /><path d="M9 12l2 2 4-4" /></svg>),
  layers: (<svg {...base}><path d="M12 3l9 5-9 5-9-5z" /><path d="M3 13l9 5 9-5" /><path d="M3 17.5l9 5 9-5" /></svg>),
  star: (<svg {...base}><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4l-5.3 3 1.2-6L3.4 9.3l6-.7z" /></svg>),
};
