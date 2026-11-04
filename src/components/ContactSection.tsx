import { useEffect, useRef, useState } from 'react';
import { Button } from './Button';
import { ExternalLink } from './ExternalLink';
import { contact, site } from '../content/site';

type CopyState = 'idle' | 'copied' | 'failed';

/**
 * The one contact block: heading, a mailto button, and a copy button for visitors whose browser
 * has no mail app set up (common with webmail). Used in every footer and on /contact.
 */
export function ContactSection({ as: Heading = 'h2', id = 'contact-title', page = false }: { as?: 'h1' | 'h2'; id?: string; page?: boolean }) {
  // /contact carries its own title and lead (the callback); every footer uses the plain hiring question.
  const copyText = page ? contact.page : contact;
  const [copy, setCopy] = useState<CopyState>('idle');
  const address = useRef<HTMLAnchorElement>(null);
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(contact.subject)}`;

  // The status message clears itself, so a second copy announces again.
  useEffect(() => {
    if (copy === 'idle') return;
    const t = window.setTimeout(() => setCopy('idle'), 4000);
    return () => window.clearTimeout(t);
  }, [copy]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopy('copied');
    } catch {
      // No clipboard access (insecure context or permission denied): select the address so it can be copied by hand.
      const el = address.current;
      if (el) window.getSelection()?.selectAllChildren(el);
      setCopy('failed');
    }
  }

  return (
    <section className="contact" aria-labelledby={id}>
      <p className="label contact__kicker">{`// ${contact.kicker}`}</p>
      <Heading id={id} className="contact__title">{copyText.title}</Heading>
      <p className="body-lg contact__lead">{copyText.lead}</p>
      <div className="row row--center">
        <Button variant="primary" href={mailto}>Email me</Button>
        <Button variant="secondary" onClick={copyEmail}>Copy email address</Button>
      </div>
      <p className="small contact__address">
        <a ref={address} href={mailto}>{site.email}</a>
      </p>
      {page ? (
        <p className="small contact__nudge">
          {contact.page.nudge.before}<ExternalLink href={site.linkedin} rel="me">LinkedIn</ExternalLink>{contact.page.nudge.after}
        </p>
      ) : null}
      <p className="small contact__status" role="status">
        {copy === 'copied' ? 'Email address copied.' : copy === 'failed' ? 'Could not copy automatically. The address is selected; copy it with your keyboard.' : ''}
      </p>
    </section>
  );
}
