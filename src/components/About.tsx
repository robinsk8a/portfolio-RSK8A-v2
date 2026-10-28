import { Button } from './Button';
import { ExternalLink } from './ExternalLink';
import { Mark } from './marks';
import { about, cta } from '../content/site';

/** The person behind the cases: portrait (or the R8a mark until there is one), a short about, and one recommendation. */
export function About() {
  const { photo, quote } = about;
  return (
    <section className="about" aria-labelledby="about-title">
      <div className="about__portrait">
        {photo
          ? <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" />
          : <Mark className="about__mark" />}
      </div>
      <div className="stack about__text">
        <div className="r8-section">
          <p className="label r8-kicker">{`// About`}</p>
          <h2 id="about-title" className="heading-1 r8-section__title">
            {about.title}
            {about.subtitle ? <span className="about__subtitle">{` ${about.subtitle}`}</span> : null}
          </h2>
        </div>
        {about.paragraphs.map((p) => <p className="body-lg muted-text" key={p}>{p}</p>)}
        <div className="row about__more">
          <p className="body">{cta.storyInvite}</p>
          <Button variant="secondary" to="/story">{cta.story}</Button>
        </div>
        {quote ? (
          <figure className="about__quote">
            <blockquote><p className="body-lg">{`“${quote.text}”`}</p></blockquote>
            <figcaption className="small">
              {quote.url ? <ExternalLink href={quote.url}>{quote.name}</ExternalLink> : quote.name}
              <span className="muted-text">{`, ${quote.role}`}</span>
            </figcaption>
          </figure>
        ) : null}
      </div>
    </section>
  );
}
