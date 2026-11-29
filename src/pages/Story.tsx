import { Link, useLocation } from 'react-router-dom';
import { BookBonfire, ConfidenceBadge, ExternalLink, Scene } from '../components';
import { Layout } from '../components/Layout';
import { Footer } from '../components/Footer';
import { chapters, formatPeriod, throughLine } from '../content/story';
import { getCase } from '../content/cases';
import { cta } from '../content/site';
import { evidence, evidenceRoute } from '../content/evidence';

/** Where an entity of the story can be seen in more depth on this site, if anywhere. */
const inEvidence = (slug: string) => evidence.nodes.has(`project:${slug}`);

export default function Story() {
  // The chapter a link pointed at. Router navigation uses pushState, which does not update CSS :target.
  const target = useLocation().hash.slice(1);
  return (
    <Layout title="Story · Robinson Ochoa" footer={<Footer />}>
      <Scene as="header" tone="dusk" stars={60} seed={20261026} maxY={70} className="page-head">
        <BookBonfire className="page-head__camp" />
        <div className="wrap stack page-head__text">
          <p className="label hero__kicker">{`// Story`}</p>
          <h1 className="hero__title hero__title--md">The scenic route to design engineering.</h1>
          <p className="body-lg hero__lead">{throughLine}</p>
        </div>
      </Scene>

      <Scene tone="work" silhouette="hills" blend="dawn" stars={28} seed={424242} mist className="band" label="Career chapters">
        <div className="wrap">
          <ol className="timeline">
            {chapters.map((ch) => (
              <li className="timeline__item" id={ch.slug} key={ch.slug} data-target={ch.slug === target}>
                <p className="label timeline__period">{formatPeriod(ch.period)}</p>
                <article className="panel timeline__card" aria-labelledby={`${ch.slug}-title`}>
                  <p className="label muted">{`Chapter ${ch.order}`}</p>
                  <h2 id={`${ch.slug}-title`} className="heading-2">{ch.title}</h2>
                  <p className="body-lg timeline__hook">{ch.hook}</p>
                  <p className="body muted-text">{ch.summary}</p>
                  {/* Case studies are the deepest view of a chapter, so they show before the details are opened. */}
                  {ch.entities.some((e) => getCase(e.slug)) ? (
                    <ul className="row timeline__cases" role="list" aria-label={`Case studies from chapter ${ch.order}`}>
                      {ch.entities.map((e) => getCase(e.slug)).filter((c) => c !== undefined).map((c) => (
                        <li key={c.slug}><Link className="timeline__case" to={c.to}><span className="label">{`Case ${c.number}`}</span>{c.headline}</Link></li>
                      ))}
                    </ul>
                  ) : null}
                  <details className="timeline__details">
                    <summary className="small">What happened in this chapter</summary>
                    <ul className="timeline__entities">
                      {ch.entities.map((e) => (
                        <li key={e.slug} className="timeline__entity">
                          <h3 className="heading-3">
                            {e.title}
                            {e.subtitle ? <span className="muted-text timeline__sub">{` · ${e.subtitle}`}</span> : null}
                          </h3>
                          {e.description ? <p className="body muted-text">{e.description}</p> : null}
                          {e.lessons ? <p className="body timeline__lesson"><strong>Lesson: </strong>{e.lessons}</p> : null}
                          {e.url || getCase(e.slug) || inEvidence(e.slug) ? (
                            <ul className="row timeline__more" role="list">
                              {getCase(e.slug) ? <li><Link to={getCase(e.slug)!.to}>{cta.caseStudy}</Link></li> : null}
                              {inEvidence(e.slug) ? <li><Link to={evidenceRoute(`project:${e.slug}`)}>{cta.evidence}</Link></li> : null}
                              {e.url ? <li><ExternalLink href={e.url}>See the work</ExternalLink></li> : null}
                            </ul>
                          ) : null}
                          {e.outcomes.length ? (
                            <ul className="outcomes">
                              {e.outcomes.map((o) => (
                                <li key={o.slug} className="outcome">
                                  <span className="body">
                                    {`${o.metric}: `}
                                    <strong>{o.before ? `${o.before} → ${o.after}` : o.after}</strong>
                                  </span>
                                  <ConfidenceBadge confidence={o.confidence} />
                                </li>
                              ))}
                            </ul>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  </details>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </Scene>
    </Layout>
  );
}
