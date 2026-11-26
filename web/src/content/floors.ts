import type { PageContent } from './types';

export const floorsPage: PageContent = {
  meta: {
    title: 'Engineered Floor Systems: Joists and Trusses | N.A. Structures',
    description:
      'Pre-engineered floor systems. Joists and trusses sized, laid out and coordinated in BIM with services and openings, fabricated off-site for complex residences.',
  },
  hero: {
    id: 'hero',
    headline: 'Floor systems that arrive laid out, <em>ready for the framer</em>.',
    subhead:
      'Joists and trusses, engineered and sequenced in the model, coordinated with the services that run through them before anything is cut.',
    primaryCta: { label: 'Start a project', href: '/start-a-project' },
    image: '/media/images/floor_hero-p-1600.jpeg',
    imageAlt: 'Engineered floor system installation',
  },
  answer:
    "N.A. Structures' engineered floor systems use joists and trusses sized and laid out directly from the 3D model, with openings, chases and service routing planned before fabrication. The layout, rough openings and nailing schedule all come from the same model the whole structure is built in.",
  sections: [
    {
      type: 'text',
      id: 'what',
      band: 'dark',
      heading: 'What it is',
      body: 'Engineered floor framing built from joists and trusses, with the layout generated straight from the 3D structure. The openings, chases and service routing are planned in the model, not discovered on site. On a complex residence, the floor is where the plumbing, the HVAC and the structure all want the same depth, and we settle that before fabrication.',
      image: '/media/images/floor_hero-p-1600.jpeg',
      imageAlt: 'Engineered floor joist system',
    },
    {
      type: 'cards',
      id: 'included',
      band: 'light',
      heading: "What's included",
      items: [
        {
          title: 'Floor joists and trusses',
          body: 'Sized for the spans and loads in the design.',
        },
        {
          title: 'Floor layout',
          body: 'Generated from the model, with openings and chases placed.',
        },
        {
          title: 'Nailing schedule and rough openings',
          body: 'For the level, produced from the same model.',
        },
        {
          title: 'Service coordination',
          body: 'Coordination with the services (HVAC, plumbing, electrical) that run through the floor.',
        },
      ],
    },
    {
      type: 'text',
      id: 'engineering',
      band: 'dark',
      heading: 'The engineering behind it',
      body: 'We model the floor as part of the whole structure, so the joists and trusses are sized against the real loads and laid out against the real services. When HVAC wants to run where a joist sits, we catch it in the model and resolve it with a revised layout or an added chase, before the subfloor is ever down.',
    },
    {
      type: 'cards',
      id: 'why',
      band: 'light',
      heading: 'Why it matters',
      items: [
        {
          title: 'Fewer field conflicts',
          body: 'Because the service clashes are caught in the model.',
        },
        {
          title: 'Fast and flat',
          body: 'A floor that goes down fast and flat, on a layout the framer can trust.',
        },
        {
          title: 'Openings where services run',
          body: 'Openings and chases placed where the services actually run.',
        },
      ],
    },
    {
      type: 'cta',
      id: 'cta',
      band: 'dark',
      heading: 'Start a project',
      body: 'Tell us about the floor system and the structure around it.',
      primaryCta: { label: 'Start a project', href: '/start-a-project' },
      image: '/media/images/floor_hero-p-1600.jpeg',
    },
    {
      type: 'faq',
      id: 'faq',
      band: 'light',
      heading: 'Frequently asked questions',
      items: [
        {
          q: 'What are engineered floor systems?',
          a: 'Floor systems whose joists and trusses are engineered and laid out in a 3D model, so the spans, openings and service routing are resolved before fabrication instead of on site.',
        },
        {
          q: 'Do the floors coordinate with HVAC?',
          a: 'Yes. Service routing is modeled with the floor, so conflicts like HVAC through the joists are caught and resolved, with a revised layout or an added chase, before fabrication.',
        },
      ],
    },
  ],
};

export default floorsPage;
