import { Link } from 'react-router-dom';
import { About, Button, CaseCards, ConfidenceBadge, Facts, Scene, SectionLabel, ThemeToggle } from '../components';
import { Layout } from '../components/Layout';
import { Footer } from '../components/Footer';
import { cta, hero, statOutcomes, steps } from '../content/site';
import { getOutcome, outcomeValue } from '../content/career';
import { evidence } from '../content/evidence';
import { chapters, formatPeriod } from '../content/story';

const stats = statOutcomes.flatMap(({ slug, big, text }) => {
  const o = getOutcome(slug);
  return o ? [{ o, big: big ?? outcomeValue(o), text: `${text ?? o.metric}${o.duration ? `, over ${o.duration}` : ''}` }] : [];
});

export default function Home() {
  return (
    <Layout title="Robinson Ochoa · Design engineer" footer={<Footer />}>
      <Scene as="header" tone="dusk" silhouette="trees" blend="work" stars={70} seed={20261022} maxY={66} fireflies className="hero">
        <ThemeToggle className="hero__orb" />
        <div className="wrap hero__inner">
          <p className="label hero__kicker">{`// ${hero.kicker}`}</p>
          <h1 className="hero__title">{hero.before}<span className="hero__em">{hero.emphasis}</span></h1>
          <p className="body-lg hero__lead">{hero.lead}</p>
          <div className="row">
            <Button variant="primary" to="/work">{cta.work}</Button>
            <Button variant="secondary" to="/contact">{cta.contact}</Button>
          </div>
          <Facts />
          <p className="small hero__aside">{hero.aside}</p>
        </div>
      </Scene>

      <Scene id="work" tone="work" silhouette="hills" blend="evidence" stars={28} seed={424242} mist className="band" label="Selected work">
        <div className="wrap stack stack--lg">
          <p className="label muted">{`// Proof at a glance`}</p>
          <ul className="row row--stretch" role="list">
            {stats.map(({ o, big, text }) => (
              <li className="stat" key={o.slug}>
                <p className="stat__big">{big}</p>
                <p className="body stat__text">{text}</p>
                <ConfidenceBadge confidence={o.confidence} />
              </li>
            ))}
          </ul>
        </div>

        <div className="wrap stack stack--lg">
          <SectionLabel label="How I work" title="See the full picture. Make it obvious. Make it last.">Three steps, the same in every project.</SectionLabel>
          <div className="row row--stretch row--wide">
            {steps.map((s) => (
              <div className="step" key={s.num}>
                <p className="label step__num">{s.num}</p>
                <h3 className="heading-2">{s.title}</h3>
                <p className="body step__text">{s.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="wrap stack stack--lg">
          <SectionLabel label="Selected work" title="Case studies">Each case leads with the outcome, then shows how I got there.</SectionLabel>
          <CaseCards />
        </div>

        <div className="wrap">
          <About />
        </div>

        <div className="wrap stack stack--lg">
          <SectionLabel label="Story" title="How I got here">Six chapters, from industrial engineering to building tools people use every day.</SectionLabel>
          <ol className="chapters-mini">
            {chapters.map((ch) => (
              <li key={ch.slug}>
                <p className="label muted">{formatPeriod(ch.period)}</p>
                <h3 className="heading-3"><Link className="chapters-mini__link" to={`/story#${ch.slug}`}>{ch.title}</Link></h3>
                <p className="body muted-text">{ch.hook}</p>
              </li>
            ))}
          </ol>
          <div><Button variant="secondary" to="/story">{cta.story}</Button></div>
        </div>
      </Scene>

      <Scene id="evidence" tone="evidence" silhouette="peaks" blend="dawn" stars={95} seed={777123} maxY={80} shootingStar className="band" label="Evidence constellation">
        <div className="wrap stack stack--lg">
          <SectionLabel label="Evidence" title="Every claim, tied to the work that proves it.">Each number on this site links back to the project that produced it, and to the skills and tools behind that project.</SectionLabel>
          <ul className="row row--stretch" role="list">
            {[
              { n: evidence.counts.outcome, text: 'outcomes, each with its confidence level' },
              { n: evidence.counts.project, text: 'projects behind them' },
              { n: evidence.counts.skill, text: 'skills and tools those projects used' },
            ].map((x) => (
              <li className="stat" key={x.text}>
                <p className="stat__big">{x.n}</p>
                <p className="body stat__text">{x.text}</p>
              </li>
            ))}
          </ul>
          <div><Button variant="primary" to="/evidence">{cta.evidence}</Button></div>
        </div>
      </Scene>

    </Layout>
  );
}
