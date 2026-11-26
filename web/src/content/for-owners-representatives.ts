import type { PageContent } from './types';

export const forOwnersRepresentativesPage: PageContent = {
  meta: {
    title: "For Owner's Representatives: Verifiable Structural Capacity | N.A. Structures",
    description:
      "For owner's representatives vetting a structural partner on a complex residence: certifications, documented delivery and a single accountable party for the whole frame.",
  },
  hero: {
    id: 'hero',
    headline:
      'Capacity you can verify, before you put your name on <em>the recommendation</em>.',
    subhead:
      "When you advise an owner on who builds the structure of a complex residence, you need proof you can check: certifications, documented delivery, and a single accountable party for the whole frame.",
    primaryCta: { label: 'Start a project', href: '/start-a-project' },
    image: '/media/images/LakeHuronMI_0560-p-1600.jpg',
    imageAlt: 'Lakefront residence under construction',
  },
  answer:
    "For owner's representatives, N.A. Structures offers structural capacity you can verify: one accountable party for the whole frame, engineered and fabricated in-house under ISO 9001 in a {{facts.facilitySqFt}} sq ft facility, with documented delivery (the Lake Michigan residence, 10 months early) you can check before recommending.",
  sections: [
    {
      type: 'text',
      id: 'problem',
      band: 'dark',
      heading: 'Your reputation rides on the partners you recommend.',
      body: 'On a high-end residence, a structural problem, a blown schedule, a budget overrun, a safety issue, comes back to the person who made the introduction. Generalists and fragmented supply chains are hard to vet and harder to hold accountable once something slips, because no single party owns the outcome.',
    },
    {
      type: 'text',
      id: 'how',
      band: 'light',
      heading: 'One party, accountable and certified.',
      body: 'We engineer and fabricate the entire structure in-house, under ISO 9001 quality management, in a {{facts.facilitySqFt}} sq ft facility. One contract, one model, one party responsible from design to erected frame. That is what makes a partner easy to vouch for, and easy to hold to a standard.',
      image: '/media/images/about-1.jpg',
      imageAlt: 'N.A. Structures team and facility',
    },
    {
      type: 'cards',
      id: 'get',
      band: 'dark',
      heading: 'What you get',
      items: [
        {
          title: 'Single accountable party',
          body: 'A single accountable party for the whole structural scope.',
        },
        {
          title: 'ISO 9001:2015',
          body: 'ISO 9001:2015 quality management you can verify.',
        },
        {
          title: 'Documented delivery',
          body: 'Documented delivery on comparable builds.',
        },
        {
          title: 'In-house capacity',
          body: 'In-house engineering and fabrication, with around {{facts.headcount}} specialists under one roof.',
        },
      ],
    },
    {
      type: 'text',
      id: 'proof',
      band: 'light',
      heading: 'A record you can check.',
      body: 'Documented delivery (Lake Michigan, 10 months early), around {{facts.headcount}} specialists, engineering and fabrication under one roof, and certifications you can verify before you recommend us.',
    },
    {
      type: 'cta',
      id: 'contact',
      band: 'dark',
      heading: 'Talk to us',
      body: "Bring us the project you're vetting. We'll give you the certifications, the comparable builds and a straight read on fit.",
      primaryCta: { label: 'Start a project', href: '/start-a-project' },
      image: '/media/images/michigan-v1.png',
    },
    {
      type: 'faq',
      id: 'faq',
      band: 'light',
      heading: 'Frequently asked questions',
      items: [
        {
          q: "How can I verify N.A. Structures' capacity?",
          a: 'Through its certifications (ISO 9001:2015), its documented builds (Lake Michigan, delivered 10 months early), its in-house engineering and fabrication, and its roughly 86 specialists under one roof.',
        },
        {
          q: 'Who is accountable for the structure?',
          a: 'One party. N.A. Structures engineers and fabricates the entire structure in-house, so there is a single accountable party from design to erected frame in place of a fragmented supply chain.',
        },
      ],
    },
  ],
};

export default forOwnersRepresentativesPage;
