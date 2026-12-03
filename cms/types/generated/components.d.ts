import type { Schema, Struct } from '@strapi/strapi';

export interface DesignLink extends Struct.ComponentSchema {
  collectionName: 'components_design_links';
  info: {
    displayName: 'Link';
    icon: 'link';
  };
  attributes: {
    hint: Schema.Attribute.String;
    href: Schema.Attribute.String;
    key: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface DesignMedia extends Struct.ComponentSchema {
  collectionName: 'components_design_media';
  info: {
    displayName: 'Media';
    icon: 'picture';
  };
  attributes: {
    file: Schema.Attribute.Media<'images' | 'videos' | 'files'>;
    hint: Schema.Attribute.String;
    key: Schema.Attribute.String & Schema.Attribute.Required;
    path: Schema.Attribute.String;
  };
}

export interface DesignSection extends Struct.ComponentSchema {
  collectionName: 'components_design_sections';
  info: {
    description: 'One block of a page. Edit texts, media and links; template ties it to the markup in the web repository.';
    displayName: 'Section';
    icon: 'layout';
  };
  attributes: {
    links: Schema.Attribute.Component<'design.link', true>;
    media: Schema.Attribute.Component<'design.media', true>;
    name: Schema.Attribute.String;
    raw: Schema.Attribute.Text;
    shared: Schema.Attribute.String;
    template: Schema.Attribute.String;
    texts: Schema.Attribute.Component<'design.text', true>;
  };
}

export interface DesignText extends Struct.ComponentSchema {
  collectionName: 'components_design_texts';
  info: {
    displayName: 'Text';
    icon: 'pencil';
  };
  attributes: {
    hint: Schema.Attribute.String;
    key: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.Text;
  };
}

export interface SectionsCards extends Struct.ComponentSchema {
  collectionName: 'components_sections_cardss';
  info: {
    displayName: 'Cards section';
    icon: 'layout';
  };
  attributes: {
    band: Schema.Attribute.Enumeration<['dark', 'light']>;
    cta: Schema.Attribute.Component<'shared.cta', false>;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    intro: Schema.Attribute.Text;
    items: Schema.Attribute.Component<'shared.card', true>;
    sectionId: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsCta extends Struct.ComponentSchema {
  collectionName: 'components_sections_ctas';
  info: {
    displayName: 'CTA section';
    icon: 'layout';
  };
  attributes: {
    band: Schema.Attribute.Enumeration<['dark', 'light']>;
    body: Schema.Attribute.Text;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.String;
    primaryCta: Schema.Attribute.Component<'shared.cta', false> &
      Schema.Attribute.Required;
    secondaryCta: Schema.Attribute.Component<'shared.cta', false>;
    sectionId: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsFaq extends Struct.ComponentSchema {
  collectionName: 'components_sections_faqs';
  info: {
    displayName: 'FAQ section';
    icon: 'layout';
  };
  attributes: {
    band: Schema.Attribute.Enumeration<['dark', 'light']>;
    heading: Schema.Attribute.String;
    items: Schema.Attribute.Component<'shared.faq-item', true>;
    sectionId: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsLinks extends Struct.ComponentSchema {
  collectionName: 'components_sections_linkss';
  info: {
    displayName: 'Links section';
    icon: 'layout';
  };
  attributes: {
    band: Schema.Attribute.Enumeration<['dark', 'light']>;
    cta: Schema.Attribute.Component<'shared.cta', false>;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    intro: Schema.Attribute.Text;
    items: Schema.Attribute.Component<'shared.link-item', true>;
    sectionId: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsSteps extends Struct.ComponentSchema {
  collectionName: 'components_sections_stepss';
  info: {
    displayName: 'Steps section';
    icon: 'layout';
  };
  attributes: {
    band: Schema.Attribute.Enumeration<['dark', 'light']>;
    cta: Schema.Attribute.Component<'shared.cta', false>;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    intro: Schema.Attribute.Text;
    items: Schema.Attribute.Component<'shared.step', true>;
    sectionId: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsText extends Struct.ComponentSchema {
  collectionName: 'components_sections_texts';
  info: {
    displayName: 'Text section';
    icon: 'layout';
  };
  attributes: {
    band: Schema.Attribute.Enumeration<['dark', 'light']>;
    body: Schema.Attribute.Text & Schema.Attribute.Required;
    cta: Schema.Attribute.Component<'shared.cta', false>;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.String;
    imageAlt: Schema.Attribute.String;
    sectionId: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_cards';
  info: {
    displayName: 'Card';
    icon: 'layout';
  };
  attributes: {
    body: Schema.Attribute.Text & Schema.Attribute.Required;
    href: Schema.Attribute.String;
    image: Schema.Attribute.String;
    numeral: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedCta extends Struct.ComponentSchema {
  collectionName: 'components_shared_ctas';
  info: {
    displayName: 'CTA';
    icon: 'layout';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedFact extends Struct.ComponentSchema {
  collectionName: 'components_shared_facts';
  info: {
    displayName: 'Fact';
    icon: 'layout';
  };
  attributes: {
    confirmed: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    key: Schema.Attribute.String & Schema.Attribute.Required;
    note: Schema.Attribute.Text;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_faq_items';
  info: {
    displayName: 'FAQ item';
    icon: 'layout';
  };
  attributes: {
    a: Schema.Attribute.Text & Schema.Attribute.Required;
    q: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface SharedHero extends Struct.ComponentSchema {
  collectionName: 'components_shared_heros';
  info: {
    displayName: 'Hero';
    icon: 'layout';
  };
  attributes: {
    anchorId: Schema.Attribute.String;
    headline: Schema.Attribute.Text & Schema.Attribute.Required;
    image: Schema.Attribute.String;
    imageAlt: Schema.Attribute.String;
    kicker: Schema.Attribute.String;
    primaryCta: Schema.Attribute.Component<'shared.cta', false>;
    secondaryCta: Schema.Attribute.Component<'shared.cta', false>;
    subhead: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface SharedLinkItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_link_items';
  info: {
    displayName: 'Link item';
    icon: 'layout';
  };
  attributes: {
    body: Schema.Attribute.Text;
    href: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedStep extends Struct.ComponentSchema {
  collectionName: 'components_shared_steps';
  info: {
    displayName: 'Step';
    icon: 'layout';
  };
  attributes: {
    body: Schema.Attribute.Text & Schema.Attribute.Required;
    receive: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'design.link': DesignLink;
      'design.media': DesignMedia;
      'design.section': DesignSection;
      'design.text': DesignText;
      'sections.cards': SectionsCards;
      'sections.cta': SectionsCta;
      'sections.faq': SectionsFaq;
      'sections.links': SectionsLinks;
      'sections.steps': SectionsSteps;
      'sections.text': SectionsText;
      'shared.card': SharedCard;
      'shared.cta': SharedCta;
      'shared.fact': SharedFact;
      'shared.faq-item': SharedFaqItem;
      'shared.hero': SharedHero;
      'shared.link-item': SharedLinkItem;
      'shared.step': SharedStep;
    }
  }
}
