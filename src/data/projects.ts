export interface ProjectMission {
  id: string;
  name: string;
  subtitle: string;
  year: string;
  hasRings?: boolean;
  orbitRadius: number;
  orbitSpeed: number;
  planetSize: number;
  description: string;
  problemStatement: string;
  technologies: string[];
  keyFeatures: string[];
  telemetryScreens: {
    title: string;
    caption: string;
    metrics: { label: string; value: string }[];
  }[];
  githubUrl: string;
  githubPlaceholder?: boolean;
  demoUrl: string;
  demoPlaceholder?: boolean;
}

/**
 * Editable Projects Configuration
 * Replace placeholder URLs once live repositories or deployments are published.
 */
export const projectMissions: ProjectMission[] = [
  {
    id: 'truthlens',
    name: 'TruthLens',
    subtitle: 'Fake News Detection System',
    year: '2024–2025',
    hasRings: true,
    orbitRadius: 4.2,
    orbitSpeed: 0.34,
    planetSize: 0.72,
    description:
      'An NLP and machine-learning credibility analysis system evaluating news articles using text preprocessing, TF-IDF vectorization, and supervised classification.',
    problemStatement:
      'Misinformation spreads quickly online, making it difficult for readers to assess whether unverified articles exhibit linguistic patterns common to fabricated content.',
    technologies: ['Python', 'NLP', 'Scikit-learn', 'TF-IDF', 'Streamlit'],
    keyFeatures: [
      'Automated text cleaning, stopword removal, and normalization pipeline',
      'TF-IDF feature extraction paired with supervised ML classification',
      'Interactive Streamlit interface for real-time article evaluation',
      'Clear credibility readout built for rapid verification',
    ],
    telemetryScreens: [
      {
        title: 'NLP Pipeline',
        caption: 'Tokenization → Normalization → TF-IDF',
        metrics: [
          { label: 'Input', value: 'Article Text / Headline' },
          { label: 'Features', value: 'TF-IDF Vectorizer' },
          { label: 'Model', value: 'Scikit-learn Pipeline' },
        ],
      },
      {
        title: 'Verification UI',
        caption: 'Interactive Streamlit classification interface',
        metrics: [
          { label: 'Frontend', value: 'Streamlit' },
          { label: 'Output', value: 'Credibility Classification' },
          { label: 'Source', value: 'GitHub Linked' },
        ],
      },
    ],
    githubUrl: 'https://github.com/Ramanjan2005/fake-news-detector-',
    githubPlaceholder: false,
    demoUrl: '#demo-placeholder-truthlens',
    demoPlaceholder: true,
  },
  {
    id: 'the-print-labs',
    name: 'ThePrintLabs',
    subtitle: 'Full-Stack Poster Store & AI Search Monorepo',
    year: '2025–2026',
    hasRings: false,
    orbitRadius: 6.4,
    orbitSpeed: 0.26,
    planetSize: 0.68,
    description:
      'A Turborepo monorepo e-commerce platform combining a customer poster storefront, admin dashboard, Express REST API with SQLite & Cloudinary, and the Python-based Fabi AI search assistant.',
    problemStatement:
      'Running a modern poster storefront requires coordinated customer browsing, secure inventory/order administration, cloud media delivery, and smart product discovery.',
    technologies: [
      'React',
      'Express.js',
      'Node.js',
      'SQLite',
      'Tailwind CSS',
      'Cloudinary',
      'Python',
      'Turborepo',
    ],
    keyFeatures: [
      'Separate customer store and admin dashboard built with React, Vite, and Tailwind CSS',
      'Express 5 REST API with JWT authentication, Zod validation, rate limiting, and SQLite persistence',
      'Cloudinary poster image delivery paired with shared @printlabs/* workspace packages',
      'Python Fabi poster-suggestion search service with automatic keyword-search fallback',
    ],
    telemetryScreens: [
      {
        title: 'Monorepo Architecture',
        caption: 'Storefront + Admin + Shared Packages (Turborepo)',
        metrics: [
          { label: 'Apps', value: 'Store & Admin (React)' },
          { label: 'API', value: 'Express 5 + SQLite' },
          { label: 'Media', value: 'Cloudinary' },
        ],
      },
      {
        title: 'Fabi AI Search',
        caption: 'Python poster recommendation service',
        metrics: [
          { label: 'Assistant', value: 'Fabi (Python)' },
          { label: 'Validation', value: 'Zod + Helmet' },
          { label: 'Repo', value: 'GitHub (Private)' },
        ],
      },
    ],
    githubUrl: 'https://github.com/saeedjamalhussains/printlabs_dev',
    githubPlaceholder: false,
    demoUrl: '#demo-placeholder-printlabs',
    demoPlaceholder: true,
  },
  {
    id: 'online-job-portal',
    name: 'Online Job Portal',
    subtitle: 'Multi-Role Recruitment Platform',
    year: '2024',
    hasRings: false,
    orbitRadius: 8.6,
    orbitSpeed: 0.2,
    planetSize: 0.62,
    description:
      'A responsive multi-role recruitment platform featuring candidate profiles, job search, application tracking workflows, and role-based access control.',
    problemStatement:
      'Conventional job boards often suffer from fragmented candidate-recruiter workflows and slow unfiltered searches across growing applicant databases.',
    technologies: ['React.js', 'Spring Boot', 'MySQL', 'JWT', 'REST APIs'],
    keyFeatures: [
      'Role-based access control for candidates and recruiters via JWT',
      'Indexed MySQL queries for fast candidate and job search',
      'End-to-end job posting, filtering, and application tracking',
      'Modular React frontend backed by Spring Boot REST services',
    ],
    telemetryScreens: [
      {
        title: 'Portal Architecture',
        caption: 'React frontend with Spring Boot REST APIs',
        metrics: [
          { label: 'Security', value: 'JWT & RBAC' },
          { label: 'Database', value: 'Indexed MySQL' },
          { label: 'Backend', value: 'Spring Boot' },
        ],
      },
      {
        title: 'Recruitment Workflow',
        caption: 'Candidate submission & recruiter screening flow',
        metrics: [
          { label: 'Roles', value: 'Candidate / Recruiter' },
          { label: 'Flow', value: 'Search → Apply → Review' },
          { label: 'Status', value: 'Repo link pending' },
        ],
      },
    ],
    githubUrl: '#github-placeholder-job-portal',
    githubPlaceholder: true,
    demoUrl: '#demo-placeholder-job-portal',
    demoPlaceholder: true,
  },
  {
    id: 'smart-business-dashboard',
    name: 'Smart Business Dashboard',
    subtitle: 'AI Demand Forecasting & Anomaly Analytics',
    year: '2025',
    hasRings: true,
    orbitRadius: 10.9,
    orbitSpeed: 0.14,
    planetSize: 0.66,
    description:
      'An AI-powered analytics dashboard for inventory demand forecasting and anomaly alerts designed to support data-driven business planning.',
    problemStatement:
      'Small and mid-sized businesses often rely on manual spreadsheet tracking, delaying reactions to demand shifts or unusual inventory anomalies.',
    technologies: ['Python', 'Facebook Prophet', 'Scikit-learn', 'Pandas', 'Streamlit'],
    keyFeatures: [
      'Time-series demand forecasting powered by Facebook Prophet',
      'Automated anomaly detection built with Scikit-learn',
      'Interactive SKU and inventory visualizations in Streamlit',
      'Designed to reduce manual monitoring with clear trend alerts',
    ],
    telemetryScreens: [
      {
        title: 'Forecasting Engine',
        caption: 'Time-series projection & seasonal decomposition',
        metrics: [
          { label: 'Forecaster', value: 'Facebook Prophet' },
          { label: 'Anomalies', value: 'Scikit-learn' },
          { label: 'Interface', value: 'Streamlit' },
        ],
      },
      {
        title: 'Inventory Alerts',
        caption: 'Automated anomaly flags & SKU trend tracking',
        metrics: [
          { label: 'Data Prep', value: 'Python + Pandas' },
          { label: 'Alerts', value: 'ML Anomaly Flags' },
          { label: 'Status', value: 'Demo link pending' },
        ],
      },
    ],
    githubUrl: '#github-placeholder-smart-dashboard',
    githubPlaceholder: true,
    demoUrl: '#demo-placeholder-smart-dashboard',
    demoPlaceholder: true,
  },
];

export interface SolarCategoryPlanet {
  id: 'projects' | 'skills' | 'experience' | 'achievements' | 'education';
  name: string;
  subtitle: string;
  ring?: boolean;
  orbitRadius: number;
  speed: number;
  size: number;
  targetSectionId: string;
  summary: string;
  highlights: string[];
}

export const solarCategoryPlanets: SolarCategoryPlanet[] = [
  {
    id: 'projects',
    name: 'Projects',
    subtitle: 'TruthLens · ThePrintLabs · Job Portal · Dashboard',
    ring: true,
    orbitRadius: 3.4,
    speed: 0.42,
    size: 0.62,
    targetSectionId: 'planetary-projects',
    summary:
      'Full-stack and AI/ML applications spanning NLP fake-news detection, a monorepo e-commerce poster store, Spring Boot/React platforms, and demand forecasting.',
    highlights: [
      'TruthLens — Fake News Detection (Python, NLP, Scikit-learn)',
      'ThePrintLabs — Poster Store Monorepo (React, Express, SQLite, Python)',
      'Online Job Portal & Smart Business Dashboard',
    ],
  },
  {
    id: 'skills',
    name: 'Skills',
    subtitle: 'Java · Python · React · AI/ML · Cloud',
    orbitRadius: 5.2,
    speed: 0.31,
    size: 0.54,
    targetSectionId: 'systems',
    summary:
      'Six core engineering areas covering full-stack development, AI/ML modeling, SQL databases, and AWS/Docker/Kubernetes.',
    highlights: [
      'Languages: Java, Python, C, SQL, JavaScript',
      'Frameworks: React.js, Node.js, Express.js, Spring Boot',
      'AI & Cloud: Scikit-learn, NLP, AWS, Docker, Kubernetes',
    ],
  },
  {
    id: 'experience',
    name: 'Experience',
    subtitle: 'Vice President — KL-FOCUS CSE Student Body',
    ring: true,
    orbitRadius: 7.1,
    speed: 0.23,
    size: 0.66,
    targetSectionId: 'archives',
    summary:
      'Student leadership, technical club management, recruitment, team coordination, and major university fests.',
    highlights: [
      'Vice President — KL-FOCUS CSE Student Body',
      'Samyak coordination (157+ technical events supported)',
      'Surabhi coordination (70+ collaborations recorded)',
    ],
  },
  {
    id: 'achievements',
    name: 'Achievements',
    subtitle: 'Hackathons · Certifications · Operations',
    orbitRadius: 9.0,
    speed: 0.17,
    size: 0.5,
    targetSectionId: 'archives',
    summary:
      'Key milestones across hackathons, NAAC documentation support, and large-scale certification audits.',
    highlights: [
      '3,000+ global certification records verified',
      'Y22 SDC Hackathon coordination & logistics',
      'NAAC Stalls & institutional documentation support',
    ],
  },
  {
    id: 'education',
    name: 'Education',
    subtitle: 'KL University · CSE',
    orbitRadius: 10.9,
    speed: 0.13,
    size: 0.52,
    targetSectionId: 'crew-profile',
    summary:
      'B.Tech in Computer Science and Engineering at KL University, Vijayawada.',
    highlights: [
      'B.Tech in Computer Science and Engineering',
      'KL University, Vijayawada',
      'Peer learning & technical mentorship',
    ],
  },
];
