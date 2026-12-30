export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  location?: string;
  period: string;
  type: 'Work Experience' | 'Education';
  responsibilities: string[];
}

export const EXPERIENCE_TIMELINE: ExperienceEntry[] = [
  {
    id: 'sharkhouse-101',
    role: 'Online Assistant Representative',
    organization: 'Sharkhouse 101',
    period: 'February 2022 – June 2024',
    type: 'Work Experience',
    responsibilities: [
      'Attended to customers online across digital touchpoints.',
      'Responded to customer enquiries promptly and professionally.',
      'Provided timely, reliable customer support with consistent service standards.',
      'Developed strong communication and problem-solving skills through sustained customer interaction.',
    ],
  },
  {
    id: 'tansian-university',
    role: 'B.Sc. Computer Science',
    organization: 'Tansian University',
    location: 'Oba, Anambra State, Nigeria',
    period: 'Graduated 2020',
    type: 'Education',
    responsibilities: [
      'Completed undergraduate degree in Computer Science, establishing foundational grounding in computing principles and software systems.',
    ],
  },
  {
    id: 'web-dev-intern',
    role: 'Web Development Intern',
    organization: 'Anambra State',
    location: 'Anambra State, Nigeria',
    period: '2019',
    type: 'Work Experience',
    responsibilities: [
      'Completed an internship focused on learning web development fundamentals as part of academic training.',
      'Gained foundational hands-on experience building and structuring websites.',
    ],
  },
];
