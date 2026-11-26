import type { PageContent } from './types';

export const steelLumberPage: PageContent = {
  meta: {
    title: 'Structural Steel and Engineered Lumber in One Frame | N.A. Structures',
    description:
      'Structural steel fabricated to carry the spans and loads the design demands, integrated with dimensional and engineered lumber in one coordinated frame.',
  },
  hero: {
    id: 'hero',
    headline:
      'The steel that makes the architecture stand, and the lumber that <em>completes it</em>.',
    subhead:
      'Structural steel fabricated to carry the spans, cantilevers and loads the design demands, integrated with dimensional and engineered lumber in one coordinated frame.',
    primaryCta: { label: 'Start a project', href: '/start-a-project' },
    image: '/media/images/steel-and-lumber-p-1600.jpeg',
    imageAlt: 'Structural steel and lumber connections',
  },
  answer:
    'N.A. Structures fabricates structural steel and supplies dimensional and engineered lumber as one integrated frame. Steel carries the spans, cantilevers and loads the design demands, lumber completes the structure, and because the steel shop and wood production share one roof, one team coordinates the hybrid at the connections.',
  sections: [
    {
      type: 'text',
      id: 'what',
      band: 'dark',
      heading: 'What it is',
      body: "Structural steel fabrication plus dimensional and engineered lumber: the load-bearing backbone and the framing that ties into it, designed where the two materials meet. Steel does what wood can't (long spans, cantilevers, the loads that open a plan), and wood does the rest. The hard part is the connection between them, and that is exactly where we work.",
      image: '/media/images/steel-and-lumber-p-1600.jpeg',
      imageAlt: 'Structural steel and lumber connection',
    },
    {
      type: 'cards',
      id: 'included',
      band: 'light',
      heading: "What's included",
      items: [
        {
          title: 'Structural steel',
          body: "Fabricated to the design's spans, cantilevers and loads.",
        },
        {
          title: 'Dimensional and engineered lumber',
          body: 'For the framing.',
        },
        {
          title: 'Steel-to-wood connections',
          body: 'Designed and detailed in the model.',
        },
        {
          title: 'One-facility fabrication',
          body: 'Fabrication of both in one facility, by one team.',
        },
      ],
    },
    {
      type: 'text',
      id: 'engineering',
      band: 'dark',
      heading: 'The engineering behind it',
      body: 'Our steel shop and wood production run under the same roof, so one team coordinates the hybrid in one model. The steel-to-wood connections, which are where most hybrid structures run into trouble, are detailed in 3D and fabricated to match, so the two materials meet the way they did in the model.',
    },
    {
      type: 'cards',
      id: 'why',
      band: 'light',
      heading: 'Why it matters',
      items: [
        {
          title: 'Resolved at the connections',
          body: 'Steel for strength and span, wood for the rest, resolved at the connections so the frame goes together the first time.',
        },
        {
          title: 'Hybrid handled in-house',
          body: "The steel-and-wood hybrid that most suppliers can't coordinate, handled in-house.",
        },
        {
          title: 'One accountable party',
          body: 'One model, one set of tolerances, and one party accountable for the whole frame.',
        },
      ],
    },
    {
      type: 'cta',
      id: 'cta',
      band: 'dark',
      heading: 'Start a project',
      body: 'Tell us about the steel-and-wood frame you need.',
      primaryCta: { label: 'Start a project', href: '/start-a-project' },
      image: '/media/images/steel-and-lumber-p-1600.jpeg',
    },
    {
      type: 'faq',
      id: 'faq',
      band: 'light',
      heading: 'Frequently asked questions',
      items: [
        {
          q: 'Does N.A. Structures integrate steel and wood?',
          a: "Yes. It designs the structural steel and the engineered lumber together where the two materials meet, so the hybrid frame that most suppliers can't coordinate goes together the first time.",
        },
        {
          q: 'Where are the steel-to-wood connections resolved?',
          a: 'In the BIM model, before fabrication, and detailed so the fabricated steel and wood meet exactly as modeled.',
        },
        {
          q: 'Is the steel shop certified?',
          a: 'N.A. Structures operates under ISO 9001 quality management.',
        },
      ],
    },
  ],
};

export default steelLumberPage;
