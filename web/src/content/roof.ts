import type { PageContent } from './types';

export const roofPage: PageContent = {
  meta: {
    title: 'Engineered Roof Structures: Rafters, Joists and Trusses | N.A. Structures',
    description:
      'Roof structures engineered to the architecture. Rafters, joists and trusses modeled for complex spans and shapes, coordinated off-site with the walls and services below.',
  },
  hero: {
    id: 'hero',
    headline: 'Roof structures modeled to the architecture, <em>down to the rafter</em>.',
    subhead:
      "Rafters, joists and trusses, engineered to carry the roof the architect drew, including the spans and shapes a standard truss can't reach.",
    primaryCta: { label: 'Start a project', href: '/start-a-project' },
    image: '/media/images/roof2024-p-1080.jpeg',
    imageAlt: 'Engineered roof structure',
  },
  answer:
    "N.A. Structures engineers roof structures, rafters, joists and trusses, modeled to the architectural intent, including the spans and shapes a standard truss can't carry. It coordinates the roof with the walls, steel and services below before it is fabricated off-site.",
  sections: [
    {
      type: 'text',
      id: 'what',
      band: 'dark',
      heading: 'What it is',
      body: 'Roof framing systems built from rafters, joists and trusses, modeled against the architectural intent. A high-end roofline is often where a design gets quietly simplified to fit stock trusses. We model the roof to carry the geometry as drawn, and coordinate it with the walls, steel and services below before it is fabricated.',
      image: '/media/images/roof2024-p-1080.jpeg',
      imageAlt: 'Engineered roof framing',
    },
    {
      type: 'cards',
      id: 'included',
      band: 'light',
      heading: "What's included",
      items: [
        {
          title: 'Rafters, joists and trusses',
          body: "Engineered for the roof's spans and shapes.",
        },
        {
          title: 'Roof layout',
          body: 'Coordinated with the walls and steel below.',
        },
        {
          title: 'Complex geometry',
          body: 'The structure for long spans, cantilevers, and non-standard shapes.',
        },
        {
          title: 'Sequenced delivery',
          body: 'Fabrication off-site, delivered in sequence with the rest of the frame.',
        },
      ],
    },
    {
      type: 'text',
      id: 'engineering',
      band: 'dark',
      heading: 'The engineering behind it',
      body: "Complex roof geometry is resolved in 3D before it is fabricated. We carry the architect's roofline into the structural model, size the members for the real spans, and coordinate the roof with everything it bears on, so the shape that reaches the site is the shape that was drawn.",
    },
    {
      type: 'cards',
      id: 'why',
      band: 'light',
      heading: 'Why it matters',
      items: [
        {
          title: 'As drawn',
          body: 'The roofline the architect drew, built the way it was drawn.',
        },
        {
          title: 'Long spans and cantilevers',
          body: "Long spans and cantilevers that stock trusses can't hold.",
        },
        {
          title: 'Coordinated below',
          body: 'Coordinated with the walls, steel and services underneath.',
        },
      ],
    },
    {
      type: 'cta',
      id: 'cta',
      band: 'dark',
      heading: 'Start a project',
      body: 'Tell us about the roofline you need to carry.',
      primaryCta: { label: 'Start a project', href: '/start-a-project' },
      image: '/media/images/roof2024-p-1080.jpeg',
    },
    {
      type: 'faq',
      id: 'faq',
      band: 'light',
      heading: 'Frequently asked questions',
      items: [
        {
          q: 'Can N.A. Structures build complex roof geometry?',
          a: 'Yes. Rafters, joists and trusses are modeled to the architecture, so complex rooflines, long spans and cantilevers get built as drawn instead of flattened to fit stock trusses.',
        },
        {
          q: 'Are the roofs coordinated with the walls below?',
          a: 'Yes. The roof is modeled and coordinated with the walls, steel and services underneath it before fabrication.',
        },
      ],
    },
  ],
};

export default roofPage;
