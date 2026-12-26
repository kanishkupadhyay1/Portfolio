export type ProjectCategory = 'All' | 'Full-Stack' | 'AI / ML & Edge' | 'Systems & IoT';

export interface ProjectItem {
  id: string;
  title: string;
  hook: string;
  subtitle?: string;
  date?: string;
  category: Exclude<ProjectCategory, 'All'>;
  featuredSpan?: boolean;
  summary: string;
  problem: string;
  architecture: string[];
  stack: string[];
  filterSkills: string[];
  githubUrl: string;
  liveUrl?: string;
  previewImage?: string;
  accent: 'violet' | 'mint' | 'azure' | 'amber' | 'coral';
}

export interface ArchiveRepo {
  id: string;
  name: string;
  description: string;
  techHint: string;
  filterSkills: string[];
  githubUrl: string;
  category: string;
}

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'fundsphere',
    title: 'FundSphere (VaultIQ)',
    hook: 'AI wealth, OCR & risk dashboard',
    subtitle: 'AI Wealth & Liability Management Platform',
    date: 'June 2026',
    category: 'Full-Stack',
    featuredSpan: true,
    summary:
      'Full-stack AI-powered wealth & liability management platform centralizing assets, liabilities, investments, insurance, and financial documents. Integrates AI-powered OCR, financial health assessment, loan risk prediction, and cash flow forecasting.',
    problem:
      'Personal financial records are fragmented across banking portals, PDFs, loan statements, and insurance policies, making unified risk assessment and forward cash-flow planning difficult.',
    architecture: [
      'RESTful Node.js / Express.js backend backed by MongoDB collections for assets, liabilities, investments, insurance, and uploaded document metadata.',
      'JWT-based authentication layer isolating per-user financial vaults and protected API routes.',
      'AI-powered OCR extraction paired with structured financial health assessment, loan risk prediction, and cash flow forecasting workflows.',
      'Responsive React.js dashboard unifying net-worth context and document management in a single workspace.',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'AI OCR / Forecasting'],
    filterSkills: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT Auth', 'Generative AI', 'JavaScript'],
    githubUrl: 'https://github.com/kanishkupadhyay1/vaultiq',
    liveUrl: 'https://fundsphere-sigma.vercel.app',
    accent: 'mint',
  },
  {
    id: 'firesmoke',
    title: 'Fire & Smoke Detector',
    hook: 'Real-time YOLOv8 smoke & fire detection',
    subtitle: 'IIT Indore Summer Internship',
    date: 'Jun – Jul 2026',
    category: 'AI / ML & Edge',
    summary:
      'Real-time on-device smoke and fire detection desktop application engineered during the IIT Indore summer internship, focused on optimized inference and clean operator UI.',
    problem:
      'Safety-critical environments need immediate visual hazard detection on local hardware without relying on high-latency cloud round-trips.',
    architecture: [
      'YOLOv8 detection pipeline configured for local on-device inference over camera/video streams.',
      'PyQt5 desktop operator interface designed for clear visual status monitoring and responsive frame inspection.',
      'Performance tuning and structured technical documentation compiled into formal internship reports and presentations.',
    ],
    stack: ['Python', 'YOLOv8', 'PyQt5', 'Edge AI'],
    filterSkills: ['Python', 'YOLOv8', 'PyQt5', 'Linux', 'Git'],
    githubUrl: 'https://github.com/kanishkupadhyay1/FireSmokeDetectorEdgeAI',
    accent: 'coral',
  },
  {
    id: 'eduadapt',
    title: 'EduAdapt',
    hook: 'Adaptive learning built with Gen AI',
    subtitle: 'Adaptive Learning Platform',
    category: 'AI / ML & Edge',
    summary:
      'Adaptive educational platform featured among flagship builds, designed around personalized learning experiences; link straight to repository documentation for full details.',
    problem:
      'Static curricula rarely adapt to individual learner pacing or mastery gaps across different topics.',
    architecture: [
      'Modular adaptive learning flow structured for iterative refinement and clear documentation.',
      'Clean repository organization accessible for inspection and collaborative extension.',
    ],
    stack: ['Generative AI', 'Adaptive Learning'],
    filterSkills: ['Generative AI', 'RAG Pipelines', 'Git', 'GitHub'],
    githubUrl: 'https://github.com/kanishkupadhyay1/EduAdapt',
    accent: 'violet',
  },
  {
    id: 'solved-it',
    title: 'Solved IT!',
    hook: 'Multi-platform DSA progress tracker',
    subtitle: 'Multi-Platform DSA Problem Tracker',
    date: 'April 2026',
    category: 'Full-Stack',
    summary:
      'Full-stack DSA problem tracker managing multi-platform problem-solving progress with categorization, difficulty tagging, efficient REST APIs, and analytics-friendly database design.',
    problem:
      'Tracking algorithmic practice across platforms quickly gets messy without unified topic categorization, difficulty tags, and revision visibility.',
    architecture: [
      'React.js frontend engineered for fast filtering by difficulty, topic category, and completion status.',
      'Node.js & Express.js REST API layer engineered for clean CRUD operations and structured query patterns.',
      'Analytics-friendly MongoDB schema capturing multi-platform problem metadata and progress history.',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    filterSkills: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript'],
    githubUrl: 'https://github.com/kanishkupadhyay1/Solved-IT-',
    liveUrl: 'https://solved-it.vercel.app',
    accent: 'mint',
  },
  {
    id: 'speech-hmm',
    title: 'SpeechHMM',
    hook: 'Hidden Markov Model speech explorer',
    subtitle: 'Speech Modeling & HMM Web Interface',
    category: 'AI / ML & Edge',
    summary:
      'Interactive speech modeling and Hidden Markov Model project with a deployed live web interface.',
    problem:
      'Probabilistic sequence models like Hidden Markov Models can feel abstract without interactive inspection of speech modeling behavior.',
    architecture: [
      'Hidden Markov Model speech modeling workflow wrapped in an accessible web experience.',
      'Deployed publicly on Vercel for instant hands-on exploration.',
    ],
    stack: ['Speech Processing', 'Hidden Markov Models', 'Web App'],
    filterSkills: ['Hidden Markov Models', 'Python', 'Machine Learning'],
    githubUrl: 'https://github.com/kanishkupadhyay1/SpeechHMM',
    liveUrl: 'https://speech-hmm.vercel.app',
    accent: 'violet',
  },
  {
    id: 'bicycle-demand',
    title: 'Bicycle Rental Demand',
    hook: 'ML-powered bike rental forecasting',
    subtitle: 'ML Demand Forecasting Web App',
    category: 'AI / ML & Edge',
    summary:
      'ML-driven demand forecasting system estimating bicycle rental volume with a deployed interactive interface.',
    problem:
      'Balancing fleet availability requires estimating rental demand under varying conditions rather than relying on static averages.',
    architecture: [
      'Machine learning regression/forecasting pipeline predicting expected bicycle rental volume.',
      'Interactive web frontend deployed via Vercel for testing scenarios directly in the browser.',
    ],
    stack: ['Machine Learning', 'Forecasting', 'Web App'],
    filterSkills: ['Machine Learning', 'Python', 'GitHub'],
    githubUrl: 'https://github.com/kanishkupadhyay1/AI-Based-Bicycle-Rental-Demand-Prediction',
    liveUrl: 'https://ai-based-bicycle-rental-demand-pred.vercel.app',
    accent: 'azure',
  },
  {
    id: 'smart-parking',
    title: 'IoT Smart Parking',
    hook: 'Hybrid IoT real-time parking dashboard',
    subtitle: 'Real-Time Telemetry & Network Topology',
    category: 'Systems & IoT',
    summary:
      'Hybrid IoT smart parking dashboard combining real-time Socket.IO telemetry, SQLite persistence, and a Cisco Packet Tracer network topology.',
    problem:
      'Urban and campus parking systems need live slot visibility synchronized cleanly between network topology simulation and operator dashboards.',
    architecture: [
      'React, Vite, and Tailwind CSS dashboard reflecting live parking slot state updates.',
      'Express + Socket.IO backend broadcasting real-time telemetry events with SQLite persistence.',
      'Companion Cisco Packet Tracer network topology modeling the connected IoT sensor layout.',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Express', 'Socket.IO', 'SQLite', 'Cisco Packet Tracer'],
    filterSkills: ['React.js', 'Vite', 'Tailwind CSS', 'Express.js', 'Socket.IO', 'SQLite', 'Cisco Packet Tracer', 'JavaScript'],
    githubUrl: 'https://github.com/kanishkupadhyay1/IOT_BASED_SMART_PARKING_SYSTEM',
    accent: 'azure',
  },
  {
    id: 'leetcode-archive',
    title: 'LeetCode Solutions',
    hook: '620+ curated Java DSA solutions',
    subtitle: '620+ Solved · Java & DSA',
    category: 'Systems & IoT',
    summary:
      'Curated solutions across arrays, trees, graphs, dynamic programming, and core algorithmic patterns.',
    problem:
      'Maintaining a structured, revisitable engineering log of core algorithmic patterns speeds up interview prep and deepens problem-solving intuition.',
    architecture: [
      'Organized Java solutions spanning arrays, trees, graphs, dynamic programming, and greedy patterns.',
      'Clean repository structure maintained alongside 620+ solved LeetCode problems.',
    ],
    stack: ['Java', 'DSA (620+ Solved)'],
    filterSkills: ['Java', 'Git', 'GitHub'],
    githubUrl: 'https://github.com/kanishkupadhyay1/LeetCode_Solutions',
    accent: 'amber',
  },
];

export const ARCHIVE_REPOS: ArchiveRepo[] = [
  {
    id: 'honors-mgmt',
    name: 'Honors-Management-System',
    description: 'University honors applications & approval portal.',
    techHint: 'Full-Stack · Portal',
    filterSkills: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'JavaScript'],
    githubUrl: 'https://github.com/kanishkupadhyay1/Honors-Management-System',
    category: 'Full-Stack',
  },
  {
    id: 'ai-pathfinder',
    name: 'AI_PathFinder',
    description: 'Interactive AI search algorithm visualizer.',
    techHint: 'AI Search · Algorithms',
    filterSkills: ['Python', 'JavaScript', 'Machine Learning', 'Generative AI'],
    githubUrl: 'https://github.com/kanishkupadhyay1/AI_PathFinder',
    category: 'AI / Search',
  },
  {
    id: 'fraud-detection',
    name: 'Credit_Card_Fraud_Detection-ML',
    description: 'ML models classifying fraudulent transactions.',
    techHint: 'Python · Classification',
    filterSkills: ['Python', 'Machine Learning'],
    githubUrl: 'https://github.com/kanishkupadhyay1/Credit_Card_Fraud_Detection-ML',
    category: 'Machine Learning',
  },
  {
    id: 'aidbridge',
    name: 'AidBridge_file',
    description: 'Java RBAC emergency alert & help platform.',
    techHint: 'Java · RBAC · Alerts',
    filterSkills: ['Java', 'Git', 'GitHub'],
    githubUrl: 'https://github.com/kanishkupadhyay1/AidBridge_file',
    category: 'Java Systems',
  },
];

export const ALL_PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Full-Stack',
  'AI / ML & Edge',
  'Systems & IoT',
];
