export type ProjectDomain = 'AI & ML' | 'Cloud & Full-Stack' | 'Systems & C++';
export type RepoStatus = 'public' | 'private-hackathon' | 'on-request';

export interface BenchmarkRun {
  id: string;
  model: string;
  shortLabel: string;
  top1: number;
  detail: string;
  highlight?: boolean;
}

export interface ProjectResultRow {
  metric: string;
  value: string;
  context: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  domain: ProjectDomain;
  year: string;
  roleNote?: string;
  summary: string;
  metrics: string[];
  stackLabel: string;
  stack: string[];
  problemContext: string;
  engineeringDecisions: string[];
  quantifiedResults: ProjectResultRow[];
  githubUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  mobileFirst?: boolean;
  repoStatus: RepoStatus;
  repoNote: string;
  benchmarks?: BenchmarkRun[];
}

export const GEM_CASE_STUDY: ProjectItem = {
  id: 'gem-hackathon-2026',
  title: 'Your GEM, Your Way',
  domain: 'AI & ML',
  year: 'Dec 2026',
  roleNote: '1st Place · Hack Team 298 · Grand Egyptian Museum Hackathon 2026,\u00A0Cairo',
  summary:
    'Live mobile-first Grand Egyptian Museum visitor routing web app built with Hack Team 298 that plans personalized gallery itineraries from available time, visitor interests, and simulated crowd levels—and replans dynamically when visitors fall behind.',
  metrics: ['1st Place · GEM Hackathon 2026', 'Live Mobile-First Web App', 'Step-Free + EN / AR Audio'],
  stackLabel: 'Platform & Capabilities',
  stack: [
    'Mobile-First Web App',
    'Vercel Deployment',
    'Crowd-Aware Routing',
    'Live Replanning',
    'Step-Free Accessibility',
    'EN / AR Audio Guides',
  ],
  problemContext:
    'Visitors touring the Grand Egyptian Museum face vast gallery halls, uneven crowd surges, and strict time budgets. Static maps break the moment a visitor lingers at an exhibit or encounters a congested hall.',
  engineeringDecisions: [
    'Modeled personalized museum itineraries from available visit duration, stated interests, and simulated crowd levels, estimating both walk minutes and look minutes per gallery stop.',
    'Implemented live dynamic replanning triggered from the visitor’s standing location whenever they fall behind schedule, surfacing an explicit reason for every route change.',
    'Integrated step-free accessibility routing constraints, bilingual Arabic and English audio guides, and per-visitor discovery prompts in a phone-first interface deployed on Vercel.',
  ],
  quantifiedResults: [
    {
      metric: 'Competition Result',
      value: '1st Place',
      context: 'Grand Egyptian Museum Hackathon 2026, Cairo (Hack Team 298)',
    },
    {
      metric: 'Live Deployment',
      value: 'hackteam298.vercel.app',
      context: 'Hosted mobile-first web app on Vercel (test inside phone frame or directly on mobile)',
    },
    {
      metric: 'Stop Budgeting',
      value: 'Walk + Look min',
      context: 'Per-stop timing reacting dynamically to simulated hall crowd levels',
    },
    {
      metric: 'Accessibility & Language',
      value: 'Step-Free · EN / AR',
      context: 'Accessible path constraints plus bilingual audio guides and discovery prompts',
    },
  ],
  liveUrl: 'https://hackteam298.vercel.app/',
  liveLabel: 'Launch Live Mobile App',
  mobileFirst: true,
  repoStatus: 'private-hackathon',
  repoNote: 'Request Source Walkthrough',
};

export const SELECTED_PROJECTS: ProjectItem[] = [
  {
    id: 'hotel-booking-demand',
    title: 'City Hotel Booking Demand — ML Studio & Pipeline',
    domain: 'AI & ML',
    year: '2026',
    roleNote:
      'My role: Anti-Leakage Data Pipeline, 12-Page Streamlit/React ML Studio GUI, CLI, K-Means & Agglomerative Clustering',
    summary:
      'End-to-end leakage-free ML platform over 79,330 City Hotel (H2) bookings featuring a 31-variable anti-leakage audit, a 12-page Streamlit + custom React 19/TypeScript/D3 studio GUI, model registry, and multi-family benchmarks across nightly Average Daily Rate (ADR) regression, cancellation prediction, and guest segmentation.',
    metrics: [
      'XGBoost ADR: €13.17 RMSE · R² 0.892',
      '12-Page Streamlit + React/D3 GUI',
      'MLP Cancel AUC 0.747 · 3 Guest Personas',
    ],
    stackLabel: 'Tech Stack',
    stack: [
      'Python',
      'scikit-learn',
      'XGBoost',
      'Optuna',
      'Streamlit',
      'React / TypeScript',
      'Pandas',
      'pytest',
    ],
    problemContext:
      'Hotel booking datasets contain post-outcome leakage columns (ReservationStatus, AssignedRoomType, DepositType, BookingChanges, DaysInWaitingList) that corrupt naive benchmarks. We engineered a 6-stage isolated pipeline evaluated strictly at reservation entry, wrapped in an interactive ML studio for live single/batch inference, model comparison, background training jobs, and artifact inspection.',
    engineeringDecisions: [
      'Built stateless structural cleaning + stratified 70/15/15 train/val/test splitting with automated pytest anti-leakage assertions checking all 31 H2 variables strictly at PMS reservation entry.',
      'Architected a 12-page Streamlit ML Studio (Executive Overview, EDA, Anti-Leakage Audit, Model Catalog, Compare Models, Tuning Lab, Single & Batch Predict, Train Studio with live job monitor, Clustering, PCA/LDA, Artifacts) backed by a custom esbuild React 19 + TypeScript + D3 charting bundle and a unified joblib/model_card.json registry.',
      'Benchmarked 10+ model families across branches: Optuna-tuned XGBoost cut held-out ADR test RMSE by 37% (€20.94 OLS → €13.17, R² 0.892); tuned MLP & Decision Tree reached 0.747 / 0.740 ROC-AUC on cancellations; and PCA-90 K-Means (52,318 rows) + Agglomerative Hierarchical clustering (Silhouette 0.226) uncovered distinct leisure vs. business guest personas.',
    ],
    quantifiedResults: [
      {
        metric: 'Best ADR Regression (Test)',
        value: '€13.17 RMSE · R² 0.892',
        context: 'Optuna 50-trial 5-fold CV XGBoost (MAE €7.16, MedAE €3.95; n=7,848 vs €20.94 OLS)',
      },
      {
        metric: 'Runner-Up Regression',
        value: '€14.75 RMSE · R² 0.865',
        context: 'Tuned Random Forest (vs €20.26 ElasticNet and €20.42 log1p OLS)',
      },
      {
        metric: 'Cancellation Classification',
        value: '0.747 AUC · 0.577 Val F1',
        context: 'Tuned MLP (ROC-AUC 0.747, PR-AUC 0.569) & Decision Tree (Val F1 0.577); GNB Brier 0.409→0.192',
      },
      {
        metric: 'Guest Segmentation',
        value: 'Sil. 0.226 · 3 Personas',
        context: 'Agglomerative PCA-90 (k=2, DB 1.755) + K-Means PCA-90 (k=3, n=52,318, CH 11,519)',
      },
      {
        metric: 'ML Studio & Testing',
        value: '12 Views · 6 pytest Suites',
        context: 'Streamlit + React/D3 charts, background job runner, CLI menu, and leakage tests',
      },
    ],
    githubUrl: 'https://github.com/SarahHaimy/City-Hotel-Booking-Demand',
    repoStatus: 'public',
    repoNote: 'View on GitHub',
  },
  {
    id: 'booking-platform-aws',
    title: 'Booking Management & Automation Platform',
    domain: 'Cloud & Full-Stack',
    year: '2026',
    summary:
      'End-to-end containerized reservation, scheduling, and automated confirmation/reminder platform deployed on AWS using ECS compute, managed RDS PostgreSQL, Route 53 DNS, CloudFront edge delivery, and least-privilege IAM roles.',
    metrics: ['AWS ECS + Docker', 'Amazon RDS PostgreSQL', 'Route 53 · CloudFront · Scoped IAM'],
    stackLabel: 'Cloud Infrastructure',
    stack: ['AWS ECS', 'RDS PostgreSQL', 'Route 53', 'CloudFront', 'Scoped IAM', 'Docker'],
    problemContext:
      'Designed and deployed a containerized booking and scheduling system on AWS with HTTPS edge delivery, transactional relational persistence, automated reminder workflows, and strict least-privilege IAM isolation.',
    engineeringDecisions: [
      'Packaged the application runtime into Docker containers deployed on Amazon ECS behind Amazon CloudFront and Route 53 DNS.',
      'Persisted reservation schedules, confirmations, and reminder states in managed Amazon RDS PostgreSQL.',
      'Scoped IAM roles and policies strictly per service boundary; built automated confirmation and reminder workflows with a WhatsApp messaging hook as the next integration milestone.',
    ],
    quantifiedResults: [
      {
        metric: 'Compute & Packaging',
        value: 'Docker → AWS ECS',
        context: 'Containerized application tier deployed and managed on ECS',
      },
      {
        metric: 'DNS & Edge Delivery',
        value: 'Route 53 → CloudFront',
        context: 'Managed DNS resolution with HTTPS edge caching and proxying',
      },
      {
        metric: 'Data & Access Control',
        value: 'RDS PostgreSQL + Scoped IAM',
        context: 'Transactional booking persistence with least-privilege IAM roles',
      },
      {
        metric: 'Automation Workflows',
        value: 'Confirmations & Reminders',
        context: 'Core confirmation/reminder pipeline built; WhatsApp API hook in progress',
      },
    ],
    repoStatus: 'on-request',
    repoNote: 'Request Code Walkthrough',
  },
  {
    id: 'nodecraft',
    title: 'NodeCraft: Red-Black Tree Puzzle Game',
    domain: 'Systems & C++',
    year: '2026',
    roleNote: 'Top contributor (32 commits): Templated RBTree<T>, Backend/CMake integration & Qt 6 UI',
    summary:
      'Templated C++17 Red-Black Tree engine (RBTree<T>) implementing insertion, rotations, fix-up, and RBTreeValidator()—paired with a CorruptionApplier injecting RootRed, RedRedWithParent, and BlackHeight faults across Easy/Medium/Hard puzzles inside an 8-screen Qt 6 desktop app with scoring and a persistent leaderboard.',
    metrics: ['C++17 Templated RBTree<T>', '3 Fault Modes · 3 Difficulties', 'Qt 6 Widgets + QML · CMake'],
    stackLabel: 'Tech Stack',
    stack: ['C++17', 'Qt 6', 'QML', 'CMake'],
    problemContext:
      'Red-Black Tree invariants—black root, no consecutive red nodes, and uniform black-height across all root-to-NIL paths—become far more intuitive when students actively diagnose and repair corrupted trees using real rotations and recoloring.',
    engineeringDecisions: [
      'Authored the templated C++17 RBTree<T> core (insert, left/right rotations, bottom-up fix-up, and formal RBTreeValidator()) alongside zero-STL PuzzleDef, TreeBuilder, and CorruptionApplier engine modules.',
      'Implemented Easy, Medium, and Hard difficulty tiers—including manual tree-construction Hard mode (createRoot, insertLeft, insertRight)—plus RootRed, RedRedWithParent, and BlackHeight corruption injection.',
      'Shipped an 8-screen Qt 6 + CMake desktop application (startpage, homepage, gamechoice, gameplay, dialog, leaderboard, validationsuccess, validationfailed) with GameSession QObject bindings and persistent leaderboard scoring.',
    ],
    quantifiedResults: [
      {
        metric: 'Core Engine',
        value: 'Templated C++17 RBTree<T>',
        context: 'Standalone engine (NodeCraft/) + desktop target (NodeCraftApp/) via CMake',
      },
      {
        metric: 'Fault Injection & Modes',
        value: '3 Faults · Easy / Med / Hard',
        context: 'RootRed, RedRedWithParent, BlackHeight + manual build Hard mode',
      },
      {
        metric: 'Desktop GUI',
        value: '8 Qt 6 Screens + QML',
        context: 'Interactive rotate/recolor gameplay, validator feedback & persistent leaderboard',
      },
    ],
    githubUrl: 'https://github.com/SarahHaimy/RBTree',
    repoStatus: 'public',
    repoNote: 'View on GitHub',
  },
  {
    id: 'scene-style-classification',
    title: 'Scene Style Classification & Knowledge Distillation',
    domain: 'AI & ML',
    year: '2026',
    summary:
      'Controlled PyTorch computer-vision benchmark across 17 interior styles: fine-tuned EfficientNetV2-S with a hand-written CBAM attention block and CutMix (p=0.7) reaching 46.9% validation top-1 (7.9× over 5.9% chance), paired with a scratch PyTorch ViT knowledge-distillation pipeline from the 43.9% ResNet-50 teacher.',
    metrics: ['46.9% Val Top-1 (17-Class)', '7.9× Chance Baseline (5.9%)', 'Custom CBAM + Scratch ViT KD'],
    stackLabel: 'Tech Stack',
    stack: ['PyTorch', 'EfficientNetV2-S', 'ViT (Scratch)', 'ResNet-50', 'VGG16'],
    problemContext:
      'Fine-grained 17-class interior style classification suffers from subtle texture and layout overlap where standard CNN heads plateau early. I built a reproducible PyTorch benchmark suite with per-model checkpointing, confusion-matrix evaluation across runs, and a teacher-student distillation study into a Vision Transformer implemented from scratch.',
    engineeringDecisions: [
      'Authored a custom CBAM attention block in PyTorch combining channel attention (average + max pooled descriptors via a shared MLP) with spatial attention via a 7×7 convolution over channel maps.',
      'Applied CutMix (p=0.7) and compared two-phase vs. single-stage fine-tuning schedules with per-model checkpointing and cross-run confusion-matrix analysis.',
      'Implemented a Vision Transformer from scratch in PyTorch (patch embedding, multi-head self-attention, pre-norm transformer blocks) and built a KL-divergence distillation loop transferring softened logits (T=4, α=0.7) from the frozen ResNet-50 teacher.',
    ],
    quantifiedResults: [
      {
        metric: 'EfficientNetV2-S + CBAM',
        value: '46.9% Val Top-1',
        context: 'Best run with CutMix p=0.7 (7.9× over 5.9% uniform chance)',
      },
      {
        metric: 'ResNet-50 + Attention',
        value: '43.9% Val Top-1',
        context: 'Frozen teacher checkpoint for ViT knowledge distillation',
      },
      {
        metric: 'Two-Phase VGG16',
        value: '43.2% Val Top-1',
        context: 'Two-phase fine-tuning vs. 36.0% phase-1 VGG16 (+7.2 pp)',
      },
      {
        metric: 'Single-Stage EfficientNet',
        value: '42.3% Val Top-1',
        context: 'Baseline without custom CBAM block or staged unfreezing',
      },
      {
        metric: 'Scratch ViT + KD',
        value: 'T=4, α=0.7 KL Loss',
        context: 'From-scratch PyTorch ViT student; training logs & confusion matrices on GitHub',
      },
      {
        metric: 'Chance Baseline',
        value: '5.9% Top-1',
        context: 'Uniform random prediction across 17 interior styles (1/17)',
      },
    ],
    githubUrl: 'https://github.com/M0habb/scene-style-classification',
    repoStatus: 'public',
    repoNote: 'View on GitHub',
    benchmarks: [
      {
        id: 'effnet-cbam',
        model: 'EfficientNetV2-S + CBAM + CutMix (p=0.7)',
        shortLabel: 'EfficientNetV2-S + CBAM',
        top1: 46.9,
        detail: 'Hand-written CBAM (shared MLP channel attn + 7×7 spatial conv) with CutMix p=0.7.',
        highlight: true,
      },
      {
        id: 'resnet50-attn',
        model: 'ResNet-50 + Attention',
        shortLabel: 'ResNet-50 + Attn',
        top1: 43.9,
        detail: 'Frozen teacher checkpoint transferring softened logits (T=4, α=0.7) to scratch ViT.',
      },
      {
        id: 'vgg16-2phase',
        model: 'Two-Phase VGG16',
        shortLabel: 'Two-Phase VGG16',
        top1: 43.2,
        detail: 'Classifier head warmup followed by deeper convolutional block fine-tuning (+7.2 pp).',
      },
      {
        id: 'effnet-single',
        model: 'Single-Stage EfficientNet',
        shortLabel: 'Single-Stage EfficientNet',
        top1: 42.3,
        detail: 'Single-stage baseline without custom CBAM attention block.',
      },
      {
        id: 'vgg16-1phase',
        model: 'Phase-1 VGG16',
        shortLabel: 'Phase-1 VGG16',
        top1: 36.0,
        detail: 'Initial feature-extractor frozen phase prior to full backbone adaptation.',
      },
      {
        id: 'chance',
        model: '17-Class Chance Baseline',
        shortLabel: 'Chance Baseline',
        top1: 5.9,
        detail: 'Theoretical 1/17 uniform random accuracy floor.',
      },
    ],
  },
  {
    id: 'hivepost',
    title: 'Hivepost — Full-Stack Community Platform (MERN)',
    domain: 'Cloud & Full-Stack',
    year: '2026',
    roleNote: 'My role: Phase 0 Foundation, Shared MongoDB Schemas, Full Posts Subsystem & PR Integration',
    summary:
      'Reddit-style MERN platform combining a 10-page React 18 + Vite + Tailwind GUI (feeds, communities, nested comments, profiles, search, moderation) with a contract-first OpenAPI 3 Express API over 6 MongoDB collections, Argon2 + JWT refresh auth, Zod validation, cursor pagination, and concurrency-tested voting.',
    metrics: ['10-Page React/Tailwind GUI', '6 MongoDB Collections · OpenAPI', 'Concurrency-Safe Votes · Argon2'],
    stackLabel: 'Tech Stack',
    stack: ['MongoDB', 'Express', 'React 18', 'Node.js', 'Tailwind CSS', 'Zod', 'JWT / Argon2', 'OpenAPI 3'],
    problemContext:
      'Multi-user community platforms demand contract-first APIs, secure token rotation, stable cursor pagination under concurrent writes, depth-bounded nested comments, moderator controls, and race-safe vote deduplication.',
    engineeringDecisions: [
      'Designed the Phase 0 architecture and 6 normalized Mongoose collections (users, communities, memberships, posts, self-referencing comments up to depth 10, and dedicated votes with unique (user, target) compound index) plus RefreshToken persistence.',
      'Built the Posts subsystem end-to-end with Zod request schemas, cursor-based feed pagination, moderator post removal, and automated mongodb-memory-server integration tests alongside Argon2 + JWT auth, Swagger/OpenAPI 3 docs, and E11000-retry concurrency-tested voting.',
      'Shipped a 10-page React 18 + Vite + Tailwind UI (Home, Popular, Saved, Explore, Community /h/:name, Post Detail with nested comment trees, Submit, Profile /u/:user with karma & edit modal, Search, Settings, Auth).',
    ],
    quantifiedResults: [
      {
        metric: 'React Frontend GUI',
        value: '10 Views · React 18 + Vite',
        context: 'Feeds (Hot/New/Top), communities, nested comments, profiles, search, settings & auth',
      },
      {
        metric: 'Database & Concurrency',
        value: '6 Collections + E11000 Retry',
        context: 'Unique (user, target) votes index verified by Vote.concurrency.test.js',
      },
      {
        metric: 'Security & API Contract',
        value: 'Argon2 · JWT · Zod · OpenAPI',
        context: 'Helmet headers, refresh-token rotation, Swagger UI, and cursor pagination',
      },
    ],
    githubUrl: 'https://github.com/gioo007/RedditClone',
    repoStatus: 'public',
    repoNote: 'View on GitHub',
  },
];

export const ALL_PROJECTS: ProjectItem[] = [GEM_CASE_STUDY, ...SELECTED_PROJECTS];
