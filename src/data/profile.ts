import heroWaistSticker from '../assets/photos/sticker-hero-waist.webp';
import standingWaistSticker from '../assets/photos/sticker-standing-waist.webp';
import leaningWaistSticker from '../assets/photos/sticker-leaning-waist.webp';
import heroLightbox from '../assets/photos/lightbox-hero-waist.jpg';
import standingLightbox from '../assets/photos/lightbox-standing-waist.jpg';
import leaningLightbox from '../assets/photos/lightbox-leaning-waist.jpg';

export interface SocialLink {
  id: 'github' | 'linkedin' | 'leetcode' | 'email';
  label: string;
  handle: string;
  href: string;
  tooltip: string;
}

export interface StatItem {
  value: string;
  numericValue?: number;
  suffix?: string;
  decimals?: number;
  label: string;
  sublabel: string;
  tooltip?: string;
}

export interface PhotoSlot {
  id: 'hero' | 'about' | 'highlight';
  src: string | null;
  originalSrc?: string | null;
  alt: string;
  caption: string;
  subcaption: string;
  aspectClass: string;
  objectPosition?: string;
  placeholderLabel: string;
  placeholderHint: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  highlights: string[];
  projectTitle: string;
  projectSummary: string;
  repoUrl: string;
  tags: string[];
}

export interface AchievementItem {
  id: string;
  metric: string;
  title: string;
  description: string;
  href?: string;
  linkLabel?: string;
  accent: 'violet' | 'mint' | 'azure';
}

export interface SkillGroup {
  domain: string;
  accent: 'violet' | 'mint' | 'azure';
  skills: Array<{
    name: string;
    context: string;
  }>;
}

export const PROFILE = {
  name: 'Kanishk Upadhyay',
  firstName: 'Kanishk',
  lastName: 'Upadhyay',
  monogram: 'KU',
  eyebrow: "B.Tech CSE '28 · SRM KTR",
  subtitle:
    'Engineering scalable full-stack systems, Generative AI / RAG pipelines, and real-time Edge AI.',
  email: 'kanishk.upadhyay2006@gmail.com',
  // Optional private contact placeholder (uncomment only if you want it publicly displayed):
  // phone: '+91 84500 12325',
  location: 'Chennai, India',
  university: 'SRM University, Kattankulathur',
  cgpa: '9.9 / 10',
  degree: "B.Tech Computer Science & Engineering '28",
  resumeUrl: '#resume-placeholder',
  githubUrl: 'https://github.com/kanishkupadhyay1',
  linkedinUrl: 'https://www.linkedin.com/in/kanishk-upadhyay-151560335/',
  leetcodeUrl: 'https://leetcode.com/u/Kanishk_Upadhyay/',
  statusBadge: 'Open to Internships & Collabs',
  ringText: 'FULL-STACK • GEN AI • EDGE AI • 9.9 CGPA • ',
  coursework: ['DSA', 'OOP', 'OS', 'DBMS', 'AI', 'AIoT'],
  aboutParagraphs: [
    "I'm a Computer Science undergraduate at SRM University, Kattankulathur with a 9.9 / 10 CGPA, focused on building software where strong fundamentals meet modern AI engineering.",
    'From writing 620+ Java DSA solutions to shipping Dockerized MERN backends, RAG-enabled web workflows, and on-device YOLOv8 computer vision at IIT Indore, I care about systems that stay fast, readable, and dependable under real-world constraints.',
  ],
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@kanishkupadhyay1',
    href: 'https://github.com/kanishkupadhyay1',
    tooltip: 'Explore open-source builds & repositories',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'kanishk-upadhyay',
    href: 'https://www.linkedin.com/in/kanishk-upadhyay-151560335/',
    tooltip: 'Connect for engineering roles & research',
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    handle: 'Kanishk_Upadhyay',
    href: 'https://leetcode.com/u/Kanishk_Upadhyay/',
    tooltip: '620+ solved across DP, Graphs & Trees',
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'kanishk.upadhyay2006@gmail.com',
    href: 'mailto:kanishk.upadhyay2006@gmail.com',
    tooltip: 'Send a direct email',
  },
];

export const HERO_STATS: StatItem[] = [
  {
    value: '9.9 / 10',
    numericValue: 9.9,
    decimals: 1,
    suffix: ' / 10',
    label: 'CGPA',
    sublabel: 'SRM KTR',
    tooltip: "B.Tech CSE '28 · Academic Distinction",
  },
  {
    value: '620+',
    numericValue: 620,
    suffix: '+',
    label: 'LeetCode',
    sublabel: 'Solved',
    tooltip: '620+ solved across DP, Graphs & Trees',
  },
  {
    value: 'IIT Indore',
    label: 'Summer Intern',
    sublabel: "Jun–Jul '26",
    tooltip: 'Edge AI Smoke & Fire Detection with YOLOv8',
  },
  {
    value: '1st Prize',
    label: 'TechKnow',
    sublabel: '2024–25',
    tooltip: 'Semiconductor working model exhibition, SRM University',
  },
  {
    value: 'SIH 2025',
    label: '5+ Hackathons',
    sublabel: 'Builder',
    tooltip: 'Rapid end-to-end engineering prototypes',
  },
];

/**
 * Photo Slots:
 * Set `src` to an imported image from `src/assets/photos/` once you attach your 2–3 photos.
 * While `src` is null, Slot 1 & 2 render refined architectural dark-editorial frames,
 * and Slot 3 gracefully renders a sleek typographic metrics block (no awkward empty box).
 */
export const PHOTO_SLOTS: Record<'hero' | 'about' | 'highlight', PhotoSlot> = {
  hero: {
    id: 'hero',
    src: heroWaistSticker,
    originalSrc: heroLightbox,
    alt: 'Kanishk Upadhyay — waist-up portrait cutout',
    caption: 'Kanishk Upadhyay',
    subcaption: "CSE '28 · SRM KTR",
    aspectClass: 'aspect-[4/5]',
    objectPosition: 'object-bottom',
    placeholderLabel: 'HERO STICKER',
    placeholderHint: 'sticker-hero-waist.webp',
  },
  about: {
    id: 'about',
    src: standingWaistSticker,
    originalSrc: standingLightbox,
    alt: 'Kanishk Upadhyay — standing waist-up cutout',
    caption: 'Kanishk Upadhyay',
    subcaption: 'Builder & Engineer',
    aspectClass: 'aspect-[4/5]',
    objectPosition: 'object-bottom',
    placeholderLabel: 'STANDING STICKER',
    placeholderHint: 'sticker-standing-waist.webp',
  },
  highlight: {
    id: 'highlight',
    src: leaningWaistSticker,
    originalSrc: leaningLightbox,
    alt: 'Kanishk Upadhyay — candid waist-up cutout',
    caption: 'Off-Grid',
    subcaption: 'Reset · Build · Repeat',
    aspectClass: 'aspect-[4/5]',
    objectPosition: 'object-bottom',
    placeholderLabel: 'LEANING STICKER',
    placeholderHint: 'sticker-leaning-waist.webp',
  },
};

export const EXPERIENCE_SPOTLIGHT: ExperienceItem = {
  role: 'Summer Intern',
  organization: 'Indian Institute of Technology (IIT) Indore',
  location: 'Indore, India',
  period: 'Jun 2026 – Jul 2026',
  projectTitle: 'Edge AI Smoke & Fire Detection',
  projectSummary:
    'Engineered a real-time on-device desktop application combining YOLOv8 object detection and a PyQt5 operator interface for low-latency visual monitoring.',
  highlights: [
    'Engineered an Edge AI Smoke & Fire Detection application using YOLOv8 and PyQt5 for real-time on-device inference.',
    'Optimized model performance for low-latency deployment and documented technical findings through formal engineering reports and presentations.',
  ],
  repoUrl: 'https://github.com/kanishkupadhyay1/FireSmokeDetectorEdgeAI',
  tags: ['Python', 'YOLOv8', 'PyQt5', 'Edge AI', 'Computer Vision'],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    domain: 'Languages',
    accent: 'azure',
    skills: [
      { name: 'Java', context: 'Core DSA (620+ LeetCode) & AidBridge_file' },
      { name: 'Python', context: 'Used in FireSmokeDetectorEdgeAI, SpeechHMM & ML builds' },
      { name: 'C++', context: 'Systems coursework & algorithmic problem solving' },
      { name: 'C', context: 'Operating systems & low-level fundamentals' },
      { name: 'JavaScript', context: 'Powers FundSphere, Solved IT! & IoT dashboard' },
    ],
  },
  {
    domain: 'AI / ML & Gen AI',
    accent: 'violet',
    skills: [
      { name: 'Generative AI', context: 'Adaptive workflows & intelligent document processing' },
      { name: 'RAG Pipelines', context: 'Retrieval-augmented generation architecture' },
      { name: 'YOLOv8', context: 'Used in IIT Indore Edge AI Smoke & Fire Detector' },
      { name: 'Machine Learning', context: 'Bicycle Demand Prediction & Fraud Detection ML' },
      { name: 'Hidden Markov Models', context: 'Core sequence engine inside SpeechHMM' },
    ],
  },
  {
    domain: 'Full-Stack & Data',
    accent: 'mint',
    skills: [
      { name: 'React.js', context: 'Used in FundSphere, Solved IT! & Smart Parking' },
      { name: 'Vite', context: 'Fast frontend build tooling & IoT dashboard' },
      { name: 'Tailwind CSS', context: 'Precision design systems & Smart Parking UI' },
      { name: 'Node.js', context: 'REST API runtime for FundSphere & Solved IT!' },
      { name: 'Express.js', context: 'Used in FundSphere, Solved IT! & Smart Parking' },
      { name: 'Socket.IO', context: 'Real-time telemetry in IoT Smart Parking System' },
      { name: 'MongoDB', context: 'Used in FundSphere & Solved IT!' },
      { name: 'MySQL', context: 'Relational schema design & DBMS coursework' },
      { name: 'SQLite', context: 'Lightweight persistence in IoT Smart Parking' },
      { name: 'JWT Auth', context: 'Secure session & route auth in FundSphere' },
    ],
  },
  {
    domain: 'DevOps & Tools',
    accent: 'azure',
    skills: [
      { name: 'Docker', context: 'Containerized full-stack backend environments' },
      { name: 'Git', context: 'Version control & collaborative hackathon workflows' },
      { name: 'GitHub', context: 'Open-source portfolio & CI-friendly repositories' },
      { name: 'Linux', context: 'Development shell & edge runtime environment' },
      { name: 'PyQt5', context: 'Desktop operator UI for IIT Indore Fire & Smoke app' },
      { name: 'Cisco Packet Tracer', context: 'Network topology for IoT Smart Parking System' },
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'cgpa',
    metric: '9.9 / 10',
    title: 'B.Tech CSE · SRM KTR',
    description: 'Consistent academic distinction across core CS engineering coursework.',
    accent: 'azure',
  },
  {
    id: 'leetcode',
    metric: '620+',
    title: 'LeetCode Problems Solved',
    description: 'Arrays, trees, graphs, and dynamic programming in Java.',
    href: 'https://leetcode.com/u/Kanishk_Upadhyay/',
    linkLabel: 'View Profile',
    accent: 'violet',
  },
  {
    id: 'sih',
    metric: 'SIH 2025',
    title: '& 5+ Hackathons',
    description: 'Rapid end-to-end prototypes built in collaborative engineering teams.',
    accent: 'azure',
  },
  {
    id: 'techknow',
    metric: '1st Prize',
    title: 'TechKnow 2024–25',
    description: 'Semiconductor working model exhibition, Dept. of Physics & Nanotechnology.',
    accent: 'mint',
  },
];
