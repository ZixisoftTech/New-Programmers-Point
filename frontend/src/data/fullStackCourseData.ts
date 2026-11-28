export interface CourseHeroData {
  badge: string;
  title: string;
  highlightedTitle: string;
  tagline: string;
  stats: { icon: string; title: string; subtitle: string }[];
  mobileBadge: string;
  mobileUrgentBanner: string;
  mobileRatingText: string;
  mobileCards: { icon: string; title: string; subtitle: string }[];
  syllabusPdfUrl?: string;
}

export interface CourseQuickFact {
  icon: string;
  label: string;
  value: string;
  sublabel: string;
}

export interface CourseBatchData {
  campus: string;
  type: string;
  location: string;
  seatsStatus?: string;
  seatsColor?: string;
  startDate?: string;
  timing?: string;
  tag: string;
  note?: string;
  reserveFee?: string;
}

export interface WhyLearnReason {
  icon: string;
  title: string;
  description: string;
  stat: string;
  statLabel: string;
}

export interface TechCategory {
  icon: string;
  title: string;
  skills: string[];
}

export interface RoadmapStage {
  step: string;
  stageName: string;
  title: string;
  duration: string;
  description: string;
  skills: string[];
}

export interface CurriculumModule {
  moduleNumber: string;
  title: string;
  shortTitle: string;
  duration: string;
  description: string;
  coreSyllabus: string[];
  handsOnLab: string[];
  toolsUsed: string[];
}

export interface CapstoneProject {
  title: string;
  shortTitle?: string;
  category: string;
  deploymentBadge: string;
  description: string;
  architectureHighlights: string[];
  technologies: string[];
  image: string;
  githubUrl: string;
  liveDemoUrl: string;
}

export interface WhoShouldJoinItem {
  icon: string;
  title: string;
  description: string;
  badge: string;
}

export interface PedagogyStage {
  number: string;
  name: string;
  description: string;
  highlight: string;
}

export interface TrainerData {
  name: string;
  role: string;
  experience: string;
  badge: string;
  quote: string;
  stats: { value: string; label: string }[];
  image: string;
}

export interface PlacementRole {
  icon: string;
  title: string;
  salaryRange: string;
}

export interface ReviewItem {
  name: string;
  initials: string;
  batchAndRole: string;
  quote: string;
  rating: number;
}

export interface FAQItem {
  question: string;
  shortQuestion?: string;
  answer: string;
}

export interface CourseOverviewCards {
  campusHub?: {
    badge?: string;
    title?: string;
    description?: string;
    features?: string[];
  };
  learningModes?: {
    badge?: string;
    title?: string;
    description?: string;
    counsellorText?: string;
  };
}

export interface WhyLearnHeader {
  tag?: string;
  title?: string;
  description?: string;
}

export interface RoadmapHeader {
  tag?: string;
  title?: string;
  description?: string;
}

export interface AudienceHeader {
  tag?: string;
  title?: string;
  description?: string;
}

export interface FinalCtaData {
  badge?: string;
  title?: string;
  description?: string;
  benefits?: string[];
  formTitle?: string;
  formSubtitle?: string;
  formButtonText?: string;
}

export interface CityContextData {
  courseId?: string;
  cityId: string;
  cityName: string;
  citySlug: string;
  state: string;
  courseCityMappingId: string;
  offlineAvailable: boolean;
  onlineAvailable: boolean;
  deliveryMode: 'offline' | 'online' | 'hybrid';
  centres: any[];
  deliveryDetails?: string;
  ctaText?: string;
}

export interface FullStackCoursePageData {
  _id?: string;
  slug: string;
  name: string;
  syllabusPdfUrl?: string;
  availableCities?: { cityId: string; name: string; slug: string; state: string; deliveryMode: string; offlineAvailable: boolean; onlineAvailable: boolean }[];
  relatedCourses?: { name: string; slug: string; duration?: string; tagline?: string }[];
  relatedBlogs?: { title: string; slug: string; excerpt?: string; readTime?: string; category?: string }[];
  cityContext?: CityContextData;
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  hero: CourseHeroData;
  quickFacts: CourseQuickFact[];
  overviewCards?: CourseOverviewCards;
  batches: CourseBatchData[];
  feesAndEmi: {
    baseFee: number;
    discountedFee: number;
    discountPercent: number;
    emiTenures: { months: number; monthlyAmount: string; label: string; isDefault?: boolean }[];
    paymentPlans: { title: string; desc: string; badge?: string }[];
  };
  whyLearnHeader?: WhyLearnHeader;
  whyLearn: WhyLearnReason[];
  technologies: TechCategory[];
  roadmapHeader?: RoadmapHeader;
  roadmap: RoadmapStage[];
  curriculum: CurriculumModule[];
  capstoneProjects: CapstoneProject[];
  certification: {
    badge?: string;
    title: string;
    description: string;
    features: string[];
    buttonText?: string;
    certificateImage?: string;
    isoText: string;
    certificateRole?: string;
    credentialId?: string;
    accreditedBody?: string;
  };
  audienceHeader?: AudienceHeader;
  whoShouldJoin: WhoShouldJoinItem[];
  pedagogy: PedagogyStage[];
  trainer: TrainerData | null;
  placement: {
    roles: PlacementRole[];
    hiringPartnersCount: string;
    placementSupport: string;
    hiringPartnersHeading?: string;
    hiringPartnersTag?: string;
    hiringPartners?: { name: string; src?: string; logoUrl?: string; tier?: string }[];
  };
  corporateOffers: {
    corporate: {
      badge?: string;
      title: string;
      desc: string;
      highlights: string[];
      trustedBy?: string;
      buttonText?: string;
    };
    groupDiscount: {
      badge?: string;
      title: string;
      desc: string;
      tiers: string[];
      instantQuoteText?: string;
      buttonText?: string;
    };
  };
  finalCta?: FinalCtaData;
  reviews: ReviewItem[];
  faqs: FAQItem[];
}

export const fullStackCourseData: FullStackCoursePageData = {
  slug: "full-stack-web-development-master-program",
  name: "Full Stack Web Development Master Program",
  syllabusPdfUrl: "/downloads/full-stack-web-development-syllabus.pdf",
  metaTitle: "Full Stack Web Development Course in Indore — 100% Placement Support | Programmers Point Indore",
  metaDescription: "Master frontend, backend, cloud deployment, and AI-assisted engineering with hands-on capstone projects guided by senior corporate architects in Indore. Dual campuses in Bhawarkua & Vijay Nagar.",
  canonicalUrl: "https://programmerspoint.in/courses/full-stack-mern-development",
  hero: {
    badge: "• INDUSTRY-ACCREDITED MASTER PROGRAM • INDORE CAMPUS & ONLINE",
    title: "Full Stack Web Development Master Program",
    highlightedTitle: "with AI Engineering",
    tagline: "Master frontend, backend, cloud deployment, and AI-assisted engineering with hands-on capstone projects guided by senior corporate architects in Indore.",
    stats: [
      { icon: "star", title: "4.9 / 5", subtitle: "850+ Alumni" },
      { icon: "terminal", title: "100% Practical", subtitle: "Lab Training" },
      { icon: "percent", title: "0% No-Cost EMI", subtitle: "Flexible Plans" },
      { icon: "verified", title: "Dedicated Cell", subtitle: "100% Placement" }
    ],
    mobileBadge: "★ 4.9/5 Rating (1,250+ Indore Engineers Placed)",
    mobileUrgentBanner: "Indore Offline Batch • Starting Monday — 4 SEATS LEFT",
    mobileRatingText: "Generative AI Engineering • 2025 Syllabus",
    mobileCards: [
      { icon: "apartment", title: "Indore Labs", subtitle: "Bhawarkua & Vijay Nagar" },
      { icon: "groups", title: "Lead Mentors", subtitle: "12+ Yrs Tech Leads" },
      { icon: "work", title: "350+ Partners", subtitle: "PAN-India Hiring Cell" },
      { icon: "schedule", title: "6 Months", subtitle: "Intensive Hands-On" }
    ]
  },
  quickFacts: [
    { icon: "hourglass_top", label: "Program Duration", value: "6 Months", sublabel: "24 Weeks Intensive" },
    { icon: "menu_book", label: "Total Learning Hours", value: "320+ Hours", sublabel: "160h Live + 160h Labs" },
    { icon: "code", label: "Hands-on Lab Ratio", value: "70% Practical", sublabel: "Zero Slide Reading" },
    { icon: "rocket_launch", label: "Production Capstones", value: "4 Projects", sublabel: "Deployed on Live Cloud" },
    { icon: "business_center", label: "Placement Record", value: "100% Support", sublabel: "350+ Recruitment Partners" },
    { icon: "group", label: "Batch Size Limit", value: "Max 25 Learners", sublabel: "Personalized Desk Mentorship" }
  ],
  overviewCards: {
    campusHub: {
      badge: "Dual Flagship Campuses in Indore",
      title: "Bhawarkua (HQ) & Vijay Nagar Tech Corridor",
      description: "Attend hands-on lab sessions at Tower Square, Bhawarkua or Scheme 54, Vijay Nagar with air-conditioned gigabit coding pods, dual-monitor workstations, and on-site architect mentoring.",
      features: ["Mon – Sat: 8 AM – 9 PM", "Free High-Speed Wi-Fi"]
    },
    learningModes: {
      badge: "Flexible Learning Modes",
      title: "Classroom, Live Interactive Online & Hybrid",
      description: "Seamlessly toggle between in-person classroom labs and live 2-way online streaming. All lectures recorded in HD and uploaded to your student portal with lifetime access and cloud sandboxes.",
      counsellorText: "Need help picking your mode? Talk to counsellor →"
    }
  },
  batches: [
    {
      campus: "Indore - Bhawarkua Campus",
      type: "Classroom Lab",
      location: "Tower Square, Near Bholaram Ustad Marg",
      seatsStatus: "Only 4 Seats Left",
      seatsColor: "bg-brand-red/10 text-brand-red",
      startDate: "Starts Coming Monday",
      timing: "8:30 AM – 10:30 AM (Mon-Fri)",
      tag: "Gigabit Lab Included",
      note: "Next 3 Registrations get ₹3,500 Kit Waiver",
      reserveFee: "₹999"
    },
    {
      campus: "Indore - Vijay Nagar Campus",
      type: "Classroom Lab",
      location: "Scheme 54, PU4 Complex, Near Velocity III Mirage",
      seatsStatus: "6 Seats Available",
      seatsColor: "bg-secondary/10 text-secondary",
      startDate: "Starts in 10 Days",
      timing: "5:30 PM – 7:30 PM (Mon-Fri)",
      tag: "Ex-TCS Architect Mentored",
      note: "Evening Slot for Working Tech Professionals",
      reserveFee: "₹999"
    },
    {
      campus: "Interactive Live Online (Pan-India)",
      type: "Live 2-Way HD Classroom + Dedicated Discord Lab",
      location: "Accessible Anywhere with Cloud Sandbox",
      seatsStatus: "Filling Fast",
      seatsColor: "bg-accent-green/10 text-accent-green",
      startDate: "Starts This Weekend",
      timing: "8:00 PM – 10:00 PM (Live Hybrid)",
      tag: "Lifetime HD Session Access",
      note: "Lifetime Access to HD Recordings & Cloud Sandbox",
      reserveFee: "₹999"
    }
  ],
  feesAndEmi: {
    baseFee: 42000,
    discountedFee: 35999,
    discountPercent: 15,
    emiTenures: [
      { months: 3, monthlyAmount: "₹11,999", label: "3 Mo" },
      { months: 6, monthlyAmount: "₹5,999", label: "6 Mo" },
      { months: 9, monthlyAmount: "₹3,999", label: "9 Mo", isDefault: true },
      { months: 12, monthlyAmount: "₹3,199", label: "12 Mo" }
    ],
    paymentPlans: [
      {
        title: "Full Upfront Payment",
        desc: "Save flat 15% with Early Bird Scholarship + Receive free ₹4,500 AWS Cloud Credit coupon.",
        badge: "Most Cost Effective"
      },
      {
        title: "3-Part Milestone Installments",
        desc: "Pay 40% at registration, 30% in Month 2, and 30% in Month 3 linked to project evaluations."
      },
      {
        title: "No-Cost NBFC Loan (0% Interest)",
        desc: "Easy monthly EMI from ₹3,199/month through verified NBFC partners. Instant paperless approval via Aadhaar.",
        badge: "Zero Downpayment"
      }
    ]
  },
  whyLearnHeader: {
    tag: "INDUSTRY MACRO TRENDS & CAREER ROI",
    title: "Why Master Full Stack Development in 2025?",
    description: "Software engineering teams in Indore, Pune, Hyderabad, and Bangalore demand versatile engineers who write clean, testable code and own the complete lifecycle from browser to cloud."
  },
  whyLearn: [
    {
      icon: "trending_up",
      title: "High Market Demand",
      description: "Over 95,000+ open full stack developer job vacancies across India with steady 28% year-over-year compensation expansion.",
      stat: "95,000+",
      statLabel: "Active Open Roles"
    },
    {
      icon: "dynamic_feed",
      title: "Dual Stack Versatility",
      description: "Companies prefer versatile engineers who can fluidly bridge frontend UI UX, distributed backend APIs, and database schemas without team handoff lag.",
      stat: "2.4x",
      statLabel: "More Hiring Calls"
    },
    {
      icon: "smart_toy",
      title: "AI-Augmented Edge",
      description: "Master modern AI developer tools (Cursor, Copilot, LangChain, RAG) to write high-integrity software 3x faster than traditional developers.",
      stat: "3x",
      statLabel: "Developer Productivity"
    },
    {
      icon: "payments",
      title: "Accelerated Compensation",
      description: "Full stack software engineers command ₹5.5 LPA to ₹14.0 LPA entry packages, jumping to ₹22+ LPA with 3 years of production experience.",
      stat: "₹5.5 - 14 LPA",
      statLabel: "Average Starting Bracket"
    }
  ],
  technologies: [
    {
      icon: "devices",
      title: "Frontend & UI Architecture",
      skills: ["React.js 19", "Next.js App Router", "TypeScript 5", "Tailwind CSS 4", "Redux Toolkit", "HTML5 & Modern CSS", "Framer Motion"]
    },
    {
      icon: "dns",
      title: "Backend & Distributed APIs",
      skills: ["Node.js Runtime", "Express.js", "Python 3.12", "FastAPI Framework", "RESTful API Design", "GraphQL", "WebSockets"]
    },
    {
      icon: "database",
      title: "Databases & Caching",
      skills: ["PostgreSQL (Relational)", "MongoDB (Document)", "Redis (In-Memory)", "Prisma ORM", "Mongoose", "SQL Indexing & Joins"]
    },
    {
      icon: "cloud_sync",
      title: "Cloud & DevOps",
      skills: ["Docker Containers", "AWS EC2 & S3", "GitHub Actions CI/CD", "Git Version Control", "Postman Testing", "Nginx Web Server"]
    },
    {
      icon: "smart_toy",
      title: "GenAI & Developer Tooling",
      skills: ["OpenAI API (GPT-4o)", "LangChain Framework", "Claude 3.5 Sonnet API", "Pinecone Vector DB", "Cursor / Copilot Pro", "Prompt Engineering"]
    },
    {
      icon: "security",
      title: "Architecture & Quality",
      skills: ["JWT & OAuth 2.0", "Microservices Pattern", "System Design", "Jest & Unit Testing", "CORS & Rate Limiting", "Clean Code Refactoring"]
    }
  ],
  roadmapHeader: {
    tag: "STEP-BY-STEP TRANSFORMATION",
    title: "Full Stack Master Program Learning Roadmap & Career Flow",
    description: "From fundamental computer science logic to production cloud architectures and GenAI workflow deployment."
  },
  roadmap: [
    {
      step: "01",
      stageName: "Foundations",
      title: "CS Fundamentals, Git & Modern JavaScript",
      duration: "Weeks 1 – 3",
      description: "Master terminal commands, Git workflows, JavaScript runtime, event loop, async/await, and ES6+ deep internals.",
      skills: ["Linux CLI", "Git & GitHub", "JS V8 Internals", "Async Programming"]
    },
    {
      step: "02",
      stageName: "Frontend Engineering",
      title: "React 19, TypeScript & Next.js App Router",
      duration: "Weeks 4 – 8",
      description: "Build reactive, accessible user interfaces using React 19, strict TypeScript typing, Next.js Server Components, and Tailwind CSS.",
      skills: ["React 19", "Next.js 15", "TypeScript", "Tailwind CSS", "Redux Toolkit"]
    },
    {
      step: "03",
      stageName: "Backend & Databases",
      title: "Node.js, Express, Python FastAPI & Databases",
      duration: "Weeks 9 – 14",
      description: "Architect high-throughput REST APIs with Node.js and FastAPI. Model relational data in PostgreSQL and unstructured documents in MongoDB Atlas.",
      skills: ["Node.js & Express", "FastAPI", "PostgreSQL", "MongoDB Atlas", "Redis"]
    },
    {
      step: "04",
      stageName: "Cloud & DevOps",
      title: "Docker, CI/CD & AWS Cloud Infrastructure",
      duration: "Weeks 15 – 18",
      description: "Containerize multi-tier applications with Docker, automate testing with GitHub Actions, and deploy to AWS EC2, S3, and RDS.",
      skills: ["Docker Containers", "GitHub Actions", "AWS Cloud (EC2/S3)", "Nginx Reverse Proxy"]
    },
    {
      step: "05",
      stageName: "AI Engineering",
      title: "Generative AI, LangChain & Vector RAG",
      duration: "Weeks 19 – 21",
      description: "Supercharge applications by integrating OpenAI and Claude LLMs, embedding pipelines with Pinecone, and building autonomous AI agent workflows.",
      skills: ["OpenAI / Claude API", "LangChain", "Pinecone Vector DB", "RAG Architecture"]
    },
    {
      step: "06",
      stageName: "Capstones & Placement",
      title: "Enterprise Projects, System Design & Mock Interviews",
      duration: "Weeks 22 – 24",
      description: "Defend your capstones before senior tech architects, optimize your GitHub, and crack technical interview drives with 100% placement cell support.",
      skills: ["System Design", "Technical Mock Interviews", "Portfolio Review", "Placement Drives"]
    }
  ],
  curriculum: [
    {
      moduleNumber: "01",
      title: "Modern Web Architecture, Git & Advanced JavaScript (ES6+ to ESNext)",
      shortTitle: "M1 Web Architecture & Modern JS",
      duration: "3 Weeks • 36 Lecture Hours • 6 Lab Assignments",
      description: "Deconstruct the JavaScript V8 engine, browser rendering pipeline, memory management, and enterprise-grade version control protocols. Move beyond standard scripting into deeply engineered asynchronous algorithms.",
      coreSyllabus: [
        "Execution Context, Call Stack, Event Loop, Microtasks & Macrotasks",
        "Deep Closures, Currying, Scope Chains & Memory Leak Prevention",
        "Prototypes, ES6 Classes, Symbol, Iterators & Generators",
        "Promises Under the Hood, Async/Await Concurrency, Promise.allSettled",
        "Modern ESNext Features (Optional Chaining, Nullish Coalescing, BigInt)",
        "Advanced Git: Interactive Rebasing, Cherry-Picking, Submodules & Git-Flow"
      ],
      handsOnLab: [
        "Build an Asynchronous Task Queue / Job Worker with Concurrency Limits",
        "Develop an In-Browser Reactive Event-Emitter Library from Scratch",
        "Terminal-Based Developer CLI Tool for Automated Git Commit Linter"
      ],
      toolsUsed: ["Node.js CLI", "Git", "GitHub", "Chrome DevTools Profiler", "VS Code"]
    },
    {
      moduleNumber: "02",
      title: "Frontend Engineering with React 19, Next.js 15 App Router & Tailwind CSS",
      shortTitle: "M2 React 19 & Next.js 15 App Router",
      duration: "4 Weeks • 48 Lecture Hours • 8 Lab Assignments",
      description: "Master modern component architecture using React 19 hooks, Server Actions, Server Components (RSC), TypeScript strict contracts, and utility-first Tailwind CSS design systems.",
      coreSyllabus: [
        "React 19 Actions, useActionState, useOptimistic & useTransition",
        "Custom Hooks Architecture, useMemo, useCallback & Profiler Audit",
        "Next.js App Router: Dynamic Segments, Parallel Routes, Intercepting Routes",
        "Server-Side Rendering (SSR), Static Site Generation (SSG), Incremental Regeneration (ISR)",
        "State Management: Redux Toolkit (RTK Query), Zustand & React Context",
        "Tailwind CSS 4 Tokens, Custom Plugins, Container Queries & Dark Mode"
      ],
      handsOnLab: [
        "High-Performance E-Commerce Storefront with Server Actions & Cart Optimism",
        "Real-Time Analytics Dashboard with Dynamic Recharts and Virtualized Lists",
        "Modular UI Component Design System published to Private npm registry"
      ],
      toolsUsed: ["React 19", "Next.js 15", "TypeScript 5", "Tailwind CSS", "Redux Toolkit"]
    },
    {
      moduleNumber: "03",
      title: "Backend Engineering with Node.js, Express & Python FastAPI",
      shortTitle: "M3 Dual Backend: Node.js & FastAPI",
      duration: "4 Weeks • 48 Lecture Hours • 8 Lab Assignments",
      description: "Engineer resilient, high-concurrency microservices and RESTful API endpoints. Compare and leverage Node.js event-driven non-blocking I/O alongside Python FastAPI asynchronous coroutines.",
      coreSyllabus: [
        "Node.js Core Internals: libuv, Worker Threads, Cluster Module & Buffers",
        "Express Architecture: Middleware Pipelines, Centralized Error Interceptors",
        "Request Validation with Zod, Joi, and Pydantic Schema Enforcement",
        "Python 3.12 Asynchronous Programming with async/await and asyncio",
        "FastAPI Dependency Injection, OpenAPI Auto-Documentation & Swagger UI",
        "WebSockets Real-Time Duplex Communication with Socket.IO and FastAPI Sockets"
      ],
      handsOnLab: [
        "Enterprise Multi-Tenant REST API Engine with Rate-Limiting & Correlation IDs",
        "Real-Time Collaborative Workspace with Live Document Editing via WebSockets",
        "High-Speed Financial Data Processing Microservice in Python FastAPI"
      ],
      toolsUsed: ["Node.js", "Express.js", "Python 3.12", "FastAPI", "Postman", "Socket.IO"]
    },
    {
      moduleNumber: "04",
      title: "Relational & NoSQL Database Design: PostgreSQL, MongoDB Atlas & Redis",
      shortTitle: "M4 PostgreSQL, MongoDB & Redis",
      duration: "3 Weeks • 36 Lecture Hours • 6 Lab Assignments",
      description: "Model complex business domains across relational and non-relational database paradigms. Optimize query performance, indexes, transactions, and caching layers under high read/write loads.",
      coreSyllabus: [
        "Relational Schema Design: 3NF Normalization, Foreign Keys & Cascade Constraints",
        "Advanced PostgreSQL: Complex Joins, Window Functions, Triggers, Views & JSONB",
        "Prisma ORM Schema Migrations, Seeders & Type-Safe Query Construction",
        "MongoDB Atlas: Document Modeling, Embedding vs Referencing & Schema Validation",
        "MongoDB Aggregation Pipelines: $lookup, $facet, $unwind & Index Strategies",
        "Redis In-Memory Caching, TTL Expiration, Redis Pub/Sub & Session Storage"
      ],
      handsOnLab: [
        "Design and Optimize a Relational Schema for a Multi-Branch Healthcare Chain",
        "High-Volume Aggregation Pipeline Reporting Financial Quarterly Metrics",
        "Distributed Redis Cache-Aside Implementation with Automated Invalidation"
      ],
      toolsUsed: ["PostgreSQL 16", "pgAdmin", "MongoDB Atlas", "Prisma ORM", "Redis CLI"]
    },
    {
      moduleNumber: "05",
      title: "Enterprise API Security, OAuth 2.0 / OIDC, JWT & Microservices",
      shortTitle: "M5 Security & OWASP Top 10",
      duration: "2 Weeks • 24 Lecture Hours • 4 Lab Assignments",
      description: "Harden web services against modern attack vectors. Implement robust token authorization flows, Role-Based Access Control (RBAC), security headers, and cryptographic hashing.",
      coreSyllabus: [
        "OWASP Top 10 Web Application Vulnerabilities & Mitigation Strategies",
        "Authentication: Argon2id Password Hashing, Multi-Factor Authentication (MFA)",
        "JWT Architecture: Access & Refresh Token Rotation with HttpOnly Secure Cookies",
        "OAuth 2.0 Authorization Code Flow with PKCE & Google / GitHub Social Sign-In",
        "Role-Based & Attribute-Based Access Control (RBAC / ABAC) Middleware",
        "Security Headers (Helmet, CSP, CORS, HSTS) & Denial-of-Service Defense"
      ],
      handsOnLab: [
        "Zero-Trust Identity and Access Management (IAM) Microservice",
        "CSRF, XSS, and SQL/NoSQL Injection Penetration Testing in a Sandboxed Lab",
        "Automated Token Blacklisting and Revocation Engine with Redis"
      ],
      toolsUsed: ["Helmet", "Argon2", "Jose/jsonwebtoken", "OAuth 2.0", "OWASP ZAP"]
    },
    {
      moduleNumber: "06",
      title: "DevOps, Docker Containerization, CI/CD Pipelines & AWS Cloud",
      shortTitle: "M6 DevOps, Docker & AWS Cloud",
      duration: "3 Weeks • 36 Lecture Hours • 6 Lab Assignments",
      description: "Package full-stack applications into lightweight, reproducible containers. Automate testing and deployment pipelines using GitHub Actions, and deploy to Amazon Web Services.",
      coreSyllabus: [
        "Docker Fundamentals: Images, Layers, Containers, Multi-Stage Dockerfiles",
        "Docker Compose Orchestration for Multi-Container Full-Stack Environments",
        "CI/CD Automation with GitHub Actions: Linting, Unit Testing, Docker Image Builds",
        "AWS Cloud Architecture: IAM Roles, VPC Networking, EC2 Compute, S3 Storage",
        "Deploying Containers to AWS Elastic Beanstalk and ECS / Fargate",
        "Nginx Reverse Proxy, SSL/TLS Termination with Let's Encrypt & Domain Mapping"
      ],
      handsOnLab: [
        "Multi-Stage Dockerization of a Next.js + Node.js + PostgreSQL Application",
        "Automated GitHub Actions Pipeline Deploying on Every Git Tag / Release",
        "Production AWS EC2 Instance Hardening with Nginx Reverse Proxy & Custom SSL"
      ],
      toolsUsed: ["Docker", "Docker Compose", "GitHub Actions", "AWS EC2/S3", "Nginx", "Linux"]
    },
    {
      moduleNumber: "07",
      title: "AI Engineering: LLM APIs, LangChain, Vector DBs & RAG Systems",
      shortTitle: "M7 AI Engineering & LangChain",
      duration: "2 Weeks • 24 Lecture Hours • 4 Lab Assignments",
      description: "Integrate generative AI intelligence into enterprise web platforms. Master prompt engineering, embedding pipelines, vector similarity searches, and retrieval-augmented generation (RAG).",
      coreSyllabus: [
        "OpenAI GPT-4o & Claude 3.5 Sonnet API Integration & Structured JSON Outputs",
        "Prompt Engineering Patterns: Few-Shot, Chain-of-Thought & Output Parsers",
        "LangChain Framework: Chains, Memory Modules, Document Loaders & Splitters",
        "Vector Embeddings: text-embedding-3-small, Cosine Similarity & Indexing",
        "Vector Databases: Pinecone, Chroma & PostgreSQL pgvector Extension",
        "Retrieval-Augmented Generation (RAG) Architecture for Custom Knowledge Bases"
      ],
      handsOnLab: [
        "Custom PDF Knowledge Base Chatbot using LangChain and Pinecone",
        "AI-Powered Code Reviewer Chrome Extension & GitHub Action Bot",
        "Smart Customer Support Agent with Autonomous Tool Calling & SQL Querying"
      ],
      toolsUsed: ["OpenAI API", "Anthropic Claude API", "LangChain", "Pinecone", "pgvector"]
    },
    {
      moduleNumber: "08",
      title: "Enterprise System Design, Testing & Capstone Defence",
      shortTitle: "M8 System Design & Capstone Defense",
      duration: "3 Weeks • 36 Lecture Hours • 4 Capstone Milestones",
      description: "Synthesize everything learned into production-deployable capstone architectures. Prepare for high-intensity technical interviews through rigorous system design drills and mock defences.",
      coreSyllabus: [
        "High-Level System Design: Load Balancing, Horizontal Scaling, CDN Strategy",
        "Database Sharding, Replication, CAP Theorem & Eventual Consistency",
        "Message Queues & Asynchronous Decoupling with Apache Kafka / RabbitMQ",
        "Comprehensive Testing: Unit Testing (Jest), Integration Testing & Playwright E2E",
        "Technical Capstone Code Audit & Defence before Enterprise Review Panel",
        "Placement Prep: DSA LeetCode Problem Patterns, Resume Polish & Mock Interviews"
      ],
      handsOnLab: [
        "Complete End-to-End Capstone Project Deployment with Monitoring (Grafana)",
        "System Design Blueprint for a High-Volume Ride-Hailing / Food Delivery App",
        "Live 1-on-1 Technical Mock Interview with Detailed Architect Feedback Scorecard"
      ],
      toolsUsed: ["Jest", "Playwright", "System Design Canvas", "Grafana", "GitHub"]
    }
  ],
  capstoneProjects: [
    {
      title: "Multi-Tenant Enterprise SaaS Project Management Suite",
      shortTitle: "Multi-Tenant Clinic & ERP",
      category: "Full Stack SaaS Platform",
      deploymentBadge: "Deployed on Render & AWS",
      description: "Role-based workspace hierarchy, real-time collaboration with WebSockets, Kanban drag-and-drop boards, automated Slack notifications, and Stripe recurring subscription billing.",
      architectureHighlights: [
        "Multi-tenant schema isolation with tenant-specific subdomain routing",
        "WebSocket server synchronization for live multi-user card updates",
        "Stripe webhook lifecycle handling with tiered team billing limits"
      ],
      technologies: ["Next.js 15", "Node.js", "PostgreSQL", "Prisma", "Docker", "Tailwind CSS"],
      image: "/images/app_slack.jpg",
      githubUrl: "https://github.com/programmerspoint-official/enterprise-saas-suite",
      liveDemoUrl: "https://saas-demo.programmerspoint.in"
    },
    {
      title: "High-Volume FinTech Banking & Microservices Engine",
      shortTitle: "High-Speed Ledger & Wallet Engine",
      category: "Distributed Backend Architecture",
      deploymentBadge: "Dockerized AWS K8s Cluster",
      description: "High-throughput double-entry ledger service with idempotent transaction guarantees, distributed locking, Kafka event streams, and Redis cache invalidation.",
      architectureHighlights: [
        "Idempotent payment processing with cryptographic UUID verification",
        "Distributed lock coordination via Redis Redlock to prevent race conditions",
        "Zero-loss transactional event logging with PostgreSQL row-level locks"
      ],
      technologies: ["Python FastAPI", "Node.js", "PostgreSQL", "Redis", "Docker", "AWS S3"],
      image: "/images/app_netflix_cloud.jpg",
      githubUrl: "https://github.com/programmerspoint-official/fintech-microservices",
      liveDemoUrl: "https://fintech-demo.programmerspoint.in"
    },
    {
      title: "AI-Powered Customer Intelligence & Analytics Dashboard",
      shortTitle: "Autonomous Doc Intelligence Agent",
      category: "Generative AI & Data Platform",
      deploymentBadge: "FastAPI + Pinecone Vector Cloud",
      description: "RAG architecture indexing 15,000 corporate documents with semantic chunking, Pinecone vector embeddings, automated citation generation, and hallucination guardrails.",
      architectureHighlights: [
        "Hybrid search combining keyword BM25 with Pinecone dense vector embeddings",
        "Asynchronous PDF ingestion pipeline with OCR fallbacks",
        "Streaming token generation via Server-Sent Events (SSE) for low TTFT"
      ],
      technologies: ["React 19", "FastAPI", "OpenAI GPT-4o", "LangChain", "Pinecone", "Tailwind CSS"],
      image: "/images/app_netflix.jpg",
      githubUrl: "https://github.com/programmerspoint-official/ai-customer-intelligence",
      liveDemoUrl: "https://ai-intelligence.programmerspoint.in"
    },
    {
      title: "Omnichannel E-Commerce Platform with Real-Time Inventory",
      shortTitle: "Omnichannel E-Commerce Suite",
      category: "High-Scale Consumer Web App",
      deploymentBadge: "AWS Elastic Beanstalk + RDS",
      description: "High-concurrency online storefront with real-time inventory decrement, full-text Elasticsearch product catalog, Razorpay gateway integration, and customer order tracking.",
      architectureHighlights: [
        "Optimistic locking on inventory decrement to survive flash-sale concurrency",
        "Redis session cache for instant authentication across microservices",
        "Automated order dispatch and PDF invoice generation via background workers"
      ],
      technologies: ["Next.js 15", "Express.js", "MongoDB Atlas", "Redis", "Docker", "AWS S3"],
      image: "/images/app_amazon.jpg",
      githubUrl: "https://github.com/programmerspoint-official/ecommerce-enterprise-platform",
      liveDemoUrl: "https://shop-demo.programmerspoint.in"
    }
  ],
  certification: {
    badge: "INDUSTRY-RECOGNIZED CREDENTIAL",
    title: "Full Stack Master Program Certification & Global Corporate Accreditation",
    description: "Receive the prestigious Programmers Point Certified Full Stack & AI Software Engineer credential, recognized by 350+ corporate hiring partners and backed by ISO 9001:2015 educational standards.",
    features: [
      "Verifiable Digital Credential with unique QR Verification Code",
      "One-click LinkedIn Certification Add Badge with skill endorsements",
      "Comprehensive Technical Capstone Defence Scorecard & Grade Sheet",
      "Direct Priority Referral Channel into 350+ Indore & Pan-India Tech Firms"
    ],
    buttonText: "Inspect Sample Certificate & Scorecard",
    certificateImage: "",
    isoText: "ISO 9001:2015 CERTIFIED INSTITUTION • VERIFIED CREDENTIAL ID",
    certificateRole: "Full Stack & AI Software Engineer",
    credentialId: "PP-FSD-2025-IND-8849",
    accreditedBody: "Academic Advisory Council"
  },
  audienceHeader: {
    tag: "ELIGIBILITY & TARGET AUDIENCE",
    title: "Who Should Join This Master Program?",
    description: "Tailored learning tracks designed for students and working professionals aiming for guaranteed tech competency."
  },
  whoShouldJoin: [
    {
      icon: "school",
      title: "College Students & Freshers",
      description: "B.Tech, BCA, MCA, and B.Sc CS graduates looking to bypass generic campus placements and secure high-paying product developer offers in 2025.",
      badge: "Pre-placement prep included"
    },
    {
      icon: "switch_access_shortcut",
      title: "Non-IT Career Switchers",
      description: "Professionals from BPO, mechanical, civil, sales, or banking backgrounds wanting a step-by-step, zero-intimidation transition into software coding.",
      badge: "Zero prior coding needed"
    },
    {
      icon: "code",
      title: "Frontend / Backend Specialists",
      description: "Engineers stuck in single-stack roles seeking comprehensive full-stack expertise, Docker orchestration, and cloud infrastructure deployment skills.",
      badge: "Fast-track to Lead dev"
    },
    {
      icon: "psychology",
      title: "Techies Seeking GenAI Skills",
      description: "Mid-level programmers who want to future-proof their profiles by mastering OpenAI API integration, RAG architectures, and AI-accelerated workflows.",
      badge: "Future-proof your career"
    }
  ],
  pedagogy: [
    {
      number: "01",
      name: "Learn",
      description: "Direct interactive lectures led by Senior Enterprise Architects. Deep dive into fundamental concepts, visual diagrams, and architecture fundamentals.",
      highlight: "Live Architect Sessions"
    },
    {
      number: "02",
      name: "Practise",
      description: "Daily hands-on lab assignments in our air-conditioned Indore coding campuses with dedicated teaching assistants sitting right next to you for real-time debugging.",
      highlight: "In-Lab Code Mentoring"
    },
    {
      number: "03",
      name: "Build",
      description: "Collaborative team sprint cycles constructing end-to-end applications, dockerizing microservices, and deploying live to production cloud servers.",
      highlight: "Production Deployments"
    },
    {
      number: "04",
      name: "Grow",
      description: "ATS-optimized resume engineering, GitHub portfolio restructuring, 1-on-1 technical mock interviews, and guaranteed placement drives with top tech firms.",
      highlight: "Placement Guarantee Cell"
    }
  ],
  trainer: {
    name: "Er. Sachin Joshi",
    role: "Principal Cloud Architect & Head of Engineering",
    experience: "Ex-TCS Lead Consultant • 14+ Years Enterprise Tech",
    badge: "Lead Architect",
    quote: "\"Most students fail tech interviews not because they can't memorize syntax, but because they have never seen how real production software is architected, tested, and deployed under load. My goal is to teach you the mental models and system design principles that set senior software engineers apart.\"",
    stats: [
      { value: "3,500+", label: "Developers Mentored" },
      { value: "14+ Yrs", label: "Corporate Experience" },
      { value: "98.4%", label: "Alumni Approval" }
    ],
    image: "/images/trainer-01.jpg"
  },
  placement: {
    roles: [
      { icon: "layers", title: "Full Stack Developer", salaryRange: "₹5.5 - 12 LPA" },
      { icon: "code", title: "Frontend Engineer (React)", salaryRange: "₹4.8 - 10 LPA" },
      { icon: "dns", title: "Backend Specialist", salaryRange: "₹5.2 - 11 LPA" },
      { icon: "cloud_queue", title: "Cloud & DevOps Associate", salaryRange: "₹6.0 - 14 LPA" }
    ],
    hiringPartnersCount: "350+ Hiring Partners",
    placementSupport: "100% Dedicated Placement Cell in Indore",
    hiringPartnersHeading: "350+ Top IT Companies Actively Recruit Our Graduates",
    hiringPartnersTag: "HIRING ECOSYSTEM",
    hiringPartners: [
      { name: "Cognizant", src: "/images/logos/cognizant.png" },
      { name: "TCS", src: "/images/logos/tcs.png" },
      { name: "Infosys", src: "/images/logos/infosys.png" },
      { name: "Tech Mahindra", src: "/images/logos/tech_mahindra.png" },
      { name: "Wipro", src: "/images/logos/wipro.png" },
      { name: "HCL", src: "/images/logos/hcl.png" },
      { name: "Mindtree", src: "/images/logos/mindtree.png" },
      { name: "L&T Infotech", src: "/images/logos/lt_infotech.png" },
      { name: "Deloitte", src: "/images/logos/deloitte.png" },
      { name: "IBM", src: "/images/logos/ibm.png" }
    ]
  },
  corporateOffers: {
    corporate: {
      badge: "Enterprise Solutions",
      title: "Corporate Training for Engineering Teams",
      desc: "Want to upskill your tech workforce in modern Full Stack, React 19, Python FastAPI, Cloud DevOps, and Generative AI workflows? We deliver custom syllabus design, batch flexibilities, and corporate trainer deployment on-site or online.",
      highlights: ["Custom Syllabus", "Weekend Batches", "Corporate Invoice"],
      trustedBy: "Trusted by 50+ IT tech companies across MP",
      buttonText: "Contact Corporate"
    },
    groupDiscount: {
      badge: "Group Admission Benefit",
      title: "Group Admission Discount (15% to 25% Off)",
      desc: "Enrolling together with 2 or more college friends or working colleagues? Avail special group fee concessions alongside no-cost 0% EMI options. Study together in high-speed coding labs and collaborate on full-stack capstone projects.",
      tiers: ["2-3 Learners: Flat 15% Off", "4+ Learners: Flat 25% Off"],
      instantQuoteText: "Instant quote generated on WhatsApp",
      buttonText: "Claim Discount"
    }
  },
  finalCta: {
    badge: "LIMITED SEATS FOR UPCOMING COHORT",
    title: "Take the Next Step Towards Your High-Growth IT Career",
    description: "Join Indore's top-rated Full Stack & AI Engineering cohort. Get hands-on lab access, personal mentor guidance, and 100% placement assurance with 350+ corporate hiring partners.",
    benefits: [
      "2-Day Free Demo Sessions",
      "0% Interest No-Cost EMI",
      "Dual Campuses in Indore"
    ],
    formTitle: "Schedule Free Demo & Counselling",
    formSubtitle: "Reserve your complimentary 2-day classroom pass.",
    formButtonText: "Claim Free 2-Day Demo Pass"
  },
  reviews: [
    {
      name: "Ankit Patel",
      initials: "AP",
      batchAndRole: "Batch 2024 • Full Stack Developer at Impetus",
      quote: "Coming from a mechanical branch, I was hesitant about whether I could compete with CS graduates. The Bhawarkua campus lab instructors sat with me every single day. Today I am placed at a product startup with an ₹8 LPA offer.",
      rating: 5
    },
    {
      name: "Pooja Sharma",
      initials: "PS",
      batchAndRole: "Batch 2024 • SDE-1 at Yash Technologies",
      quote: "The Docker and AWS modules combined with GenAI were game changers. In my technical interviews, 80% of the questions were around the microservices project we built during class. Programmers Point is head and shoulders above other Indore institutes.",
      rating: 5
    },
    {
      name: "Rishabh Verma",
      initials: "RV",
      batchAndRole: "Batch 2024 • Backend Engineer at InfoBeans",
      quote: "The 1-on-1 resume reviews and mock interviews by Sachin Sir completely eliminated my interview anxiety. I cracked 3 back-to-back placement offers in Vijay Nagar IT park within 20 days of finishing the course.",
      rating: 5
    }
  ],
  faqs: [
    {
      question: "Can I join this Full Stack program if I am from a Non-IT or non-coding background?",
      shortQuestion: "Can I join from a non-IT background?",
      answer: "Yes, absolutely. Over 35% of our successful alumni come from non-CS backgrounds including mechanical, civil, commerce, and sales. We start from ground zero with computer science fundamentals and algorithms before moving to advanced full-stack concepts."
    },
    {
      question: "Where are your Indore training campuses located and what are the lab timings?",
      shortQuestion: "Where are the Indore campuses located?",
      answer: "We have two flagship campuses in Indore: (1) Bhawarkua HQ Branch near Tower Square, Opposite Apple Hospital, and (2) Vijay Nagar Branch in Scheme 54, near Velocity III Mirage Cinema. Coding labs are open Monday through Saturday from 8:00 AM to 9:00 PM with gigabit internet and on-site mentors."
    },
    {
      question: "How does the 100% placement support work and what companies hire from Programmers Point?",
      shortQuestion: "How does Placement Assistance work?",
      answer: "Our dedicated placement cell provides continuous placement drives until you are successfully placed. Support includes 1-on-1 resume optimization, GitHub portfolio curation, technical mock interviews, and direct interviews with our 350+ hiring partners such as Impetus, Yash Technologies, InfoBeans, Cognizant, Tech Mahindra, and Appsmith."
    },
    {
      question: "Are 0% interest EMI options and early-bird scholarships available for students?",
      shortQuestion: "Are 0% interest EMI options available?",
      answer: "Yes. We offer zero-cost EMI plans with 0% interest for 3, 6, 9, or 12 months in partnership with verified NBFCs (Bajaj Finserv, LiquiLoans). You also receive an automatic 15% Early Bird Scholarship discount when you register early."
    },
    {
      question: "What happens if I miss a live session or need to switch between classroom and online mode?",
      shortQuestion: "What if I miss a class or need to switch mode?",
      answer: "All live classroom sessions are recorded in high-definition and uploaded to your student portal within 2 hours with lifetime access. You can also seamlessly switch between offline classroom lab attendance and live online hybrid mode at no additional cost."
    },
    {
      question: "Can I attend demo sessions and inspect the coding labs before paying any fees?",
      shortQuestion: "Can I attend a free demo class before paying?",
      answer: "Yes, you can register for a complimentary 2-day live demo pass. Attend actual classroom lectures, interact with senior trainers, inspect our coding infrastructure, and take your decision with complete confidence."
    }
  ]
};
