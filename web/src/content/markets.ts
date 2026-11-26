import type { PageContent } from './types';

export const marketsPage: PageContent = {
  meta: {
    title: 'Markets We Serve: Complex Residential Structures Across North America | N.A. Structures',
    description:
      'N.A. Structures builds complex residential structures across North America, from the American East to the Mountain West, the Southwest and Québec, with a named lead in every market.',
  },
  hero: {
    id: 'hero',
    headline: 'Complex residential structures, <em>across North America</em>.',
    subhead:
      "We build for complex residential projects from the American East to the Mountain West, the Southwest and our home base in Québec. Wherever we work, we know the region's sites, codes and build season, and you reach a named lead who covers it.",
    primaryCta: { label: 'Start a project', href: '/start-a-project' },
    image: '/media/images/palm-springs-v2-p-1080.jpg',
    imageAlt: 'Southwest residential structure',
  },
  answer:
    'N.A. Structures builds complex residential structures across North America: the American East (New York, New Jersey, Pennsylvania, New England, Long Island), the Mountain West (Utah, Montana, Wyoming, Colorado), the Southwest and West (Texas, Arizona, California), Québec and Eastern Canada, and international projects including the Caribbean. Each market has a named lead.',
  sections: [
    {
      type: 'text',
      id: 'knowledge',
      band: 'dark',
      heading: 'We know the markets we build in',
      body: 'A waterfront build on Long Island is a different structural problem from a mountain build in Colorado or a desert build in Arizona. Coastal and lakefront sites, Northeast wind and snow loads, high-altitude snow country, tight access in established neighborhoods: we design the structure and its delivery around the conditions of the region it is going to. Off-site fabrication travels well, and the coordination that removes the site risk matters most where site time is expensive.',
      image: '/media/images/FreemanColorado1-p-1600.jpeg',
      imageAlt: 'Mountain West residential structure under construction',
    },
    {
      type: 'links',
      id: 'regions',
      band: 'light',
      heading: 'The regions we serve',
      items: [
        {
          title: 'American East',
          body: 'New York, New Jersey, Pennsylvania, New England and Long Island. Coastal and lakefront sites, Northeast wind and snow loads. Lead: Josh Silva.',
          href: '/markets/american-east',
          image: '/media/images/LakeHuronMI_0560-p-1600.jpg',
        },
        {
          title: 'Mountain West',
          body: 'Utah, Montana, Wyoming and Colorado. High-altitude builds and heavy snow loads, with build windows set by the mountain season. Delivered: Telluride, Colorado.',
          href: '/markets/mountain-west',
          image: '/media/images/FreemanColorado1-p-1600.jpeg',
        },
        {
          title: 'Southwest and West',
          body: 'Texas, Arizona and California. Delivered: Palm Springs and Monterey, California.',
          href: '/markets/southwest-west',
          image: '/media/images/palm-springs-v2-p-1080.jpg',
        },
        {
          title: 'Québec and Eastern Canada',
          body: 'Our home base. In-house engineering and fabrication in Lévis, Québec, serving Québec and Ontario. Leads: Nicolas Auger (Québec), Dawn Canning (Ontario).',
          href: '/about',
          image: '/media/images/Quebec-Conference-Centre--p-1600.jpeg',
        },
        {
          title: 'International',
          body: 'Projects beyond North America, including the Caribbean. Lead: Lorne Kelly.',
          href: '/start-a-project',
          image: '/media/images/Green-Project-Mulmur-Ontario-ext-p-1600.jpeg',
        },
      ],
    },
    {
      type: 'cards',
      id: 'leads',
      band: 'dark',
      heading: 'A named lead in every market',
      intro: 'You reach a person who knows your region, not a generic inbox:',
      items: [
        { title: 'Josh Silva', body: 'New England / USA' },
        { title: 'Nicolas Auger', body: 'Québec' },
        { title: 'Dawn Canning', body: 'Ontario / USA' },
        { title: 'Lorne Kelly', body: 'International / USA' },
      ],
    },
    {
      type: 'text',
      id: 'why',
      band: 'light',
      heading: "The structure is designed for where it's going.",
      body: 'We plan the structure and its delivery around the region from day one: the loads it has to carry, the codes it has to meet, the sites it has to reach, and the window it has to be built in. The same off-site process works everywhere, and what changes is what we design it to withstand.',
    },
    {
      type: 'cta',
      id: 'cta',
      band: 'dark',
      heading: 'Start a project',
      body: 'Tell us your region, scale and timeline.',
      primaryCta: { label: 'Start a project', href: '/start-a-project' },
      image: '/media/images/palm-springs-v2-p-1080.jpg',
    },
    {
      type: 'faq',
      id: 'faq',
      band: 'light',
      heading: 'Frequently asked questions',
      items: [
        {
          q: 'Which regions does N.A. Structures serve?',
          a: 'The American East, the Mountain West, the Southwest and West, Québec and Eastern Canada, and international projects including the Caribbean. It fabricates in Lévis, Québec, and delivers across North America and beyond.',
        },
        {
          q: 'Who leads each region?',
          a: 'Josh Silva (New England / USA), Nicolas Auger (Québec), Dawn Canning (Ontario / USA), and Lorne Kelly (International / USA).',
        },
        {
          q: 'Does N.A. Structures build outside Québec?',
          a: "Yes. It fabricates in Lévis, Québec, and delivers across North America and internationally, designing each structure and its delivery around the region's sites, codes and build season.",
        },
      ],
    },
  ],
};

export default marketsPage;
