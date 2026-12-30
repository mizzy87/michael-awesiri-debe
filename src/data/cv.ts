/**
 * Exact factual Curriculum Vitae data sourced verbatim from Michael_Debe_CV.docx
 */
export const CV_DOCUMENT = {
  fullName: 'MICHAEL AWESIRI DEBE',
  headline: 'Frontend Web Developer (React) | AI-Assisted Development',
  contactLine: {
    email: 'michaeldebe25@gmail.com',
    phone: '0906 306 1437',
    location: 'Lagos State, Nigeria',
  },
  profile:
    "Aspiring web developer with a Bachelor's degree in Computer Science and hands-on experience building with React, HTML, CSS, and JavaScript. Skilled at using AI-assisted development tools (Claude, Gemini) to design, build, and ship websites efficiently. Background in customer-facing roles that strengthened communication, problem-solving, and reliability. Looking to grow as a frontend/React developer.",
  skills: [
    'HTML5 & CSS3',
    'JavaScript',
    'React.js',
    'AI-Assisted Development (Claude, Gemini)',
    'Responsive Web Design',
    'Customer Support & Communication',
  ],
  projects: [
    {
      name: 'AI-Built Blog Website',
      bullets: [
        'Designed and built a fully functional blog website using React, with Claude and Gemini as AI development assistants for coding, layout, and content structure.',
        'Implemented a clean, responsive layout suitable for publishing and organizing blog content.',
        'Gained practical experience combining traditional frontend coding with AI-assisted workflows to accelerate development.',
      ],
    },
  ],
  workExperience: [
    {
      role: 'Online Assistant Representative',
      organization: 'Sharkhouse 101',
      period: 'Feb 2022 – Jun 2024',
      bullets: [
        'Attended to customers online, responding to inquiries and providing support in a timely, professional manner.',
        'Built strong communication and problem-solving skills through consistent customer interaction.',
      ],
    },
    {
      role: 'Web Development Intern',
      organization: 'Anambra State',
      period: '2019',
      bullets: [
        'Completed an internship focused on learning web development fundamentals as part of academic training.',
        'Gained foundational exposure to building and structuring websites.',
      ],
    },
  ],
  education: {
    degree: 'B.Sc. Computer Science',
    institution: 'Tansian University, Oba, Anambra State, Nigeria',
    period: 'Graduated 2020',
  },
} as const;
