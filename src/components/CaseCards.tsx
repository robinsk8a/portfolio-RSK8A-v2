import { CardStock } from './CardStock';
import { icons } from './icons';
import { cases } from '../content/cases';
import { outcomeValue } from '../content/career';

/** Every featured case as a card that opens its own page. Used on Home and Work, so both always match. */
export function CaseCards({ headingLevel = 'h3' }: { headingLevel?: 'h2' | 'h3' }) {
  return (
    <ul className="cards" role="list">
      {cases.map((c) => (
        <li key={c.slug}>
          <CardStock
            tone={c.tone}
            kicker={c.kicker}
            title={c.headline}
            titleAs={headingLevel}
            description={c.teaser}
            tags={c.technologies}
            outcome={c.cardOutcome ?? (c.lead ? `${c.lead.metric}: ${outcomeValue(c.lead)}` : undefined)}
            badge={icons[c.icon]}
            to={c.to}
          />
        </li>
      ))}
    </ul>
  );
}
