export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  category: string;
  year: string;
  overview: string;
  role: string;
  processNotes: string[];
  confirmedTechnologies: string[];
  liveUrl?: string;
  previewType: 'live-embed' | 'editorial-architecture';
  featured?: boolean;
}

/**
 * Scalable Project Registry
 * Add new projects to this array and they will automatically render
 * in the Selected Projects editorial showcase.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'awemic',
    index: '01',
    name: 'AWÉMIC',
    subtitle: 'Personal Shopping House',
    category: 'Digital Brand & Web Experience',
    year: 'Active Venture',
    overview:
      'AWÉMIC is a personal shopping brand focused on fashion, luxury shopping and personal shopping assistance. Presented as a refined website and digital brand experience designed to introduce the house, its personal shopping identity and client-focused luxury curation.',
    role: 'Founder, Digital Brand Direction & Website Development',
    processNotes: [
      'Defined the digital brand identity and editorial positioning around fashion and luxury personal shopping assistance.',
      'Structured the web presentation to communicate exclusivity, clarity and accessible client enquiry pathways.',
      'Deployed as a live, publicly accessible web experience hosted on Vercel.',
    ],
    confirmedTechnologies: ['Web Platform', 'Responsive Web Design', 'Vercel Deployment'],
    liveUrl: 'https://awemic.vercel.app/',
    previewType: 'live-embed',
    featured: true,
  },
  {
    id: 'ai-built-blog',
    index: '02',
    name: 'AI-Built Blog Website',
    subtitle: 'Responsive React Publishing Platform',
    category: 'Frontend Web Application · AI-Assisted Development',
    year: 'CV Featured Build',
    overview:
      'A fully functional blog website designed and built using React, leveraging Claude and Gemini as AI development assistants for coding, layout architecture and content structure.',
    role: 'Frontend Web Developer (React & AI-Assisted Workflow)',
    processNotes: [
      'Combined traditional frontend engineering in React, HTML5, CSS3 and JavaScript with structured AI-assisted development workflows.',
      'Used Claude and Gemini iteratively to accelerate component coding, layout composition and content organization.',
      'Implemented a clean, responsive publishing layout tailored for organizing and reading long-form articles across devices.',
    ],
    confirmedTechnologies: ['React.js', 'HTML5', 'CSS3', 'JavaScript', 'Claude', 'Gemini'],
    previewType: 'editorial-architecture',
    featured: true,
  },
];
