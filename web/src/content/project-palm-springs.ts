import type { PageContent } from './types';

export const projectPalmSpringsPage: PageContent = {
  meta: {
    title: 'Palm Springs & Monterey: Southwest Steel-and-Wood Homes | N.A. Structures',
    description:
      'Southwest and West residences in Palm Springs and Monterey: architect-driven steel-and-wood structures coordinated in BIM and fabricated as one package.',
  },
  hero: {
    id: 'hero',
    headline: 'Desert and coastal geometry, built as <em>one frame</em>.',
    subhead:
      'Palm Springs and Monterey asked for spans, cantilevers and glass that only work when steel and wood meet as designed. Both builds sit in the Southwest & West record as integrated packages — modeled once, fabricated once.',
    primaryCta: { label: 'Start a project', href: '/start-a-project' },
    secondaryCta: { label: 'Southwest & West', href: '/markets/southwest-west' },
    image: '/media/images/palm-springs-v2-p-1080.jpg',
    imageAlt: 'Palm Springs residential structure',
  },
  answer:
    'The Palm Springs and Monterey cluster covers Southwest and West residences where N.A. Structures engineered and fabricated integrated steel-and-wood frames for architect-driven geometry, delivered as coordinated packages.',
  sections: [
    {
      type: 'text',
      id: 'story',
      band: 'dark',
      heading: 'When the architecture opens the plan, the structure has to keep up.',
      body: 'Long spans and large openings look effortless only if the hybrid frame was reconciled before fabrication. We carried the geometry in BIM, resolved steel-to-wood connections digitally, and shipped a labeled system so the raise matched the drawings — not a negotiated compromise on site.',
      image: '/media/images/Green-Project-Mulmur-Ontario-ext-p-1600.jpeg',
      imageAlt: 'Architect-driven residence exterior',
    },
    {
      type: 'cards',
      id: 'facts',
      band: 'light',
      heading: 'Project facts',
      items: [
        { title: 'Market', body: 'Southwest & West — California' },
        { title: 'Cluster', body: 'Palm Springs and Monterey' },
        { title: 'Constraint', body: 'Architect-driven spans, hybrid connections' },
        { title: 'System', body: 'Full framing package from one model' },
      ],
    },
    {
      type: 'text',
      id: 'approach',
      band: 'dark',
      heading: 'Same method. Different climate. Same accountability.',
      body: 'Whether the site is desert or coastal, the process holds: one model, clash detection, off-site fabrication under ISO 9001, sequenced delivery. The climate changes. The single accountable party for the frame does not.',
    },
    {
      type: 'cta',
      id: 'cta',
      band: 'dark',
      heading: 'Planning a Southwest or West build?',
      body: 'Tell us the role, region, scale and timeline.',
      primaryCta: { label: 'Start a project', href: '/start-a-project' },
      image: '/media/images/palm-springs-v2-p-1080.jpg',
    },
  ],
};

export default projectPalmSpringsPage;
