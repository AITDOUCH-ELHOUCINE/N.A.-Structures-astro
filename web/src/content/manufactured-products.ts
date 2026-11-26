import type { PageContent } from './types';

export const manufacturedProductsPage: PageContent = {
  meta: {
    title: 'Manufactured Structural Products: Floors, Walls, Roofs, Steel & Lumber | N.A. Structures',
    description:
      'Pre-engineered, off-site structural components: floors, walls, roofs, and structural steel and lumber, fabricated as one coordinated framing package for complex residences.',
  },
  hero: {
    id: 'hero',
    headline: 'The whole frame, fabricated as <em>one package</em>.',
    subhead:
      'Floors, walls, roofs, and the structural steel and lumber that tie them together. We engineer all of it in the same model and fabricate it in the same facility, from sill plate to ridge, and deliver it ready to erect.',
    primaryCta: { label: 'Start a project', href: '/start-a-project' },
    image: '/media/images/steel-and-lumber-p-1600.jpeg',
    imageAlt: 'Structural steel and lumber package',
  },
  answer:
    'N.A. Structures manufactures a complete residential structural package: engineered floor systems, wall and partition systems, roof structures, and the structural steel and lumber that tie them together. It coordinates all of it in one BIM model and fabricates it in one facility, delivered as a labeled, sequenced framing package.',
  sections: [
    {
      type: 'text',
      id: 'system',
      band: 'dark',
      heading: 'A framing package, coordinated as one structure',
      body: 'Most projects assemble their structure from separate suppliers: a steel fabricator here, a truss plant there, lumber from a yard, then reconcile the gaps on site. We fabricate all of it from one model: structural steel, dimensional and engineered lumber, and every framing component from sill plates to rafters and trusses. It arrives as a system, labeled and sequenced, so the crew assembles a package that already fits together instead of a parts order that has to be made to fit.',
    },
    {
      type: 'cards',
      id: 'included',
      band: 'light',
      heading: "What's in the package",
      intro: 'A full structural framing package from N.A. Structures includes:',
      items: [
        {
          title: 'Structural steel',
          body: 'Fabricated to carry the spans, cantilevers and loads the design demands.',
        },
        {
          title: 'Floor systems',
          body: 'Joists and trusses, laid out and coordinated with the services.',
        },
        {
          title: 'Wall and partition systems',
          body: 'Framed around the openings and the trades inside them.',
        },
        {
          title: 'Roof structures',
          body: 'Rafters, joists and trusses, modeled to the architecture.',
        },
        {
          title: 'Dimensional and engineered lumber',
          body: 'For the framing, from sill plates to rafters.',
        },
        {
          title: 'Layouts and schedules',
          body: 'The layouts, rough openings and nailing schedules the crew builds from.',
        },
      ],
    },
    {
      type: 'links',
      id: 'products',
      band: 'dark',
      heading: 'Four product lines, one structure',
      items: [
        {
          title: 'Floors',
          body: 'Engineered floor systems. Joists and trusses, sized and laid out in the model, coordinated with the services that run through them.',
          href: '/floors',
          image: '/media/images/floor_hero-p-1600.jpeg',
        },
        {
          title: 'Walls',
          body: 'Wall and partition systems, framed around the openings and the trades inside them.',
          href: '/walls',
          image: '/media/images/wall2024-p-1600.jpeg',
        },
        {
          title: 'Roofs',
          body: 'Roof structures. Rafters, joists and trusses, modeled to the architecture.',
          href: '/roof',
          image: '/media/images/roof2024-p-1080.jpeg',
        },
        {
          title: 'Steel & Lumber',
          body: 'Structural steel and the dimensional and engineered lumber that complete the frame.',
          href: '/steel-lumber',
          image: '/media/images/steel-and-lumber-p-1600.jpeg',
        },
      ],
    },
    {
      type: 'text',
      id: 'why',
      band: 'light',
      heading: 'Why one package',
      body: 'When the whole frame comes from one model and one facility, the floor meets the wall meets the steel the way it did in the model. There is one party accountable for the fit, one schedule for the structure, and one quality system behind all of it. The coordination that used to happen on your site happens at our desk.',
    },
    {
      type: 'cta',
      id: 'cta',
      band: 'dark',
      heading: "See how it's engineered",
      body: 'Follow the engineering and method behind the package, or start a project.',
      primaryCta: { label: "See how it's engineered", href: '/engineering' },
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
          q: 'What does N.A. Structures manufacture?',
          a: 'Four coordinated product lines: floors (joists and trusses), walls and partitions, roofs (rafters, joists and trusses), and structural steel and lumber. Together they form a complete framing package from sill plate to ridge.',
        },
        {
          q: 'What is included in a framing package?',
          a: 'Structural steel, floor systems, wall and partition systems, roof structures, dimensional and engineered lumber, and the layouts, rough openings and nailing schedules the crew builds from.',
        },
        {
          q: 'Does N.A. Structures supply both steel and wood?',
          a: 'Yes. Its steel shop and wood production run under one roof, so one team fabricates and coordinates structural steel and dimensional and engineered lumber in one model.',
        },
      ],
    },
  ],
};

export default manufacturedProductsPage;
