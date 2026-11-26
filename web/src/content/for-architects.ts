import type { PageContent } from './types';

export const forArchitectsPage: PageContent = {
  meta: {
    title: 'For Architects: Build the Design You Drew | N.A. Structures',
    description:
      'For architects designing complex residences: a structural partner who models your intent, resolves the structure in 3D, and fabricates it to be built as drawn.',
  },
  hero: {
    id: 'hero',
    headline: 'Your design, built <em>as drawn</em>, with the engineering to carry it.',
    subhead:
      'We model the structure alongside your architectural intent, resolve the steel and wood in coordination, and fabricate it off-site. The geometry you drew gets built, and the engineering proves it stands.',
    primaryCta: { label: 'Start a project', href: '/start-a-project' },
    image: '/media/images/Green-Project-Mulmur-Ontario-ext-p-1600.jpeg',
    imageAlt: 'Complex architectural residence',
  },
  answer:
    'For architects, N.A. Structures engineers and fabricates the structure so the design gets built as drawn. It models the structure at shop level of detail alongside the architectural intent, resolves steel-to-wood connections in 3D, and proves executability before fabrication.',
  sections: [
    {
      type: 'text',
      id: 'problem',
      band: 'dark',
      heading: 'You\'ve watched a design get "simplified" before.',
      body: "An ambitious roofline, a long cantilever, a span that opens the plan, and then the structural reality arrives and the drawing gets walked back. The compromise usually isn't the engineering. It's that no one modeled the structure deeply enough, early enough, to build the real thing. By the time the conflicts show up, the easiest fix is to change the design.",
    },
    {
      type: 'text',
      id: 'how',
      band: 'light',
      heading: 'We engineer the design you drew.',
      body: 'We build your structure in BIM at the level a shop fabricates from, resolve every steel-to-wood connection in 3D, and catch the conflicts (an HSS column missing between two windows, HVAC through the joists) before fabrication. You watch the problem disappear in the model, well before the site. We join at the design stage and coordinate with you and the engineer of record, so the structure supports the architecture instead of editing it.',
      image: '/media/images/Green-Project-Mulmur-Ontario-ext-p-1600.jpeg',
      imageAlt: 'Architect-driven residence built as drawn',
    },
    {
      type: 'cards',
      id: 'get',
      band: 'dark',
      heading: 'What you get',
      items: [
        {
          title: 'Fabrication-level model',
          body: 'A structural model coordinated with your drawings, at fabrication level of detail.',
        },
        {
          title: 'Geometry carried as designed',
          body: 'The spans, cantilevers and rooflines carried by a structure designed for them.',
        },
        {
          title: 'One accountable party',
          body: 'A single party accountable for the whole frame, steel and wood.',
        },
        {
          title: 'Comparable project proof',
          body: 'A project page for a comparable build you can send a client.',
        },
      ],
    },
    {
      type: 'text',
      id: 'proof',
      band: 'light',
      heading: 'What that looks like built.',
      body: 'On a 15,000 sq ft lakefront residence, 130,000 lb of structural steel ran through a complex timber frame, and the structure was delivered 10 months ahead of estimate, as drawn.',
      cta: { label: 'Read the Lake Michigan build', href: '/projects/lake-michigan' },
    },
    {
      type: 'cta',
      id: 'contact',
      band: 'dark',
      heading: 'Talk to us',
      body: "The earlier we're in the model, the more of your design survives to the site. Start a project, or reach the lead for your region.",
      primaryCta: { label: 'Start a project', href: '/start-a-project' },
      image: '/media/images/michigan-v1.png',
    },
    {
      type: 'faq',
      id: 'faq',
      band: 'light',
      heading: 'Frequently asked questions',
      items: [
        {
          q: 'How does N.A. Structures help architects build complex designs?',
          a: 'It models the structure at shop detail alongside the architectural intent and resolves conflicts in 3D before fabrication, so ambitious geometry (long spans, cantilevers, complex rooflines) gets built instead of simplified.',
        },
        {
          q: 'Will my design get value-engineered?',
          a: 'The goal is the opposite. By modeling the structure deeply and early, N.A. Structures builds the design as drawn instead of walking it back when structural reality arrives on site.',
        },
        {
          q: 'When should an architect bring N.A. Structures in?',
          a: 'At the design stage. The earlier the structure is in the model, the more of the design survives to the site.',
        },
      ],
    },
  ],
};

export default forArchitectsPage;
