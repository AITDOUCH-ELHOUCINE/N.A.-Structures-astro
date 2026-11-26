import type { PageContent } from './types';

export const projectLakeMichiganPage: PageContent = {
  meta: {
    title: 'Lake Michigan Lakefront Residence: 130,000 lb Steel, 10 Months Early | N.A. Structures',
    description:
      'How N.A. Structures integrated 130,000 lb of structural steel into a complex timber frame on a Michigan lakefront site and delivered the structure 10 months ahead of estimate.',
  },
  hero: {
    id: 'hero',
    headline: 'A 15,000 sq ft lakefront residence, delivered <em>10 months early</em>.',
    subhead:
      'A lakefront residence on the Michigan shoreline, 15,000 square feet, built around 130,000 pounds of structural steel integrated with a complex timber frame.',
    primaryCta: { label: 'Start a project', href: '/start-a-project' },
    image: '/media/images/michigan-v1.png',
    imageAlt: 'Lake Michigan lakefront residence',
  },
  answer:
    "The Lake Michigan project is a 15,000 sq ft lakefront residence built around 130,000 lb of structural steel integrated with a complex timber frame. N.A. Structures resolved the steel-to-wood connections in BIM before fabrication and delivered the structure 10 months ahead of the general contractor's original estimate.",
  sections: [
    {
      type: 'text',
      id: 'story',
      band: 'dark',
      heading: 'Steel into timber, resolved before the cut.',
      body: 'The structure had to carry 130,000 lb of steel through a complex timber frame on a lakefront site with no room for field improvisation. Connections were modeled to fabrication detail, clash-checked against architecture and services, and built off-site so the frame went up as drawn — 10 months ahead of the original estimate.',
      image: '/media/images/LakeHuronMI_0560-p-1600.jpg',
      imageAlt: 'Lakefront residence structure',
    },
    {
      type: 'cards',
      id: 'facts',
      band: 'light',
      heading: 'Project facts',
      items: [
        {
          title: 'Scope',
          body: '15,000 sq ft residence, structural system (steel and timber)',
        },
        {
          title: 'Structural steel',
          body: '130,000 lb, integrated with a complex timber frame',
        },
        {
          title: 'Site',
          body: 'Exposed lakefront, narrow weather window',
        },
        {
          title: 'Result',
          body: 'Delivered 10 months ahead of the original estimate',
        },
        {
          title: 'Market',
          body: 'American East',
        },
      ],
    },
    {
      type: 'text',
      id: 'challenge',
      band: 'dark',
      heading: 'The challenge',
      body: 'The design called for 130,000 pounds of structural steel to meet a complex timber frame on an exposed lakefront site. Alignment and sequencing left almost no margin for error, and the site gave the build a narrow weather window that made every week of field time expensive.',
      image: '/media/images/building.png',
      imageAlt: 'Complex hybrid frame under construction',
    },
    {
      type: 'text',
      id: 'approach',
      band: 'light',
      heading: 'The approach',
      body: 'We modeled the full structure in BIM and resolved every steel-to-wood interface in 3D before fabrication. We built the system off-site in our facility, checked it against the model under our ISO 9001 quality system, and delivered it to the shoreline in assembly sequence, which kept the on-site work short and controlled.',
      image: '/media/images/MountainVillage_1.jpeg',
      imageAlt: 'Coordinated steel-and-wood structure',
    },
    {
      type: 'text',
      id: 'result',
      band: 'dark',
      heading: 'The result',
      body: "The structure was delivered ten months ahead of the general contractor's original estimate, on spec, with the steel and wood meeting exactly as modeled. The narrow weather window stopped being a risk because the frame spent very little time open to it.",
    },
    {
      type: 'text',
      id: 'moment',
      band: 'light',
      heading: 'The moment that mattered',
      body: 'The project turned on coordination. We resolved the structural conflicts in the model rather than on the site, so the builder got a predictable raise instead of a problem to solve under pressure. That is the whole argument for the method, built once in full.',
    },
    {
      type: 'cta',
      id: 'cta',
      band: 'dark',
      heading: 'Planning a project of similar complexity?',
      body: 'Tell us what you are building.',
      primaryCta: { label: 'Start a project', href: '/start-a-project' },
      secondaryCta: { label: 'More projects', href: '/projects' },
      image: '/media/images/michigan-v1.png',
    },
    {
      type: 'faq',
      id: 'faq',
      band: 'light',
      heading: 'Frequently asked questions',
      items: [
        {
          q: 'How much steel was in the Lake Michigan residence?',
          a: '130,000 pounds of structural steel, integrated into a complex timber frame on an exposed lakefront site.',
        },
        {
          q: 'How much time did off-site fabrication save?',
          a: "The structure was delivered 10 months ahead of the general contractor's original estimate, by resolving the structure in the model and fabricating it off-site.",
        },
      ],
    },
  ],
};

export default projectLakeMichiganPage;
