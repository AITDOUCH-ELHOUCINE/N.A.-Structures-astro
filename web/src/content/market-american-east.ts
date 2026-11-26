import type { PageContent } from './types';

export const marketAmericanEastPage: PageContent = {
  meta: {
    title: 'Off-Site Structural Systems for Premium Homes in the American East | N.A. Structures',
    description:
      'Integrated steel-and-wood structural systems for complex residences across New York, New Jersey, Pennsylvania, New England and Long Island. Coordinated in BIM, built off-site.',
  },
  hero: {
    id: 'hero',
    headline:
      "Structural systems for the American East's <em>most demanding residences</em>.",
    subhead:
      "From Long Island to New England, we partner with the architects and builders behind the region's most complex premium residences, delivering integrated steel-and-wood structures that arrive on spec and ahead of schedule.",
    primaryCta: { label: 'Start a project in the East', href: '/start-a-project' },
    image: '/media/images/LakeHuronMI_0560-p-1600.jpg',
    imageAlt: 'Eastern North America lakefront residence',
  },
  answer:
    'N.A. Structures serves the American East (New York, New Jersey, Pennsylvania, New England and Long Island) with integrated steel-and-wood structural systems for complex residences. Josh Silva leads the region, and the flagship Lake Michigan build was delivered 10 months ahead of estimate.',
  sections: [
    {
      type: 'text',
      id: 'conditions',
      band: 'dark',
      heading: "We plan for the East's specific conditions from day one.",
      body: "A waterfront build on Long Island is a different structural problem from a mountain build in Colorado. Coastal and lakefront sites, Northeast wind and snow loads, architect-driven geometry, and tight access in established neighborhoods: we design the structure and its delivery around the region's sites, codes and build windows. Off-site fabrication matters more here, where site time is expensive and the weather window is short.",
      image: '/media/images/michigan-v1.png',
      imageAlt: 'American East lakefront residence',
    },
    {
      type: 'links',
      id: 'projects',
      band: 'light',
      heading: 'Projects across the region',
      intro: 'A growing record of complex residences across the Northeast and Great Lakes:',
      items: [
        {
          title: 'Lake Michigan',
          body: '15,000 sq ft lakefront residence, 130,000 lb of steel, delivered 10 months early.',
          href: '/projects/lake-michigan',
          image: '/media/images/michigan-v1.png',
        },
        {
          title: 'Lake Erie, Ontario',
          body: 'The most documented build in the cluster.',
          href: '/projects/lake-erie',
          image: '/media/images/Green-Project-Mulmur-Ontario-ext-p-1600.jpeg',
        },
        {
          title: 'Northern Ohio',
          body: 'Descriptive copy on file.',
          href: '/projects',
          image: '/media/images/building.png',
        },
        {
          title: 'Lake Huron, Michigan',
          body: 'In construction.',
          href: '/projects',
          image: '/media/images/LakeHuronMI_0560-p-1600.jpg',
        },
      ],
    },
    {
      type: 'text',
      id: 'lead',
      band: 'dark',
      heading: 'Talk to the person who covers your region.',
      body: "Josh Silva leads our work across New England and the American East. When you start a project here, you reach him directly, and he knows the region's sites, codes and builders.",
    },
    {
      type: 'text',
      id: 'why',
      band: 'light',
      heading: 'Integrated steel and wood, coordinated end to end.',
      body: "The East's premium residences have long been built on traditional timber craft. What we add is the engineered integration of structural steel with wood, coordinated digitally from design to delivery. That is the capability behind the spans, cantilevers and site conditions that timber framing alone can't reach predictably.",
    },
    {
      type: 'cta',
      id: 'cta',
      band: 'dark',
      heading: 'Start a project in the East',
      body: 'Tell us your role, region, scale and timeline.',
      primaryCta: { label: 'Start a project in the East', href: '/start-a-project' },
      image: '/media/images/LakeHuronMI_0560-p-1600.jpg',
    },
    {
      type: 'faq',
      id: 'faq',
      band: 'light',
      heading: 'Frequently asked questions',
      items: [
        {
          q: 'Who leads N.A. Structures in the American East?',
          a: 'Josh Silva leads the work across New England and the American East. Projects started in the region reach him directly.',
        },
        {
          q: 'Does N.A. Structures build for Northeast coastal and lakefront sites?',
          a: "Yes. It designs the structure and its delivery around the region's coastal and lakefront sites, Northeast wind and snow loads, and architect-driven geometry.",
        },
      ],
    },
  ],
};

export default marketAmericanEastPage;
