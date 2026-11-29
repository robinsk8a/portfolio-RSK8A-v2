import { useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { EVIDENCE_KINDS, evidence, nodeFromSearch, withSelection, type EvidenceKind } from '../content/evidence';
import { SKY, figureFor, layoutSky } from '../lib/constellation';
import { rng } from '../lib/random';

/** Halo radius per kind, in sky units (the box is 100 wide). The bright core is a fraction of it. */
const HALO: Record<EvidenceKind, number> = { project: 3.4, outcome: 2.1, skill: 1.75, tool: 1.55 };
/** Diffraction spike length: always on projects, on the rest only while lit. */
const SPIKE: Record<EvidenceKind, number> = { project: 3.4, outcome: 2.3, skill: 2, tool: 1.9 };
const KIND_LABEL: Record<EvidenceKind, string> = { outcome: 'Outcome', project: 'Project', skill: 'Skill', tool: 'Tool' };

const ids = [...evidence.nodes.keys()];
const projectIds = ids.filter((id) => evidence.nodes.get(id)!.kind === 'project');
const otherIds = ids.filter((id) => evidence.nodes.get(id)!.kind !== 'project');
const sky = layoutSky(projectIds, otherIds, evidence.neighbours);
// Projects last, so their glow and spikes sit on top.
const drawOrder = [...otherIds, ...projectIds];
// Keyboard order for the project stars: left to right, then top to bottom, the way the sky is read.
const projectOrder = [...projectIds].sort((a, b) => sky.get(a)!.x - sky.get(b)!.x || sky.get(a)!.y - sky.get(b)!.y);
// Each star twinkles on its own clock (seeded, so the sky behaves the same on every load).
const tw = rng(424243);
const twinkle = new Map(ids.map((id) => {
  const duration = 3.5 + tw() * 5;
  return [id, { duration, delay: -tw() * duration, depth: tw() }] as const;
}));
const pct = (id: string) => ({ left: `${(sky.get(id)!.x / SKY.w) * 100}%`, top: `${(sky.get(id)!.y / SKY.h) * 100}%` });

/** Day star chart: marker per kind, drawn like a printed chart (size = importance). */
function Marker({ kind, x, y, selected }: { kind: EvidenceKind; x: number; y: number; selected: boolean }) {
  return (
    <g className="hc__mark">
      {selected ? <circle className="hc__m-sel" cx={x} cy={y} r={kind === 'project' ? 4.2 : 2.8} /> : null}
      {kind === 'project' ? (
        <>
          <circle className="hc__m-ring" cx={x} cy={y} r={2.4} />
          <circle className="hc__m-dot" cx={x} cy={y} r={1.2} />
        </>
      ) : kind === 'outcome' ? (
        <circle className="hc__m-dot" cx={x} cy={y} r={1} />
      ) : (
        <circle className="hc__m-dot hc__m-dot--small" cx={x} cy={y} r={kind === 'skill' ? 0.65 : 0.5} />
      )}
    </g>
  );
}

const COLS = 'ABCDEFGH';

/** A long, thin diamond: a spike that tapers to nothing at both ends. */
const spike = (x: number, y: number, len: number, w: number, vertical: boolean) => vertical
  ? `M${x},${y - len} L${x + w},${y} L${x},${y + len} L${x - w},${y} Z`
  : `M${x - len},${y} L${x},${y - w} L${x + len},${y} L${x},${y + w} Z`;

/**
 * The evidence graph as a night sky in the page header. It reads the same ?kind=slug selection as the graph below,
 * so the two can never disagree. Each star is layered like real light: white-hot core, coloured corona, soft halo,
 * and four-point diffraction spikes on the brightest. Any star can be clicked; the project stars are also real buttons
 * (one Tab stop, arrow keys between them). Every other item is reachable from the full list below, which is the accessible path.
 */
export function HeroConstellation() {
  const [params, setParams] = useSearchParams();
  const [hover, setHover] = useState<string | null>(null);
  // The hints (breathing, the 'pick a star' line) retire after the first pick, from the sky or from the list.
  const [opened] = useState(() => nodeFromSearch(params) ?? evidence.start);
  const hits = useRef(new Map<string, HTMLButtonElement>());
  // Name preview: after a short rest on a star (pointer), or at once (keyboard focus). Esc dismisses it.
  const [preview, setPreview] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const [dismissed, setDismissed] = useState<string | null>(null);
  useEffect(() => {
    // Short grace on leave, so the pointer can cross from the star onto its label without losing it.
    const t = window.setTimeout(() => setPreview(hover), hover ? 280 : 120);
    return () => window.clearTimeout(t);
  }, [hover]);
  const shown = (focused ?? preview) === dismissed ? null : focused ?? preview;
  useEffect(() => {
    if (!shown) return;
    const onEsc = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape') setDismissed(shown); };
    document.addEventListener('keydown', onEsc);
    return () => document.removeEventListener('keydown', onEsc);
  }, [shown]);
  useEffect(() => { if (!hover && !focused) setDismissed(null); }, [hover, focused]);
  // Replace, not push, like the graph below: exploring should not fill the Back button.
  const select = (id: string) => setParams(withSelection(params, id), { replace: true });
  // The project that holds the Tab stop: the selected one, or the project the selection belongs to, or the first.

  const selected = nodeFromSearch(params) ?? evidence.start;
  const current = evidence.nodes.get(selected)!;
  const connected = evidence.neighbours[selected] ?? [];
  const lit = new Set([selected, ...connected]);
  const explored = selected !== opened;
  const tabStop = current.kind === 'project' ? selected : connected.find((id) => projectOrder.includes(id)) ?? projectOrder[0];

  /** Bring the detail card into view and move focus there, so keyboard and screen-reader users land on it too. */
  const showDetails = () => {
    const el = document.getElementById('evidence-detail');
    if (!el) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
    el.focus({ preventScroll: true });
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, id: string) => {
    const i = projectOrder.indexOf(id);
    const to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: projectOrder.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const next = projectOrder[(to + projectOrder.length) % projectOrder.length];
    hits.current.get(next)?.focus();
    select(next);
  };

  const lines = useMemo(
    () => figureFor([selected, ...connected].map((id) => sky.get(id)!)),
    [selected, connected],
  );

  return (
    <div className="hc" data-explored={explored}>
      <div className="hc__frame">
        <svg className="hc__sky" aria-hidden="true" viewBox={`0 0 ${SKY.w} ${SKY.h}`} focusable="false">
          <defs>
            {/* Softens the spikes so they read as glare, not drawn lines. */}
            <filter id="hc-soft" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="0.1" />
            </filter>
            {EVIDENCE_KINDS.map((k) => (
              <radialGradient key={k} id={`hc-star-${k}-on`}>
                <stop offset="0%" style={{ stopColor: 'var(--hc-core)', stopOpacity: 1 }} />
                <stop offset="14%" style={{ stopColor: 'var(--hc-core)', stopOpacity: 0.95 }} />
                <stop offset="30%" style={{ stopColor: `var(--hc-${k})`, stopOpacity: 0.9 }} />
                <stop offset="55%" style={{ stopColor: `var(--hc-${k})`, stopOpacity: 0.28 }} />
                <stop offset="100%" style={{ stopColor: `var(--hc-${k})`, stopOpacity: 0 }} />
              </radialGradient>
            ))}
            {/* Unlit: a much smaller, softer white core, so lit and selected stars clearly outshine them. */}
            {EVIDENCE_KINDS.map((k) => (
              <radialGradient key={k} id={`hc-star-${k}-off`}>
                <stop offset="0%" style={{ stopColor: 'var(--hc-core)', stopOpacity: 0.85 }} />
                <stop offset="6%" style={{ stopColor: 'var(--hc-core)', stopOpacity: 0.6 }} />
                <stop offset="20%" style={{ stopColor: `var(--hc-${k})`, stopOpacity: 0.8 }} />
                <stop offset="48%" style={{ stopColor: `var(--hc-${k})`, stopOpacity: 0.18 }} />
                <stop offset="100%" style={{ stopColor: `var(--hc-${k})`, stopOpacity: 0 }} />
              </radialGradient>
            ))}
          </defs>
          {/* Day: the sky becomes a plain black-and-white map sheet: a frame and a faint grid, nothing else. */}
          <g className="hc__day hc__chart">
            <rect className="hc__paper" x="-3.5" y="-3.5" width="107" height="82" />
            <rect className="hc__border" x="0" y="0" width="100" height="75" />
            <path className="hc__grid" d={`${[1, 2, 3, 4, 5, 6, 7].map((i) => `M${i * 12.5} 0V75`).join(' ')} ${[1, 2, 3, 4, 5].map((i) => `M0 ${i * 12.5}H100`).join(' ')}`} />
            <ellipse className="hc__great" cx="50" cy="37.5" rx="47" ry="30" transform="rotate(-14 50 37.5)" />
            <circle className="hc__great hc__great--s" cx="50" cy="37.5" r="22" />
            <path className="hc__ticks" d={`${Array.from({ length: 41 }, (_, i) => `M${i * 2.5} 0v${i % 5 === 0 ? 1.4 : 0.7} M${i * 2.5} 75v${i % 5 === 0 ? -1.4 : -0.7}`).join(' ')} ${Array.from({ length: 31 }, (_, i) => `M0 ${i * 2.5}h${i % 5 === 0 ? 1.4 : 0.7} M100 ${i * 2.5}h${i % 5 === 0 ? -1.4 : -0.7}`).join(' ')}`} />
            {COLS.split('').map((c, i) => <text key={c} className="hc__axis" x={6.25 + i * 12.5} y="-0.6" textAnchor="middle">{c}</text>)}
            {[1, 2, 3, 4, 5, 6].map((n) => <text key={n} className="hc__axis" x="-0.9" y={6.25 + (n - 1) * 12.5 + 0.8} textAnchor="end">{n}</text>)}
            <path className="hc__north" d="M95 9.5V3.2 M95 3.2l-1.3 2 M95 3.2l1.3 2" />
            <text className="hc__axis" x="95" y="12.6" textAnchor="middle">N</text>
            <text className="hc__title" x="2.6" y="72.6">EVIDENCE · STAR MAP</text>
          </g>
          <path className="hc__lines" d={lines} />
          {drawOrder.map((id) => {
            const n = evidence.nodes.get(id)!;
            const { x, y } = sky.get(id)!;
            const on = lit.has(id);
            const isSelected = id === selected;
            // Hovered stars borrow the lit look (bright core, spikes) even when they are not part of the selection.
            const hot = on || hover === id;
            const r = HALO[n.kind] * (isSelected ? 1.45 : on ? 1.25 : 0.9);
            const len = SPIKE[n.kind] * (isSelected ? 1.25 : on ? 1 : 0.65);
            const t = twinkle.get(id)!;
            // Lit stars barely flicker; dim ones drift further, so the background feels alive without stealing focus.
            const low = isSelected ? 0.9 : on ? 0.75 : 0.3 + t.depth * 0.3;
            const spikes = n.kind === 'project' || hot;
            return (
              <g key={id} className="hc__star" data-kind={n.kind} data-on={on} data-selected={isSelected} data-hover={hover === id}
                onClick={() => select(id)} onPointerEnter={() => setHover(id)} onPointerLeave={() => setHover(null)}>
                <g className="hc__night">
                {n.kind === 'project' ? (
                  <circle className="hc__ripple" cx={x} cy={y} r={HALO.project * 0.7} style={{ animationDelay: `${0.6 + projectOrder.indexOf(id) * 0.3}s` }} />
                ) : null}
                <g className="hc__body" style={n.kind === 'project' ? { animationDelay: `${-projectOrder.indexOf(id) * 0.8}s` } : undefined}>
                  <g className="hc__twinkle" style={{ animationDuration: `${t.duration.toFixed(1)}s`, animationDelay: `${t.delay.toFixed(1)}s`, '--tw-lo': low.toFixed(2) } as CSSProperties}>
                    <circle cx={x} cy={y} r={r} fill={`url(#hc-star-${n.kind}-${hot ? 'on' : 'off'})`} />
                  {spikes ? (
                    <path className="hc__spike" filter="url(#hc-soft)" d={`${spike(x, y, len, 0.17, false)} ${spike(x, y, len * 0.85, 0.17, true)}`} />
                  ) : null}
                  </g>
                </g>
                </g>
                <g className="hc__day"><Marker kind={n.kind} x={x} y={y} selected={isSelected} /></g>
              </g>
            );
          })}
        </svg>
        <div className="hc__hits" role="group" aria-label="Projects in the sky">
          {projectOrder.map((id) => (
            <button
              key={id}
              ref={(el) => { if (el) hits.current.set(id, el); else hits.current.delete(id); }}
              type="button"
              className="hc__hit"
              style={pct(id)}
              tabIndex={id === tabStop ? 0 : -1}
              aria-pressed={id === selected}
              aria-label={evidence.nodes.get(id)!.label}
              onClick={() => select(id)}
              onKeyDown={(e) => onKey(e, id)}
              onPointerEnter={() => setHover(id)}
              onPointerLeave={() => setHover(null)}
              // Only keyboard focus shows the name; a mouse click also focuses the button, and that must not pin the label.
              onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) setFocused(id); }}
              onPointerDown={() => setFocused(null)}
              onBlur={() => setFocused(null)}
            />
          ))}
        </div>
        {shown ? <Tip id={shown} onEnter={() => setHover(shown)} onLeave={() => setHover(null)} /> : null}
      </div>
      <p className="hc__hint" aria-hidden="true">Pick a star to explore</p>
      <div className="hc__caption">
        <span className="hc__kind" aria-hidden="true">{KIND_LABEL[current.kind]}</span>
        <span aria-hidden="true">{current.label}</span>
        <button type="button" className="hc__details" onClick={showDetails}>
          See details<span className="visually-hidden">{` for ${current.label}`}</span> <span aria-hidden="true">↓</span>
        </button>
      </div>
    </div>
  );
}

/**
 * The name of the star under the pointer or keyboard focus. Sits above the star (below it near the top edge) and
 * shifts its anchor near the sides, so it never leaves the sky. Decorative for screen readers: project stars carry
 * their names as labels, and every item is in the list below.
 */
function Tip({ id, onEnter, onLeave }: { id: string; onEnter: () => void; onLeave: () => void }) {
  const n = evidence.nodes.get(id)!;
  const { x, y } = sky.get(id)!;
  const side = y < SKY.h * 0.22 ? 'below' : 'above';
  const align = x < SKY.w * 0.25 ? 'start' : x > SKY.w * 0.75 ? 'end' : 'center';
  return (
    <p className="hc__tip" data-side={side} data-align={align} data-kind={n.kind} style={pct(id)} aria-hidden="true"
      onPointerEnter={onEnter} onPointerLeave={onLeave}>
      <span className="hc__tip-kind">{KIND_LABEL[n.kind]}</span>
      {n.value ? <strong>{n.value}</strong> : null}
      <span>{n.label}</span>
    </p>
  );
}
