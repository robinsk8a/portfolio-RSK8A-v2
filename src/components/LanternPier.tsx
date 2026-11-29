import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { cases } from '../content/cases';
import { pine } from '../lib/pine';

const W = 640;
const H = 440;
const DECK = 306; // top of the deck
const LAMP_XS = [176, 276, 376, 476];
/** Lantern paper colour per card tone, so each lantern matches the card of the case it opens. */
const PAPER: Record<string, string> = { clay: 'var(--p-clay)', paper: 'var(--p-paper)', teal: 'var(--p-teal)' };

const PINES: [number, number, number, number][] = [[34, 292, 52, 26], [66, 294, 40, 22], [236, 290, 46, 24], [262, 292, 34, 18], [412, 291, 50, 26], [598, 292, 56, 28], [626, 294, 40, 22]];

/**
 * The work as a pier: four lanterns on posts, one per case study, each a real link to its case.
 * By day they are paper lanterns swaying in the breeze; at night they light up and shimmer on the lake.
 * Hover or focus a lantern to brighten it and read which case it opens. The scene follows the page theme through CSS.
 */
export function LanternPier({ className }: { className?: string }) {
  const [active, setActive] = useState<number | null>(null);
  const lamps = cases.slice(0, LAMP_XS.length);

  return (
    <div className={['pier', className].filter(Boolean).join(' ')}>
      <svg className="pier__svg" viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="pier-lake" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: 'var(--c-lake-0)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--c-lake-1)' }} />
          </linearGradient>
          <radialGradient id="pier-warm">
            <stop offset="0%" stopColor="#ffb55c" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#ff8a3d" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#ff8a3d" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="pier-lakeglow">
            <stop offset="0%" style={{ stopColor: 'var(--c-glow)', stopOpacity: 0.8 }} />
            <stop offset="100%" style={{ stopColor: 'var(--c-glow)', stopOpacity: 0 }} />
          </radialGradient>
          <linearGradient id="pier-fade-x" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#000" /><stop offset="16%" stopColor="#fff" /><stop offset="84%" stopColor="#fff" /><stop offset="100%" stopColor="#000" />
          </linearGradient>
          <linearGradient id="pier-fade-y" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#000" /><stop offset="14%" stopColor="#fff" /><stop offset="70%" stopColor="#fff" /><stop offset="100%" stopColor="#000" />
          </linearGradient>
          <mask id="pier-mask-x" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}><rect width={W} height={H} fill="url(#pier-fade-x)" /></mask>
          <mask id="pier-mask-y" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}><rect width={W} height={H} fill="url(#pier-fade-y)" /></mask>
        </defs>

        <g mask="url(#pier-mask-x)"><g mask="url(#pier-mask-y)">
          {/* far shore, with a small cabin whose window glows at night */}
          <path className="pier__hill" d={`M0 262 C 90 238, 180 246, 270 262 S 450 240, 540 258 S 610 250, ${W} 262 V300 H0 Z`} />
          {PINES.map(([x, b, h, w], i) => <path key={i} className="pier__pine" d={pine(x, b, h, w)} />)}
          <g className="pier__far-cabin" transform="translate(528 262)">
            <rect className="pier__far-wall" x="0" y="0" width="22" height="14" />
            <path className="pier__far-roof" d="M-3 1 L11 -9 L25 1 Z" />
            <rect className="pier__far-win pier__night" x="14" y="4" width="5" height="5" />
          </g>

          {/* lake */}
          <path className="pier__lake" d={`M0 296 C 130 290, 250 300, 340 295 S 540 290, ${W} 298 V${H} H0 Z`} fill="url(#pier-lake)" />
          <ellipse className="pier__night pier__lakeglow" cx="330" cy="372" rx="300" ry="58" fill="url(#pier-lakeglow)" />
          <g className="pier__glints">
            {[[70, 330, 40], [150, 392, 54], [250, 410, 46], [430, 396, 52], [560, 340, 36], [610, 404, 40], [330, 424, 44]].map(([x, y, w], i) => (
              <path key={i} d={`M${x} ${y} h${w}`} style={{ animationDelay: `${-i * 0.8}s` }} />
            ))}
          </g>

          {/* lantern reflections, night only: each lantern leaves a column of light that shimmers */}
          {LAMP_XS.map((x, i) => (
            <g key={x} className="pier__night pier__reflection" data-active={active === i}>
              <ellipse cx={x + 14} cy="352" rx="9" ry="34" fill="url(#pier-warm)" style={{ animationDelay: `${-i * 0.7}s` }} />
              <path d={`M${x + 8} 348 h12 M${x + 6} 362 h16 M${x + 9} 376 h10`} />
            </g>
          ))}

          {/* shore, piles and deck */}
          <path className="pier__bank" d="M0 296 C 40 292, 90 296, 120 306 L 120 322 L0 322 Z" />
          {[124, 176, 228, 276, 328, 376, 428, 476, 528].map((x) => <rect key={x} className="pier__pile" x={x} y="318" width="6" height="34" />)}
          <path className="pier__ripple" d="M118 352 h18 M170 352 h18 M270 352 h18 M370 352 h18 M470 352 h18 M522 352 h18" />
          <rect className="pier__deck" x="112" y={DECK} width="440" height="9" rx="2" />
          <rect className="pier__deck-front" x="112" y={DECK + 9} width="440" height="9" />
          <path className="pier__planks" d={Array.from({ length: 31 }, (_, i) => `M${126 + i * 14} ${DECK + 9} v9`).join(' ')} />
          <rect className="pier__rail" x="112" y={DECK - 14} width="2" height="14" />
          <rect className="pier__rail" x="550" y={DECK - 14} width="2" height="14" />

          {/* the rowboat tied up by the shore */}
          <g className="pier__boat">
            <path className="pier__boat-hull" d="M62 338 Q102 354 142 338 L134 352 Q102 362 70 352 Z" />
            <path className="pier__boat-line" d="M70 342 Q102 354 134 342" />
            <path className="pier__oar" d="M92 336 L116 322" />
          </g>

          {/* posts and lanterns */}
          {lamps.map((c, i) => {
            const x = LAMP_XS[i];
            const hook = x + 14;
            const origin = { transformOrigin: `${hook}px 232px` } as CSSProperties;
            return (
              <g key={c.slug} className="pier__lantern" data-active={active === i} style={{ '--sway-delay': `${-i * 1.3}s` } as CSSProperties}>
                <rect className="pier__post" x={x - 2} y="244" width="5" height={DECK - 244} />
                <path className="pier__arm" d={`M${x + 0.5} 248 Q ${x + 0.5} 232 ${hook} 232`} />
                <g className="pier__sway" style={origin}>
                  <g className="pier__body" style={origin}>
                    <circle className="pier__night pier__halo" cx={hook} cy="256" r="58" fill="url(#pier-warm)" />
                    <path className="pier__cord" d={`M${hook} 232 V237`} />
                    <rect className="pier__cap" x={hook - 9} y="236" width="18" height="4" rx="1.5" />
                    <rect className="pier__paper" x={hook - 12} y="240" width="24" height="31" rx="9" style={{ fill: PAPER[c.tone] }} />
                    <path className="pier__rib" d={`M${hook - 12} 255.5 Q${hook} 259 ${hook + 12} 255.5 M${hook - 9} 247 Q${hook} 249.5 ${hook + 9} 247 M${hook - 9} 264 Q${hook} 266.5 ${hook + 9} 264 M${hook} 240 V271`} />
                    <rect className="pier__lit pier__night" x={hook - 12} y="240" width="24" height="31" rx="9" />
                    <rect className="pier__cap" x={hook - 7} y="270" width="14" height="4" rx="1.5" />
                    <path className="pier__tassel" d={`M${hook} 274 v8`} />
                  </g>
                </g>
              </g>
            );
          })}
        </g></g>
      </svg>

      {lamps.map((c, i) => {
        const cx = LAMP_XS[i] + 14;
        return (
          <Link
            key={c.slug}
            to={c.to}
            className="pier__link"
            style={{ left: `${((cx - 30) / W) * 100}%`, top: `${(222 / H) * 100}%`, width: `${(60 / W) * 100}%`, height: `${(70 / H) * 100}%` }}
            aria-label={`Case ${c.number}: ${c.headline}`}
            onPointerEnter={() => setActive(i)}
            onPointerLeave={() => setActive(null)}
            onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) setActive(i); }}
            onBlur={() => setActive(null)}
          >
            <span className="pier__tip" aria-hidden="true"><span className="pier__tip-n">{`Case ${c.number}`}</span>{c.short}</span>
          </Link>
        );
      })}
    </div>
  );
}
