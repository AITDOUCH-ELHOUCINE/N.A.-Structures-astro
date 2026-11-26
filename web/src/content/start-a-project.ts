import type { FormField, PageContent } from './types';

export const formFields: FormField[] = [
  {
    name: 'role',
    label: 'Your role',
    type: 'select',
    required: true,
    helper: 'Routes your project to the right lead.',
    options: [
      { value: 'architect', label: 'Architect' },
      { value: 'general-contractor', label: 'General contractor' },
      { value: 'owners-representative', label: "Owner's representative" },
      { value: 'other', label: 'Other' },
    ],
  },
  {
    name: 'region',
    label: 'Project region',
    type: 'select',
    required: true,
    helper: 'Matches you to the regional lead.',
    options: [
      { value: 'american-east', label: 'American East' },
      { value: 'mountain-west', label: 'Mountain West' },
      { value: 'southwest-west', label: 'Southwest & West' },
      { value: 'other', label: 'Other' },
    ],
  },
  {
    name: 'scale',
    label: 'Approximate scale',
    type: 'text',
    required: true,
    helper: 'Our first read on fit and capacity.',
    placeholder: 'Square footage, or estimated steel tonnage if you have it',
  },
  {
    name: 'timeline',
    label: 'Target timeline',
    type: 'text',
    required: true,
    helper: 'Checked against current production windows.',
    placeholder: 'When you need the structure on site',
  },
  {
    name: 'projectType',
    label: 'Project type and structural scope',
    type: 'textarea',
    required: true,
    helper: "A line on what you're building.",
    placeholder: 'New residence, addition, or a specific structural challenge',
  },
  {
    name: 'name',
    label: 'Name',
    type: 'text',
    required: true,
  },
  {
    name: 'firm',
    label: 'Firm',
    type: 'text',
  },
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    required: true,
  },
];

export const form = {
  role: formFields.find((f) => f.name === 'role')!,
  region: formFields.find((f) => f.name === 'region')!,
  scale: formFields.find((f) => f.name === 'scale')!,
  timeline: formFields.find((f) => f.name === 'timeline')!,
  projectType: formFields.find((f) => f.name === 'projectType')!,
  name: formFields.find((f) => f.name === 'name')!,
  firm: formFields.find((f) => f.name === 'firm')!,
  email: formFields.find((f) => f.name === 'email')!,
};

export const startAProjectPage: PageContent = {
  meta: {
    title: 'Start a Project | N.A. Structures',
    description:
      'Tell us about your project in six questions. We review each against project fit and production capacity and come back with a straight answer, from your regional lead.',
  },
  hero: {
    id: 'hero',
    kicker: 'Project inquiry',
    headline: 'Tell us what you\'re <em>building</em>.',
    subhead:
      'Six questions. They tell us your role, your region, the scale and the timeline, which is enough to judge fit against our production schedule and come back with a straight answer, from the person who covers your region.',
    image: '/media/images/FreemanColorado1-p-1600.jpeg',
    imageAlt: 'Active residential structure build',
  },
  answer:
    'To start a project with N.A. Structures, submit six questions: your role, project region, approximate scale, timeline, project type and contact. The regional lead reviews fit against production capacity and responds with a first coordination conversation if it\'s a match.',
  sections: [
    {
      type: 'text',
      id: 'form',
      band: 'dark',
      heading: 'The form',
      body: 'Your role, project region, approximate scale, target timeline, project type and structural scope, plus your name, firm and email. Six questions that route your project to the right regional lead.',
    },
    {
      type: 'text',
      id: 'reassurance',
      band: 'light',
      heading: 'What happens when you submit',
      body: "We review every submission against project fit and production capacity, then reply with a clear read: yes, no, or what we'd need to decide.",
    },
    {
      type: 'steps',
      id: 'next',
      band: 'dark',
      heading: 'What happens next',
      items: [
        {
          title: 'Regional review',
          body: 'Your regional lead reviews the project against fit and current capacity.',
        },
        {
          title: 'Straight answer',
          body: 'You get a clear read on fit once the review is complete.',
        },
        {
          title: 'First coordination',
          body: "If it's a match, the next step is a first coordination conversation about what you're building.",
        },
      ],
    },
    {
      type: 'faq',
      id: 'faq',
      band: 'light',
      heading: 'Frequently asked questions',
      items: [
        {
          q: 'How do I start a project with N.A. Structures?',
          a: 'Submit the six-question form (role, region, scale, timeline, project type, contact). The regional lead reviews fit and responds with a first coordination conversation if it\'s a match.',
        },
        {
          q: 'Is the form a quote request?',
          a: "No. It is a qualification step. N.A. Structures reviews each project against fit and production capacity and replies with a clear read, so no one's time is spent before the project is a fit.",
        },
      ],
    },
  ],
};

export default startAProjectPage;
