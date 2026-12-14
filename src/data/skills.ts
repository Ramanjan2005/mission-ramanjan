export interface SkillModule {
  name: string;
  role: string;
  detail: string;
  usedIn: string[];
}

export interface ShipSystem {
  id: string;
  systemName: string;
  domain: string;
  powerLevel: number;
  summary: string;
  modules: SkillModule[];
}

/**
 * Editable Technical Skills Data
 */
export const shipSystems: ShipSystem[] = [
  {
    id: 'core-engineering',
    systemName: 'Core Engineering',
    domain: 'Java · C · Spring Boot',
    powerLevel: 92,
    summary:
      'Object-oriented architecture, backend services, and foundational data structures.',
    modules: [
      {
        name: 'Java',
        role: 'Backend & OOP',
        detail:
          'Object-oriented design, collections, concurrency, and backend application development.',
        usedIn: ['Online Job Portal', 'Spring Boot APIs'],
      },
      {
        name: 'C',
        role: 'Systems Foundations',
        detail:
          'Procedural programming, pointers, memory management, and algorithmic problem solving.',
        usedIn: ['Core CS Foundations'],
      },
      {
        name: 'Spring Boot',
        role: 'REST Microservices',
        detail:
          'RESTful APIs, dependency injection, JWT authentication, and database integration.',
        usedIn: ['Online Job Portal'],
      },
    ],
  },
  {
    id: 'computational',
    systemName: 'Data Science & Python',
    domain: 'Python · Pandas · NumPy',
    powerLevel: 94,
    summary:
      'Data processing, exploratory analysis, feature engineering, and analytical pipelines.',
    modules: [
      {
        name: 'Python',
        role: 'Core Language',
        detail:
          'Backend automation, data science pipelines, and machine learning experimentation.',
        usedIn: ['TruthLens', 'Smart Business Dashboard'],
      },
      {
        name: 'Pandas',
        role: 'Data Wrangling',
        detail:
          'DataFrame cleaning, feature engineering, aggregation, and exploratory analysis.',
        usedIn: ['Smart Business Dashboard', 'TruthLens'],
      },
      {
        name: 'NumPy',
        role: 'Numerical Computing',
        detail:
          'Vectorized array operations, numerical transformations, and linear algebra.',
        usedIn: ['AI/ML Pipelines'],
      },
    ],
  },
  {
    id: 'interface-nav',
    systemName: 'Frontend & Node.js',
    domain: 'React.js · JS · HTML/CSS · Express',
    powerLevel: 90,
    summary:
      'Responsive web interfaces, modern React architecture, and Node.js APIs.',
    modules: [
      {
        name: 'React.js',
        role: 'UI Architecture',
        detail:
          'Component systems, hooks, state management, and interactive single-page apps.',
        usedIn: ['Online Job Portal', 'Mission Ramanjan'],
      },
      {
        name: 'JavaScript',
        role: 'Web Logic',
        detail:
          'Asynchronous workflows, API integration, and interactive client behavior.',
        usedIn: ['Web Applications'],
      },
      {
        name: 'HTML & CSS',
        role: 'Markup & Styling',
        detail:
          'Semantic HTML, responsive Grid/Flexbox layouts, and accessible styling.',
        usedIn: ['Web Applications'],
      },
      {
        name: 'Node.js & Express.js',
        role: 'Backend Runtime',
        detail:
          'Event-driven server development and lightweight REST API routing.',
        usedIn: ['Full-Stack Web Systems'],
      },
    ],
  },
  {
    id: 'intelligence',
    systemName: 'AI & Machine Learning',
    domain: 'ML · NLP · Scikit-learn',
    powerLevel: 91,
    summary:
      'Supervised classification, natural language processing, and anomaly detection.',
    modules: [
      {
        name: 'Machine Learning',
        role: 'Predictive Modeling',
        detail:
          'Classification, regression, evaluation metrics, and model validation.',
        usedIn: ['TruthLens', 'Smart Business Dashboard'],
      },
      {
        name: 'NLP',
        role: 'Text Processing',
        detail:
          'Tokenization, text normalization, TF-IDF vectorization, and text classification.',
        usedIn: ['TruthLens'],
      },
      {
        name: 'Scikit-learn',
        role: 'Model Pipelines',
        detail:
          'Feature pipelines, model training, cross-validation, and anomaly detection.',
        usedIn: ['TruthLens', 'Smart Business Dashboard'],
      },
    ],
  },
  {
    id: 'data-storage',
    systemName: 'Databases',
    domain: 'SQL · MySQL',
    powerLevel: 88,
    summary:
      'Relational schema design, indexed query optimization, and transactional integrity.',
    modules: [
      {
        name: 'SQL',
        role: 'Query Design',
        detail:
          'Joins, aggregations, schema normalization, and query performance tuning.',
        usedIn: ['Online Job Portal'],
      },
      {
        name: 'MySQL',
        role: 'Relational Storage',
        detail:
          'Indexed lookups and structured persistence for multi-role applications.',
        usedIn: ['Online Job Portal'],
      },
    ],
  },
  {
    id: 'cloud-deploy',
    systemName: 'Cloud & DevOps',
    domain: 'AWS · Docker · Kubernetes · Git · Linux',
    powerLevel: 86,
    summary:
      'Containerized packaging, cloud hosting, version control, and CI/CD automation.',
    modules: [
      {
        name: 'AWS',
        role: 'Cloud Infrastructure',
        detail:
          'Cloud compute and storage foundations (EC2, S3) for scalable deployment.',
        usedIn: ['Cloud Deployments'],
      },
      {
        name: 'Docker',
        role: 'Containerization',
        detail:
          'Packaging services and dependencies for consistent cross-environment runs.',
        usedIn: ['Deployment Workflows'],
      },
      {
        name: 'Kubernetes',
        role: 'Orchestration',
        detail:
          'Container scheduling, scaling concepts, and resilient service orchestration.',
        usedIn: ['Cloud-Native Architecture'],
      },
      {
        name: 'Git & GitHub',
        role: 'Version Control',
        detail:
          'Branching workflows, pull requests, code reviews, and release management.',
        usedIn: ['All Projects'],
      },
      {
        name: 'Linux & CI/CD',
        role: 'Operations & Automation',
        detail:
          'Shell administration, automated build verification, and deployment pipelines.',
        usedIn: ['Engineering Operations'],
      },
    ],
  },
];
