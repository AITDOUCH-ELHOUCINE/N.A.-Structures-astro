import type { PageContent } from './types';

export const projectLakeEriePage: PageContent = {
  meta: {
    title: 'Lake Erie Residence: Documented Steel-and-Wood Frame | N.A. Structures',
    description:
      'A documented Ontario lakefront residence: integrated steel-and-wood structure coordinated in BIM and fabricated off-site for a tight shoreline site.',
  },
  hero: {
    id: 'hero',
    headline: 'A shoreline residence where the structure had to <em>earn its place</em>.',
    subhead:
      'On Lake Erie, Ontario, the frame had to carry complex geometry on a constrained lakefront site — coordinated in BIM, fabricated off-site, and raised as a single accountable package.',
    primaryCta: { label: 'Start a project', href: '/start-a-project' },
    secondaryCta: { label: 'All projects', href: '/projects' },
    image: '/media/images/Green-Project-Mulmur-Ontario-ext-p-1600.jpeg',
    imageAlt: 'Lake Erie Ontario residence',
  },
  answer:
    "The Lake Erie residence is one of N.A. Structures' most documented builds: an integrated steel-and-wood structural package for a shoreline home in Ontario, modeled to fabrication detail, clash-checked against architecture and services, and delivered ready to erect.",
  sections: [
    {
      type: 'text',
      id: 'story',
      band: 'dark',
      heading: 'Lakeshore geometry, no room for field improvisation.',
      body: 'The architecture asked for spans and openings that timber alone could not carry cleanly. Steel had to meet wood at dozens of interfaces, on a site with limited laydown and a weather window that punished delay. The structure was resolved in the model first, then fabricated under one roof.',
      image: '/media/images/LakeHuronMI_0560-p-1600.jpg',
      imageAlt: 'Lakefront structure under construction',
    },
    {
      type: 'cards',
      id: 'facts',
      band: 'light',
      heading: 'Project facts',
      items: [
        { title: 'Market', body: 'American East / Ontario shoreline' },
        { title: 'System', body: 'Hybrid structural steel and engineered wood' },
        { title: 'Method', body: 'BIM coordination, ISO 9001 off-site fabrication' },
        { title: 'Record', body: 'Among the most photographed builds in the library' },
      ],
    },
    {
      type: 'text',
      id: 'approach',
      band: 'dark',
      heading: 'One model from desk to crane pick.',
      body: 'Revit, Tekla and CADwork fed a single coordinated model. Shop drawings, layouts and sequences came from that source, so the crew raised a package that already fit instead of reconciling suppliers on the shoreline.',
    },
    {
      type: 'cta',
      id: 'cta',
      band: 'dark',
      heading: 'Building on a constrained site?',
      body: 'Tell us the region, scale and timeline. We’ll tell you whether the structure can come as one package.',
      primaryCta: { label: 'Start a project', href: '/start-a-project' },
      secondaryCta: { label: 'Read Lake Michigan', href: '/projects/lake-michigan' },
      image: '/media/images/Green-Project-Mulmur-Ontario-ext-p-1600.jpeg',
    },
  ],
};

export default projectLakeEriePage;
