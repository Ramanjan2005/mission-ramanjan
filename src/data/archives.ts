export interface LeadershipPillar {
  title: string;
  detail: string;
}

export interface MissionMetric {
  label: string;
  value: string;
  context: string;
}

export interface ArchiveLog {
  id: string;
  date: string;
  category: 'Leadership' | 'Events' | 'Operations' | 'Certifications';
  title: string;
  organization: string;
  summary: string;
  details: string[];
}

export const leadershipRecord = {
  role: 'Vice President',
  organization: 'KL-FOCUS · CSE Student Body',
  location: 'KL University, Vijayawada',
  overview:
    'Leading student initiatives, technical club operations, recruitment, and cross-team coordination across the CSE student community.',
  pillars: [
    {
      title: 'Student Leadership & Club Management',
      detail:
        'Guiding student teams, organizing club activities, and aligning technical tracks.',
    },
    {
      title: 'Recruitment & Team Management',
      detail:
        'Onboarding student coordinators, delegating operational roles, and mentoring peers.',
    },
    {
      title: 'Technical Event Organization',
      detail:
        'Planning workshops, hackathons, peer-learning sessions, and speaker workflows.',
    },
    {
      title: 'Samyak & Surabhi Coordination',
      detail:
        'Coordinating registrations, poster workflows, and certifications for flagship fests.',
    },
  ] as LeadershipPillar[],
};

export const missionMetrics: MissionMetric[] = [
  {
    label: 'Samyak Events',
    value: '157+',
    context: 'Technical events supported during Samyak coordination',
  },
  {
    label: 'Surabhi Collaborations',
    value: '70+',
    context: 'Cross-team collaborations coordinated across campus',
  },
  {
    label: 'Certifications Checked',
    value: '3,000+',
    context: 'Global certification records audited and verified',
  },
];

export const archiveLogs: ArchiveLog[] = [
  {
    id: 'focus-vp',
    date: '2026–2027',
    category: 'Leadership',
    title: 'Vice President — KL-FOCUS CSE Student Body',
    organization: 'KL-FOCUS, KL University',
    summary:
      'Overseeing student leadership, technical club operations, recruitment, and multi-team event execution.',
    details: [
      'Directing student club activities, technical initiatives, and team coordination.',
      'Managing recruitment workflows and cross-functional student leadership committees.',
      'Coordinating between faculty stakeholders, student organizers, and participants.',
    ],
  },
  {
    id: 'samyak-surabhi',
    date: '2025–2026',
    category: 'Events',
    title: 'Samyak & Surabhi Operations Coordination',
    organization: 'KL University Flagship Fests',
    summary:
      'Supported 157+ Samyak technical events and 70+ Surabhi collaborations across registrations, certifications, and poster workflows.',
    details: [
      'Coordinated registrations, event scheduling, and participant communications.',
      'Managed certification pipelines and promotional poster workflows across teams.',
    ],
  },
  {
    id: 'global-cert-review',
    date: 'MAR 2025',
    category: 'Operations',
    title: 'Global Certification Audit',
    organization: 'KL University Student Operations',
    summary:
      'Reviewed and validated more than 3,000 global certification records.',
    details: [
      'Verified credential records accurately under tight operational timelines.',
      'Maintained structured audit logs to support university certification tracking.',
    ],
  },
  {
    id: 'naac-stalls',
    date: 'JAN 2025',
    category: 'Operations',
    title: 'NAAC Stalls & Documentation Support',
    organization: 'KL University',
    summary:
      'Contributed to university showcase stalls, documentation prep, and on-ground coordination.',
    details: [
      'Prepared and organized showcase materials and activity reports.',
      'Supported faculty and student teams during institutional review activities.',
    ],
  },
  {
    id: 'y22-sdc-hackathon',
    date: 'DEC 2024',
    category: 'Events',
    title: 'Y22 SDC Hackathon Coordination',
    organization: 'KL-FOCUS / SDC',
    summary:
      'Supported logistics, room arrangements, and catering operations alongside senior coordinators.',
    details: [
      'Managed room readiness and smooth participant flow during hackathon sprints.',
      'Coordinated with senior organizers to keep event schedules on track.',
    ],
  },
  {
    id: 'tech-society-director',
    date: '2024–2025',
    category: 'Leadership',
    title: 'Tech & Society Director / KL-CIIE Core Member',
    organization: 'KL-FOCUS & KL-CIIE',
    summary:
      'Led peer-learning workshops and supported entrepreneurship ideation bootcamps.',
    details: [
      'Facilitated technical knowledge-sharing sessions for CSE peers.',
      'Collaborated with KL-CIIE Entrepreneurship Cell on startup showcases and ideation bootcamps.',
    ],
  },
  {
    id: 'certifications',
    date: '2024',
    category: 'Certifications',
    title: 'Verified Technical Certifications',
    organization: 'Salesforce · Udemy · IBM / Coursera',
    summary:
      'Completed industry-recognized training across AI fundamentals, full-stack Spring Boot/React, and exploratory data analysis.',
    details: [
      'Salesforce Certified AI Associate (2024)',
      'React.js and Spring Boot Full Stack Developer — Udemy (2024)',
      'Exploratory Data Analysis for Machine Learning — IBM & Coursera (2024)',
    ],
  },
];
