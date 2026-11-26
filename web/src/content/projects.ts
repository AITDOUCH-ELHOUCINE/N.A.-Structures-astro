import type { PageContent } from './types';

export const projectsPage: PageContent = {
  meta: {
    title: 'Projects: Complex Residential Structures, Documented | N.A. Structures',
    description:
      'A documented record of integrated steel-and-wood residential structures: scope, constraint and measured result for each build. Filter by region and structural challenge.',
  },
  hero: {
    id: 'hero',
    headline: 'The record is <em>the argument</em>.',
    subhead:
      'Every project here is a solved structural problem, documented with its scope, the constraint it had to clear, and the measured result. Filter by region or by challenge.',
    primaryCta: { label: 'Start a project', href: '/start-a-project' },
    image: '/media/images/michigan-v1.png',
    imageAlt: 'Lake Michigan residence',
  },
  answer:
    "N.A. Structures' project record documents complex residential structures by scope, constraint and measured result. The flagship Lake Michigan build integrated 130,000 lb of structural steel into a complex timber frame and was delivered 10 months ahead of the original estimate.",
  sections: [
    {
      type: 'text',
      id: 'filter',
      band: 'dark',
      heading: 'Filtering',
      body: 'By market (American East, Mountain West, Southwest & West) and by challenge (hybrid steel and wood, long span, difficult site, compressed schedule). Each project is its own page, so an architect can send a client a single link to a comparable build.',
    },
    {
      type: 'links',
      id: 'featured',
      band: 'light',
      heading: 'Featured builds',
      items: [
        {
          title: 'Lake Michigan',
          body: 'A 15,000 sq ft lakefront residence, 130,000 lb of structural steel through a complex timber frame, delivered 10 months early.',
          href: '/projects/lake-michigan',
          image: '/media/images/michigan-v1.png',
        },
        {
          title: 'Lake Erie, Ontario',
          body: 'Shoreline hybrid frame — among the most documented builds in the library.',
          href: '/projects/lake-erie',
          image: '/media/images/Green-Project-Mulmur-Ontario-ext-p-1600.jpeg',
        },
        {
          title: 'Telluride, Colorado (Lusk + Freeman)',
          body: 'Mountain West residences sequenced for a short season.',
          href: '/projects/telluride',
          image: '/media/images/FreemanColorado1-p-1600.jpeg',
        },
        {
          title: 'Palm Springs and Monterey, California',
          body: 'Southwest & West cluster — architect-driven hybrid frames.',
          href: '/projects/palm-springs',
          image: '/media/images/palm-springs-v2-p-1080.jpg',
        },
      ],
    },
    {
      type: 'cards',
      id: 'library',
      band: 'dark',
      heading: 'Also in the record',
      intro: 'Additional builds with photography on file; full case pages to follow:',
      items: [
        {
          title: 'Northern Ohio',
          body: 'Descriptive copy on file.',
          image: '/media/images/building.png',
        },
        {
          title: 'Lake Huron, Michigan',
          body: 'In construction; photos available.',
          image: '/media/images/LakeHuronMI_0560-p-1600.jpg',
        },
      ],
    },
    {
      type: 'cta',
      id: 'cta',
      band: 'dark',
      heading: 'Start a project',
      body: 'Planning a build of similar complexity? Tell us what you are building.',
      primaryCta: { label: 'Start a project', href: '/start-a-project' },
      image: '/media/images/michigan-v1.png',
    },
    {
      type: 'faq',
      id: 'faq',
      band: 'dark',
      heading: 'Frequently asked questions',
      items: [
        {
          q: 'Has N.A. Structures delivered complex residential projects?',
          a: 'Yes. Documented builds include a 15,000 sq ft Lake Michigan lakefront residence (130,000 lb of steel, delivered 10 months early), plus projects across the American East (Lake Erie, Northern Ohio, Lake Huron) and the Mountain West (Telluride).',
        },
      ],
    },
  ],
};

export default projectsPage;
