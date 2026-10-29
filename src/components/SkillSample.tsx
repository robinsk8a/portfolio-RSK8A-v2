import { useState } from 'react';
import { GraphNode } from './GraphNode';
import { Tag } from './Tag';
import { skillSample, type SkillChange } from '../content/samples/skillSystemSample';

/* The preview runs the real Bootstrap 5 CSS in an isolated frame, so the sample cannot touch this site's styles. */
const preview = (markup: string) => `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/samples/bootstrap.min.css"><style>body{padding:16px 0}</style></head><body>${markup.replace(/src="[^"]+"/, 'src="/samples/fridge.svg"')}</body></html>`;

function ChangeList({ title, items }: { title: string; items: SkillChange[] }) {
  return (
    <div className="stack stack--sm">
      <p className="label muted">{title}</p>
      <ul className="skill-changes" role="list">
        {items.map((c) => (
          <li key={c.from + c.to}>
            <Tag tone={c.origin === 'mine' ? 'primary' : 'neutral'}>{c.skill}</Tag>
            <p className="body"><code>{c.from}</code>{' → '}<code>{c.to}</code></p>
            <p className="small muted-text">{c.why}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Case 02's artifact: one sample block, before and after the skills, rendered live, with each change traced to its rule. */
export function SkillSample() {
  const [view, setView] = useState<'before' | 'after'>('before');
  const before = view === 'before';
  const markup = before ? skillSample.before : skillSample.after;
  const mine = skillSample.changes.filter((c) => c.origin === 'mine');
  const standard = skillSample.changes.filter((c) => c.origin === 'standard');
  return (
    <section className="panel stack" aria-labelledby="skill-sample-title">
      <div className="row row--between">
        <div className="stack stack--sm">
          <p className="label muted">{`// ${skillSample.label}`}</p>
          <h3 id="skill-sample-title" className="heading-3">One block, before and after the skills</h3>
        </div>
        <div className="row" role="group" aria-label="Which version">
          <GraphNode kind="before" label="Legacy block" state={before ? 'active' : 'default'} onClick={() => setView('before')} />
          <GraphNode kind="after" label="After the skills" state={before ? 'default' : 'active'} onClick={() => setView('after')} />
        </div>
      </div>
      <p className="small muted-text" aria-live="polite">
        {before
          ? 'A typical legacy block, shown with Bootstrap 5 as the new platform runs it: the image overflows and the buttons lose their style.'
          : 'The same block after the skills: platform classes, accessible image, remapped link. The text is untouched.'}
      </p>
      <iframe className="skill-preview" title={before ? 'Preview of the legacy block' : 'Preview of the block after the skills'} srcDoc={preview(markup)} loading="lazy" />
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Block markup, scrolls sideways">
        <pre className="skill-code"><code>{markup}</code></pre>
      </div>
      <div className="split">
        <ChangeList title="// My rules" items={mine} />
        <ChangeList title="// Standard Bootstrap 5 renames" items={standard} />
      </div>
      <p className="small muted-text">{`Run report · updated: ${skillSample.report.updated.join(', ')} · skipped: ${skillSample.report.skipped.join(', ')}`}</p>
    </section>
  );
}
