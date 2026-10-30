import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button, CardStock, CasePager, CaseSwitcher, ConfidenceBadge, GraphNode, Scene, SectionLabel, Tag } from '../components';
import { Layout } from '../components/Layout';
import { Footer } from '../components/Footer';
import NotFound from './NotFound';
import { getCase, type Case } from '../content/cases';
import { outcomeValue, typeset } from '../content/career';
import { evidenceRoute } from '../content/evidence';
import { cta } from '../content/site';
import type { CaseNarrative } from '../content/narrative';

export default function CaseStudy() {
  const { slug } = useParams();
  const c = getCase(slug);
  if (!c) return <CaseNotFound />;

  return (
    <Layout title={`${c.headline} · Robinson Ochoa`} footer={<Footer />}>
      <Scene as="header" tone="dusk" silhouette="trees" blend="work" stars={60} seed={20261022} maxY={66} fireflies className="page-head page-head--trees">
        <div className="wrap stack">
          <nav aria-label="Breadcrumb">
            <ol className="crumbs" role="list">
              <li><Link to="/work">Work</Link></li>
              <li aria-current="page">{c.headline}</li>
            </ol>
          </nav>
          <p className="label hero__kicker">{`// ${c.kicker}`}</p>
          <h1 className="hero__title hero__title--md">{c.headline}</h1>
          <p className="body-lg hero__lead">{c.narrative?.lead ?? c.teaser}</p>
          <ul className="row" role="list" aria-label="Built with">
            {c.technologies.map((t) => <li key={t}><Tag>{t}</Tag></li>)}
          </ul>
          <dl className="meta">
            <div className="meta__item"><dt className="label muted">Project</dt><dd className="body">{c.name}</dd></div>
            <div className="meta__item"><dt className="label muted">Context</dt><dd className="body">{c.role ? `${c.place} · ${c.role}` : c.place}</dd></div>
            {c.narrative?.meta?.role ? <div className="meta__item"><dt className="label muted">My role</dt><dd className="body">{c.narrative.meta.role}</dd></div> : null}
            {c.narrative?.meta?.usedBy ? <div className="meta__item"><dt className="label muted">Who uses it</dt><dd className="body">{c.narrative.meta.usedBy}</dd></div> : null}
            {c.timeframe ? <div className="meta__item"><dt className="label muted">Timeframe</dt><dd className="body">{c.timeframe}</dd></div> : null}
            {c.status ? <div className="meta__item"><dt className="label muted">Status</dt><dd className="body">{c.status}</dd></div> : null}
          </dl>
          <CaseSwitcher />
        </div>
      </Scene>

      {c.narrative ? <Narrative c={c} n={c.narrative} /> : <Overview c={c} />}

      <Scene tone="evidence" silhouette="peaks" blend="dawn" stars={80} seed={777123} maxY={80} shootingStar className="band" label="Where this fits">
        {c.narrative?.heavy ? <Heavy heavy={c.narrative.heavy} /> : null}
        {/* Lessons come from the story; until they are written there, the section stays out. */}
        {c.project.lessons ? (
          <div className="wrap stack prose">
            <SectionLabel label="What I learned" title={c.narrative?.learnedTitle} />
            <p className="body muted-text">{c.project.lessons}</p>
            {c.narrative?.change ? (
              <>
                <h3 className="heading-3">What I'd change</h3>
                <p className="body muted-text">{c.narrative.change}</p>
              </>
            ) : null}
          </div>
        ) : null}
        <StoryContext c={c} />
        <div className="wrap"><CasePager current={c} /></div>
      </Scene>
    </Layout>
  );
}

/** How far to trust the lead number, right under it, so the number itself is shown only once. */
function LeadTrust({ c }: { c: Case }) {
  if (!c.lead) return null;
  return (
    <div className="row lead-trust">
      <ConfidenceBadge confidence={c.lead.confidence} />
      {c.lead.basis ? <span className="small muted-text">{c.lead.basis}</span> : null}
    </div>
  );
}

/** The project's other outcomes; the lead one is already the section title. */
function OtherOutcomes({ c }: { c: Case }) {
  const others = c.outcomes.filter((o) => o.slug !== c.lead?.slug);
  if (!others.length) return null;
  return (
    <div className="stack stack--sm">
      <p className="label muted">{`// Also measured`}</p>
      <ul className="outcomes outcomes--panel" role="list">
        {others.map((o) => (
          <li key={o.slug} className="outcome">
            <span className="body">{`${typeset(o.metric)}: `}<strong>{outcomeValue(o)}</strong></span>
            <ConfidenceBadge confidence={o.confidence} />
            {o.basis ? <span className="small muted-text outcome__basis">{o.basis}</span> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Short form, for a case without a write-up yet: the story's own description, parts and skills. */
function Overview({ c }: { c: Case }) {
  return (
    <Scene tone="work" silhouette="hills" blend="evidence" stars={28} seed={424242} mist className="band" label="Outcome and overview">
      <div className="wrap stack stack--lg">
        <SectionLabel label="Outcome" title={c.lead ? outcomeValue(c.lead) : 'What changed'}>{c.lead ? typeset(c.lead.metric) : undefined}</SectionLabel>
        <LeadTrust c={c} />
        <OtherOutcomes c={c} />
      </div>
      <div className="wrap split">
        <div className="stack prose">
          <SectionLabel label="Overview" title={c.name} />
          {c.project.description ? <p className="body-lg muted-text">{c.project.description}</p> : null}
        </div>
        <Parts c={c} />
      </div>
      <Skills c={c} />
    </Scene>
  );
}

/** What the project is made of (from the story), when the problem has no callout of its own. */
function Parts({ c }: { c: Case }) {
  const parts = c.project.children ?? [];
  if (!parts.length) return null;
  return (
    <CardStock tone={c.tone} className="callout" kicker="WHAT'S INSIDE" title={(parts.length === 1 && parts[0]?.title) || `${parts.length} tools`}>
      {parts.length > 1 ? (
        <ul className="sample">
          {parts.map((p) => <li key={p.slug}><span className="small">{p.title}</span></li>)}
        </ul>
      ) : null}
    </CardStock>
  );
}

function Skills({ c }: { c: Case }) {
  if (!c.skills.length) return null;
  return (
    <div className="wrap stack">
      <SectionLabel label="Skills it shows" />
      <ul className="row" role="list">{c.skills.map((s) => <li key={s}><Tag tone="neutral">{s}</Tag></li>)}</ul>
    </div>
  );
}

/** Long form, the same for every case: outcome, problem, approach. Bars and sample data only where a write-up has them. */
function Narrative({ c, n }: { c: Case; n: CaseNarrative }) {
  const metric = c.lead ? typeset(c.lead.metric) : undefined;
  return (
    <Scene tone="work" silhouette="hills" blend="evidence" stars={28} seed={424242} mist className="band" label="Outcome, problem and approach">
      <div className="wrap stack stack--lg">
        <SectionLabel label="Outcome" title={n.outcomeTitle ?? (c.lead ? outcomeValue(c.lead) : 'What changed')}>
          {(n.outcomeTitle ? n.outcomeLead : [metric, n.outcomeLead].filter(Boolean).join('. ')) || undefined}
        </SectionLabel>
        <LeadTrust c={c} />
        {n.bars ? (
          <div className="panel stack">
            <div className="stack stack--sm">
              <p className="label muted">{n.bars.beforeLabel}</p>
              <div className="bar" style={{ width: '100%', background: 'var(--border-strong)' }} role="img" aria-label={n.bars.beforeAria} />
            </div>
            <div className="stack stack--sm">
              <p className="label step__num">{n.bars.afterLabel}</p>
              <div className="bar" style={{ width: `${n.bars.afterPercent}%`, minWidth: 48, background: 'var(--primary)' }} role="img" aria-label={n.bars.afterAria} />
            </div>
            <p className="small muted-text">{n.bars.note}</p>
            <OtherOutcomes c={c} />
          </div>
        ) : <OtherOutcomes c={c} />}
      </div>

      <div className="wrap split">
        <div className="stack prose">
          <SectionLabel label="The problem" title={n.problem.title} />
          {n.problem.paragraphs.map((p) => <p className="body muted-text" key={p}>{p}</p>)}
        </div>
        {n.problem.callout
          ? <CardStock tone="clay" className="callout" kicker={n.problem.callout.kicker} title={n.problem.callout.title} description={n.problem.callout.text} />
          : <Parts c={c} />}
      </div>

      <div className="wrap stack stack--lg">
        <SectionLabel label="The approach" title={n.approach.title}>{n.approach.lead}</SectionLabel>
        <ol className="row row--stretch row--wide" role="list">
          {n.approach.flow.map((f) => (
            <li className="panel stack stack--sm panel--grow" key={f.num}>
              <p className="label step__num">{f.num}</p>
              <h3 className="heading-3">{f.title}</h3>
              <p className="body muted-text">{f.text}</p>
              {f.points ? (
                <ul className="points" role="list">
                  {f.points.map((pt) => <li key={pt.title} className="body muted-text"><strong className="points__title">{pt.title}</strong>{` ${pt.text}`}</li>)}
                </ul>
              ) : null}
            </li>
          ))}
        </ol>
        {n.sheet ? <SampleSheet sheet={n.sheet} /> : null}
      </div>

      {n.video ? <CaseVideo video={n.video} /> : null}

      {n.figures?.length ? (
        <div className="wrap figures">
          {n.figures.map((f) => (
            <figure key={f.src} className="figure">
              <a className="figure__link" href={f.src} target="_blank" rel="noreferrer">
                <img src={f.src} alt={f.alt} width={f.width} height={f.height} loading="lazy" decoding="async" />
                <span className="sr-only"> (opens full size in a new tab)</span>
              </a>
              <figcaption className="small muted-text">{f.caption} Select the image to see it full size.</figcaption>
            </figure>
          ))}
        </div>
      ) : null}

      {n.turn ? (
        <div className="wrap stack prose">
          <SectionLabel label="What happened next" title={n.turn.title} />
          {n.turn.paragraphs.map((p) => <p className="body-lg muted-text" key={p}>{p}</p>)}
        </div>
      ) : null}

      <Skills c={c} />
    </Scene>
  );
}

/** A short silent loop with a pause control (controls). It plays only when the visitor has not asked for reduced motion; then the two stills show instead. */
function CaseVideo({ video }: { video: NonNullable<CaseNarrative['video']> }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) ref.current?.play().catch(() => {});
  }, []);
  return (
    <figure className="wrap figure case-video">
      <video ref={ref} className="case-video__media" poster={video.poster} width={video.width} height={video.height} aria-label={video.label} muted loop playsInline controls preload="metadata">
        {video.webm ? <source src={video.webm} type="video/webm" /> : null}
        <source src={video.src} type="video/mp4" />
      </video>
      <div className="case-video__stills">
        {video.stills.map((s) => <img key={s.src} src={s.src} alt={s.alt} width={video.width} height={video.height} loading="lazy" decoding="async" />)}
      </div>
      <figcaption className="small muted-text">{video.caption}</figcaption>
    </figure>
  );
}

/** Made-up data the visitor can flip between its raw and organized form. */
function SampleSheet({ sheet }: { sheet: NonNullable<CaseNarrative['sheet']> }) {
  const [view, setView] = useState<'raw' | 'org'>('raw');
  const raw = view === 'raw';
  const cols = raw ? sheet.rawCols : sheet.orgCols;
  const rows = raw ? sheet.rawRows : sheet.orgRows;
  return (
    <div className="panel stack">
      <div className="row row--between">
        <p className="label muted">{`// Sample data`}</p>
        <div className="row" role="group" aria-label="Sheet view">
          <GraphNode kind="before" label="Raw ranges" state={raw ? 'active' : 'default'} onClick={() => setView('raw')} />
          <GraphNode kind="after" label="Organized sheet" state={raw ? 'default' : 'active'} onClick={() => setView('org')} />
        </div>
      </div>
      <p className="small muted-text" aria-live="polite">{raw ? sheet.rawNote : sheet.orgNote}</p>
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Sample sheet, scrolls sideways">
        <table>
          <thead><tr>{cols.map((h) => <th scope="col" key={h}>{h}</th>)}</tr></thead>
          <tbody>{rows.map((r) => <tr key={r.join('|')}>{r.map((cell, i) => <td key={i}>{cell}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}

/** A second path for an edge case (the warranty case's heaviest sites). */
function Heavy({ heavy }: { heavy: NonNullable<CaseNarrative['heavy']> }) {
  return (
    <div className="wrap split">
      <div className="stack prose">
        <SectionLabel label="When the data is heavy" title={heavy.title} />
        {heavy.paragraphs.map((p) => <p className="body muted-text" key={p}>{p}</p>)}
      </div>
      <CardStock tone="paper" className="callout" kicker="SAMPLE DATA" title="What the app tells you" description={heavy.math}>
        <ul className="sample">
          {heavy.sample.map((x) => <li key={x.text}><span className="r8-stock__tag">{x.tag}</span><span className="small">{x.text}</span></li>)}
        </ul>
      </CardStock>
    </div>
  );
}

/** Where the project sits in the career story, and what it connects to there. */
function StoryContext({ c }: { c: Case }) {
  if (!c.chapter && !c.related.length) return null;
  return (
    <div className="wrap split">
      {c.chapter ? (
        <div className="stack prose">
          <SectionLabel label={`In my story · Chapter ${c.chapter.order}`} title={c.chapter.title}>{c.chapter.hook}</SectionLabel>
          <div className="row">
            <Button variant="secondary" to={`/story#${c.chapter.slug}`}>{cta.chapter}</Button>
            <Button variant="ghost" to={evidenceRoute(`project:${c.slug}`)}>{cta.evidence}</Button>
          </div>
        </div>
      ) : null}
      {c.related.length ? (
        <div className="stack callout">
          <p className="label muted">{`// Connected work`}</p>
          <ul className="related" role="list">
            {c.related.map((r) => (
              <li key={r.slug}>
                {r.to ? <Link className="heading-3" to={r.to}>{r.title}</Link> : <span className="heading-3">{r.title}</span>}
                {r.why ? <p className="small muted-text">{r.why}</p> : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

function CaseNotFound() {
  return <NotFound title="That case study does not exist." lead="It may have been renamed. All current case studies are on the Work page." />;
}
