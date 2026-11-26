/** Site information architecture from the website copy brief. */

export type PageDef = {
  path: string;
  label: string;
  layer: "global" | "segment" | "market" | "product" | "project";
  nav?: boolean;
  description: string;
};

export const site = {
  name: "N.A. Structures",
  tagline: "If It's Not a System, It's Not a Solution.",
  /** Canonical origin. Set PUBLIC_SITE_URL in production. */
  url: (import.meta.env.PUBLIC_SITE_URL ?? "https://na-structures.example").replace(/\/$/, ""),
  /** Postal address: footer and Organization JSON-LD. */
  address: {
    street: "1203 S, Industrial Road",
    locality: "Lévis",
    region: "QC",
    country: "CA",
  },
  /** Crawler policy. Search/answer crawlers are allowed; training crawlers are a client decision (copy brief). */
  crawlers: {
    search: ["OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Claude-SearchBot", "Claude-User"],
    training: ["GPTBot", "ClaudeBot", "Google-Extended", "CCBot"],
    allowTraining: false,
  },
  strapiUrl: import.meta.env.PUBLIC_STRAPI_URL ?? "http://localhost:1337",
};

export const pages: PageDef[] = [
  {
    path: "/",
    label: "Home",
    layer: "global",
    nav: true,
    description: "Positioning and routing for all segments",
  },
  {
    path: "/our-method",
    label: "Our Method",
    layer: "global",
    nav: true,
    description: "BIM coordination to erection, in depth",
  },
  {
    path: "/engineering",
    label: "Engineering",
    layer: "global",
    nav: true,
    description: "The six engineering services",
  },
  {
    path: "/manufactured-products",
    label: "Manufactured Products",
    layer: "global",
    nav: true,
    description: "What we fabricate — hub",
  },
  {
    path: "/floors",
    label: "Floors",
    layer: "product",
    description: "Floor systems product page",
  },
  {
    path: "/roof",
    label: "Roofs",
    layer: "product",
    description: "Roof systems product page",
  },
  {
    path: "/walls",
    label: "Walls",
    layer: "product",
    description: "Wall systems product page",
  },
  {
    path: "/steel-lumber",
    label: "Steel & Lumber",
    layer: "product",
    description: "Steel and lumber product page",
  },
  {
    path: "/projects",
    label: "Projects",
    layer: "global",
    nav: true,
    description: "Indexable proof library",
  },
  {
    path: "/projects/lake-michigan",
    label: "Lake Michigan",
    layer: "project",
    description: "Flagship lakefront case study",
  },
  {
    path: "/projects/lake-erie",
    label: "Lake Erie",
    layer: "project",
    description: "Ontario shoreline case study",
  },
  {
    path: "/projects/telluride",
    label: "Telluride",
    layer: "project",
    description: "Mountain West case study cluster",
  },
  {
    path: "/projects/palm-springs",
    label: "Palm Springs",
    layer: "project",
    description: "Southwest & West case study cluster",
  },
  {
    path: "/markets",
    label: "Markets",
    layer: "market",
    description: "Regional markets hub",
  },
  {
    path: "/markets/american-east",
    label: "American East",
    layer: "market",
    description: "American East market page",
  },
  {
    path: "/markets/mountain-west",
    label: "Mountain West",
    layer: "market",
    description: "Mountain West market page",
  },
  {
    path: "/markets/southwest-west",
    label: "Southwest & West",
    layer: "market",
    description: "Southwest and West market page",
  },
  {
    path: "/for-whom",
    label: "For Whom",
    layer: "segment",
    description: "Segment hub by reader",
  },
  {
    path: "/for-architects",
    label: "For Architects",
    layer: "segment",
    description: "Architect conversion page",
  },
  {
    path: "/for-builders",
    label: "For General Contractors",
    layer: "segment",
    description: "GC / builder conversion page",
  },
  {
    path: "/for-owners-representatives",
    label: "For Owner's Representatives",
    layer: "segment",
    description: "Owner's rep conversion page",
  },
  {
    path: "/about",
    label: "About",
    layer: "global",
    nav: true,
    description: "Company credibility: facility, ISO, scale",
  },
  {
    path: "/start-a-project",
    label: "Start a Project",
    layer: "global",
    description: "Qualification form — primary CTA",
  },
];

export const primaryNav = pages.filter((p) => p.nav);
