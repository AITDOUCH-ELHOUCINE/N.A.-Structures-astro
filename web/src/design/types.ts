/** One editable block of a page, as stored in Strapi (component `design.section`) and in content/*.json. */
export type Block = {
  name?: string;
  /** File name (without .html) in ./templates. */
  template?: string;
  /** Key of a block shared by several pages (footer...). */
  shared?: string;
  /** Markup with nothing to edit, e.g. an inline script between sections. */
  raw?: string;
  texts?: { key: string; hint?: string; value: string }[];
  media?: { key: string; hint?: string; path: string }[];
  links?: { key: string; hint?: string; href: string }[];
};

export type Page = {
  path: string;
  title: string;
  description: string;
  bodyAttributes: Record<string, string>;
  mainAttributes: Record<string, string>;
  head: string[];
  scripts: string[];
  wrapperOpen: string;
  wrapperClose: string;
  before: Block[];
  sections: Block[];
  after: Block[];
};

export type Site = { pages: Page[]; shared: Record<string, Block> };
