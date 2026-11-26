import type { PageContent } from './types';

export const forBuildersPage: PageContent = {
  meta: {
    title: 'For General Contractors: A Structural Scope That Erects Clean | N.A. Structures',
    description:
      'For builders of complex residences: an engineered, fabricated structural package delivered in erection sequence. Fixed cost, fewer change orders, a known schedule.',
  },
  hero: {
    id: 'hero',
    headline:
      'A structural scope that shows up complete, on schedule, and <em>erects clean</em>.',
    subhead:
      "We engineer, fabricate and deliver the whole structure, steel and wood, in erection sequence, so your crew raises a frame it doesn't have to solve. Fixed cost, fewer change orders, a known schedule.",
    primaryCta: { label: 'Start a project', href: '/start-a-project' },
    image: '/media/images/FreemanColorado1-p-1600.jpeg',
    imageAlt: 'Frame erection on a mountain site',
  },
  answer:
    'For general contractors, N.A. Structures delivers the whole structure, steel and wood, engineered, fabricated and sequenced for erection. It resolves conflicts before fabrication, holds tolerances in the shop, and delivers the frame labeled in crane-pick order, on a fixed cost and a known schedule.',
  sections: [
    {
      type: 'text',
      id: 'problem',
      band: 'dark',
      heading: 'The structure is where your schedule goes to die.',
      body: 'Steel from one supplier, trusses from another, lumber from the yard, and your crew reconciling the gaps in the field. Every conflict is a stop-work, an RFI, a change order, and the owner is watching the calendar. The structural scope is usually the least predictable part of a complex residence, and the one that drags the rest of the trades when it slips.',
    },
    {
      type: 'text',
      id: 'how',
      band: 'light',
      heading: 'One coordinated package, sequenced to erect.',
      body: 'We fabricate the whole frame from one model and deliver it labeled, in crane-pick order. The conflicts are resolved before fabrication, the tolerances are held in the shop, and the structure arrives ready to go together. Your crew assembles a package that already fits instead of making a parts order fit on site. We work to a fixed cost, so the budget surprises stay out of your scope.',
      image: '/media/images/wall2024-p-1600.jpeg',
      imageAlt: 'Wall panel set in erection sequence',
    },
    {
      type: 'cards',
      id: 'get',
      band: 'dark',
      heading: 'What you get',
      items: [
        {
          title: 'Full structural package',
          body: 'The full structural package: steel, floors, walls, roofs and lumber, from one source.',
        },
        {
          title: 'Erection-sequence delivery',
          body: 'Delivery in erection sequence, with the layouts your crew builds from.',
        },
        {
          title: 'Fixed cost',
          body: 'A fixed cost set once the model is resolved.',
        },
        {
          title: 'Fewer RFIs and change orders',
          body: 'Because the conflicts are gone before fabrication.',
        },
      ],
    },
    {
      type: 'text',
      id: 'proof',
      band: 'light',
      heading: 'A 10-month schedule gain, on the record.',
      body: 'On the Lake Michigan residence, 130,000 lb of steel through a complex timber frame was delivered 10 months ahead of the original estimate.',
      cta: { label: 'Read the build', href: '/projects/lake-michigan' },
    },
    {
      type: 'cta',
      id: 'contact',
      band: 'dark',
      heading: 'Talk to us',
      body: "Bring us the drawings and the schedule you're trying to hit. We'll tell you where the structure can give it back to you.",
      primaryCta: { label: 'Start a project', href: '/start-a-project' },
      image: '/media/images/FreemanColorado1-p-1600.jpeg',
    },
    {
      type: 'faq',
      id: 'faq',
      band: 'light',
      heading: 'Frequently asked questions',
      items: [
        {
          q: 'How does N.A. Structures keep a project on schedule?',
          a: 'It fabricates the whole frame off-site from one coordinated model and delivers it in erection sequence, so the crew raises a frame instead of reconciling suppliers in the field. The Lake Michigan build came in 10 months early.',
        },
        {
          q: 'Is pricing fixed?',
          a: 'N.A. Structures works to a fixed cost, so change orders from structural conflicts stay out of the budget.',
        },
        {
          q: 'What does the general contractor receive?',
          a: 'The full structural package, delivered in erection sequence with the layouts the crew builds from.',
        },
      ],
    },
  ],
};

export default forBuildersPage;
