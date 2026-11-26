import type { PageContent } from './types';

export const marketSouthwestWestPage: PageContent = {
  meta: {
    title: 'Southwest & West Structural Systems: Texas, Arizona, California | N.A. Structures',
    description:
      'Integrated steel-and-wood structures for complex residences across Texas, Arizona and California — including Palm Springs and Monterey.',
  },
  hero: {
    id: 'hero',
    headline: 'Southwest and West residences that keep the <em>architecture open</em>.',
    subhead:
      'From Texas and Arizona to California, we engineer and fabricate hybrid frames for spans, glass and climate — coordinated in one model and delivered as one package. Palm Springs and Monterey sit in the record.',
    primaryCta: { label: 'Start a Southwest & West project', href: '/start-a-project' },
    image: '/media/images/palm-springs-v2-p-1080.jpg',
    imageAlt: 'Southwest residential structure',
  },
  answer:
    'N.A. Structures serves the Southwest and West (Texas, Arizona, California) with integrated steel-and-wood structural systems for complex residences. Architect-driven geometry is resolved in BIM and fabricated off-site. Documented builds include Palm Springs and Monterey, California.',
  sections: [
    {
      type: 'text',
      id: 'conditions',
      band: 'dark',
      heading: 'Desert heat, coastal exposure, the same accountability for the frame.',
      body: 'Southwest and West projects often open the plan with steel and finish with wood. We reconcile those materials — and the services running through them — before fabrication, so the raise does not become a redesign under sun or salt air.',
      image: '/media/images/palm-springs-v2-p-1080.jpg',
      imageAlt: 'Palm Springs area residence',
    },
    {
      type: 'links',
      id: 'projects',
      band: 'light',
      heading: 'Projects in the region',
      items: [
        {
          title: 'Palm Springs and Monterey, California',
          body: 'Architect-driven hybrid frames in the Southwest & West cluster.',
          href: '/projects/palm-springs',
          image: '/media/images/palm-springs-v2-p-1080.jpg',
        },
      ],
    },
    {
      type: 'text',
      id: 'lead',
      band: 'dark',
      heading: 'Route to the lead who covers the West.',
      body: 'Select Southwest & West on the project form and your inquiry reaches the regional path for Texas, Arizona and California — with a straight answer on fit against production capacity.',
    },
    {
      type: 'cta',
      id: 'cta',
      band: 'dark',
      heading: 'Start a Southwest & West project',
      body: 'Tell us your role, region, scale and timeline.',
      primaryCta: { label: 'Start a project', href: '/start-a-project' },
      image: '/media/images/palm-springs-v2-p-1080.jpg',
    },
    {
      type: 'faq',
      id: 'faq',
      band: 'light',
      heading: 'Frequently asked questions',
      items: [
        {
          q: 'Which Southwest and West states does N.A. Structures serve?',
          a: 'Texas, Arizona and California, with documented work including Palm Springs and Monterey.',
        },
        {
          q: 'Can the structure support large spans and glass?',
          a: 'Yes. Hybrid steel-and-wood frames are modeled to fabrication detail so ambitious geometry is carried as designed rather than simplified on site.',
        },
      ],
    },
  ],
};

export default marketSouthwestWestPage;
