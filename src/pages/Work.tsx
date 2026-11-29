import { Button, CaseCards, LanternPier, Scene } from '../components';
import { Layout } from '../components/Layout';
import { Footer } from '../components/Footer';
import { casesIntro, cta } from '../content/site';

export default function Work() {
  return (
    <Layout title="Work · Robinson Ochoa" footer={<Footer />}>
      <Scene as="header" tone="dusk" stars={60} seed={20261022} maxY={70} className="page-head page-head--pier">
        <LanternPier className="page-head__camp" />
        <div className="wrap stack page-head__text">
          <p className="label hero__kicker">{`// Selected work`}</p>
          <h1 className="hero__title hero__title--md">Case studies</h1>
          <p className="body-lg hero__lead">{casesIntro.line}</p>
        </div>
      </Scene>
      <Scene tone="work" silhouette="hills" blend="dawn" stars={28} seed={424242} mist className="band" label="Case studies">
        <div className="wrap stack stack--lg">
          <CaseCards headingLevel="h2" />
          <div className="row">
            <Button variant="secondary" to="/evidence">{cta.evidence}</Button>
            <Button variant="ghost" to="/story">{cta.story}</Button>
          </div>
        </div>
      </Scene>
    </Layout>
  );
}
