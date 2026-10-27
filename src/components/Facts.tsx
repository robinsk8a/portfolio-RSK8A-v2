import { availability } from '../content/site';

/** Role, location and time zone, how I work, languages: what a hiring team checks first. Same on Home and Contact. */
export function Facts({ className }: { className?: string }) {
  return (
    <dl className={['facts', className].filter(Boolean).join(' ')}>
      {availability.map((f) => (
        <div key={f.label}>
          <dt className="label muted">{f.label}</dt>
          <dd className="small">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}
