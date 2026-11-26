import type { PageContent } from './types';

export const ourMethodPage: PageContent = {
  meta: {
    title: 'Our Method | BIM Coordination and Off-Site Fabrication | N.A. Structures',
    description:
      'How N.A. Structures de-risks complex residential structures: structural design in BIM, clash detection, ISO 9001 off-site fabrication, and sequenced erection. The full process, stage by stage.',
  },
  hero: {
    id: 'hero',
    headline:
      "Your structure is resolved <em>in the model</em> before it's cut in the shop.",
    subhead:
      'Every project runs through full BIM coordination, at the level of detail a shop fabricates from. We find the conflicts between structure, architecture and services and resolve them in 3D, while a fix still costs an email and not a field change.',
    primaryCta: { label: 'Start a project', href: '/start-a-project' },
    image: '/media/images/MountainVillage_1.jpeg',
    imageAlt: 'Steel-and-wood structure under construction',
  },
  answer:
    'N.A. Structures runs every residential structure through four stages: structural design in BIM, coordination and clash detection, off-site fabrication under ISO 9001, and sequenced delivery and erection. The model is the single source, so the shop drawings, layouts and quantities all come from it and stay in step when the design changes.',
  sections: [
    {
      type: 'text',
      id: 'why',
      band: 'dark',
      heading: 'Why we work this way',
      body: 'A complex residence is really three projects competing for the same space: the architecture, the structure and the services. Most of the time they are drawn by different people, priced by different suppliers, and reconciled by whoever is on the site when the conflict shows up. We built our process to settle those conflicts in one model, before the first piece of steel is ordered. One team carries the project from the model to the raised frame, so there is no gap where a drawing gets handed off and a detail gets lost.',
      image: '/media/images/building.png',
      imageAlt: 'Coordinated steel-and-wood residential frame',
    },
    {
      type: 'text',
      id: 'problem',
      band: 'light',
      heading: 'Most structural trouble is coordination trouble.',
      body: "A complex residence rarely fails because the engineering was wrong. It fails because the steel shop drawings, the truss layout and the architect's details were never reconciled until the pieces were already on the truck. By then every fix is a field fix: a stop-work, an RFI, a change order, a crew standing around. Field fixes cost weeks, and weeks on a high-end residence cost real money and real goodwill.",
    },
    {
      type: 'steps',
      id: 'process',
      band: 'dark',
      heading: 'The four stages',
      intro:
        'Every project moves through the same four stages. Nothing advances to the next stage until the one before it is clean.',
      items: [
        {
          title: 'Structural design in BIM',
          body: 'We model the full structure, every beam, column, header, joist and truss, together with its connections, embeds and load paths. The structure is modeled alongside the architecture, so the engineering serves the design instead of fighting it. We model to the level of detail a shop fabricates from, which means the model carries real connections and real tolerances, not placeholder geometry.',
          receive: 'a coordinated 3D model of the full structure, steel and wood together.',
        },
        {
          title: 'Coordination and clash detection',
          body: 'We federate the structural model with the architectural drawings and the inputs from the MEP and HVAC trades and the window and door suppliers, then run clash detection across all of it. Hard clashes (two things in the same space), clearance problems, and buildability conflicts all surface in the model. We resolve each one and re-run until the model is clean. Real examples from our projects: a bolt-and-plate clearance problem at the ceiling, resolved by adjusting a column height before fabrication; a missing HSS column allowance between two windows, caught in time to amend the window order; HVAC running through the floor joists, resolved with a revised joist layout and an added chase; a toilet wall-mount landing on a stud, resolved by reframing the wall in the model.',
          receive: 'a clash-free model and a record of the conflicts resolved.',
        },
        {
          title: 'Fabrication off-site under ISO 9001',
          body: 'The steel is fabricated in our steel shop and the floor, wall and roof systems are built in our wood production, both under one {{facts.facilitySqFt}} sq ft roof and both driven by the same model. Shop drawings come straight from the model, so what the shop builds and what the engineer approved are the same geometry. Every component is measured against the model and checked under our ISO 9001 quality system before it ships, in a controlled environment where tolerances are held instead of chased on an exposed site.',
          receive: 'the fabricated steel and wood systems, labeled and quality-checked.',
        },
        {
          title: 'Sequenced delivery and erection',
          body: 'Components leave the plant labeled and loaded in crane-pick order, so the general contractor raises the frame in sequence. Panelized assemblies shorten the time the structure is exposed to weather and cut the field labor to a known number. The layouts the crew builds from come from the same model everything else did.',
          receive: 'delivery in erection sequence, with the layouts to build from.',
        },
      ],
    },
    {
      type: 'cards',
      id: 'bim',
      band: 'light',
      heading: 'BIM is the structure built once, digitally, before it is built for real.',
      intro:
        'A BIM model is not a rendering. It is the whole structure, modeled once, with every part carrying its real geometry and its real data. That single model is what makes the rest of the process hold together:',
      items: [
        {
          title: 'Three tools, one model',
          body: 'Architecture and coordination in Revit, steel detailing in Tekla, wood systems in CADwork, all federated into one coordinated model.',
        },
        {
          title: 'Clash detection',
          body: 'Run against the architecture, the MEP, the HVAC and the window and door suppliers, over and over, until the model is clean.',
        },
        {
          title: 'Shop drawings from the model',
          body: 'The drawings the shop fabricates from are generated from the model, so the fabricated part matches the approved geometry.',
        },
        {
          title: 'Layouts from the model',
          body: 'Wall, floor, roof and steel layouts, with recessed lighting, elevator details, interior doors, rough openings and nailing schedules.',
        },
        {
          title: 'Quantities and mill orders from the model',
          body: 'The steel and lumber ordered match the structure, not an estimate.',
        },
      ],
    },
    {
      type: 'text',
      id: 'deliverables',
      band: 'dark',
      heading: 'What you receive at each stage',
      body: 'The work is visible, not a black box. Across the four stages you get the coordinated model, the clash-resolution record, the shop drawings, the wall, floor, roof and steel layouts, the fabricated steel and wood systems, and a sequenced delivery with the layouts your crew builds from. Because the model is the single source, a change made once updates the drawings, the layouts and the quantities together. One change, one place, everything downstream stays in step.',
    },
    {
      type: 'text',
      id: 'iso',
      band: 'light',
      heading: 'What the certification actually changes.',
      body: 'ISO 9001 is an audited quality system behind every component: documented procedures, traceability from order to as-built, and consistency that holds whoever is on shift. For your project it means the structure you signed off in the model is the structure that arrives, built to a standard that is checked rather than assumed.',
    },
    {
      type: 'text',
      id: 'cost',
      band: 'dark',
      heading: 'The number you approve is the number you build to.',
      body: 'We price the structure as a fixed cost once the model is resolved. The coordination work that removes the conflicts also removes most of the reasons a structural budget moves after it is set. Fewer field fixes means fewer change orders, and fewer change orders means the estimate and the final number look alike.',
    },
    {
      type: 'text',
      id: 'proof',
      band: 'light',
      heading: 'Coordination is why Lake Michigan went up 10 months early.',
      body: "130,000 pounds of steel through a complex timber frame, on an exposed lakefront site, delivered ten months ahead of the general contractor's original estimate. Every week of that gain was engineered in the model before it was built in the shop.",
      cta: { label: 'Read the build', href: '/projects/lake-michigan' },
    },
    {
      type: 'cta',
      id: 'cta',
      band: 'dark',
      heading: 'Start a project',
      body: 'Tell us what you are building. We will tell you whether we are the right structural partner.',
      primaryCta: { label: 'Start a project', href: '/start-a-project' },
      secondaryCta: { label: 'Read the Lake Michigan build', href: '/projects/lake-michigan' },
      image: '/media/images/FreemanColorado1-p-1600.jpeg',
    },
    {
      type: 'faq',
      id: 'faq',
      band: 'light',
      heading: 'Frequently asked questions',
      items: [
        {
          q: 'How does N.A. Structures reduce construction risk?',
          a: 'By resolving the structure in a 3D BIM model before fabrication. It catches the conflicts between steel, wood, architecture and services at the desk instead of the field, so the model the client approves is the structure that gets built.',
        },
        {
          q: 'What is BIM coordination in residential construction?',
          a: 'It converts the 2D architectural plans into a 3D model and runs clash detection against the architecture, MEP, HVAC and the window and door suppliers, resolving interferences before anything is fabricated or ordered.',
        },
        {
          q: 'What software does N.A. Structures use?',
          a: 'Revit for architecture and coordination, Tekla for steel detailing, and CADwork for the wood systems, federated into one model at the level of detail a shop fabricates from.',
        },
        {
          q: 'Is the structure built on site or off site?',
          a: 'Off site, in a {{facts.facilitySqFt}} sq ft ISO 9001 facility, then delivered labeled and in erection sequence, which shortens site time and reduces weather exposure.',
        },
      ],
    },
  ],
};

export default ourMethodPage;
