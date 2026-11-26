import type { PageContent } from './types';

export const wallsPage: PageContent = {
  meta: {
    title: 'Engineered Wall and Partition Systems | N.A. Structures',
    description:
      'Wall and partition systems framed and coordinated in BIM with window and door openings, structural steel and the trades inside them, fabricated off-site.',
  },
  hero: {
    id: 'hero',
    headline: 'Walls and partitions, framed around the openings and <em>the services</em>.',
    subhead:
      'Wall systems coordinated in the model with window and door openings, structural steel and the trades that run inside them.',
    primaryCta: { label: 'Start a project', href: '/start-a-project' },
    image: '/media/images/wall2024-p-1600.jpeg',
    imageAlt: 'Prefabricated wall panel installation',
  },
  answer:
    "N.A. Structures' wall and partition systems are framed and coordinated in BIM with window and door openings, structural steel and the trades inside them. It checks every rough opening against supplied measurements, and generates nailing schedules from the model before anything is framed.",
  sections: [
    {
      type: 'text',
      id: 'what',
      band: 'dark',
      image: '/media/images/wall2024-p-1600.jpeg',
      imageAlt: 'Prefabricated wall panel crane set',
      heading: 'What it is',
      body: 'Wall and partition systems with the rough openings and nailing schedules generated from the 3D model. Walls are where the windows, the doors, the structural steel and the plumbing all have to coexist in the same few inches. We model every opening against the supplied window and door measurements before anything is framed or ordered.',
    },
    {
      type: 'cards',
      id: 'included',
      band: 'light',
      heading: "What's included",
      items: [
        {
          title: 'Exterior and interior framing',
          body: 'Exterior wall and interior partition framing.',
        },
        {
          title: 'Rough openings',
          body: 'Modeled against supplied window and door measurements.',
        },
        {
          title: 'Nailing schedules',
          body: 'Generated from the model.',
        },
        {
          title: 'Trade and steel coordination',
          body: 'Coordination with the structural steel and the trades inside the walls.',
        },
      ],
    },
    {
      type: 'text',
      id: 'engineering',
      band: 'dark',
      heading: 'The engineering behind it',
      body: 'The wall carries loads, holds the openings and hides the services, so we coordinate all three in the model. A wall-mount that would have landed on a stud, or an opening that would not have matched the ordered window, gets caught at the desk and resolved before the wall is framed.',
    },
    {
      type: 'cards',
      id: 'why',
      band: 'light',
      heading: 'Why it matters',
      items: [
        {
          title: 'Openings that line up',
          body: 'Because every rough opening is modeled against real measurements.',
        },
        {
          title: 'Partitions that clear the plumbing',
          body: 'Because a wall-mount on a stud gets caught at the desk.',
        },
        {
          title: 'Walls that carry the steel',
          body: 'Walls that carry the steel where the design needs it.',
        },
      ],
    },
    {
      type: 'cta',
      id: 'cta',
      band: 'dark',
      heading: 'Start a project',
      body: 'Tell us about the wall and partition systems you need.',
      primaryCta: { label: 'Start a project', href: '/start-a-project' },
      image: '/media/images/wall2024-p-1600.jpeg',
    },
    {
      type: 'faq',
      id: 'faq',
      band: 'light',
      heading: 'Frequently asked questions',
      items: [
        {
          q: 'How are window and door openings handled?',
          a: 'Every rough opening is modeled against supplied window and door measurements before framing or ordering, so the openings line up and conflicts, like a wall-mount landing on a stud, are caught in the model.',
        },
        {
          q: 'Do the walls carry structural steel?',
          a: 'Yes. The walls are coordinated with the structural steel in the model, so they carry the steel where the design needs it.',
        },
      ],
    },
  ],
};

export default wallsPage;
