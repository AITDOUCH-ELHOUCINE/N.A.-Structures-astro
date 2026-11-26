import type { PageContent } from './types';

export const homePage: PageContent = {
  meta: {
    title: 'N.A. Structures | Engineered Steel-and-Wood Structures for Complex Homes',
    description:
      'We engineer, fabricate and raise integrated steel-and-wood structural systems for architecturally complex residences. Coordinated in BIM, built off-site, delivered ready to erect.',
  },
  hero: {
    id: 'hero',
    kicker: "If it isn't a system, it isn't a solution.",
    headline:
      'Architecturally complex homes, engineered and fabricated to stand <em>exactly as drawn</em>.',
    subhead:
      'N.A. Structures designs, fabricates and raises integrated steel-and-wood structural systems for architecturally demanding residences. We resolve every connection in the model and build it off-site in our own facility, then deliver it in erection sequence. Your crew raises a frame that was solved long before it reached the site.',
    primaryCta: { label: 'Start a project', href: '/start-a-project' },
    secondaryCta: { label: 'See how we engineer it', href: '/our-method' },
  },
  answer:
    'N.A. Structures is a Québec-based structural engineering and off-site fabrication company that designs, builds and delivers integrated steel-and-wood structural systems for architecturally complex residences across North America. Founded in {{facts.founded}}, it coordinates the full structure in BIM and fabricates it under ISO 9001 in a {{facts.facilitySqFt}} sq ft facility.',
  sections: [
    {
      type: 'text',
      id: 'problem',
      band: 'dark',
      heading: 'A set of drawings is a hypothesis until someone has to build it.',
      body: "On an ambitious residence, the structure is where the architect's intent meets physics, tolerances and a schedule. The steel fabricator, the truss plant and the trades each read the drawings their own way, then reconcile the differences in the field, under weather and under budget, with the architect watching. That reconciliation is where the months and the change orders come from. We close it before anything is cut.",
    },
    {
      type: 'text',
      id: 'integrated',
      band: 'light',
      heading: 'A complex home is three projects fighting for the same space.',
      body: 'The architecture, the structure and the services all want the same inches. On most projects they are drawn by different people, priced by different suppliers, and reconciled by whoever is standing on the site when the conflict appears. We settle those fights in one model, before the steel is ordered. Steel and wood are engineered together, the services are coordinated against the frame, and the whole structure is fabricated by one team that is accountable from the first line of the model to the last piece raised.',
    },
    {
      type: 'steps',
      id: 'process',
      band: 'dark',
      heading: 'Our process at a glance',
      intro:
        'Every project moves through the same four stages. Nothing goes to fabrication until the stage before it is clean.',
      items: [
        {
          title: 'Design in BIM',
          body: 'We model the full structure, steel and wood, at the level of detail a shop fabricates from.',
        },
        {
          title: 'Coordinate and clash-check',
          body: 'We run the model against the architecture, the MEP and HVAC trades, and the window and door suppliers, and resolve every conflict in 3D.',
        },
        {
          title: 'Fabricate off-site under ISO 9001',
          body: 'We build the steel and the wood systems in our own facility and check every component against the model.',
        },
        {
          title: 'Deliver in erection sequence',
          body: 'Components arrive labeled, in crane-pick order, with the layouts to build from.',
        },
      ],
      cta: { label: 'See the full method', href: '/our-method' },
    },
    {
      type: 'links',
      id: 'products',
      band: 'light',
      heading: 'The whole frame, fabricated as one package.',
      intro:
        'Floors, walls, roofs, and the structural steel and lumber that tie them together. We engineer all of it in one model and fabricate it in one facility, from sill plate to ridge, and deliver it ready to erect. Four coordinated product lines, built by the people who modeled them.',
      items: [
        {
          title: 'Floors',
          body: 'Engineered floor systems. Joists and trusses, sized and laid out in the model.',
          href: '/floors',
        },
        {
          title: 'Walls',
          body: 'Wall and partition systems, framed around the openings and the trades inside them.',
          href: '/walls',
        },
        {
          title: 'Roofs',
          body: 'Roof structures. Rafters, joists and trusses, modeled to the architecture.',
          href: '/roof',
        },
        {
          title: 'Steel & Lumber',
          body: 'Structural steel and the dimensional and engineered lumber that complete the frame.',
          href: '/steel-lumber',
        },
      ],
      cta: { label: 'See the manufactured products', href: '/manufactured-products' },
    },
    {
      type: 'text',
      id: 'proof',
      band: 'dark',
      heading: '130,000 lb of steel into a timber frame, lakefront, delivered 10 months early.',
      body: 'A 15,000 sq ft residence on the Michigan shoreline carried 130,000 pounds of structural steel through a complex timber frame, on an exposed lakefront site with a narrow weather window. We resolved the steel-to-wood connections in the model before a single piece was fabricated, which let us compress the build and hand the general contractor a frame that went up as drawn. It was delivered ten months ahead of the original estimate.',
      cta: { label: 'Read the Lake Michigan build', href: '/projects/lake-michigan' },
    },
    {
      type: 'links',
      id: 'segments',
      band: 'light',
      heading: 'Built around how you carry the risk.',
      intro:
        "Architects, builders and owner's representatives each carry a different part of a complex build. Start where you stand.",
      items: [
        {
          title: 'Architects',
          body: 'Your design gets built, with the engineering to carry the geometry you drew.',
          href: '/for-architects',
        },
        {
          title: 'General contractors',
          body: 'A structural scope that lands on schedule and erects clean.',
          href: '/for-builders',
        },
        {
          title: "Owner's representatives",
          body: 'Capacity you can verify before you attach your name.',
          href: '/for-owners-representatives',
        },
      ],
    },
    {
      type: 'text',
      id: 'markets',
      band: 'dark',
      heading: 'We go deep where complex residential work clusters.',
      body: 'We build for complex residential work across North America, from the American East to the Mountain West and the Southwest, with our engineering and fabrication based in Lévis, Québec. Each market has a named lead who knows its sites, codes and build season.',
      cta: { label: 'Explore the markets', href: '/markets' },
    },
    {
      type: 'text',
      id: 'credentials',
      band: 'light',
      heading: 'What stands behind the work.',
      body: 'ISO 9001 quality management. In-house engineering and BIM detailing in Revit, Tekla and CADwork. A steel shop and wood production under one {{facts.facilitySqFt}} sq ft roof. Founded in {{facts.founded}}. Around {{facts.headcount}} specialists. Based in Lévis, Québec, serving architects and builders across North America.',
    },
    {
      type: 'cta',
      id: 'cta',
      band: 'dark',
      heading: "Tell us what you're building.",
      body: "Your role, your region, the scale and the timeline. Six questions, and a straight answer on whether we're the right structural partner, before a single call.",
      primaryCta: { label: 'Start a project', href: '/start-a-project' },
    },
    {
      type: 'faq',
      id: 'faq',
      band: 'light',
      heading: 'Frequently asked questions',
      items: [
        {
          q: 'What does N.A. Structures do?',
          a: 'It engineers, fabricates and raises integrated steel-and-wood structural systems for complex residences. It coordinates the full structure in BIM, fabricates it off-site under ISO 9001, and delivers it in erection sequence so the frame goes up as drawn.',
        },
        {
          q: 'What makes N.A. Structures different from a framing supplier?',
          a: 'Most projects source steel, trusses and lumber separately and reconcile them on site. N.A. Structures engineers the whole frame in one model and fabricates it in one facility, which is how the Lake Michigan residence was delivered 10 months early.',
        },
        {
          q: 'Does N.A. Structures supply both steel and wood?',
          a: 'Yes. Its steel shop and wood production run under one {{facts.facilitySqFt}} sq ft roof, so one team fabricates and coordinates structural steel and dimensional and engineered lumber in one model.',
        },
      ],
    },
  ],
};

export default homePage;
