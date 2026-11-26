import type { PageContent } from './types';

export const aboutPage: PageContent = {
  meta: {
    title: 'The Company: Structural Engineering and Off-Site Fabrication | N.A. Structures',
    description:
      'N.A. Structures engineers and fabricates integrated steel-and-wood structures for complex residences. In-house engineering and fabrication, ISO 9001 certified, Lévis, Québec.',
  },
  hero: {
    id: 'hero',
    headline: 'We build the structure. <em>You run the site.</em>',
    subhead:
      'Founded in {{facts.founded}} in Lévis, Québec, N.A. Structures engineers and fabricates integrated steel-and-wood structures for complex residences across North America. Our engineering, detailing and fabrication are in-house, with around {{facts.headcount}} specialists under one roof.',
    primaryCta: { label: 'Start a project', href: '/start-a-project' },
    image: '/media/images/about-1.jpg',
    imageAlt: 'N.A. Structures facility and team',
  },
  answer:
    'N.A. Structures is a structural engineering and off-site fabrication company founded in {{facts.founded}} in Lévis, Québec. It engineers and fabricates integrated steel-and-wood structures for complex residences across North America, with around {{facts.headcount}} specialists and a {{facts.facilitySqFt}} sq ft facility operating under ISO 9001.',
  sections: [
    {
      type: 'text',
      id: 'what',
      band: 'dark',
      heading: 'We own the structure, start to finish.',
      body: 'We design and fabricate the structural system. We leave the site, the schedule and the trades to your general contractor. That boundary is deliberate: it keeps us accountable for the one thing a complex residence most depends on, and it makes us a clean partner to the architect, the engineer of record and the general contractor. We are a structural fabricator with the engineering in-house, which is a rarer thing than it sounds, and it is why our coordination holds from the model to the raised frame.',
    },
    {
      type: 'text',
      id: 'facility',
      band: 'light',
      heading: 'Where the work is held to standard.',
      body: 'A {{facts.facilitySqFt}} sq ft facility in Québec, with in-house engineering, a steel shop and wood production under one roof, operating under ISO 9001 quality management. The engineering team works steps from the people who fabricate what they model. Here the certification is an operating system: documented, audited and traceable, applied to every component before it ships.',
      image: '/media/images/about-2.jpg',
      imageAlt: 'N.A. Structures fabrication facility',
    },
    {
      type: 'text',
      id: 'how',
      band: 'dark',
      heading: 'We come in at design and stay through erection.',
      body: 'We join at the design stage, coordinate with the architect and the engineer of record, resolve the structure in BIM, fabricate it off-site, and hand the general contractor a frame that goes up as drawn. We work to a fixed cost, so the number set at the model is the number built to.',
    },
    {
      type: 'cards',
      id: 'leads',
      band: 'light',
      heading: "Who you'll talk to",
      intro: 'Each region is fronted by a named lead:',
      items: [
        {
          title: 'Josh Silva',
          body: 'New England / USA',
        },
        {
          title: 'Nicolas Auger',
          body: 'Québec',
        },
        {
          title: 'Dawn Canning',
          body: 'Ontario / USA',
        },
        {
          title: 'Lorne Kelly',
          body: 'International / USA',
        },
      ],
    },
    {
      type: 'cta',
      id: 'cta',
      band: 'dark',
      heading: 'Start a project',
      body: 'Tell us your role, region, scale and timeline.',
      primaryCta: { label: 'Start a project', href: '/start-a-project' },
      image: '/media/images/about-3.jpg',
    },
    {
      type: 'faq',
      id: 'faq',
      band: 'light',
      heading: 'Frequently asked questions',
      items: [
        {
          q: 'When was N.A. Structures founded?',
          a: 'In {{facts.founded}}, in Lévis / Saint-Nicolas, Québec.',
        },
        {
          q: 'Is N.A. Structures a general contractor?',
          a: 'No. It is a structural fabricator. It engineers and fabricates the structure, and leaves the site and the trades to your general contractor, which keeps it a clean partner to the architect, the engineer of record and the general contractor.',
        },
        {
          q: 'What certifications does N.A. Structures hold?',
          a: 'ISO 9001:2015 quality management.',
        },
      ],
    },
  ],
};

export default aboutPage;
