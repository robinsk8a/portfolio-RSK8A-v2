import { Scene } from './Scene';
import { ContactSection } from './ContactSection';
import { ExternalLink } from './ExternalLink';
import { honesty, site } from '../content/site';

/**
 * Dawn band: the visitor decides. The same contact block closes every page, so there is always a next step.
 * `lead={false}` is only for /contact, where that block is the page itself.
 * Rendered by Layout outside <main>, so the <footer> maps to the page's contentinfo landmark.
 */
export function Footer({ lead = true }: { lead?: boolean }) {
  // Read at render so the copyright year never goes stale.
  const year = new Date().getFullYear();

  return (
    <Scene as="footer" id="contact" tone="dawn" stars={18} seed={31337} maxY={45} glow>
      <div className="wrap footer">
        {lead ? <ContactSection /> : null}
        <address className="footer__contact">
          <ul className="small footer__line" aria-label={`Contact ${site.name}`}>
            <li>{site.handle}</li>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><ExternalLink href={site.linkedin} rel="me">LinkedIn</ExternalLink></li>
            <li><ExternalLink href={site.github} rel="me">GitHub</ExternalLink></li>
            <li>{site.location}</li>
          </ul>
        </address>
        {/* The site's one honesty statement. Elsewhere, numbers carry a confidence label and sample data a "Sample data" label. */}
        <p className="small footer__note">{honesty}</p>
        <p className="small footer__legal">
          <small>© <time dateTime={String(year)}>{year}</time> {site.name}. All rights reserved.</small>
        </p>
      </div>
    </Scene>
  );
}
