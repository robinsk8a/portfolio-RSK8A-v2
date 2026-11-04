import { Button, ContactSection, ExternalLink, Facts, Scene, SectionLabel } from '../components';
import { Layout } from '../components/Layout';
import { Footer } from '../components/Footer';
import { contact, cta, site } from '../content/site';

export default function Contact() {
  return (
    <Layout title="Contact · Robinson Ochoa" footer={<Footer lead={false} />}>
      <Scene as="header" tone="dusk" stars={60} seed={20261022} maxY={70} className="page-head">
        <div className="wrap">
          <ContactSection as="h1" id="contact-page-title" page />
          <Facts className="contact-page__facts" />
        </div>
      </Scene>

      <Scene tone="work" silhouette="hills" blend="dawn" stars={28} seed={424242} mist className="band" label="Before you write">
        <div className="wrap stack stack--lg">
          <SectionLabel label="Before you write" title="Three things help me reply with something useful.">
            Understanding the problem comes first, in hiring as in every project. A few lines on each is plenty.
          </SectionLabel>
          <ol className="row row--stretch row--wide prompts" role="list">
            {contact.prompts.map((p, i) => (
              <li className="step" key={p.title}>
                <p className="label step__num">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="heading-3">{p.title}</h3>
                <p className="body step__text">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="wrap split">
          <div className="stack prose">
            <SectionLabel label="Elsewhere" title="Other ways to reach me" />
            <ul className="related" role="list">
              <li><ExternalLink className="heading-3" href={site.linkedin} rel="me">LinkedIn</ExternalLink><p className="small muted-text">Work history and recommendations.</p></li>
              <li><ExternalLink className="heading-3" href={site.github} rel="me">GitHub</ExternalLink><p className="small muted-text">Code, including this portfolio.</p></li>
            </ul>
            <p className="body muted-text">{site.location}</p>
          </div>
          <div className="stack callout">
            <p className="label muted">{`// Still deciding?`}</p>
            <Button variant="secondary" to="/work">{cta.work}</Button>
            <Button variant="ghost" to="/story">{cta.story}</Button>
          </div>
        </div>

        <div className="wrap">
          <section className="contact-other" aria-labelledby="contact-other-title">
            <h2 id="contact-other-title" className="heading-3">{contact.other.title}</h2>
            <p className="body muted-text">{contact.other.text}</p>
            <p className="body"><a href={`mailto:${site.email}?subject=${encodeURIComponent(contact.other.subject)}`}>{contact.other.link}</a></p>
            <p className="body muted-text">{contact.other.chat} <ExternalLink className="contact-other__handle" href={site.whatsapp.url}>{site.whatsapp.handle}</ExternalLink></p>
          </section>
        </div>
      </Scene>
    </Layout>
  );
}
