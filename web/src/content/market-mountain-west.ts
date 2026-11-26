import type { PageContent } from './types';

export const marketMountainWestPage: PageContent = {
  meta: {
    title: 'Mountain West Structural Systems: Colorado, Utah, Montana, Wyoming | N.A. Structures',
    description:
      'Integrated steel-and-wood structures for high-altitude residences across Colorado, Utah, Montana and Wyoming. Coordinated for snow load, access and short build seasons.',
  },
  hero: {
    id: 'hero',
    headline: 'Structures built for altitude, snow load and a <em>short season</em>.',
    subhead:
      'Across Colorado, Utah, Montana and Wyoming, we deliver hybrid steel-and-wood frames coordinated in BIM and fabricated off-site — so the raise fits the mountain calendar, not the other way around.',
    primaryCta: { label: 'Start a Mountain West project', href: '/start-a-project' },
    image: '/media/images/FreemanColorado1-p-1600.jpeg',
    imageAlt: 'Mountain West residential structure',
  },
  answer:
    'N.A. Structures serves the Mountain West (Colorado, Utah, Montana, Wyoming) with integrated steel-and-wood structural systems for complex residences. High-altitude loads, limited access and compressed seasons drive the method: model deeply, fabricate off-site, deliver in erection sequence. Documented in the Telluride cluster (Lusk + Freeman).',
  sections: [
    {
      type: 'text',
      id: 'conditions',
      band: 'dark',
      heading: 'The mountain decides the window. We decide the frame before it opens.',
      body: 'Snow country and steep access leave little margin for field fixes. We design the structure and its delivery around altitude loads, site reach and the weeks you actually have to erect — then fabricate the package where tolerances hold.',
      image: '/media/images/MountainVillage_1.jpeg',
      imageAlt: 'Mountain steel-and-wood frame',
    },
    {
      type: 'links',
      id: 'projects',
      band: 'light',
      heading: 'Projects in the region',
      items: [
        {
          title: 'Telluride, Colorado (Lusk + Freeman)',
          body: 'Mountain residences with hybrid frames sequenced for a short season.',
          href: '/projects/telluride',
          image: '/media/images/FreemanColorado1-p-1600.jpeg',
        },
      ],
    },
    {
      type: 'text',
      id: 'lead',
      band: 'dark',
      heading: 'A named path into the region.',
      body: 'Start a project with your Mountain West region selected — the inquiry routes to the lead covering the West so you reach someone who knows altitude builds, not a generic inbox.',
    },
    {
      type: 'cta',
      id: 'cta',
      band: 'dark',
      heading: 'Start a Mountain West project',
      body: 'Role, region, scale and the season you have to hit.',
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
          q: 'Does N.A. Structures build for high-altitude sites?',
          a: 'Yes. Mountain West projects are designed for snow load, access constraints and compressed erection windows, with off-site fabrication to protect the raise.',
        },
        {
          q: 'Where has N.A. Structures delivered in the Mountain West?',
          a: 'Documented work includes the Telluride, Colorado cluster (Lusk + Freeman residences).',
        },
      ],
    },
  ],
};

export default marketMountainWestPage;
