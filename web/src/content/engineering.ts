import type { PageContent } from './types';

export const engineeringPage: PageContent = {
  meta: {
    title: 'Structural Engineering and BIM Coordination for Complex Homes | N.A. Structures',
    description:
      'In-house engineering that turns architectural drawings into a buildable structure: 3D coordination, clash detection, shop drawings, layouts, rough openings and foundation details.',
  },
  hero: {
    id: 'hero',
    headline:
      "We find the conflicts <em>in the model</em>, so your trades don't find them on site.",
    subhead:
      'Our in-house engineering team takes your architectural drawings and resolves the structure in 3D: every beam, column, header, joist and truss, before a component is cut. What reaches the site is coordinated and checked.',
    primaryCta: { label: 'Start a project', href: '/start-a-project' },
    image: '/media/images/building.png',
    imageAlt: 'Complex residential structure',
  },
  answer:
    "N.A. Structures' in-house engineering turns architectural drawings into a buildable structure. The team models every beam, column, header, joist and truss in BIM, runs clash detection, and produces shop drawings, layouts, rough openings and foundation details, resolving conflicts in the model before any component is fabricated.",
  sections: [
    {
      type: 'text',
      id: 'why',
      band: 'dark',
      heading: 'One model, checked against everything.',
      body: 'A residence goes wrong where disciplines meet: structure against architecture, steel against wood, services against framing. We build your structure in BIM and check it against the architectural drawings, the MEP and HVAC trades, and the window and door suppliers. Conflicts surface in the model, where a fix is a mouse-click and not a change order. The engineering is done once, properly, before it drives anything downstream.',
      image: '/media/images/MountainVillage_1.jpeg',
      imageAlt: 'Coordinated residential steel-and-wood frame',
    },
    {
      type: 'cards',
      id: 'services',
      band: 'light',
      heading: 'What our engineering covers',
      intro: 'Six services, all produced in-house and all driven by the same model.',
      items: [
        {
          title: 'Project coordination',
          body: 'We coordinate builders, trades and architects on one 3D model: floors (joists and trusses), walls and partitions, roofs (rafters, joists and trusses). Everyone works from the same geometry.',
        },
        {
          title: 'Conflict resolution in 3D',
          body: 'We convert 2D architectural plans into a BIM model and catch the interferences before site work. We re-run clash detection until the model is clean.',
        },
        {
          title: 'Shop drawings',
          body: 'We produce shop drawings for every manufactured component and check the architectural drawings against the engineered drawings, flagging discrepancies before they become field problems.',
        },
        {
          title: 'Layouts',
          body: 'From the 3D structure we generate wall, floor, roof and steel layouts, including recessed lighting, elevator details, interior doors, rough openings and nailing schedules, so the crew builds from the model.',
        },
        {
          title: 'Rough openings',
          body: 'We model every window and door opening against supplied measurements to catch conflicts before anything is ordered, which keeps the openings and the orders in step.',
        },
        {
          title: 'Foundation details',
          body: 'We model the foundation from your plans and, with your as-built survey, position sill plates to absorb the discrepancies every real site has between the drawings and the ground.',
        },
      ],
    },
    {
      type: 'cards',
      id: 'conflicts',
      band: 'dark',
      heading: 'Four conflicts we caught in the model',
      intro:
        'Each of these would have been a field fix, a delay or a change order. We found them at the desk.',
      items: [
        {
          numeral: '01',
          title: 'Bolt-and-plate clearance',
          body: 'A bolt-and-plate clearance problem at the ceiling, resolved by adjusting a column height before fabrication.',
        },
        {
          numeral: '02',
          title: 'Missing HSS column allowance',
          body: 'A missing HSS column allowance between two windows, caught in time to amend the window order before it reached the site.',
        },
        {
          numeral: '03',
          title: 'HVAC through floor joists',
          body: 'HVAC running straight through the floor joists, resolved with a revised joist layout and an added chase.',
        },
        {
          numeral: '04',
          title: 'Wall-mount on a stud',
          body: 'A toilet wall-mount landing on a stud, resolved by reframing the wall in the model.',
        },
      ],
    },
    {
      type: 'text',
      id: 'software',
      band: 'light',
      heading: 'The tools we model in',
      body: 'We model in BIM using Revit for architecture and coordination, Tekla for steel detailing, and CADwork for the wood systems, federated into one model. Working at the level of detail a shop fabricates from means the model carries real connections and tolerances, so the shop drawings, the layouts and the quantities all come from the same source and stay in step when something changes.',
    },
    {
      type: 'text',
      id: 'deliverables',
      band: 'dark',
      heading: 'What you receive',
      body: 'A coordinated 3D model, a clash-resolution record, shop drawings for every component, the wall, floor, roof and steel layouts, rough-opening and nailing schedules, and the foundation details. The engineering is a set of documents you can hand to your team, not a promise.',
    },
    {
      type: 'text',
      id: 'facility',
      band: 'light',
      heading: 'The model and the shop are down the hall from each other.',
      body: 'Our engineering sits in the same {{facts.facilitySqFt}} sq ft facility as our steel shop and wood production. The team that models your structure works steps from the team that fabricates it, which is why the coordination holds all the way from drawing to delivery. We work to a fixed cost, so the surprises stay out of your budget.',
      image: '/media/images/about-2.jpg',
      imageAlt: 'N.A. Structures fabrication facility',
    },
    {
      type: 'cta',
      id: 'cta',
      band: 'dark',
      heading: 'See our method',
      body: 'Follow the full process from BIM coordination to sequenced erection, or start a project.',
      primaryCta: { label: 'See our method', href: '/our-method' },
      secondaryCta: { label: 'Start a project', href: '/start-a-project' },
      image: '/media/images/MountainVillage_1.jpeg',
    },
    {
      type: 'faq',
      id: 'faq',
      band: 'light',
      heading: 'Frequently asked questions',
      items: [
        {
          q: 'What engineering services does N.A. Structures provide?',
          a: 'Project coordination, 3D conflict resolution (clash detection), shop drawings, structural layouts, rough-opening coordination and foundation details, all produced in-house in BIM and checked against the architectural, MEP and HVAC drawings.',
        },
        {
          q: 'What software does N.A. Structures use?',
          a: 'The engineering team models in BIM using Revit, Tekla and CADwork, at the level of detail a fabrication shop builds from.',
        },
        {
          q: 'Can engineering catch conflicts before construction?',
          a: 'Yes. For example, it caught a missing HSS column between two windows in time to amend the window order, and HVAC running through floor joists, resolved with a revised layout and an added chase, both found in the model.',
        },
        {
          q: 'What do I receive from the engineering?',
          a: 'A coordinated 3D model, a clash-resolution record, shop drawings, the wall, floor, roof and steel layouts, rough-opening and nailing schedules, and the foundation details.',
        },
      ],
    },
  ],
};

export default engineeringPage;
