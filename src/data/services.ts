export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  discipline: string;
  description: string;
  capabilities: string[];
  enquirySubject: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-design-dev',
    index: '01',
    title: 'Website Design & Development',
    discipline: 'Frontend Engineering',
    description:
      'Custom, responsive websites built with clean visual hierarchy, semantic structure and modern frontend technologies tailored to personal brands and businesses.',
    capabilities: [
      'Responsive desktop, tablet and mobile layouts',
      'React.js, HTML5, CSS3 & JavaScript implementation',
      'Portfolio, brand and landing page architecture',
      'Clean UI structure focused on readability and usability',
    ],
    enquirySubject: 'Enquiry: Website Design & Development',
  },
  {
    id: 'ai-assisted-web',
    index: '02',
    title: 'AI-Assisted Website Development',
    discipline: 'Modern AI Workflows',
    description:
      'Combining solid frontend fundamentals with AI tools like Claude and Gemini to move concepts from initial layout to responsive web builds efficiently.',
    capabilities: [
      'Rapid prototyping and iterative UI refinement',
      'AI-accelerated component and content structuring',
      'Human-reviewed clean code and responsive testing',
      'Practical workflows for blogs, brand sites and MVPs',
    ],
    enquirySubject: 'Enquiry: AI-Assisted Website Development',
  },
  {
    id: 'digital-marketing',
    index: '03',
    title: 'Digital Marketing & Advertising',
    discipline: 'Brand & Growth',
    description:
      'Thoughtful digital visibility support designed to present products, services and personal brands clearly to online audiences.',
    capabilities: [
      'Digital brand presentation and messaging alignment',
      'Campaign creative direction and online promotion',
      'Audience-focused digital positioning',
      'Landing page and digital presence cohesion',
    ],
    enquirySubject: 'Enquiry: Digital Marketing & Advertising',
  },
  {
    id: 'social-media',
    index: '04',
    title: 'Social Media Management',
    discipline: 'Digital Presence',
    description:
      'Structured management of digital channels with consistent tone, responsive audience interaction and disciplined brand presentation.',
    capabilities: [
      'Content scheduling and visual feed consistency',
      'Professional online customer and audience responses',
      'Brand voice maintenance across platforms',
      'Community communication grounded in customer support experience',
    ],
    enquirySubject: 'Enquiry: Social Media Management',
  },
  {
    id: 'video-content',
    index: '05',
    title: 'Video Editing & Content Creation',
    discipline: 'Visual Media',
    description:
      'Creating and editing visual media tailored for contemporary digital channels, combining narrative pacing with clean editorial polish.',
    capabilities: [
      'Digital video editing and sequence assembly',
      'Short-form and social-ready visual storytelling',
      'Creative content planning for brands and creators',
      'Cohesive audio-visual presentation',
    ],
    enquirySubject: 'Enquiry: Video Editing & Content Creation',
  },
  {
    id: 'prompt-engineering',
    index: '06',
    title: 'Prompt Engineering & AI Solutions',
    discipline: 'Emerging Technology',
    description:
      'Designing structured prompts and practical AI-assisted workflows using tools such as Claude and Gemini for content, ideation and digital production.',
    capabilities: [
      'Structured prompt design for consistent outputs',
      'AI-assisted content and layout workflows',
      'Practical integration of AI tools into daily creative work',
      'Iterative prompt testing and workflow refinement',
    ],
    enquirySubject: 'Enquiry: Prompt Engineering & AI Solutions',
  },
  {
    id: 'content-writing',
    index: '07',
    title: 'Content Writing',
    discipline: 'Editorial & Copy',
    description:
      'Clear, structured content writing, web copy and brand storytelling developed to inform readers and articulate brand identity with precision.',
    capabilities: [
      'Website copy and brand storytelling',
      'Editorial articles and blog publishing structure',
      'Research-informed written content and feature pieces',
      'Clear, audience-appropriate tone and formatting',
    ],
    enquirySubject: 'Enquiry: Content Writing',
  },
];
