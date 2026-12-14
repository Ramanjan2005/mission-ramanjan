export interface ContactLink {
  id: 'email' | 'linkedin' | 'github' | 'resume';
  label: string;
  value: string;
  href: string;
  isPlaceholder?: boolean;
  placeholderNote?: string;
}

export interface CrewProfileData {
  missionName: string;
  tagline: string;
  crewId: string;
  name: string;
  headline: string;
  identities: string[];
  education: {
    degree: string;
    institution: string;
    location: string;
    status: string;
  };
  bio: string[];
  interests: string[];
  contacts: ContactLink[];
}

/**
 * Editable Profile & Contact Configuration
 * Update GitHub URL or Resume PDF path here before publishing.
 */
export const crewProfile: CrewProfileData = {
  missionName: 'MISSION RAMANJAN',
  tagline: 'One Mission. Infinite Possibilities.',
  crewId: 'B.Tech AI & DS',
  name: 'Ramanjan Veeri',
  headline: 'Full Stack Developer · AI & Data Science · Student Leader',
  identities: [
    'Full Stack Developer',
    'AI & ML Engineer',
    'Software Engineer',
    'Student Leader',
  ],
  education: {
    degree: 'B.Tech in Artificial Intelligence and Data Science',
    institution: 'KL University',
    location: 'Vijayawada, Andhra Pradesh, India',
    status: 'Undergraduate',
  },
  bio: [
    "I'm Ramanjan Veeri, a B.Tech Artificial Intelligence and Data Science student at KL University, Vijayawada. I focus on building practical full-stack web applications and applied machine learning systems.",
    'Alongside engineering, I serve as Vice President of the KL-FOCUS CSE Student Body, coordinating technical clubs, campus hackathons, and flagship university events including Samyak and Surabhi.',
  ],
  interests: [
    'Full-Stack Engineering',
    'Applied NLP & Machine Learning',
    'Cloud-Native Deployment',
    'Interactive Web Interfaces',
    'Technical Community Leadership',
  ],
  contacts: [
    {
      id: 'email',
      label: 'Email',
      value: '2300030789cseh2@gmail.com',
      href: 'mailto:2300030789cseh2@gmail.com',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/ramanjanveeri',
      href: 'https://www.linkedin.com/in/ramanjanveeri/',
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/Ramanjan2005',
      href: 'https://github.com/Ramanjan2005',
      isPlaceholder: false,
    },
    {
      id: 'resume',
      label: 'Resume',
      value: 'Ramanjan_Veeri_Resume.pdf',
      href: `${import.meta.env.BASE_URL}Ramanjan_Veeri_Resume.pdf`,
    },
  ],
};
