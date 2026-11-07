import { EvidenceGraph, HeroConstellation, Scene } from '../components';
import { Layout } from '../components/Layout';
import { Footer } from '../components/Footer';

export default function Evidence() {
  return (
    <Layout title="Evidence graph · Robinson Ochoa" footer={<Footer />}>
      <Scene as="header" tone="dusk" stars={60} seed={20261022} maxY={70} className="page-head page-head--evidence">
        <div className="wrap page-head__split">
          <div className="stack">
            <p className="label hero__kicker">{`// Evidence graph`}</p>
            <h1 className="hero__title hero__title--md">Every claim, tied to the work that proves it.</h1>
            <p className="body-lg hero__lead">Every outcome from my career story, the project behind it, and the skills and tools that project used. Pick any item: what it connects to lights up, the rest steps back.</p>
          </div>
          <HeroConstellation />
        </div>
      </Scene>
      <Scene tone="evidence" silhouette="peaks" blend="dawn" stars={95} seed={777123} maxY={80} shootingStar className="band" label="Evidence constellation">
        <div className="wrap stack stack--lg">
          <EvidenceGraph />
        </div>
      </Scene>
    </Layout>
  );
}
