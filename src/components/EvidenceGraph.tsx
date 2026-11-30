import { useCallback, useEffect, useLayoutEffect as useLayoutEffectClient, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CardStock } from './CardStock';
import { ConfidenceBadge } from './ConfidenceBadge';
import { GraphNode } from './GraphNode';
import { icons } from './icons';
import { edgePath } from '../lib/graph';
import { evidence, nodeFromSearch, withSelection, type EvidenceKind } from '../content/evidence';

const KIND_LABEL: Record<EvidenceKind, string> = { outcome: 'Outcome', project: 'Project', skill: 'Skill', tool: 'Tool' };
/** Columns sit side by side from here up; below it they stack as lists and the lines are hidden. Keep in step with app.css. */
const COLUMNS = '(min-width: 56em)';

interface Line { a: string; b: string; d: string }

// useLayoutEffect warns when rendered on the server (prerender); there is nothing to measure there anyway.
const useLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffectClient;

/**
 * The evidence graph: outcomes, the projects behind them, and the skills and tools those projects used.
 * The selection lives in the URL (?project=…), so it survives a reload, can be shared, and comes back on Back.
 * On narrow screens the same lists stack, and the detail card above them is the way to move between items.
 */
export function EvidenceGraph() {
  const [params, setParams] = useSearchParams();
  const selected = nodeFromSearch(params) ?? evidence.start;
  const current = evidence.nodes.get(selected)!;
  const connected = evidence.neighbours[selected] ?? [];
  const lit = new Set([selected, ...connected]);

  const [announce, setAnnounce] = useState('');
  // Announced from the selection itself, not from a click handler, so a pick in the hero sky is announced as well.
  const announced = useRef(selected);
  useEffect(() => {
    if (announced.current === selected) return; // not on first load (nor on StrictMode's second run)
    announced.current = selected;
    const n = evidence.nodes.get(selected)!;
    setAnnounce(`${KIND_LABEL[n.kind]} selected: ${n.label}${n.value ? `, ${n.value}` : ''}. Connected to ${evidence.neighbours[selected]?.length ?? 0} items.`);
  }, [selected]);
  const stage = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const pills = useRef(new Map<string, HTMLElement>());
  const [lines, setLines] = useState<Line[]>([]);

  const select = useCallback((id: string) => {
    // Replace, not push: exploring should not fill the Back button with every click.
    setParams(withSelection(params, id), { replace: true });
    // In the stacked layout the card sits above the lists; bring it back into view when it is off screen.
    if (!window.matchMedia(COLUMNS).matches) {
      const r = card.current?.getBoundingClientRect();
      if (r && (r.top < 0 || r.top > window.innerHeight * 0.6)) card.current?.scrollIntoView({ block: 'start' });
    }
  }, [params, setParams]);

  // Lines are drawn from where the pills really are, so label length, wrapping and font loading never misplace them.
  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const measure = () => {
      if (!window.matchMedia(COLUMNS).matches) { setLines([]); return; }
      const box = el.getBoundingClientRect();
      const at = (id: string, side: 'left' | 'right') => {
        const r = pills.current.get(id)?.getBoundingClientRect();
        return r ? { x: (side === 'left' ? r.left : r.right) - box.left, y: r.top + r.height / 2 - box.top } : undefined;
      };
      const order = (id: string) => ['outcome', 'project', 'skill', 'tool'].indexOf(id.split(':')[0]);
      setLines(evidence.edges.flatMap(([p, q]) => {
        const [a, b] = order(p) <= order(q) ? [p, q] : [q, p];
        const from = at(a, 'right');
        const to = at(b, 'left');
        return from && to ? [{ a, b, d: edgePath(from, to) }] : [];
      }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="eg">
      <div ref={card} id="evidence-detail" className="eg__card" tabIndex={-1}>
        <CardStock tone="paper" className="detail" titleAs="h2" kicker={KIND_LABEL[current.kind]} title={current.title} description={current.text} badge={icons.star}>
          {current.value ? <p className="body eg__value"><strong>{current.value}</strong></p> : null}
          {current.confidence ? <div><ConfidenceBadge confidence={current.confidence} /></div> : null}
          {current.meta ? <p className="small r8-stock__text">{current.meta}</p> : null}
          {current.link ? <Link className="r8-stock__link" to={current.link.to}>{current.link.label}</Link> : null}
          {connected.length ? (
            <div className="eg__links">
              <p className="label r8-stock__kicker">{`// Connected to ${connected.length}`}</p>
              <ul className="eg__chips" role="list">
                {connected.map((id) => (
                  <li key={id}>
                    <button type="button" className="eg__chip" onClick={() => select(id)}>
                      <span className="visually-hidden">{`${KIND_LABEL[evidence.nodes.get(id)!.kind]}: `}</span>
                      {evidence.nodes.get(id)!.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </CardStock>
      </div>
      <p className="visually-hidden" role="status">{announce}</p>

      <div className="eg__stage" ref={stage}>
        <svg className="eg__lines" aria-hidden="true" focusable="false">
          {lines.map((l) => (
            <path key={`${l.a}|${l.b}`} d={l.d} className="eg__line" data-on={l.a === selected || l.b === selected} />
          ))}
        </svg>
        {evidence.columns.map((col) => (
          <section className={`eg__col eg__col--${col.key}`} key={col.key} aria-labelledby={`eg-${col.key}`}>
            <h3 id={`eg-${col.key}`} className="label eg__heading">
              {`// ${col.title} `}<span className="muted">{`(${col.groups.reduce((n, g) => n + g.ids.length, 0)})`}</span>
            </h3>
            {col.groups.map((g) => (
              <div className="eg__group" key={g.title ?? col.key}>
                {g.title ? <h4 className="label muted eg__sub">{g.title}</h4> : null}
                <ul className="eg__list" role="list">
                  {g.ids.map((id) => {
                    const n = evidence.nodes.get(id)!;
                    return (
                      <li key={id} className="eg__item" data-dim={!lit.has(id)}>
                        <span ref={(el) => { if (el) pills.current.set(id, el); else pills.current.delete(id); }} className="eg__pill">
                          <GraphNode kind={n.value} label={n.label} state={id === selected ? 'active' : lit.has(id) ? 'related' : 'default'} onClick={() => select(id)} />
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
