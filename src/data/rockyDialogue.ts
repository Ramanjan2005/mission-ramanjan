export interface RockyPromptOption {
  id: string;
  label: string;
  reply: string;
  actionSection?: string;
  actionLabel?: string;
}

export interface RockyChatReply {
  text: string;
  actionSection?: string;
  actionLabel?: string;
}

export const rockyContextualMessages: Record<string, string> = {
  awakening:
    'Welcome! Click "Dive In" to explore Ramanjan Veeri’s portfolio.',
  cockpit:
    'Hi, I’m Rocky. Ask me about Ramanjan’s projects, tech stack, KL-FOCUS leadership, or resume.',
  'crew-profile':
    'Ramanjan Veeri is pursuing B.Tech in Computer Science and Engineering (CSE) at KL University and serves as Vice President of KL-FOCUS.',
  systems:
    'Select any category card or technology badge to inspect how it’s used across projects.',
  'planetary-projects':
    'Rotate the 3D solar system or click any planet—TruthLens, ThePrintLabs, Online Job Portal, or Smart Business Dashboard—for full details.',
  archives:
    'Highlights include 157+ Samyak events, 70+ Surabhi collaborations, and 3,000+ verified certification records.',
  contact:
    'Ready to connect? Send a message, download the resume PDF, or reach out via email, GitHub, or LinkedIn.',
};

export const rockyQuickPrompts: RockyPromptOption[] = [
  {
    id: 'projects',
    label: 'Projects',
    reply:
      'Four featured projects: TruthLens (NLP fake-news detector), ThePrintLabs (poster store & AI search monorepo), Online Job Portal (React + Spring Boot + MySQL), and Smart Business Dashboard (Prophet + Scikit-learn).',
    actionSection: 'planetary-projects',
    actionLabel: 'View Projects',
  },
  {
    id: 'skills',
    label: 'Tech Stack',
    reply:
      'Java, Python, C, SQL, React.js, Node.js, Express.js, Spring Boot, MySQL, AWS, Docker, Kubernetes, Pandas, NumPy, Scikit-learn, and NLP.',
    actionSection: 'systems',
    actionLabel: 'View Skills',
  },
  {
    id: 'leadership',
    label: 'Leadership',
    reply:
      'Vice President of KL-FOCUS CSE Student Body—managing teams, recruitment, Samyak (157+ technical events), and Surabhi (70+ collaborations).',
    actionSection: 'archives',
    actionLabel: 'View Experience',
  },
  {
    id: 'contact',
    label: 'Contact & Resume',
    reply:
      'Email: 2300030789cseh2@gmail.com · GitHub: github.com/Ramanjan2005 · LinkedIn: linkedin.com/in/ramanjanveeri · Resume PDF available in Contact.',
    actionSection: 'contact',
    actionLabel: 'Go to Contact',
  },
];

/**
 * Rule-based conversational assistant matcher for Rocky.
 */
export function getRockyReply(rawQuery: string): RockyChatReply {
  const q = rawQuery.toLowerCase().trim();

  if (!q) {
    return {
      text: 'Ask me about projects, skills, KL-FOCUS leadership, education, or contact info.',
    };
  }

  if (
    q.includes('fist') ||
    q.includes('bump') ||
    q.includes('amaze') ||
    q.includes('friend')
  ) {
    return {
      text: 'Fist my bump! Glad to help you explore Ramanjan’s work.',
    };
  }

  if (
    q.includes('print') ||
    q.includes('poster') ||
    q.includes('fabi') ||
    q.includes('monorepo')
  ) {
    return {
      text: 'ThePrintLabs is a full-stack Turborepo poster e-commerce platform with a React storefront, admin dashboard, Express + SQLite + Cloudinary API, and the Python Fabi search assistant.',
      actionSection: 'planetary-projects',
      actionLabel: 'Inspect ThePrintLabs',
    };
  }

  if (
    q.includes('truthlens') ||
    q.includes('fake news') ||
    q.includes('nlp')
  ) {
    return {
      text: 'TruthLens is an NLP fake-news detection system built with Python, text preprocessing, TF-IDF, Scikit-learn, and Streamlit. Its GitHub repo is linked in Projects.',
      actionSection: 'planetary-projects',
      actionLabel: 'Inspect TruthLens',
    };
  }

  if (q.includes('job') || q.includes('portal') || q.includes('spring')) {
    return {
      text: 'Online Job Portal is a multi-role recruitment platform built with React.js, Spring Boot, MySQL, and JWT role-based access control.',
      actionSection: 'planetary-projects',
      actionLabel: 'View Projects',
    };
  }

  if (
    q.includes('dashboard') ||
    q.includes('prophet') ||
    q.includes('business') ||
    q.includes('anomaly')
  ) {
    return {
      text: 'Smart Business Dashboard uses Python, Facebook Prophet, Scikit-learn, and Streamlit for inventory demand forecasting and anomaly alerts.',
      actionSection: 'planetary-projects',
      actionLabel: 'View Projects',
    };
  }

  if (
    q.includes('project') ||
    q.includes('build') ||
    q.includes('portfolio') ||
    q.includes('work')
  ) {
    return {
      text: 'Featured projects: TruthLens, ThePrintLabs (poster store & AI search monorepo), Online Job Portal, and Smart Business Dashboard.',
      actionSection: 'planetary-projects',
      actionLabel: 'View Projects',
    };
  }

  if (
    q.includes('skill') ||
    q.includes('tech') ||
    q.includes('stack') ||
    q.includes('java') ||
    q.includes('python') ||
    q.includes('react') ||
    q.includes('aws') ||
    q.includes('docker') ||
    q.includes('kubernetes')
  ) {
    return {
      text: 'Core stack: Java, Python, C, SQL, React.js, Node.js, Express.js, Spring Boot, MySQL, AWS, Docker, Kubernetes, Pandas, NumPy, Scikit-learn, and NLP.',
      actionSection: 'systems',
      actionLabel: 'View Skills',
    };
  }

  if (
    q.includes('focus') ||
    q.includes('leader') ||
    q.includes('samyak') ||
    q.includes('surabhi') ||
    q.includes('vice') ||
    q.includes('event') ||
    q.includes('club') ||
    q.includes('achieve')
  ) {
    return {
      text: 'Ramanjan is Vice President of the KL-FOCUS CSE Student Body—coordinating teams, recruitment, 157+ Samyak events, 70+ Surabhi collaborations, Y22 SDC Hackathon, and 3,000+ certification audits.',
      actionSection: 'archives',
      actionLabel: 'View Experience',
    };
  }

  if (
    q.includes('edu') ||
    q.includes('college') ||
    q.includes('university') ||
    q.includes('kl') ||
    q.includes('degree') ||
    q.includes('who') ||
    q.includes('about') ||
    q.includes('ramanjan') ||
    q.includes('cse')
  ) {
    return {
      text: 'Ramanjan Veeri is pursuing B.Tech in Computer Science and Engineering (CSE) at KL University, Vijayawada.',
      actionSection: 'crew-profile',
      actionLabel: 'View About',
    };
  }

  if (
    q.includes('contact') ||
    q.includes('email') ||
    q.includes('linkedin') ||
    q.includes('github') ||
    q.includes('resume') ||
    q.includes('hire') ||
    q.includes('cv')
  ) {
    return {
      text: 'Email: 2300030789cseh2@gmail.com · GitHub: github.com/Ramanjan2005 · LinkedIn: linkedin.com/in/ramanjanveeri · Resume PDF is available in Contact.',
      actionSection: 'contact',
      actionLabel: 'Go to Contact',
    };
  }

  return {
    text: 'Try asking about Ramanjan’s projects (TruthLens, ThePrintLabs, Job Portal, Smart Dashboard), skills (Java, Python, React, AI/ML, AWS), KL-FOCUS leadership, or contact details.',
  };
}
