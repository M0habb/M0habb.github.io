export interface ProofItem {
  label: string;
  value: string;
  href?: string;
  linkText?: string;
}

export interface EducationEntry {
  institution: string;
  location?: string;
  period: string;
  degree: string;
  highlight: string;
}

export interface HonorTrainingEntry {
  title: string;
  organization: string;
  period: string;
  summary: string;
  highlight?: boolean;
  projectAnchor?: string;
  liveUrl?: string;
  liveLabel?: string;
}

export interface SkillItem {
  name: string;
  projectIds: string[];
  note?: string;
}

export interface SkillGroup {
  category: string;
  items: SkillItem[];
}

export const CANDIDATE_PROFILE = {
  name: 'Mohab Mohamed',
  firstName: 'Mohab',
  lastName: 'Mohamed',
  monogram: 'MM',
  location: 'Cairo, Egypt',
  degreeLine: "B.Eng. Computer & AI Engineering · Ain Shams University '28",
  targetRoles: 'Seeking Applied ML, Cloud & Backend SWE Internships',
  availability: 'Open to Internships & Roles · Remote, Hybrid, or Cairo',
  valueProposition:
    'Building machine learning systems across tabular pipelines, PyTorch computer vision, and RAG, alongside containerized AWS cloud services.',
  email: 'mohab.abdullatif01@gmail.com',
  linkedin: 'https://linkedin.com/in/mohabb-mohamed',
  github: 'https://github.com/M0habb',
  cvUrl: '/Mohab-Mohamed.pdf?v=20261221-2',
  cvPreviewUrl: '/cv-preview.webp?v=20261221-2',
  cvPreviewPages: ['/cv-preview.webp?v=20261221-2', '/cv-preview-2.webp?v=20261221-2'],
  cvFilename: 'Mohab-Mohamed.pdf',
  languages: [
    { name: 'Arabic', detail: 'Native' },
    { name: 'English', detail: 'Fluent · TOEFL 117/120 (2024)' },
  ],
} as const;

export const HERO_PROOF_STRIP: ProofItem[] = [
  {
    label: 'Hackathon',
    value: '1st Place · GEM Hackathon 2026',
    href: 'https://hackteam298.vercel.app/',
    linkText: 'Live App',
  },
  { label: 'Academic', value: "3.45 / 4.0 GPA · Class of '28" },
  { label: 'Shipped Proof', value: '6 Projects · 4 Public Repos · Live App' },
  { label: 'Languages', value: 'TOEFL 117 / 120 · Native Arabic' },
];

export const HONORS_AND_TRAINING: HonorTrainingEntry[] = [
  {
    title: '1st Place — GEM Hackathon 2026',
    organization: 'Grand Egyptian Museum, Cairo · Hack Team 298',
    period: 'Dec 2026',
    highlight: true,
    summary:
      'Won 1st place building a deployed mobile-first museum itinerary app with crowd-aware route planning, live location replanning, step-free accessibility routing, and bilingual Arabic/English audio guides.',
    projectAnchor: '#project-gem-hackathon-2026',
    liveUrl: 'https://hackteam298.vercel.app/',
    liveLabel: 'Open Live Mobile App',
  },
  {
    title: 'RAG Systems Training',
    organization: 'Information Technology Institute (ITI)',
    period: 'Summer 2026',
    summary:
      'Built a Retrieval-Augmented Generation (RAG) question-answering chatbot over document corpora that grounds every answer strictly in retrieved source text.',
  },
];

export const EDUCATION_ENTRIES: EducationEntry[] = [
  {
    institution: 'Ain Shams University',
    location: 'Cairo, Egypt',
    period: '2024 – 2028',
    degree: 'B.Eng. in Computer and Artificial Intelligence Engineering',
    highlight: 'Current GPA: 3.45 / 4.0',
  },
  {
    institution: 'American Diploma',
    period: '2020 – 2024',
    degree: 'High School Valedictorian',
    highlight: 'GPA: 4.0 / 4.0',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Core Languages',
    items: [
      { name: 'Python', projectIds: ['hotel-booking-demand', 'scene-style-classification'] },
      { name: 'C++17', projectIds: ['nodecraft'] },
      { name: 'JavaScript', projectIds: ['hivepost'] },
      { name: 'TypeScript', projectIds: ['hotel-booking-demand'] },
      { name: 'SQL', projectIds: ['booking-platform-aws'] },
    ],
  },
  {
    category: 'ML & Computer Vision',
    items: [
      { name: 'PyTorch', projectIds: ['scene-style-classification'] },
      { name: 'XGBoost & Optuna', projectIds: ['hotel-booking-demand'] },
      { name: 'scikit-learn', projectIds: ['hotel-booking-demand'] },
      { name: 'CNNs & EfficientNet', projectIds: ['scene-style-classification'] },
      { name: 'Vision Transformers (ViT)', projectIds: ['scene-style-classification'] },
      { name: 'Knowledge Distillation', projectIds: ['scene-style-classification'] },
      { name: 'Pandas & NumPy', projectIds: ['hotel-booking-demand'] },
      { name: 'PCA, LDA & Clustering', projectIds: ['hotel-booking-demand'] },
      { name: 'RAG Systems', projectIds: [], note: 'ITI Summer 2026 Retrieval-Augmented Generation training.' },
    ],
  },
  {
    category: 'Cloud, Backend & Systems',
    items: [
      { name: 'AWS (ECS, RDS, Route 53, CloudFront, IAM)', projectIds: ['booking-platform-aws'] },
      { name: 'Docker', projectIds: ['booking-platform-aws'] },
      { name: 'PostgreSQL', projectIds: ['booking-platform-aws'] },
      { name: 'MongoDB', projectIds: ['hivepost'] },
      { name: 'Node.js & Express', projectIds: ['hivepost'] },
      { name: 'React & Tailwind', projectIds: ['hivepost', 'hotel-booking-demand'] },
      { name: 'Streamlit', projectIds: ['hotel-booking-demand'] },
      { name: 'FastAPI', projectIds: [], note: 'Python REST backend APIs and model serving.' },
      { name: 'Zod, JWT & Argon2', projectIds: ['hivepost'] },
      { name: 'OpenAPI / Swagger', projectIds: ['hivepost'] },
      { name: 'Qt 6, QML & CMake', projectIds: ['nodecraft'] },
      { name: 'pytest & Git', projectIds: ['hotel-booking-demand', 'scene-style-classification', 'hivepost', 'nodecraft'] },
    ],
  },
];

export const COURSEWORK_LANGUAGES = [
  'C',
  'Java',
  'x86 Assembly',
  'VHDL',
  'MATLAB',
] as const;
