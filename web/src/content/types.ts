export type Cta = { label: string; href: string };

export type HeroContent = {
  id?: string;
  kicker?: string;
  headline: string; // may include <em> tags as HTML string for italic emphasis
  subhead: string;
  primaryCta?: Cta;
  secondaryCta?: Cta;
  image?: string;
  imageAlt?: string;
};

export type TextBlock = { heading: string; body: string };

export type CardItem = {
  numeral?: string;
  title: string;
  body: string;
  href?: string;
  image?: string;
};

export type StepItem = {
  title: string;
  body: string;
  receive?: string;
};

export type FaqItem = { q: string; a: string };

export type PageSection =
  | {
      type: 'text';
      id: string;
      band?: 'dark' | 'light';
      heading: string;
      body: string;
      cta?: Cta;
      image?: string;
      imageAlt?: string;
    }
  | {
      type: 'cards';
      id: string;
      band?: 'dark' | 'light';
      heading: string;
      intro?: string;
      items: CardItem[];
      cta?: Cta;
    }
  | {
      type: 'steps';
      id: string;
      band?: 'dark' | 'light';
      heading: string;
      intro?: string;
      items: StepItem[];
      cta?: Cta;
    }
  | {
      type: 'links';
      id: string;
      band?: 'dark' | 'light';
      heading: string;
      intro?: string;
      items: { title: string; body: string; href: string; image?: string }[];
      cta?: Cta;
    }
  | {
      type: 'faq';
      id: string;
      band?: 'dark' | 'light';
      heading?: string;
      items: FaqItem[];
    }
  | {
      type: 'cta';
      id: string;
      band?: 'dark' | 'light';
      heading: string;
      body?: string;
      primaryCta: Cta;
      secondaryCta?: Cta;
      image?: string;
    };

export type PageContent = {
  meta: { title: string; description: string };
  hero: HeroContent;
  answer?: string;
  /** ISO date (YYYY-MM-DD); falls back to facts.copyReviewed. */
  lastReviewed?: string;
  sections: PageSection[];
};

export type FormField = {
  name: string;
  label: string;
  type: 'text' | 'email' | 'select' | 'textarea';
  required?: boolean;
  helper?: string;
  options?: { value: string; label: string }[];
  placeholder?: string;
};
