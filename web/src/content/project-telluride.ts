import type { PageContent } from './types';

export const projectTelluridePage: PageContent = {
  meta: {
    title: 'Telluride, Colorado: Mountain Steel-and-Wood Structures | N.A. Structures',
    description:
      'Mountain West residences in Telluride (Lusk + Freeman): high-altitude steel-and-wood frames coordinated for snow load, access and a short build season.',
  },
  hero: {
    id: 'hero',
    headline: 'Mountain frames that arrive ready for a <em>short season</em>.',
    subhead:
      'In Telluride, Colorado, altitude, snow load and access set the schedule. The Lusk and Freeman builds show how an integrated steel-and-wood package, fabricated off-site, protects the raise when the weather window is narrow.',
    primaryCta: { label: 'Start a project', href: '/start-a-project' },
    secondaryCta: { label: 'Mountain West market', href: '/markets/mountain-west' },
    image: '/media/images/FreemanColorado1-p-1600.jpeg',
    imageAlt: 'Telluride Colorado residential structure under construction',
  },
  answer:
    'The Telluride cluster (Lusk + Freeman) covers mountain residences in Colorado where N.A. Structures delivered integrated steel-and-wood frames coordinated for high-altitude loads and sequenced for a compressed erection window.',
  sections: [
    {
      type: 'text',
      id: 'story',
      band: 'dark',
      heading: 'Altitude decides the calendar. The model decides the frame.',
      body: 'Mountain sites punish late steel and field fixes. We modeled the hybrid structure against architecture and services, fabricated components under ISO 9001, and delivered in crane-pick order so the general contractor could raise through the open weeks instead of inventing the fit on a slope.',
      image: '/media/images/MountainVillage_1.jpeg',
      imageAlt: 'Mountain steel-and-wood frame',
    },
    {
      type: 'cards',
      id: 'facts',
      band: 'light',
      heading: 'Project facts',
      items: [
        { title: 'Market', body: 'Mountain West — Telluride, Colorado' },
        { title: 'Cluster', body: 'Lusk + Freeman residences' },
        { title: 'Constraint', body: 'High-altitude snow load, limited access, short season' },
        { title: 'System', body: 'Structural steel integrated with engineered wood' },
      ],
    },
    {
      type: 'text',
      id: 'approach',
      band: 'dark',
      heading: 'Fabricate where tolerances hold. Erect where the season allows.',
      body: 'Shop-level BIM meant connections were proven before the truck left Québec. On site, labeled assemblies shortened exposure time — the difference between a controlled raise and a winter problem.',
    },
    {
      type: 'cta',
      id: 'cta',
      band: 'dark',
      heading: 'Building in the mountains?',
      body: 'Bring the drawings and the season you have to hit.',
      primaryCta: { label: 'Start a project', href: '/start-a-project' },
      image: '/media/images/FreemanColorado1-p-1600.jpeg',
    },
  ],
};

export default projectTelluridePage;
