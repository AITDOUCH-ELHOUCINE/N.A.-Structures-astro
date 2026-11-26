from pathlib import Path

root = Path(__file__).resolve().parents[1] / "src" / "content"


def write(name: str, export: str, title: str, desc: str, hero_h: str, hero_s: str, answer: str, sections_ts: str):
    text = f'''import type {{ PageContent }} from "./types";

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

export default {export};
'''
    (root / name).write_text(text, encoding="utf-8")
    print("wrote", name)


write(
    "our-method.ts",
    "ourMethodPage",
    "Our Method",
    "How N.A. Structures de-risks complex residential structures: structural design in BIM, clash detection, ISO 9001 off-site fabrication, and sequenced erection.",
    "Your structure is resolved in the model before it's cut in the shop.",
    "Every project runs through full BIM coordination, at the level of detail a shop fabricates from. We find the conflicts between structure, architecture and services and resolve them in 3D, while a fix still costs an email and not a field change.",
    "N.A. Structures runs every residential structure through four stages: structural design in BIM, coordination and clash detection, off-site fabrication under ISO 9001, and sequenced delivery and erection. The model is the single source, so the shop drawings, layouts and quantities all come from it and stay in step when the design changes.",
    """[
    {
      type: "text",
      id: "why",
      band: "light",
      heading: "Why we work this way",
      body: "A complex residence is really three projects competing for the same space: the architecture, the structure and the services. Most of the time they are drawn by different people, priced by different suppliers, and reconciled by whoever is on the site when the conflict shows up. We built our process to settle those conflicts in one model, before the first piece of steel is ordered.",
    },
    {
      type: "text",
      id: "problem",
      band: "dark",
      heading: "Most structural trouble is coordination trouble.",
      body: "A complex residence rarely fails because the engineering was wrong. It fails because the steel shop drawings, the truss layout and the architect's details were never reconciled until the pieces were already on the truck. By then every fix is a field fix.",
    },
    {
      type: "steps",
      id: "process",
      band: "light",
      heading: "The four stages",
      intro: "Every project moves through the same four stages. Nothing advances until the stage before it is clean.",
      items: [
        { title: "Structural design in BIM", body: "We model the full structure — every beam, column, header, joist and truss — with connections, embeds and load paths.", receive: "a coordinated 3D model of the full structure, steel and wood together." },
        { title: "Coordination and clash detection", body: "We federate the structural model with architecture, MEP, HVAC and openings, then run clash detection until the model is clean.", receive: "a clash-free model and a record of the conflicts resolved." },
        { title: "Fabrication off-site under ISO 9001", body: "Steel and wood systems are built under one 30,000 sq ft roof, driven by the same model.", receive: "fabricated steel and wood systems, labeled and quality-checked." },
        { title: "Sequenced delivery and erection", body: "Components leave labeled and loaded in crane-pick order.", receive: "delivery in erection sequence, with the layouts to build from." },
      ],
    },
    {
      type: "text",
      id: "bim",
      band: "dark",
      heading: "BIM is the structure built once, digitally, before it is built for real.",
      body: "Architecture and coordination in Revit, steel detailing in Tekla, wood systems in CADwork — federated into one model. Shop drawings, layouts and quantities come from that model, so a change made once updates everything downstream.",
    },
    {
      type: "text",
      id: "iso",
      band: "light",
      heading: "What the certification actually changes.",
      body: "ISO 9001 is an audited quality system behind every component: documented procedures, traceability from order to as-built, and consistency that holds whoever is on shift.",
    },
    {
      type: "text",
      id: "cost",
      band: "dark",
      heading: "The number you approve is the number you build to.",
      body: "We price the structure as a fixed cost once the model is resolved. The coordination work that removes the conflicts also removes most of the reasons a structural budget moves after it is set.",
    },
    {
      type: "text",
      id: "proof",
      band: "light",
      heading: "Coordination is why Lake Michigan went up 10 months early.",
      body: "130,000 pounds of steel through a complex timber frame, on an exposed lakefront site, delivered ten months ahead of the general contractor's original estimate.",
      cta: { label: "Read the build", href: "/projects/lake-michigan" },
    },
    {
      type: "faq",
      id: "faq",
      band: "dark",
      items: [
        { q: "How does N.A. Structures reduce construction risk?", a: "By resolving the structure in a 3D BIM model before fabrication, catching conflicts at the desk instead of the field." },
        { q: "What software does N.A. Structures use?", a: "Revit, Tekla and CADwork, federated into one fabrication-level model." },
        { q: "Is the structure built on site or off site?", a: "Off site, in a 30,000 sq ft ISO 9001 facility, then delivered labeled and in erection sequence." },
      ],
    },
    {
      type: "cta",
      id: "cta",
      band: "light",
      heading: "Start with the structure.",
      primaryCta: { label: "Start a project", href: "/start-a-project" },
      secondaryCta: { label: "Engineering services", href: "/engineering" },
    },
  ]""",
)

write(
    "engineering.ts",
    "engineeringPage",
    "Engineering",
    "In-house engineering that turns architectural drawings into a buildable structure: 3D coordination, clash detection, shop drawings, layouts, rough openings and foundation details.",
    "We find the conflicts in the model, so your trades don't find them on site.",
    "Our in-house engineering team takes your architectural drawings and resolves the structure in 3D: every beam, column, header, joist and truss, before a component is cut.",
    "N.A. Structures' in-house engineering turns architectural drawings into a buildable structure. The team models every member in BIM, runs clash detection, and produces shop drawings, layouts, rough openings and foundation details.",
    """[
    {
      type: "text",
      id: "why",
      band: "light",
      heading: "One model, checked against everything.",
      body: "A residence goes wrong where disciplines meet. We build your structure in BIM and check it against architectural drawings, MEP, HVAC and openings. Conflicts surface in the model, where a fix is a mouse-click and not a change order.",
    },
    {
      type: "cards",
      id: "services",
      band: "dark",
      heading: "What our engineering covers",
      intro: "Six services, all produced in-house and all driven by the same model.",
      items: [
        { numeral: "01", title: "Project coordination", body: "Builders, trades and architects on one 3D model for floors, walls and roofs." },
        { numeral: "02", title: "Conflict resolution in 3D", body: "Clash detection against architecture and services until the model is clean." },
        { numeral: "03", title: "Shop drawings", body: "Drawings for every manufactured component, checked before they become field problems." },
        { numeral: "04", title: "Layouts", body: "Wall, floor, roof and steel layouts with openings, lighting, elevators and nailing schedules." },
        { numeral: "05", title: "Rough openings", body: "Every window and door opening modeled against supplied measurements." },
        { numeral: "06", title: "Foundation details", body: "Foundation modeled from plans, with sill plates positioned from as-built survey." },
      ],
    },
    {
      type: "cards",
      id: "conflicts",
      band: "light",
      heading: "Four conflicts we caught in the model",
      items: [
        { numeral: "01", title: "Bolt-and-plate clearance", body: "Resolved by adjusting a column height before fabrication." },
        { numeral: "02", title: "Missing HSS column", body: "Caught in time to amend the window order before it reached the site." },
        { numeral: "03", title: "HVAC through joists", body: "Resolved with a revised joist layout and an added chase." },
        { numeral: "04", title: "Wall-mount on a stud", body: "Resolved by reframing the wall in the model." },
      ],
    },
    {
      type: "text",
      id: "software",
      band: "dark",
      heading: "The tools we model in",
      body: "Revit for architecture and coordination, Tekla for steel detailing, and CADwork for wood systems — federated into one fabrication-level model.",
    },
    {
      type: "text",
      id: "deliverables",
      band: "light",
      heading: "What you receive",
      body: "A coordinated 3D model, clash-resolution record, shop drawings, wall/floor/roof/steel layouts, rough-opening and nailing schedules, and foundation details.",
    },
    {
      type: "text",
      id: "facility",
      band: "dark",
      heading: "The model and the shop are down the hall from each other.",
      body: "Engineering sits in the same 30,000 sq ft facility as the steel shop and wood production. We work to a fixed cost, so the surprises stay out of your budget.",
    },
    {
      type: "faq",
      id: "faq",
      band: "light",
      items: [
        { q: "What engineering services does N.A. Structures provide?", a: "Project coordination, 3D conflict resolution, shop drawings, layouts, rough openings and foundation details." },
        { q: "What software does N.A. Structures use?", a: "Revit, Tekla and CADwork at fabrication-level detail." },
        { q: "Can engineering catch conflicts before construction?", a: "Yes — including missing steel allowances and HVAC through joists, found and fixed in the model." },
      ],
    },
    {
      type: "cta",
      id: "cta",
      band: "dark",
      heading: "Bring us the drawings.",
      primaryCta: { label: "Start a project", href: "/start-a-project" },
      secondaryCta: { label: "See our method", href: "/our-method" },
    },
  ]""",
)


def product(name, export, title, desc, h, s, answer, what, included, eng, why):
    why_items = ",\n        ".join(
        f'{{ title: {t!r}, body: {b!r} }}' for t, b in why
    )
    write(
        name,
        export,
        title,
        desc,
        h,
        s,
        answer,
        f"""[
    {{
      type: "text",
      id: "what",
      band: "light",
      heading: "What it is",
      body: {what!r},
    }},
    {{
      type: "text",
      id: "included",
      band: "dark",
      heading: "What's included",
      body: {included!r},
    }},
    {{
      type: "text",
      id: "engineering",
      band: "light",
      heading: "The engineering behind it",
      body: {eng!r},
    }},
    {{
      type: "cards",
      id: "why",
      band: "dark",
      heading: "Why it matters",
      items: [
        {why_items}
      ],
    }},
    {{
      type: "cta",
      id: "cta",
      band: "light",
      heading: "Build it as a system.",
      primaryCta: {{ label: "Start a project", href: "/start-a-project" }},
      secondaryCta: {{ label: "All products", href: "/manufactured-products" }},
    }},
  ]""",
    )


product(
    "floors.ts",
    "floorsPage",
    "Floors",
    "Pre-engineered floor systems. Joists and trusses sized, laid out and coordinated in BIM with services and openings.",
    "Floor systems that arrive laid out, ready for the framer.",
    "Joists and trusses, engineered and sequenced in the model, coordinated with the services that run through them before anything is cut.",
    "N.A. Structures' engineered floor systems use joists and trusses sized and laid out directly from the 3D model, with openings, chases and service routing planned before fabrication.",
    "Engineered floor framing built from joists and trusses, with the layout generated straight from the 3D structure. Openings, chases and service routing are planned in the model, not discovered on site.",
    "Floor joists and trusses sized for the design loads; a floor layout with openings and chases; nailing schedule and rough openings; coordination with HVAC, plumbing and electrical.",
    "We model the floor as part of the whole structure. When HVAC wants to run where a joist sits, we catch it in the model and resolve it before the subfloor is ever down.",
    [
        ("Fewer field conflicts", "Service clashes are caught in the model."),
        ("Fast and flat", "A floor that goes down on a layout the framer can trust."),
        ("Openings placed right", "Chases sit where the services actually run."),
    ],
)

product(
    "roof.ts",
    "roofPage",
    "Roofs",
    "Roof structures engineered to the architecture. Rafters, joists and trusses modeled for complex spans and shapes.",
    "Roof structures modeled to the architecture, down to the rafter.",
    "Rafters, joists and trusses, engineered to carry the roof the architect drew, including the spans and shapes a standard truss can't reach.",
    "N.A. Structures engineers roof structures — rafters, joists and trusses — modeled to the architectural intent, including spans and shapes a standard truss can't carry.",
    "Roof framing systems modeled against architectural intent. We carry the geometry as drawn and coordinate it with the walls, steel and services below before fabrication.",
    "Rafters, joists and trusses for the roof's spans and shapes; a roof layout coordinated with walls and steel; structure for long spans, cantilevers and non-standard shapes; sequenced off-site delivery.",
    "Complex roof geometry is resolved in 3D before it is fabricated. Members are sized for real spans and coordinated with everything the roof bears on.",
    [
        ("As drawn", "The roofline the architect drew, built the way it was drawn."),
        ("Beyond stock trusses", "Long spans and cantilevers that stock trusses can't hold."),
        ("Fully coordinated", "Tied to the walls, steel and services underneath."),
    ],
)

product(
    "walls.ts",
    "wallsPage",
    "Walls",
    "Wall and partition systems framed and coordinated in BIM with openings, structural steel and the trades inside them.",
    "Walls and partitions, framed around the openings and the services.",
    "Wall systems coordinated in the model with window and door openings, structural steel and the trades that run inside them.",
    "N.A. Structures' wall and partition systems are framed and coordinated in BIM with openings, structural steel and the trades inside them.",
    "Wall and partition systems with rough openings and nailing schedules generated from the 3D model. Every opening is checked against supplied window and door measurements before framing or ordering.",
    "Exterior wall and interior partition framing; rough openings from supplied measurements; nailing schedules from the model; coordination with structural steel and trades inside the walls.",
    "The wall carries loads, holds openings and hides services, so we coordinate all three in the model before anything is framed.",
    [
        ("Openings that line up", "Every rough opening is modeled against real measurements."),
        ("Partitions that clear plumbing", "Wall-mount conflicts are caught at the desk."),
        ("Steel where needed", "Walls carry the steel where the design needs it."),
    ],
)

product(
    "steel-lumber.ts",
    "steelLumberPage",
    "Steel & Lumber",
    "Structural steel fabricated for the design's spans and loads, integrated with dimensional and engineered lumber in one coordinated frame.",
    "The steel that makes the architecture stand, and the lumber that completes it.",
    "Structural steel fabricated to carry the spans, cantilevers and loads the design demands, integrated with dimensional and engineered lumber in one coordinated frame.",
    "N.A. Structures fabricates structural steel and supplies dimensional and engineered lumber as one integrated frame. One team coordinates the hybrid at the connections.",
    "Structural steel plus dimensional and engineered lumber, designed where the two materials meet. The hard part is the connection between them, and that is exactly where we work.",
    "Structural steel for spans, cantilevers and loads; dimensional and engineered lumber; steel-to-wood connections detailed in the model; both fabricated in one facility by one team.",
    "Steel shop and wood production run under the same roof. Steel-to-wood connections are detailed in 3D and fabricated to match.",
    [
        ("Resolved connections", "The frame goes together the first time."),
        ("Hybrid in-house", "The steel-and-wood hybrid most suppliers can't coordinate."),
        ("One accountable party", "One model, one set of tolerances, one quality system."),
    ],
)

write(
    "manufactured-products.ts",
    "manufacturedProductsPage",
    "Manufactured Products",
    "Pre-engineered, off-site structural components: floors, walls, roofs, and structural steel and lumber, fabricated as one coordinated framing package.",
    "The whole frame, fabricated as one package.",
    "Floors, walls, roofs, and the structural steel and lumber that tie them together. We engineer all of it in the same model and fabricate it in the same facility, from sill plate to ridge.",
    "N.A. Structures manufactures a complete residential structural package: floors, walls, roofs, and the structural steel and lumber that tie them together.",
    """[
    {
      type: "text",
      id: "system",
      band: "light",
      heading: "A framing package, coordinated as one structure",
      body: "Most projects assemble structure from separate suppliers and reconcile gaps on site. We fabricate all of it from one model. It arrives labeled and sequenced, so the crew assembles a package that already fits together.",
    },
    {
      type: "text",
      id: "included",
      band: "dark",
      heading: "What's in the package",
      body: "Structural steel; floor systems; wall and partition systems; roof structures; dimensional and engineered lumber; and the layouts, rough openings and nailing schedules the crew builds from.",
    },
    {
      type: "links",
      id: "products",
      band: "light",
      heading: "Four product lines, one structure",
      items: [
        { title: "Floors", body: "Engineered floor systems. Joists and trusses, sized and laid out in the model.", href: "/floors" },
        { title: "Walls", body: "Wall and partition systems, framed around the openings and the trades inside them.", href: "/walls" },
        { title: "Roofs", body: "Roof structures. Rafters, joists and trusses, modeled to the architecture.", href: "/roof" },
        { title: "Steel & Lumber", body: "Structural steel and the dimensional and engineered lumber that complete the frame.", href: "/steel-lumber" },
      ],
    },
    {
      type: "text",
      id: "why",
      band: "dark",
      heading: "Why one package",
      body: "When the whole frame comes from one model and one facility, the floor meets the wall meets the steel the way it did in the model. One party accountable for the fit, one schedule, one quality system.",
    },
    {
      type: "faq",
      id: "faq",
      band: "light",
      items: [
        { q: "What does N.A. Structures manufacture?", a: "Four coordinated product lines that form a complete framing package from sill plate to ridge." },
        { q: "Does N.A. Structures supply both steel and wood?", a: "Yes. The steel shop and wood production run under one roof." },
      ],
    },
    {
      type: "cta",
      id: "cta",
      band: "dark",
      heading: "See how it's engineered.",
      primaryCta: { label: "Start a project", href: "/start-a-project" },
      secondaryCta: { label: "Our method", href: "/our-method" },
    },
  ]""",
)

print("ok")
