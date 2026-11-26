import type { PageContent } from './types';

export const forWhomPage: PageContent = {
  meta: {
    title: "For Architects, Builders and Owner's Representatives | N.A. Structures",
    description:
      "A structural partner that speaks to how you carry the risk. Architects, general contractors and owner's representatives each get the proof their decision needs.",
  },
  hero: {
    id: 'hero',
    headline: 'Built around how <em>you</em> carry the risk.',
    subhead:
      "An architect, a general contractor and an owner's representative each judge a structural partner by different evidence. Each one has a page built around theirs.",
    primaryCta: { label: 'Start a project', href: '/start-a-project' },
    image: '/media/images/Quebec-Conference-Centre--p-1600.jpeg',
    imageAlt: 'Large-scale structural project',
  },
  answer:
    "N.A. Structures works with three kinds of buyer on a complex residence: architects, who need their design built as drawn; general contractors, who need a structural scope that erects on schedule; and owner's representatives, who need verifiable capacity before recommending a partner.",
  sections: [
    {
      type: 'links',
      id: 'readers',
      band: 'dark',
      heading: 'The readers',
      items: [
        {
          title: 'Architects',
          body: "The risk you carry is a design value-engineered into something you didn't draw. What we show you is complex geometry built as modeled, and the coordination that made it buildable.",
          href: '/for-architects',
          image: '/media/images/Green-Project-Mulmur-Ontario-ext-p-1600.jpeg',
        },
        {
          title: 'General contractors',
          body: 'The risk you carry is a structural scope that lands late and fights you on site. What we show you is tonnage, timeline and field hours on comparable builds, delivered on a fixed cost.',
          href: '/for-builders',
          image: '/media/images/FreemanColorado1-p-1600.jpeg',
        },
        {
          title: "Owner's representatives",
          body: "The risk you carry is attaching your name to a partner who can't prove capacity. What we show you is certifications, scale and documented delivery.",
          href: '/for-owners-representatives',
          image: '/media/images/LakeHuronMI_0560-p-1600.jpg',
        },
      ],
    },
    {
      type: 'cta',
      id: 'cta',
      band: 'dark',
      heading: 'Start a project',
      body: 'Tell us your role, region, scale and timeline.',
      primaryCta: { label: 'Start a project', href: '/start-a-project' },
      image: '/media/images/Quebec-Conference-Centre--p-1600.jpeg',
    },
    {
      type: 'faq',
      id: 'faq',
      band: 'dark',
      heading: 'Frequently asked questions',
      items: [
        {
          q: 'Who does N.A. Structures work with?',
          a: "Architects, general contractors and owner's representatives on architecturally complex residences. Each has a dedicated page that addresses the specific risk they carry and the proof they need.",
        },
      ],
    },
  ],
};

export default forWhomPage;
