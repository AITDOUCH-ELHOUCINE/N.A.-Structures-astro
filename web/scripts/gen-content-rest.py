from pathlib import Path

root = Path(__file__).resolve().parents[1] / "src" / "content"


def write(name: str, export: str, title: str, desc: str, hero_h: str, hero_s: str, answer: str, sections_ts: str, extra: str = ""):
    text = f'''import type {{ PageContent{', FormField' if extra else ''} }} from "./types";

export const {export}: PageContent = {{
  meta: {{
    title: {title!r},
    description: {desc!r},
  }},
  hero: {{
    id: "hero",
    headline: {hero_h!r},
    subhead: {hero_s!r},
    primaryCta: {{ label: "Start a project", href: "/start-a-project" }},
  }},
  answer: {answer!r},
  sections: {sections_ts},
}};

{extra}
export default {export};
'''
    (root / name).write_text(text, encoding="utf-8")
    print("wrote", name)


write(
    "projects.ts",
    "projectsPage",
    "Projects",
    "A documented record of integrated steel-and-wood residential structures: scope, constraint and measured result for each build.",
    "The record is the argument.",
    "Every project here is a solved structural problem, documented with its scope, the constraint it had to clear, and the measured result.",
    "N.A. Structures publishes documented residential structure projects with scope, constraints and measured results — proof of integrated steel-and-wood systems built off-site.",
    """[
    {
      type: "links",
      id: "featured",
      band: "light",
      heading: "Featured builds",
      items: [
        {
          title: "Lake Michigan",
          body: "15,000 sq ft lakefront residence. 130,000 lb of structural steel through a timber frame, delivered 10 months early.",
          href: "/projects/lake-michigan",
        },
      ],
    },
    {
      type: "text",
      id: "library",
      band: "dark",
      heading: "A proof library, not a carousel",
      body: "Each case study carries the structural challenge, the coordination constraint, and the measured outcome. Filter and browse as the library grows.",
    },
    {
      type: "cta",
      id: "cta",
      band: "light",
      heading: "Have a structure that needs solving?",
      primaryCta: { label: "Start a project", href: "/start-a-project" },
    },
  ]""",
)

write(
    "project-lake-michigan.ts",
    "lakeMichiganPage",
    "Lake Michigan",
    "15,000 sq ft lakefront residence with 130,000 lb of structural steel through a complex timber frame, delivered 10 months early.",
    "130,000 lb of steel into a timber frame, lakefront, delivered 10 months early.",
    "A 15,000 sq ft residence on the Michigan shoreline carried 130,000 pounds of structural steel through a complex timber frame on an exposed lakefront site with a narrow weather window.",
    "On Lake Michigan, N.A. Structures resolved steel-to-wood connections in the model before fabrication, compressing the build and delivering the frame ten months ahead of the original estimate.",
    """[
    {
      type: "text",
      id: "challenge",
      band: "light",
      heading: "The challenge",
      body: "An exposed lakefront site, a narrow weather window, and a timber frame that had to carry a heavy steel package without field improvisation.",
    },
    {
      type: "text",
      id: "approach",
      band: "dark",
      heading: "The approach",
      body: "Every steel-to-wood connection was resolved in the BIM model before a single piece was fabricated. Shop drawings, layouts and sequencing came from that single source.",
    },
    {
      type: "text",
      id: "result",
      band: "light",
      heading: "The result",
      body: "The general contractor raised a frame that went up as drawn. The structure was delivered ten months ahead of the original estimate.",
    },
    {
      type: "cta",
      id: "cta",
      band: "dark",
      heading: "Build the next one with the same discipline.",
      primaryCta: { label: "Start a project", href: "/start-a-project" },
      secondaryCta: { label: "All projects", href: "/projects" },
    },
  ]""",
)

write(
    "markets.ts",
    "marketsPage",
    "Markets",
    "N.A. Structures builds for complex residential work across North America, with named regional leads who know local sites, codes and build seasons.",
    "We go deep where complex residential work clusters.",
    "From the American East to the Mountain West and the Southwest, with engineering and fabrication based in Lévis, Québec. Each market has a named lead.",
    "N.A. Structures serves complex residential markets across North America from its Lévis, Québec fabrication base, with named regional leads for local codes, sites and seasons.",
    """[
    {
      type: "links",
      id: "regions",
      band: "light",
      heading: "Markets",
      items: [
        {
          title: "American East",
          body: "Complex residential work across the American East, with a named regional lead.",
          href: "/markets/american-east",
        },
      ],
    },
    {
      type: "text",
      id: "base",
      band: "dark",
      heading: "Engineered in Québec, raised where you build",
      body: "Engineering and fabrication stay in Lévis. Regional leads cover codes, logistics and the build season where the project lands.",
    },
    {
      type: "cta",
      id: "cta",
      band: "light",
      heading: "Talk to the lead who covers your region.",
      primaryCta: { label: "Start a project", href: "/start-a-project" },
    },
  ]""",
)

write(
    "market-american-east.ts",
    "americanEastPage",
    "American East",
    "N.A. Structures for complex residential structures across the American East — BIM coordination, off-site fabrication, sequenced delivery.",
    "Complex homes across the American East, coordinated before they hit the site.",
    "Regional coverage for codes, logistics and build season, backed by Lévis engineering and fabrication.",
    "N.A. Structures supports American East residential projects with a named regional lead, BIM coordination and off-site steel-and-wood fabrication from Lévis, Québec.",
    """[
    {
      type: "text",
      id: "why",
      band: "light",
      heading: "Why this market",
      body: "Ambitious residential work clusters here — and with it the coordination risk of hybrid steel-and-wood frames on tight sites and seasons.",
    },
    {
      type: "text",
      id: "lead",
      band: "dark",
      heading: "A named lead who knows the region",
      body: "Josh Silva covers New England / USA. Your project is reviewed against fit and production capacity by the person who owns the region.",
    },
    {
      type: "links",
      id: "projects",
      band: "light",
      heading: "Projects across the region",
      items: [
        {
          title: "Lake Michigan",
          body: "Cross-region proof of steel-through-timber coordination under weather pressure.",
          href: "/projects/lake-michigan",
        },
      ],
    },
    {
      type: "cta",
      id: "cta",
      band: "dark",
      heading: "Start a project in the American East.",
      primaryCta: { label: "Start a project", href: "/start-a-project" },
    },
  ]""",
)

write(
    "for-whom.ts",
    "forWhomPage",
    "For Whom",
    "N.A. Structures for architects, general contractors and owner's representatives — start where you carry the risk.",
    "Built around how you carry the risk.",
    "Architects, builders and owner's representatives each carry a different part of a complex build. Start where you stand.",
    "N.A. Structures partners with architects, general contractors and owner's representatives on complex residential structures, with conversion pages for each role.",
    """[
    {
      type: "links",
      id: "segments",
      band: "light",
      heading: "Choose your seat at the table",
      items: [
        { title: "For Architects", body: "Your design gets built, with the engineering to carry the geometry you drew.", href: "/for-architects" },
        { title: "For General Contractors", body: "A structural scope that lands on schedule and erects clean.", href: "/for-builders" },
        { title: "For Owner's Representatives", body: "Capacity you can verify before you attach your name.", href: "/for-owners-representatives" },
      ],
    },
    {
      type: "cta",
      id: "cta",
      band: "dark",
      heading: "Tell us what you're building.",
      primaryCta: { label: "Start a project", href: "/start-a-project" },
    },
  ]""",
)

write(
    "for-architects.ts",
    "forArchitectsPage",
    "For Architects",
    "Keep the geometry you drew. N.A. Structures engineers and fabricates the steel-and-wood structure so complex residences stand as designed.",
    "Your design gets built — with the engineering to carry it.",
    "We resolve the structure in BIM against your architecture, fabricate the hybrid frame off-site, and hand the site a system that erects as drawn.",
    "For architects, N.A. Structures is the structural partner that protects design intent: BIM coordination, clash detection, and off-site fabrication of integrated steel-and-wood systems.",
    """[
    {
      type: "text",
      id: "problem",
      band: "light",
      heading: "Design intent dies in the handoffs",
      body: "When steel, trusses and lumber come from separate shops, the geometry you drew gets negotiated away in the field. We close those gaps in the model before anything is cut.",
    },
    {
      type: "text",
      id: "value",
      band: "dark",
      heading: "One model that serves the architecture",
      body: "We model steel and wood together, clash-check against your drawings and the trades, and fabricate from that single source — so the raised frame matches the intent.",
    },
    {
      type: "cta",
      id: "cta",
      band: "light",
      heading: "Bring the drawings.",
      primaryCta: { label: "Start a project", href: "/start-a-project" },
      secondaryCta: { label: "Engineering", href: "/engineering" },
    },
  ]""",
)

write(
    "for-builders.ts",
    "forBuildersPage",
    "For General Contractors",
    "A structural scope that lands on schedule and erects clean — one coordinated framing package instead of a fragmented supply chain.",
    "A structural scope that lands on schedule and erects clean.",
    "Stop reconciling steel, trusses and lumber on site. Get one sequenced package from one accountable partner.",
    "For general contractors, N.A. Structures delivers a coordinated steel-and-wood framing package — modeled, fabricated off-site and delivered in erection sequence.",
    """[
    {
      type: "text",
      id: "problem",
      band: "light",
      heading: "Fragmented supply is schedule risk",
      body: "Steel from one supplier, trusses from another, lumber from the yard, and your crew reconciling the gaps in the field. Every conflict is a stop-work, an RFI, a change order.",
    },
    {
      type: "text",
      id: "value",
      band: "dark",
      heading: "One package, crane-pick order",
      body: "Components arrive labeled and sequenced. Layouts come from the same model. Your crew raises a frame that was solved before it reached the gate.",
    },
    {
      type: "cta",
      id: "cta",
      band: "light",
      heading: "Protect the schedule.",
      primaryCta: { label: "Start a project", href: "/start-a-project" },
      secondaryCta: { label: "Our method", href: "/our-method" },
    },
  ]""",
)

write(
    "for-owners-representatives.ts",
    "forOwnersPage",
    "For Owner's Representatives",
    "Verify structural capacity before you attach your name — ISO 9001 fabrication, fixed-cost modeling, and one accountable party from model to raised frame.",
    "Capacity you can verify before you attach your name.",
    "One accountable structural partner, audited quality, and a fixed cost once the model is clean.",
    "For owner's representatives, N.A. Structures offers a verifiable structural partner: in-house engineering, ISO 9001 off-site fabrication, and fixed cost after model resolution.",
    """[
    {
      type: "text",
      id: "problem",
      band: "light",
      heading: "Structural risk is hard to see until it is expensive",
      body: "Fragmented fabricators hide coordination debt until the site pays for it. You need a partner whose capacity, process and accountability you can check before the contract.",
    },
    {
      type: "text",
      id: "value",
      band: "dark",
      heading: "One party, from model to raised frame",
      body: "In-house engineering and fabrication under ISO 9001, priced as a fixed cost once the model is resolved. The structure you approve is the structure that arrives.",
    },
    {
      type: "cta",
      id: "cta",
      band: "light",
      heading: "Verify the partner.",
      primaryCta: { label: "Start a project", href: "/start-a-project" },
      secondaryCta: { label: "The company", href: "/about" },
    },
  ]""",
)

write(
    "about.ts",
    "aboutPage",
    "About",
    "N.A. Structures engineers and fabricates integrated steel-and-wood structures for complex residences. In-house engineering and fabrication, ISO 9001 certified, Lévis, Québec.",
    "We build the structure. You run the site.",
    "Founded in Lévis, Québec, N.A. Structures engineers and fabricates integrated steel-and-wood structures for complex residences across North America. Engineering, detailing and fabrication are in-house.",
    "N.A. Structures is a structural engineering and off-site fabrication company in Lévis, Québec. It engineers and fabricates integrated steel-and-wood structures for complex residences across North America under ISO 9001.",
    """[
    {
      type: "text",
      id: "what",
      band: "light",
      heading: "We own the structure, start to finish.",
      body: "We design and fabricate the structural system. We leave the site, the schedule and the trades to your general contractor. That boundary is deliberate: it keeps us accountable for the one thing a complex residence most depends on.",
    },
    {
      type: "text",
      id: "facility",
      band: "dark",
      heading: "Where the work is held to standard.",
      body: "A facility in Québec with in-house engineering, a steel shop and wood production under one roof, operating under ISO 9001 quality management. Founded in 2016. Around 86 specialists. About 30,000 sq ft under roof.",
    },
    {
      type: "text",
      id: "how",
      band: "light",
      heading: "We come in at design and stay through erection.",
      body: "We join at design, coordinate with the architect and engineer of record, resolve the structure in BIM, fabricate off-site, and hand the GC a frame that goes up as drawn — at a fixed cost once the model is set.",
    },
    {
      type: "cards",
      id: "leads",
      band: "dark",
      heading: "Who you'll talk to",
      items: [
        { title: "Josh Silva", body: "New England / USA" },
        { title: "Nicolas Auger", body: "Québec" },
        { title: "Dawn Canning", body: "Ontario / USA" },
        { title: "Lorne Kelly", body: "International / USA" },
      ],
    },
    {
      type: "faq",
      id: "faq",
      band: "light",
      items: [
        { q: "When was N.A. Structures founded?", a: "In 2016, in Lévis / Saint-Nicolas, Québec." },
        { q: "Is N.A. Structures a general contractor?", a: "No. It is a structural fabricator with engineering in-house. Site and trades stay with your GC." },
        { q: "What certifications does N.A. Structures hold?", a: "ISO 9001:2015 quality management." },
      ],
    },
    {
      type: "cta",
      id: "cta",
      band: "dark",
      heading: "Start a project.",
      primaryCta: { label: "Start a project", href: "/start-a-project" },
    },
  ]""",
)

form_extra = '''
export const formFields: FormField[] = [
  {
    name: "role",
    label: "Your role",
    type: "select",
    required: true,
    helper: "Routes your project to the right lead.",
    options: [
      { value: "architect", label: "Architect" },
      { value: "general_contractor", label: "General contractor" },
      { value: "owners_representative", label: "Owner's representative" },
      { value: "other", label: "Other" },
    ],
  },
  {
    name: "region",
    label: "Project region",
    type: "select",
    required: true,
    helper: "Matches you to the regional lead.",
    options: [
      { value: "american_east", label: "American East" },
      { value: "mountain_west", label: "Mountain West" },
      { value: "southwest_west", label: "Southwest & West" },
      { value: "other", label: "Other" },
    ],
  },
  {
    name: "scale",
    label: "Approximate scale",
    type: "text",
    required: true,
    helper: "Square footage, or estimated steel tonnage if you have it.",
    placeholder: "e.g. 12,000 sq ft",
  },
  {
    name: "timeline",
    label: "Target timeline",
    type: "text",
    required: true,
    helper: "When you need the structure on site.",
    placeholder: "e.g. Q3 2027",
  },
  {
    name: "projectType",
    label: "Project type and structural scope",
    type: "textarea",
    helper: "A line on what you're building.",
    placeholder: "New residence, addition, or structural challenge…",
  },
  {
    name: "name",
    label: "Full name",
    type: "text",
    required: true,
  },
  {
    name: "firm",
    label: "Firm",
    type: "text",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    required: true,
    placeholder: "name@firm.com",
  },
];
'''

write(
    "start-a-project.ts",
    "startAProjectPage",
    "Start a Project",
    "Tell us about your project in six questions. We review each against project fit and production capacity and come back with a straight answer.",
    "Start a project.",
    "Six questions. They tell us your role, your region, the scale and the timeline — enough to judge fit against our production schedule and come back with a straight answer from the person who covers your region.",
    "To start a project with N.A. Structures, submit six questions: role, region, scale, timeline, project type and contact. The regional lead reviews fit against production capacity and responds.",
    """[
    {
      type: "text",
      id: "reassurance",
      band: "light",
      heading: "A qualification step, not a black-box quote request",
      body: "We review every submission against project fit and production capacity, then reply with a clear read: yes, no, or what we'd need to decide.",
    },
    {
      type: "steps",
      id: "next",
      band: "dark",
      heading: "What happens next",
      items: [
        { title: "Regional review", body: "Your regional lead reviews the project against fit and current capacity." },
        { title: "Straight answer", body: "You get a clear read on whether we are the right structural partner." },
        { title: "First coordination", body: "If it's a match, the next step is a conversation about what you're building." },
      ],
    },
    {
      type: "faq",
      id: "faq",
      band: "light",
      items: [
        { q: "How do I start a project with N.A. Structures?", a: "Submit the six-question form. The regional lead reviews fit and responds." },
        { q: "Is the form a quote request?", a: "No. It is a qualification step so no one's time is spent before the project is a fit." },
      ],
    },
  ]""",
    extra=form_extra,
)

index = '''export { homePage } from "./home";
export { ourMethodPage } from "./our-method";
export { engineeringPage } from "./engineering";
export { manufacturedProductsPage } from "./manufactured-products";
export { floorsPage } from "./floors";
export { roofPage } from "./roof";
export { wallsPage } from "./walls";
export { steelLumberPage } from "./steel-lumber";
export { projectsPage } from "./projects";
export { lakeMichiganPage } from "./project-lake-michigan";
export { marketsPage } from "./markets";
export { americanEastPage } from "./market-american-east";
export { forWhomPage } from "./for-whom";
export { forArchitectsPage } from "./for-architects";
export { forBuildersPage } from "./for-builders";
export { forOwnersPage } from "./for-owners-representatives";
export { aboutPage } from "./about";
export { startAProjectPage, formFields } from "./start-a-project";
export type * from "./types";
'''
(root / "index.ts").write_text(index, encoding="utf-8")
print("wrote index.ts")
