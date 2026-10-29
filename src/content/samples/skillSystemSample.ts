/*
 * Sample for the shopper case: one product block, before and after the AI skill system.
 * Every change maps to a rule in the real skill files (.agent/skills and .agent/rules in svelte-os-workarounds).
 * Content is sample data: no client names, no internal URLs. The image path uses the skill's own example CDN.
 * `origin` separates public Bootstrap 5 mappings ('standard') from the rules Robinson designed ('mine'),
 * so the case can lead with what is his.
 */
export type Origin = 'standard' | 'mine';

export interface SkillChange {
  skill: 'Bootstrap migration' | 'Brand layer' | 'Link migration' | 'Image updater';
  origin: Origin;
  from: string;
  to: string;
  why: string;
}

export const skillSample = {
  label: 'Sample data',
  before: `<div class="container-boxed">
  <div class="row">
    <div class="col-xs-12 col-md-6">
      <img src="/images/fridge-promo.jpg" class="img-responsive">
    </div>
    <div class="col-xs-12 col-md-6 text-left">
      <h2>Shop Refrigerators</h2>
      <p>2-year protection plans from $64.95 on models from $300.</p>
      <a href="/departments/refrigerators/french-door.html" class="btn btn-default pull-right">French Door</a>
      <a href="/departments/refrigerators/" class="btn btn-default">View All</a>
    </div>
  </div>
  <div class="clearfix"></div>
</div>`,
  after: `<div class="container">
  <div class="row">
    <div class="col-12 col-md-6">
      <img src="https://cdn.example.com/assets/site-name/images/fridge-promo.webp" class="img-fluid" alt="French door refrigerator in a bright kitchen" loading="lazy" width="600" height="400">
    </div>
    <div class="col-12 col-md-6 text-start">
      <h2 class="h2 fw-bold nmg-color-primary">Shop Refrigerators</h2>
      <p>2-year protection plans from $64.95 on models from $300.</p>
      <a href="/refrigeration/french-door/french-door-bottom-freezer-refrigerators" class="btn btn-secondary nmg-button-secondary float-end">French Door</a>
      <a href="/departments/refrigerators/" class="btn btn-secondary nmg-button-secondary">View All</a>
    </div>
  </div>
</div>`,
  /* Rules Robinson designed come first: they are the case's point. */
  changes: [
    { skill: 'Link migration', origin: 'mine', from: '/departments/refrigerators/french-door.html', to: '/refrigeration/french-door/…', why: 'The link text "French Door" exactly matches the official link index, so the path is rewritten.' },
    { skill: 'Link migration', origin: 'mine', from: '"View All" link', to: 'Left unchanged, reported', why: 'No exact match in the index. The rule is never to guess: skip it and list it for a person to check.' },
    { skill: 'Brand layer', origin: 'mine', from: '<h2>', to: 'h2 fw-bold nmg-color-primary', why: 'Every heading gets its size class, bold weight and a platform color, even when the original had none.' },
    { skill: 'Brand layer', origin: 'mine', from: 'btn', to: 'btn-secondary + nmg-button-secondary', why: 'Every Bootstrap button is paired with its platform button class.' },
    { skill: 'Image updater', origin: 'mine', from: '/images/fridge-promo.jpg', to: '{imagesPath}fridge-promo.webp', why: "The site's CDN path comes from its own variables file, and the image is served as WebP." },
    { skill: 'Bootstrap migration', origin: 'mine', from: 'img with no alt', to: 'alt, loading="lazy", width, height', why: 'Accessibility and performance rules: describe the image, load it late, reserve its space so the page does not jump.' },
    { skill: 'Bootstrap migration', origin: 'standard', from: 'container-boxed, col-xs-12, text-left', to: 'container, col-12, text-start', why: 'Bootstrap 3 layout classes renamed for Bootstrap 5.' },
    { skill: 'Bootstrap migration', origin: 'standard', from: 'img-responsive, btn-default, pull-right', to: 'img-fluid, btn-secondary, float-end', why: 'Bootstrap 3 component classes renamed for Bootstrap 5.' },
    { skill: 'Bootstrap migration', origin: 'standard', from: 'clearfix', to: 'removed', why: 'Not needed with Bootstrap 5 flexbox layout.' },
  ] satisfies SkillChange[],
  /* What the link skill reports after a run: the person reviewing sees exactly what it did not touch. */
  report: { updated: ['French Door'], skipped: ['View All (no exact match)'] },
};
