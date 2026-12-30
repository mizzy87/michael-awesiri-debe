export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string | null;
  handle: string;
  isPlaceholder?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'HOME', href: '#home' },
  { id: 'about', label: 'ABOUT', href: '#about' },
  { id: 'skills', label: 'SKILLS', href: '#skills' },
  { id: 'projects', label: 'PROJECTS', href: '#projects' },
  { id: 'services', label: 'SERVICES', href: '#services' },
  { id: 'experience', label: 'EXPERIENCE', href: '#experience' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
];

export const PROFILE = {
  firstName: 'MICHAEL',
  lastName: 'AWESIRI DEBE',
  fullName: 'Michael Awesiri Debe',
  monogram: 'M.A.D',
  title: 'Digital Creative | Web Developer | Media Professional',
  positioning:
    'A multidisciplinary digital creative working across web development, artificial intelligence, digital marketing, media, content creation and entrepreneurship.',
  heroIntro:
    'I build digital experiences, explore emerging technologies and transform creative ideas into meaningful solutions.',
  aboutLead:
    'I am a digital creative with a background in Computer Science and practical experience in frontend web development. I work with modern web technologies and AI-assisted development tools to create responsive digital experiences. My interests also extend into digital marketing, media, content creation and entrepreneurship.',
  aboutExtended:
    'Trained in Computer Science and strengthened by hands-on customer-facing operations, I approach digital work with both technical structure and human clarity. Whether building modern React interfaces, applying AI-assisted workflows to move ideas into production, or shaping digital brand presence, my focus stays grounded in craft, responsiveness and reliable execution.',
  availability: 'Open to Full-Time Roles & Client Commissions',
  location: 'Lagos State, Nigeria',
  coordinates: '6.5244° N, 3.3792° E',
  cvPdfPath: '/Michael_Debe_CV.pdf',
  contact: {
    email: 'michaeldebe25@gmail.com',
    phoneDisplay: '0906 306 1437',
    phoneHref: 'tel:+2349063061437',
    whatsappDisplay: '0706 551 4191',
    whatsappNumber: '2347065514191',
    whatsappHref: 'https://wa.me/2347065514191?text=Hello%20Michael%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect.',
    location: 'Lagos State, Nigeria',
  },
  // Replace `href: null` with your live profile URLs once ready
  socials: [
    {
      label: 'LinkedIn',
      href: null,
      handle: 'Profile link to be added',
      isPlaceholder: true,
    },
    {
      label: 'GitHub',
      href: null,
      handle: 'Profile link to be added',
      isPlaceholder: true,
    },
    {
      label: 'Instagram / Media',
      href: null,
      handle: 'Profile link to be added',
      isPlaceholder: true,
    },
  ] as SocialLink[],
  education: {
    degree: 'B.Sc. Computer Science',
    institution: 'Tansian University, Oba, Anambra State, Nigeria',
    year: 'Graduated 2020',
  },
} as const;
