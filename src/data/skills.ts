export interface ConfirmedSkill {
  name: string;
  group: 'Frontend Engineering' | 'AI Workflow' | 'Client & Delivery';
  context: string;
}

export interface PracticeArea {
  index: string;
  title: string;
  tier: 'Confirmed Core' | 'Multidisciplinary Practice';
  summary: string;
  focusTags: string[];
}

/**
 * Confirmed technical competencies sourced directly from Michael_Debe_CV.docx
 */
export const CONFIRMED_CV_SKILLS: ConfirmedSkill[] = [
  {
    name: 'HTML5',
    group: 'Frontend Engineering',
    context: 'Semantic document architecture and accessible markup',
  },
  {
    name: 'CSS3',
    group: 'Frontend Engineering',
    context: 'Modern layouts, visual hierarchy and precision styling',
  },
  {
    name: 'JavaScript',
    group: 'Frontend Engineering',
    context: 'Interactive UI behavior, logic and client-side functionality',
  },
  {
    name: 'React.js',
    group: 'Frontend Engineering',
    context: 'Component-driven interfaces and structured single-page apps',
  },
  {
    name: 'Responsive Web Design',
    group: 'Frontend Engineering',
    context: 'Intentional adaptation across desktop, tablet and mobile screens',
  },
  {
    name: 'AI-Assisted Development',
    group: 'AI Workflow',
    context: 'Combining frontend engineering with modern AI coding workflows',
  },
  {
    name: 'Claude',
    group: 'AI Workflow',
    context: 'Structured code generation, architecture iteration and refinement',
  },
  {
    name: 'Gemini',
    group: 'AI Workflow',
    context: 'Assisted layout drafting, content structuring and rapid prototyping',
  },
  {
    name: 'Customer Support',
    group: 'Client & Delivery',
    context: 'Timely, professional online assistance and issue resolution',
  },
  {
    name: 'Communication',
    group: 'Client & Delivery',
    context: 'Clear client interaction, reliability and structured problem-solving',
  },
];

/**
 * Eight multidisciplinary professional skill areas
 * Clearly distinguishes confirmed CV technical foundations from broader creative/business disciplines.
 */
export const PRACTICE_AREAS: PracticeArea[] = [
  {
    index: '01',
    title: 'Web Development',
    tier: 'Confirmed Core',
    summary:
      'Building clean, responsive frontend web experiences with HTML5, CSS3, JavaScript and React.js.',
    focusTags: ['React.js', 'HTML5 & CSS3', 'JavaScript', 'Responsive Layouts'],
  },
  {
    index: '02',
    title: 'Prompt Engineering / AI',
    tier: 'Confirmed Core',
    summary:
      'Leveraging Claude, Gemini and structured prompting workflows to accelerate web creation, architecture and content systems.',
    focusTags: ['Claude', 'Gemini', 'AI-Assisted Workflows', 'Structured Prompting'],
  },
  {
    index: '03',
    title: 'Digital Marketing',
    tier: 'Multidisciplinary Practice',
    summary:
      'Digital brand positioning, online campaign thinking and audience-focused digital communication.',
    focusTags: ['Brand Positioning', 'Digital Campaigns', 'Audience Strategy'],
  },
  {
    index: '04',
    title: 'Video Editing / Content Creation',
    tier: 'Multidisciplinary Practice',
    summary:
      'Visual storytelling, digital media editing and short-to-long form content production for modern platforms.',
    focusTags: ['Visual Storytelling', 'Video Editing', 'Digital Media'],
  },
  {
    index: '05',
    title: 'Social Media Management',
    tier: 'Multidisciplinary Practice',
    summary:
      'Consistent online presence, audience engagement and structured digital community communication.',
    focusTags: ['Content Calendars', 'Audience Engagement', 'Brand Voice'],
  },
  {
    index: '06',
    title: 'Content Writing',
    tier: 'Multidisciplinary Practice',
    summary:
      'Clear written communication, brand storytelling, web copy, blog drafting and digital publishing.',
    focusTags: ['Content Writing', 'Brand Copy', 'Digital Publishing'],
  },
  {
    index: '07',
    title: 'Photography',
    tier: 'Multidisciplinary Practice',
    summary:
      'Visual framing, editorial composition and intentional photographic documentation.',
    focusTags: ['Editorial Framing', 'Visual Direction', 'Portrait & Lifestyle'],
  },
  {
    index: '08',
    title: 'Business & Entrepreneurship',
    tier: 'Multidisciplinary Practice',
    summary:
      'Developing independent digital brand concepts and service-oriented ventures, initiated through AWÉMIC.',
    focusTags: ['Digital Ventures', 'Brand Building', 'Client Experience'],
  },
];
