'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import CourseLocationsTab from './CourseLocationsTab';
import { slugify } from '@/utils/slugify';

interface CourseEditorProps {
  courseId?: string; // If omitted, creating a new course
}

export default function CourseEditor({ courseId }: CourseEditorProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [isSlugManuallyEdited, setIsSlugManuallyEdited] = useState(Boolean(courseId));
  const [uploadingTrainerPhoto, setUploadingTrainerPhoto] = useState(false);
  const trainerPhotoInputRef = useRef<HTMLInputElement>(null);

  const [uploadingCertImage, setUploadingCertImage] = useState(false);
  const certImageInputRef = useRef<HTMLInputElement>(null);

  const [uploadingSyllabusPdf, setUploadingSyllabusPdf] = useState(false);

  const handleSyllabusPdfUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      alert('Please select a valid PDF file (.pdf)');
      return;
    }

    if (file.size > 25 * 1024 * 1024) {
      alert('PDF file size exceeds 25MB limit. Please upload a compressed PDF.');
      return;
    }

    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    try {
      setUploadingSyllabusPdf(true);
      const base64Data = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      const res = await fetch('http://localhost:5001/api/v1/admin/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ data: base64Data, filename: file.name }),
      });
      const data = await res.json();
      if (data.success && data.url) {
        setFormData((prev: any) => ({
          ...prev,
          syllabusPdfUrl: data.url,
          hero: {
            ...prev.hero,
            brochurePdfUrl: data.url,
          },
        }));
      } else {
        alert(data.message || 'Error uploading syllabus PDF');
      }
    } catch {
      alert('Error uploading syllabus PDF file');
    } finally {
      setUploadingSyllabusPdf(false);
    }
  };

  const handleCertImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    try {
      setUploadingCertImage(true);
      const base64Data = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      const res = await fetch('http://localhost:5001/api/v1/admin/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ data: base64Data, filename: file.name }),
      });
      const data = await res.json();
      if (data.success && data.url) {
        setFormData((prev: any) => ({
          ...prev,
          certification: { ...prev.certification, certificateImage: data.url },
        }));
      } else {
        setFormData((prev: any) => ({
          ...prev,
          certification: { ...prev.certification, certificateImage: base64Data },
        }));
      }
    } catch {
      alert('Error uploading certificate image');
    } finally {
      setUploadingCertImage(false);
    }
  };

  const handleTrainerPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    try {
      setUploadingTrainerPhoto(true);
      const base64Data = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      const res = await fetch('http://localhost:5001/api/v1/admin/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ data: base64Data, filename: file.name }),
      });
      const data = await res.json();
      if (data.success && data.url) {
        setFormData((prev: any) => ({
          ...prev,
          trainer: { ...prev.trainer, image: data.url },
        }));
      } else {
        setFormData((prev: any) => ({
          ...prev,
          trainer: { ...prev.trainer, image: base64Data },
        }));
      }
    } catch {
      alert('Error uploading instructor photo');
    } finally {
      setUploadingTrainerPhoto(false);
    }
  };

  // Global catalogs for selection
  const [globalCategories, setGlobalCategories] = useState<any[]>([]);
  const [globalTechnologies, setGlobalTechnologies] = useState<any[]>([]);
  const [globalTrainers, setGlobalTrainers] = useState<any[]>([]);
  const [globalBatches, setGlobalBatches] = useState<any[]>([]);
  const [globalReviews, setGlobalReviews] = useState<any[]>([]);
  const [globalPartners, setGlobalPartners] = useState<any[]>([]);

  // Form State
  const [formData, setFormData] = useState<any>({
    name: '',
    slug: '',
    category: 'full-stack',
    categoryId: '',
    subcategory: '',
    subcategoryId: '',
    level: 'Beginner to Advanced',
    duration: '6 Months (24 Weeks)',
    status: 'draft',
    isPopular: true,
    isFeatured: true,
    displayOrder: 1,
    syllabusPdfUrl: '/downloads/full-stack-web-development-syllabus.pdf',
    overview: '',
    tagline: '',
    rating: 4.9,
    reviewCount: 850,
    totalStudents: 10000,
    technologyIds: [],
    trainerIds: [],
    batchIds: [],
    reviewIds: [],
    companyIds: [],
    hero: {
      badge: 'INDUSTRY-ACCREDITED MASTER PROGRAM • INDORE CAMPUS & ONLINE',
      title: 'Full Stack Web Development',
      highlightedTitle: 'with AI Engineering',
      tagline: 'Master frontend, backend, cloud deployment, and AI-assisted engineering with hands-on capstone projects guided by senior corporate architects in Indore.',
      stats: [
        { icon: 'star', title: '4.9 / 5', subtitle: '850+ Alumni' },
        { icon: 'science', title: '100% Practical', subtitle: 'Lab Training' },
        { icon: 'percent', title: '0% No-Cost EMI', subtitle: 'Flexible Plans' },
        { icon: 'verified', title: 'Dedicated Cell', subtitle: '100% Placement' },
      ],
      mobileBadge: 'FLAGSHIP MASTER TRACK',
      mobileUrgentBanner: 'New Batches Starting Monday in Indore & Online',
      mobileRatingText: '4.9/5 from 850+ Verified Reviews',
      mobileCards: [],
      brochurePdfUrl: '/downloads/full-stack-web-development-syllabus.pdf',
    },
    quickFacts: [
      { icon: 'schedule', label: 'Duration', value: '6 Months', sublabel: '24 Weeks Hands-On' },
      { icon: 'terminal', label: 'Program Mode', value: 'Classroom & Online', sublabel: 'Indore Lab Access' },
      { icon: 'workspace_premium', label: 'Accreditation', value: 'ISO 9001:2015', sublabel: 'Government Recognized' },
      { icon: 'psychology', label: 'AI Integrated', value: 'GenAI & LangChain', sublabel: 'Modern Tooling' },
    ],
    overviewCards: {
      campusHub: {
        badge: 'Dual Flagship Campuses in Indore',
        title: 'Bhawarkua (HQ) & Vijay Nagar Tech Corridor',
        description: 'Attend hands-on lab sessions at Tower Square, Bhawarkua or Scheme 54, Vijay Nagar with air-conditioned gigabit coding pods, dual-monitor workstations, and on-site architect mentoring.',
        features: ['Mon – Sat: 8 AM – 9 PM', 'Free High-Speed Wi-Fi'],
      },
      learningModes: {
        badge: 'Flexible Learning Modes',
        title: 'Classroom, Live Interactive Online & Hybrid',
        description: 'Seamlessly toggle between in-person classroom labs and live 2-way online streaming. All lectures recorded in HD and uploaded to your student portal with lifetime access and cloud sandboxes.',
        counsellorText: 'Need help picking your mode? Talk to counsellor →',
      },
    },
    batches: [],
    feesAndEmi: {
      baseFee: 48000,
      discountedFee: 38000,
      discountPercent: 21,
      showFee: true,
      feeDisplayMode: 'exact',
      emiTenures: [
        { months: 3, monthlyAmount: '₹12,666 / mo', label: '3-Month Plan', isDefault: false },
        { months: 6, monthlyAmount: '₹6,333 / mo', label: '6-Month Plan (Recommended)', isDefault: true },
        { months: 9, monthlyAmount: '₹4,222 / mo', label: '9-Month Plan', isDefault: false },
        { months: 12, monthlyAmount: '₹3,166 / mo', label: '12-Month Plan', isDefault: false },
      ],
      paymentPlans: [
        { title: 'One-Time Full Payment', desc: 'Get additional ₹2,000 instant scholarship on one-time settlement.', badge: 'Save Extra ₹2,000' },
        { title: '3-Installment Campus Plan', desc: 'Pay 40% at admission, 30% in month 2, and 30% in month 3.', badge: 'Student Friendly' },
        { title: '0% Interest EMI Option', desc: 'Instant paperless loan approval with major bank cards and NBFC partners.', badge: 'No Hidden Fees' },
      ],
    },
    whyLearnHeader: {
      tag: 'INDUSTRY MACRO TRENDS & CAREER ROI',
      title: 'Why Master Full Stack Development in 2025?',
      description: 'Software engineering teams in Indore, Pune, Hyderabad, and Bangalore demand versatile engineers who write clean, testable code and own the complete lifecycle from browser to cloud.',
    },
    whyLearn: [
      { icon: 'trending_up', title: 'High Market Demand', description: 'Over 85,000+ open full-stack developer roles currently active in Indian IT hubs.', stat: '85,000+', statLabel: 'Active Jobs in 2026' },
      { icon: 'payments', title: 'Lucrative Salary Packages', description: 'Freshers average 4.5–8.5 LPA, while engineers with 2+ years experience command 12–22 LPA.', stat: '₹6.8 LPA', statLabel: 'Average Graduate CTC' },
      { icon: 'psychology', title: 'AI Engineering Edge', description: 'Build LLM-powered backends, automated test suites, and RAG systems alongside web development.', stat: '3x Faster', statLabel: 'Productivity Gain' },
      { icon: 'domain', title: 'Direct Placement Access', description: 'Programmers Point’s active tie-ups with 500+ IT enterprises in Indore, Pune, Bangalore & NCR.', stat: '500+', statLabel: 'Hiring Partners' },
    ],
    technologies: [
      { icon: 'code', title: 'Frontend Architecture', skills: ['HTML5 & Semantic Markup', 'Tailwind CSS 3.4', 'Modern JavaScript (ES2024)', 'TypeScript 5.x', 'React 19 & Hooks', 'Next.js 14 (App Router)', 'Redux Toolkit & Zustand'] },
      { icon: 'terminal', title: 'Backend & Server Runtime', skills: ['Node.js Runtime', 'Express.js Framework', 'RESTful API Standards', 'JWT & OAuth2 Security', 'Socket.io Real-time Websockets'] },
      { icon: 'database', title: 'Databases & Caching', skills: ['MongoDB & Mongoose ODM', 'PostgreSQL Relational DB', 'Redis Caching & Sessions', 'Prisma ORM'] },
      { icon: 'cloud_sync', title: 'Cloud & DevOps Engineering', skills: ['Git & GitHub CI/CD', 'Docker Containerization', 'AWS (EC2, S3, RDS)', 'Nginx Reverse Proxy', 'Vercel & Render Deployment'] },
    ],
    roadmapHeader: {
      tag: 'STEP-BY-STEP TRANSFORMATION',
      title: 'Full Stack Master Program Learning Roadmap & Career Flow',
      description: 'From fundamental computer science logic to production cloud architectures and GenAI workflow deployment.',
    },
    roadmap: [
      { step: '01', stageName: 'Foundation & UI Engineering', title: 'Modern Frontend & Responsive Architecture', duration: 'Weeks 1–4', description: 'Semantic HTML5, advanced CSS3 flexbox/grid, JavaScript ES2024, TypeScript fundamentals and Git workflow.', skills: ['HTML5', 'Tailwind CSS', 'ES2024 JS', 'TypeScript', 'Git & GitHub'] },
      { step: '02', stageName: 'Advanced Client-Side Engineering', title: 'React 19, Next.js 14 & State Systems', duration: 'Weeks 5–8', description: 'Component architecture, custom hooks, Server Components, client routing, Redux Toolkit and Next.js full-stack features.', skills: ['React 19', 'Next.js 14', 'Redux Toolkit', 'Zustand', 'SSR & ISR'] },
      { step: '03', stageName: 'Enterprise Backend Engineering', title: 'Node.js, Express & RESTful APIs', duration: 'Weeks 9–12', description: 'Node.js event loop, asynchronous architecture, Express middleware, authentication, validation and rate limiting.', skills: ['Node.js', 'Express.js', 'JWT Auth', 'WebSockets', 'Zod Validation'] },
      { step: '04', stageName: 'Database Architecture & Modeling', title: 'MongoDB, PostgreSQL & Data Modeling', duration: 'Weeks 13–16', description: 'NoSQL schema design with Mongoose, relational indexing in PostgreSQL, Redis caching and transaction isolation.', skills: ['MongoDB', 'PostgreSQL', 'Redis', 'Aggregation Pipeline', 'ACID Transactions'] },
      { step: '05', stageName: 'Cloud Infrastructure & DevOps', title: 'Docker, AWS Cloud & Production CI/CD', duration: 'Weeks 17–20', description: 'Containerizing microservices with Docker, deploying to AWS EC2 & S3, Nginx reverse proxy and GitHub Actions pipeline.', skills: ['Docker', 'AWS EC2 / S3', 'Nginx', 'GitHub Actions', 'Linux CLI'] },
      { step: '06', stageName: 'Capstone & Placement Drills', title: 'Production Capstone & Interview Mastery', duration: 'Weeks 21–24', description: 'Build enterprise-grade capstone project, system design interviews, DSA mock interviews, and direct placement drives.', skills: ['Production Capstone', 'System Design', 'DSA Drills', 'Live Client Deployment', 'HR & Tech Mocks'] },
    ],
    curriculum: [
      {
        moduleNumber: '01',
        title: 'Modern Frontend Architecture & Responsive Engineering',
        shortTitle: 'Frontend & UI',
        duration: '4 Weeks (32 Hours)',
        description: 'Build robust, accessible, and high-performance user interfaces with modern HTML5, Tailwind CSS, JavaScript ES2024, and TypeScript fundamentals.',
        coreSyllabus: ['HTML5 Semantic Elements & Web Accessibility (WCAG 2.1)', 'Modern CSS3: Flexbox, CSS Grid, Fluid Typography & Variables', 'Tailwind CSS 3.4 Utility Architecture & Dark Mode', 'JavaScript ES2024: Scope, Closures, Prototypes & Event Loop', 'TypeScript 5.x Fundamentals: Interfaces, Generics & Unions', 'Version Control with Git, Branching Strategies & GitHub PRs'],
        handsOnLab: ['Responsive SaaS landing page with dark mode', 'Interactive financial calculator with TypeScript', 'Git collaborative project workflow drill'],
        toolsUsed: ['VS Code', 'Git', 'GitHub', 'Tailwind CLI', 'Chrome DevTools'],
        topics: [
          {
            topicTitle: 'Web Fundamentals & Semantic Structure',
            description: 'Semantic HTML, document outline, accessibility attributes and form validation.',
            subtopics: [{ title: 'Accessible Forms & Inputs' }, { title: 'SEO-ready Markup' }],
          },
          {
            topicTitle: 'Modern Styling with Tailwind CSS',
            description: 'Utility classes, custom themes, layout algorithms and responsive breakpoints.',
            subtopics: [{ title: 'Flex & Grid Mastery' }, { title: 'Theme Customization' }],
          },
        ],
      },
      {
        moduleNumber: '02',
        title: 'Modern React 19 & Next.js 14 Full Stack Development',
        shortTitle: 'React & Next.js',
        duration: '4 Weeks (32 Hours)',
        description: 'Master component architecture, hooks lifecycle, Server Actions, Server Components, SSR/ISR, and global state management with Redux Toolkit.',
        coreSyllabus: ['React 19 Core: JSX, Virtual DOM, Reconciliation & Fibers', 'Hooks Mastery: useState, useEffect, useMemo, useCallback & Custom Hooks', 'State Architecture: Context API, Redux Toolkit & Zustand', 'Next.js 14 App Router: Server Components, Server Actions & Streaming', 'Client-side Routing, Layouts, Loading UI & Error Boundaries', 'Client Performance Optimization: Code Splitting & Image Optimization'],
        handsOnLab: ['Real-time multi-tenant collaborative task manager', 'Full-stack Next.js 14 blog with Server Actions', 'High-performance ecommerce product grid with filters'],
        toolsUsed: ['React 19', 'Next.js 14', 'Redux Toolkit', 'Zustand', 'Vercel'],
        topics: [],
      },
      {
        moduleNumber: '03',
        title: 'Enterprise Backend Engineering with Node.js & Express',
        shortTitle: 'Node.js & Express',
        duration: '4 Weeks (32 Hours)',
        description: 'Develop scalable RESTful microservices with Node.js and Express, implementing JWT auth, rate limiting, and real-time WebSockets.',
        coreSyllabus: ['Node.js Internals: V8 Engine, Event Loop, Libuv & Worker Threads', 'Express.js Architecture: Middleware Pipeline, Routers & Error Handling', 'RESTful API Design Standards, HTTP Status Codes & Versioning', 'Authentication & Authorization: JWT, Refresh Tokens, bcrypt & Role RBAC', 'Input Validation & Sanitization with Zod and express-validator', 'Real-time Bidirectional Communication using Socket.io'],
        handsOnLab: ['Secure authentication microservice with refresh token rotation', 'Real-time WebSocket chat and notification server', 'Role-based access control (RBAC) admin API engine'],
        toolsUsed: ['Node.js', 'Express.js', 'Postman', 'JWT', 'Socket.io'],
        topics: [],
      },
      {
        moduleNumber: '04',
        title: 'Database Architecture: MongoDB & PostgreSQL',
        shortTitle: 'Databases & ORM',
        duration: '4 Weeks (32 Hours)',
        description: 'Design production-ready data layers across both document and relational paradigms with indexing, transactions, and caching.',
        coreSyllabus: ['MongoDB Architecture: Collections, BSON Documents & WiredTiger Engine', 'Mongoose ODM: Schema Design, Virtuals, Middlewares & Population', 'Advanced Aggregation Pipelines: $facet, $lookup, $group & $project', 'PostgreSQL Relational Fundamentals: Normalization, Foreign Keys & Joins', 'Prisma ORM for Type-Safe Database Queries & Migrations', 'High-Speed In-Memory Caching and Session Stores with Redis'],
        handsOnLab: ['E-commerce database schema with inventory ACID transactions', 'Complex aggregation report dashboard for analytics', 'Redis caching layer for high-throughput product catalog'],
        toolsUsed: ['MongoDB Compass', 'PostgreSQL / pgAdmin', 'Redis', 'Prisma Studio'],
        topics: [],
      },
      {
        moduleNumber: '05',
        title: 'Cloud Deployment, Docker & DevOps CI/CD Pipelines',
        shortTitle: 'Cloud & DevOps',
        duration: '4 Weeks (32 Hours)',
        description: 'Package, containerize, and deploy production applications to AWS Cloud with automated GitHub Actions CI/CD pipelines and Nginx.',
        coreSyllabus: ['Docker Fundamentals: Images, Dockerfile Optimization & Multi-stage Builds', 'Multi-Container Orchestration with Docker Compose', 'AWS Core Services: EC2 Virtual Servers, S3 Storage & RDS Databases', 'Nginx Reverse Proxy, SSL Certificates (Let’s Encrypt) & Load Balancing', 'Automated CI/CD Pipelines with GitHub Actions', 'Production Monitoring, Logging & Error Tracking (PM2, Winston)'],
        handsOnLab: ['Containerize full-stack MERN application with Docker Compose', 'Deploy multi-container app on AWS EC2 with automated SSL', 'Set up GitHub Actions CI/CD pipeline with automated testing'],
        toolsUsed: ['Docker', 'AWS (EC2, S3)', 'Nginx', 'GitHub Actions', 'PM2'],
        topics: [],
      },
      {
        moduleNumber: '06',
        title: 'AI Engineering, Capstone Projects & Placement Drills',
        shortTitle: 'AI & Placement',
        duration: '4 Weeks (32 Hours)',
        description: 'Integrate Generative AI and LLMs into web apps, build capstone portfolio projects, and undergo rigorous technical interview preparation.',
        coreSyllabus: ['Integrating OpenAI & Gemini APIs into Full-Stack Applications', 'Building Retrieval-Augmented Generation (RAG) Systems with LangChain', 'Vector Databases (Pinecone, ChromaDB) & Semantic Search', 'System Design Fundamentals: Scalability, Caching & Load Balancing', 'Data Structures & Algorithms Problem Solving for Tech Interviews', 'Resume Crafting, GitHub Portfolio Review & Mock HR/Technical Rounds'],
        handsOnLab: ['Build AI-powered customer support assistant with RAG', 'End-to-end production capstone deployment with live demo URL', '5+ Live mock technical interviews with corporate architects'],
        toolsUsed: ['OpenAI / Gemini API', 'LangChain', 'Pinecone', 'LeetCode', 'System Design'],
        topics: [],
      },
    ],
    capstoneProjects: [
      {
        title: 'Enterprise Multi-Vendor E-Commerce Platform with AI Recommendations',
        shortTitle: 'E-Commerce Platform',
        category: 'Full-Stack E-Commerce',
        deploymentBadge: 'AWS EC2 • Docker • Redis',
        description: 'High-throughput online marketplace with role-based vendor portals, Razorpay payment gateway, inventory management, and vector-based product recommendations.',
        architectureHighlights: ['Next.js 14 App Router with Server Components & SSR', 'Express.js backend with clustered Node.js processes', 'MongoDB with Redis write-through caching layer', 'Dockerized microservice deployment with Nginx SSL'],
        technologies: ['Next.js 14', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Redis', 'Docker', 'AWS EC2'],
        image: '/images/courses/thumbs/nodejs-enterprise-apis_main.webp',
        githubUrl: 'https://github.com/programmerspoint/enterprise-ecommerce-capstone',
        liveDemoUrl: 'https://ecommerce-demo.programmerspoint.in',
      },
      {
        title: 'Real-Time Collaborative Project Management SaaS (Jira & Notion Hybrid)',
        shortTitle: 'Collaborative SaaS',
        category: 'Real-Time SaaS Platform',
        deploymentBadge: 'Vercel • Railway • WebSockets',
        description: 'Kanban boards, sprint planners, interactive rich text collaboration, role-based workspace permissions, and live notifications over WebSocket connections.',
        architectureHighlights: ['Optimistic UI updates with React 19 and Zustand', 'Socket.io bidirectional sync across active users', 'PostgreSQL with Prisma ORM for relational integrity', 'JWT auth with granular workspace access control'],
        technologies: ['React 19', 'Node.js', 'Socket.io', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
        image: '/images/courses/thumbs/react-js-masterclass_main.webp',
        githubUrl: 'https://github.com/programmerspoint/collaborative-saas-capstone',
        liveDemoUrl: 'https://collab-demo.programmerspoint.in',
      },
      {
        title: 'Intelligent Enterprise Document Q&A & Knowledge Base (RAG System)',
        shortTitle: 'AI RAG Knowledge Base',
        category: 'Generative AI & LLMs',
        deploymentBadge: 'Docker • Pinecone • Gemini API',
        description: 'Context-aware enterprise documentation bot that parses PDFs, indexes embeddings in a vector database, and generates accurate answers with source citations.',
        architectureHighlights: ['LangChain pipeline with document chunking & embedding', 'Pinecone vector database for high-speed similarity search', 'Streaming response generation using Gemini API', 'Next.js 14 frontend with syntax highlighting & citations'],
        technologies: ['Python', 'FastAPI', 'LangChain', 'Pinecone', 'Next.js 14', 'Gemini API'],
        image: '/images/courses/thumbs/54f7e990556b2fb868ef.webp',
        githubUrl: 'https://github.com/programmerspoint/ai-rag-knowledgebase',
        liveDemoUrl: 'https://ai-knowledge-demo.programmerspoint.in',
      },
      {
        title: 'Fintech Microservices Banking Engine with Event-Driven Architecture',
        shortTitle: 'Fintech Microservices',
        category: 'Cloud & Microservices',
        deploymentBadge: 'AWS ECS • Kafka • PostgreSQL',
        description: 'Event-driven payment processing backend featuring account ledgers, audit logging, idempotent transfer transactions, and automated webhook delivery.',
        architectureHighlights: ['Microservices orchestrated with Docker Compose and AWS', 'ACID-compliant transactions in PostgreSQL', 'Event pub-sub with Apache Kafka for asynchronous workflows', 'Rate limiting and circuit breaker pattern with Express'],
        technologies: ['Node.js', 'Express', 'PostgreSQL', 'Kafka', 'Docker', 'AWS'],
        image: '/images/courses/thumbs/java-full-stack_main.webp',
        githubUrl: 'https://github.com/programmerspoint/fintech-microservices-capstone',
        liveDemoUrl: 'https://fintech-demo.programmerspoint.in',
      },
    ],
    certification: {
      badge: 'CAREER VALIDATION MILESTONE',
      title: 'Industry-Recognized Full Stack Engineer Certification',
      description: 'Upon successful capstone evaluation, receive the prestigious Programmers Point Full Stack Professional Certificate accredited by corporate partners and ISO 9001:2015 standards.',
      features: [
        'Verifiable unique credential URL for LinkedIn and resume inclusion',
        'Direct corporate partner endorsement from top IT hiring firms in Indore',
        'Evaluation covers live project code review, system design and viva',
        'Permanent alumni placement support validity',
      ],
      buttonText: 'Verify Credential Sample',
      certificateImage: '',
      isoText: 'ISO 9001:2015 Certified Educational Training Institute',
      certificateRole: 'Full Stack Web Development & AI Architect',
      credentialId: 'PP-FSD-2025-INDORE-VERIFIED',
      accreditedBody: 'Programmers Point Council of Engineering Faculty',
    },
    audienceHeader: {
      tag: 'WHO IS THIS FOR?',
      title: 'Who Should Join This Master Program?',
      description: 'Designed for ambitious individuals aiming for high-impact software engineering roles in Indore, Pune, Bangalore, and remote global tech companies.',
    },
    whoShouldJoin: [
      { icon: 'school', title: 'College Students & Fresh Graduates', description: 'B.Tech, BCA, MCA, B.Sc IT students seeking high-paying software developer jobs directly out of college.', badge: 'Campus to Corporate' },
      { icon: 'swap_horiz', title: 'Career Switchers & Non-IT Professionals', description: 'Professionals working in support, testing, sales, or non-technical domains aiming for core development roles.', badge: 'Complete Transition' },
      { icon: 'upgrade', title: 'Frontend or Backend Developers', description: 'Engineers who already know basic HTML/JS or one backend language and need complete full-stack mastery.', badge: 'Salary Acceleration' },
      { icon: 'rocket_launch', title: 'Freelancers & Startup Founders', description: 'Builders looking to create and deploy complete end-to-end web products and SaaS applications independently.', badge: 'Full Autonomy' },
    ],
    pedagogy: [
      { number: '01', name: 'Concept First & Deep Architecture', description: 'Every technology starts with underlying mental models, memory architecture, and why it was created before writing code.', highlight: 'Intuitive Understanding' },
      { number: '02', name: 'Daily Hands-On Lab Drills', description: 'No passive lectures. Every session requires writing, debugging, and committing code in our high-tech Indore computer labs.', highlight: 'Code Every Day' },
      { number: '03', name: 'Production-Grade Capstones', description: 'Build enterprise-scale applications adhering to clean architecture, automated testing, and CI/CD best practices.', highlight: 'Real-World Scale' },
      { number: '04', name: 'Corporate Mentorship & Placement', description: 'Weekly 1-on-1 code reviews with senior architects, resume polishing, DSA problem solving, and direct company interviews.', highlight: 'Guaranteed Interviews' },
    ],
    trainer: {
      name: 'Chetan Rathore',
      role: 'Principal Full Stack Architect & Founder',
      experience: '12+ Years Enterprise Experience',
      badge: 'Lead Technical Mentor',
      quote: 'My mission is to transform students from theoretical memorizers into confident software engineers who can walk into any top IT enterprise and write production code on day one.',
      stats: [
        { value: '12+', label: 'Years Experience' },
        { value: '10,000+', label: 'Engineers Mentored' },
        { value: '4.95 / 5', label: 'Average Student Rating' },
      ],
      image: '/images/trainer-lead.png',
    },
    placement: {
      roles: [
        { icon: 'code', title: 'Full Stack Developer', salaryRange: '₹5.5 – 12.0 LPA' },
        { icon: 'terminal', title: 'MERN Stack Engineer', salaryRange: '₹5.0 – 10.5 LPA' },
        { icon: 'web', title: 'Frontend Architect (React/Next)', salaryRange: '₹5.0 – 9.5 LPA' },
        { icon: 'dns', title: 'Backend API Developer (Node)', salaryRange: '₹5.5 – 11.0 LPA' },
      ],
      hiringPartnersCount: '500+ IT Companies',
      placementSupport: '100% Dedicated Placement Assistance with Unlimited Direct Company Interview Drives',
      hiringPartnersHeading: 'Our Graduates Code at Top Tech Enterprises',
      hiringPartnersTag: 'ACTIVE RECRUITMENT PARTNERS',
    },
    corporateOffers: {
      corporate: {
        badge: 'CORPORATE UPSKILLING COHORT',
        title: 'Custom Corporate Batch Training for IT Teams',
        desc: 'Custom upskilling curriculums in MERN, Next.js, and Cloud for corporate engineering teams in MP.',
        highlights: ['Custom curriculum design', 'Weekend or weekday slots', 'Enterprise project reviews'],
        trustedBy: 'Trusted by 40+ engineering organizations',
        buttonText: 'Schedule Corporate Consultation →',
      },
      groupDiscount: {
        badge: 'COLLEGE BATCH CONCESSION',
        title: 'College Student Group Discount',
        desc: 'Form a study cohort with 2 or more classmates from your college and claim flat fee savings.',
        tiers: ['2-3 Learners: Flat 15% Off', '4+ Learners: Flat 25% Off'],
        instantQuoteText: 'Talk to counsellor for instant discount voucher',
        buttonText: 'Claim Group Discount Voucher →',
      },
    },
    finalCta: {
      badge: 'ADMISSIONS OPEN FOR UPCOMING BATCH • SCHEME 54 & BHAWARKUA',
      title: 'Take the Next Step Towards Your High-Growth IT Career',
      description: 'Join over 850+ successful alumni who transitioned from beginners and college students into confident full-stack software architects and engineers.',
      benefits: ['2-Day Free Demo Sessions', '0% Interest No-Cost EMI', 'Dual Campuses in Indore'],
      formTitle: 'Reserve Free Demo Pass',
      formSubtitle: 'Experience 2 days of real classroom mentoring before enrolling.',
      formButtonText: 'Claim Free 2-Day Demo Pass',
    },
    reviews: [
      { name: 'Kamya Malhotra', initials: 'KM', batchAndRole: 'Placed at Novartis • Package: 7.5 LPA', quote: 'Programmers Point’s curriculum is by far the most practical training I have attended. Mentors guided me through every real project, which helped me crack Novartis in my first attempt.', rating: 5 },
      { name: 'Daneyal Ahmad', initials: 'DA', batchAndRole: 'Placed at Inspiron Labs • Package: 8.2 LPA', quote: 'I transitioned from a non-CS background into full stack engineering in 6 months. The live industry projects and mock interview drills made all the difference.', rating: 5 },
      { name: 'Divya Kumari', initials: 'DK', batchAndRole: 'Placed at IndiaLends • Package: 9.0 LPA', quote: 'The depth of machine learning and hands-on Python model deployment taught by Amit sir was incredible. Highly recommended for serious learners in Indore.', rating: 5 },
      { name: 'Aditya Sharma', initials: 'AS', batchAndRole: 'Placed at Leoprix • Package: 6.0 LPA', quote: 'The placement cell at Programmers Point provided multiple direct interview opportunities with hiring partners until I secured my dream role.', rating: 5 },
    ],
    faqs: [
      { question: 'What are the prerequisites to join this Full Stack Master Program?', shortQuestion: 'Prerequisites', answer: 'No prior programming background is strictly required. We start with fundamental computer concepts and basic HTML/JS before advancing to enterprise React, Node.js, and cloud architectures.' },
      { question: 'Is this course available in offline classroom mode in Indore?', shortQuestion: 'Indore Classroom Mode', answer: 'Yes! We conduct interactive offline batches at our Bhawarkua Headquarter Campus and Vijay Nagar Campus in Indore, with dedicated high-speed lab access and mentor assistance.' },
      { question: 'What is the placement support process after course completion?', shortQuestion: 'Placement Process', answer: 'Once you complete your capstone projects and mock interview drills, our dedicated placement cell arranges direct interviews with our network of 500+ IT hiring partners across Indore, Pune, Bangalore and NCR.' },
      { question: 'Is 0% interest EMI available for the course fee?', shortQuestion: '0% EMI Options', answer: 'Yes, we provide flexible 3, 6, 9, and 12-month no-cost EMI payment options with leading banking partners, allowing you to pay in easy monthly installments.' },
      { question: 'Will I receive a recognized certificate upon course completion?', shortQuestion: 'Recognized Certificate', answer: 'Yes, you will receive an industry-recognized, ISO 9001:2015 certified Professional Full Stack Engineer Certificate along with a verifiable online credential link.' },
    ],
    seo: {
      metaTitle: 'Full Stack Web Development Course in Indore — 100% Placement Support | Programmers Point Indore',
      metaDescription: 'Join Indore’s top-rated Full Stack Web Development Master Program. Practical MERN stack, Next.js, Node.js, and cloud engineering training with guaranteed placement assistance.',
      canonicalUrl: 'https://programmerspoint.in/courses/full-stack-web-development-master-program',
      ogImage: '/images/courses/thumbs/nodejs-enterprise-apis_main.webp',
      keywords: ['Full Stack Course Indore', 'MERN Stack Training Indore', 'Web Development Course Indore', 'React JS Training Indore', 'Programmers Point Indore'],
    },
  });

  // Load course data if editing existing
  useEffect(() => {
    const token = localStorage.getItem('pp_admin_token');
    if (!token) {
      router.push('/admin/login');
      return;
    }

    async function loadGlobalOptionsAndCourse() {
      try {
        setLoading(true);

        // Fetch global collections
        const [catRes, techRes, trainRes, batchRes, revRes, partRes] = await Promise.all([
          fetch('http://localhost:5001/api/v1/admin/categories', { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json()),
          fetch('http://localhost:5001/api/v1/admin/technologies', { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json()),
          fetch('http://localhost:5001/api/v1/admin/trainers', { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json()),
          fetch('http://localhost:5001/api/v1/admin/batches', { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json()),
          fetch('http://localhost:5001/api/v1/admin/reviews', { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json()),
          fetch('http://localhost:5001/api/v1/admin/partners', { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json()),
        ]);

        if (catRes.success) setGlobalCategories(catRes.data || []);
        if (techRes.success) setGlobalTechnologies(techRes.data || []);
        if (trainRes.success) setGlobalTrainers(trainRes.data || []);
        if (batchRes.success) setGlobalBatches(batchRes.data || []);
        if (revRes.success) setGlobalReviews(revRes.data || []);
        if (partRes.success) setGlobalPartners(partRes.data || []);

        // Fetch course if courseId
        if (courseId) {
          const courseRes = await fetch(`http://localhost:5001/api/v1/admin/courses/${courseId}`, {
            headers: { Authorization: `Bearer ${token}` },
          }).then((r) => r.json());

          if (courseRes.success && courseRes.data) {
            setFormData((prev: any) => ({
              ...prev,
              ...courseRes.data,
              // Normalize IDs if populated as objects
              technologyIds: (courseRes.data.technologyIds || []).map((t: any) => t._id || t),
              trainerIds: (courseRes.data.trainerIds || []).map((t: any) => t._id || t),
              batchIds: (courseRes.data.batchIds || []).map((b: any) => b._id || b),
              reviewIds: (courseRes.data.reviewIds || []).map((r: any) => r._id || r),
              companyIds: (courseRes.data.companyIds || []).map((c: any) => c._id || c),
            }));
          }
        }
      } catch (err: any) {
        setError(err.message || 'Error loading course data');
      } finally {
        setLoading(false);
      }
    }

    loadGlobalOptionsAndCourse();
  }, [courseId, router]);

  // Inline Tech Creation State
  const [newTechName, setNewTechName] = useState('');
  const [newTechCategory, setNewTechCategory] = useState('Frontend');
  const [newTechIcon, setNewTechIcon] = useState('');
  const [isCreatingTech, setIsCreatingTech] = useState(false);
  const [techCreateSuccess, setTechCreateSuccess] = useState<string | null>(null);

  // Draft vs. Publish Completeness Validation (Request 2)
  const getMissingRequiredFields = () => {
    const missing: string[] = [];
    if (!formData.name?.trim()) missing.push('Full Course Name');
    if (!formData.slug?.trim()) missing.push('URL Slug');
    if (!formData.category?.trim()) missing.push('Primary Category');
    if (!formData.duration?.trim()) missing.push('Total Duration');
    if (!formData.tagline?.trim()) missing.push('Course Tagline');
    if (!formData.overview?.trim()) missing.push('Comprehensive Course Overview');
    if (!formData.curriculum || formData.curriculum.length === 0) missing.push('Curriculum (at least 1 module)');
    const baseFee = formData.feesAndEmi?.baseFee ?? formData.fees?.baseFee ?? 0;
    if (!baseFee || baseFee <= 0) missing.push('Base Fee (> 0)');
    return missing;
  };

  const missingFields = getMissingRequiredFields();
  const canPublish = missingFields.length === 0;

  // Inline Tech Creation Handler (Request 3)
  const handleCreateNewTechnology = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTechName.trim()) return;

    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    try {
      setIsCreatingTech(true);
      const res = await fetch('http://localhost:5001/api/v1/admin/technologies', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: newTechName.trim(),
          category: newTechCategory,
          icon: newTechIcon.trim() || undefined,
          displayOrder: 0,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to create technology');
      }

      const createdTech = data.data;
      setGlobalTechnologies((prev) => [...prev, createdTech]);
      setFormData((prev: any) => ({
        ...prev,
        technologyIds: [...(prev.technologyIds || []), createdTech._id],
      }));
      setTechCreateSuccess(`Technology "${createdTech.name}" created and added to this course & global tech stack!`);
      setNewTechName('');
      setNewTechIcon('');
      setTimeout(() => setTechCreateSuccess(null), 4000);
    } catch (err: any) {
      alert(err.message || 'Error creating technology');
    } finally {
      setIsCreatingTech(false);
    }
  };

  // Handle Save (Draft or Published)
  const handleSave = async (statusOverride?: string) => {
    const token = localStorage.getItem('pp_admin_token');
    if (!token) return;

    if (statusOverride === 'published' && !canPublish) {
      alert(`Cannot publish yet. Please complete all required details first:\n• ${missingFields.join('\n• ')}\n\nYou can save as Draft in the meantime.`);
      return;
    }

    setSaving(true);
    setError(null);
    setSaveSuccess(null);

    const payload = {
      ...formData,
      status: statusOverride || formData.status,
    };

    try {
      const url = courseId
        ? `http://localhost:5001/api/v1/admin/courses/${courseId}`
        : 'http://localhost:5001/api/v1/admin/courses';

      const method = courseId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to save course');
      }

      setSaveSuccess(
        statusOverride === 'published'
          ? 'Course published successfully and is live on public site!'
          : 'Course draft saved successfully!'
      );

      if (!courseId && data.data?._id) {
        router.push(`/admin/courses/${data.data._id}`);
      } else if (data.data) {
        setFormData((prev: any) => ({ ...prev, ...data.data }));
      }
    } catch (err: any) {
      setError(err.message || 'Error saving course data');
    } finally {
      setSaving(false);
    }
  };

  // Preview Draft in new tab
  const handlePreview = async () => {
    const token = localStorage.getItem('pp_admin_token');
    if (!courseId || !token) {
      alert('Please save the course first before generating a preview link.');
      return;
    }

    try {
      const res = await fetch(`http://localhost:5001/api/v1/admin/courses/${courseId}/preview-token`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success && data.previewUrl) {
        window.open(data.previewUrl, '_blank');
      }
    } catch (e) {
      alert('Could not generate preview link');
    }
  };

  const tabs = [
    { title: '1. Basic Info', icon: 'info' },
    { title: '2. Hero Section', icon: 'title' },
    { title: '3. Quick Facts & Overview', icon: 'fact_check' },
    { title: '4. Tech Stack', icon: 'terminal' },
    { title: '5. Curriculum & Roadmap', icon: 'menu_book' },
    { title: '6. Projects Showcase', icon: 'deployed_code' },
    { title: '7. Pedagogy & Audience', icon: 'psychology' },
    { title: '8. Placement & Certification', icon: 'workspace_premium' },
    { title: '9. Fees & Corporate Offers', icon: 'payments' },
    { title: '10. Batches', icon: 'calendar_month' },
    { title: '11. Hiring Partners', icon: 'business' },
    { title: '12. Reviews', icon: 'star' },
    { title: '13. Trainers', icon: 'person' },
    { title: '14. FAQs', icon: 'help' },
    { title: '15. SEO & Meta', icon: 'search' },
    { title: '16. Publish & Conversion CTA', icon: 'publish' },
    { title: '17. Locations & Availability', icon: 'location_on' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <span className="w-8 h-8 border-3 border-[#00468E] border-t-transparent rounded-full animate-spin inline-block mb-3"></span>
          <p className="text-xs font-semibold text-slate-500">Loading Course CMS Data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Top Action Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4 sticky top-14 z-20">
        <div>
          <div className="flex items-center gap-2">
            <Link
              href="/admin/courses"
              className="text-xs text-slate-400 hover:text-[#00468E] flex items-center gap-1 font-semibold"
            >
              <span className="material-symbols-outlined text-sm">arrow_back</span>
              Courses
            </Link>
            <span className="text-slate-300">/</span>
            <span className="text-xs font-bold text-slate-700">
              {courseId ? 'Edit Course' : 'Create Course'}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-0.5 truncate max-w-xl">
            {formData.name || 'Untitled Course'}
          </h1>
        </div>

        {/* Global Save / Preview Actions */}
        <div className="flex items-center gap-2.5 w-full md:w-auto">
          {courseId && (
            <button
              type="button"
              onClick={handlePreview}
              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-sm">visibility</span>
              Draft Preview
            </button>
          )}

          {formData.status === 'published' && formData.slug && (
            <Link
              href={`/courses/${formData.slug}`}
              target="_blank"
              className="px-3.5 py-2 bg-blue-50 text-[#00468E] hover:bg-blue-100 text-xs font-bold rounded-lg transition flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-sm">open_in_new</span>
              Live Page
            </Link>
          )}

          <button
            type="button"
            disabled={saving}
            onClick={() => handleSave('draft')}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-lg transition flex items-center gap-1.5 disabled:opacity-50"
            title="Always available: Save your course progress as Draft at any time"
          >
            <span className="material-symbols-outlined text-sm">save</span>
            Save Draft
          </button>

          <button
            type="button"
            disabled={saving || !canPublish}
            onClick={() => {
              if (!canPublish) {
                alert(`Cannot publish yet. Please complete all required details first:\n• ${missingFields.join('\n• ')}\n\nYou can save as Draft in the meantime.`);
                return;
              }
              handleSave('published');
            }}
            className={`px-4 py-2 text-xs font-bold rounded-lg shadow-xs transition flex items-center gap-1.5 ${
              canPublish
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300/50'
            }`}
            title={!canPublish ? `Draft Mode Only: Cannot publish until all required fields are filled. Missing: ${missingFields.join(', ')}` : 'Publish Course Live to Public Site'}
          >
            <span className="material-symbols-outlined text-sm">rocket_launch</span>
            {saving ? 'Publishing...' : 'Publish Live'}
          </button>
        </div>
      </div>

      {/* Draft Mode / Incomplete Notice (Request 2) */}
      {!canPublish && (
        <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 shadow-2xs">
          <div className="flex items-start sm:items-center gap-2">
            <span className="material-symbols-outlined text-amber-600 text-base mt-0.5 sm:mt-0">lock</span>
            <div>
              <span className="font-bold">Draft Mode Only:</span>
              <span className="text-amber-800 ml-1">
                Fill all required core details to unlock &quot;Publish Live&quot; ({missingFields.length} pending: <strong className="font-semibold text-amber-950">{missingFields.join(', ')}</strong>).
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleSave('draft')}
            className="px-2.5 py-1 bg-amber-200/70 hover:bg-amber-200 text-amber-900 font-bold rounded text-[11px] whitespace-nowrap"
          >
            Save Progress as Draft
          </button>
        </div>
      )}

      {/* Notifications */}
      {saveSuccess && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-base">check_circle</span>
            <span>{saveSuccess}</span>
          </div>
          <button onClick={() => setSaveSuccess(null)} className="text-emerald-700 hover:text-emerald-950">
            <span className="material-symbols-outlined text-sm">close</span>
          </button>
        </div>
      )}

      {error && (
        <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs font-semibold flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-base">error</span>
            <span>{error}</span>
          </div>
          <button onClick={() => setError(null)} className="text-red-700 hover:text-red-950">
            <span className="material-symbols-outlined text-sm">close</span>
          </button>
        </div>
      )}

      {/* 16 Tabs Navigation Ribbon */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-1.5 overflow-x-auto">
        <div className="flex items-center gap-1 min-w-max">
          {tabs.map((tab, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveTab(idx)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                activeTab === idx
                  ? 'bg-[#00468E] text-white shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <span className="material-symbols-outlined text-sm">{tab.icon}</span>
              <span>{tab.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ==================== TAB 0: BASIC INFO ==================== */}
      {activeTab === 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-base font-extrabold text-slate-900">1. Course Core Identity & Classification</h2>
            <p className="text-xs text-slate-500 mt-0.5">Primary course identification, slug, category, and display settings.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Full Course Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => {
                  const newName = e.target.value;
                  setFormData((prev: any) => ({
                    ...prev,
                    name: newName,
                    slug: isSlugManuallyEdited ? prev.slug : slugify(newName),
                  }));
                }}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                placeholder="Full Stack Web Development Master Program with AI Engineering"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  URL Slug *
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setIsSlugManuallyEdited(false);
                    setFormData((prev: any) => ({
                      ...prev,
                      slug: slugify(prev.name || ''),
                    }));
                  }}
                  className="text-[10px] text-[#00468E] hover:underline font-bold flex items-center gap-0.5"
                  title="Re-generate slug from course title"
                >
                  <span className="material-symbols-outlined text-[12px]">sync</span>
                  <span>Sync from Title</span>
                </button>
              </div>
              <input
                type="text"
                required
                value={formData.slug}
                onChange={(e) => {
                  setIsSlugManuallyEdited(true);
                  setFormData({ ...formData, slug: e.target.value });
                }}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 font-mono focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                placeholder="full-stack-web-development-master-program"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Primary Category *
                </label>
                <Link
                  href="/admin/categories"
                  target="_blank"
                  className="text-[10px] font-bold text-[#00468E] hover:underline flex items-center gap-0.5"
                >
                  <span>Manage</span>
                  <span className="material-symbols-outlined text-[12px]">open_in_new</span>
                </Link>
              </div>
              <select
                value={formData.category}
                onChange={(e) => {
                  const selectedCategoryVal = e.target.value;
                  const catObj = globalCategories.find(
                    (c) => c.slug === selectedCategoryVal || c.name === selectedCategoryVal || String(c._id) === selectedCategoryVal
                  );
                  setFormData({
                    ...formData,
                    category: catObj ? catObj.slug : selectedCategoryVal,
                    categoryLabel: catObj ? catObj.name : selectedCategoryVal,
                    categoryId: catObj?._id || '',
                    subcategory: '',
                    subcategoryId: '',
                  });
                }}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 font-semibold focus:outline-none focus:ring-1 focus:ring-[#00468E]"
              >
                <option value="">-- Select Category --</option>
                {globalCategories.map((c) => (
                  <option key={c._id} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Dynamic Subcategory Selector (Request 1) */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Subcategory (Dynamic)
              </label>
              {(() => {
                const currentCat = globalCategories.find(
                  (c) =>
                    c.slug === formData.category ||
                    String(c._id) === String(formData.categoryId) ||
                    c.name === formData.category
                );
                const subcategories = currentCat?.subcategories || [];

                if (subcategories.length > 0) {
                  return (
                    <select
                      value={formData.subcategory || ''}
                      onChange={(e) => {
                        const val = e.target.value;
                        const subObj = subcategories.find(
                          (s: any) =>
                            s.name === val ||
                            s.slug === val ||
                            String(s._id) === val
                        );
                        setFormData({
                          ...formData,
                          subcategory: val,
                          subcategoryId: subObj?._id || undefined,
                        });
                      }}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 font-semibold focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                    >
                      <option value="">-- No Subcategory / General --</option>
                      {subcategories.map((sub: any) => (
                        <option key={sub._id || sub.slug || sub.name} value={sub.name}>
                          {sub.name}
                        </option>
                      ))}
                    </select>
                  );
                }

                return (
                  <input
                    type="text"
                    value={formData.subcategory || ''}
                    onChange={(e) => setFormData({ ...formData, subcategory: e.target.value })}
                    placeholder="e.g. MERN Stack (or configure subcategories in Categories page)"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                  />
                );
              })()}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Course Level
              </label>
              <input
                type="text"
                value={formData.level}
                onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                placeholder="Beginner to Advanced (Zero to Hero)"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Total Duration
              </label>
              <input
                type="text"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                placeholder="6 Months (24 Weeks / 192 Hours)"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Publication Status
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 font-bold focus:outline-none focus:ring-1 focus:ring-[#00468E]"
              >
                <option value="published">Published (Live to Public)</option>
                <option value="draft">Draft (Restricted / In Progress)</option>
                <option value="archived">Archived (Unlisted)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Course Tagline
            </label>
            <input
              type="text"
              value={formData.tagline}
              onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#00468E]"
              placeholder="Master frontend, backend, cloud deployment, and AI-assisted engineering with hands-on capstone projects guided by senior corporate architects."
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Comprehensive Course Overview
            </label>
            <textarea
              rows={3}
              value={formData.overview}
              onChange={(e) => setFormData({ ...formData, overview: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#00468E]"
              placeholder="Detailed course description..."
            />
          </div>
        </div>
      )}

      {/* ==================== TAB 1: HERO SECTION ==================== */}
      {activeTab === 1 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-base font-extrabold text-slate-900">2. Hero Section Content & Highlights</h2>
            <p className="text-xs text-slate-500 mt-0.5">Edit headline, highlighted suffix, badge, and hero metric cards.</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Top Eyebrow Badge Text
              </label>
              <input
                type="text"
                value={formData.hero?.badge || ''}
                onChange={(e) => setFormData({ ...formData, hero: { ...formData.hero, badge: e.target.value } })}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 font-bold focus:bg-white"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Main Heading
                </label>
                <input
                  type="text"
                  value={formData.hero?.title || ''}
                  onChange={(e) => setFormData({ ...formData, hero: { ...formData.hero, title: e.target.value } })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 font-bold focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Highlighted Suffix (Styled Blue with squiggle)
                </label>
                <input
                  type="text"
                  value={formData.hero?.highlightedTitle || ''}
                  onChange={(e) => setFormData({ ...formData, hero: { ...formData.hero, highlightedTitle: e.target.value } })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-blue-700 font-bold focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Hero Subtitle / Description
              </label>
              <textarea
                rows={2}
                value={formData.hero?.tagline || ''}
                onChange={(e) => setFormData({ ...formData, hero: { ...formData.hero, tagline: e.target.value } })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:bg-white"
              />
            </div>

            {/* Hero Stats */}
            <div className="pt-4 border-t border-slate-100">
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                Hero Trust Stat Cards (4 Cards)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {(formData.hero?.stats || []).map((st: any, i: number) => (
                  <div key={i} className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                    <input
                      type="text"
                      value={st.title}
                      placeholder="Title (e.g. 4.9 / 5)"
                      onChange={(e) => {
                        const newStats = [...formData.hero.stats];
                        newStats[i].title = e.target.value;
                        setFormData({ ...formData, hero: { ...formData.hero, stats: newStats } });
                      }}
                      className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-xs font-bold text-slate-900"
                    />
                    <input
                      type="text"
                      value={st.subtitle}
                      placeholder="Subtitle (e.g. 850+ Alumni)"
                      onChange={(e) => {
                        const newStats = [...formData.hero.stats];
                        newStats[i].subtitle = e.target.value;
                        setFormData({ ...formData, hero: { ...formData.hero, stats: newStats } });
                      }}
                      className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-[11px] text-slate-600"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Course Syllabus PDF File Upload & Download CTA Settings */}
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-blue-50/70 rounded-xl border border-blue-200">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-red-600 text-lg">picture_as_pdf</span>
                    <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      Course Syllabus PDF Document (Download CTA)
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600">
                    Upload official course syllabus PDF (.pdf). When learners click &quot;Download Syllabus (PDF)&quot; on the course page, they must fill an enquiry form, after which this PDF is automatically downloaded.
                  </p>
                </div>

                <label className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs shrink-0 ${
                  uploadingSyllabusPdf
                    ? 'bg-slate-300 text-slate-600 cursor-not-allowed'
                    : 'bg-[#00468E] hover:bg-[#003870] text-white'
                }`}>
                  <span className="material-symbols-outlined text-sm">cloud_upload</span>
                  <span>{uploadingSyllabusPdf ? 'Uploading PDF...' : 'Upload Syllabus PDF'}</span>
                  <input
                    type="file"
                    accept="application/pdf,.pdf"
                    disabled={uploadingSyllabusPdf}
                    onChange={handleSyllabusPdfUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">
                  Syllabus PDF File Path / Public URL
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={formData.syllabusPdfUrl || formData.hero?.brochurePdfUrl || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      syllabusPdfUrl: e.target.value,
                      hero: { ...formData.hero, brochurePdfUrl: e.target.value },
                    })}
                    placeholder="/downloads/full-stack-web-development-syllabus.pdf"
                    className="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-mono text-slate-800"
                  />
                  {(formData.syllabusPdfUrl || formData.hero?.brochurePdfUrl) && (
                    <a
                      href={formData.syllabusPdfUrl || formData.hero?.brochurePdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg text-xs font-bold flex items-center gap-1 transition shrink-0"
                    >
                      <span className="material-symbols-outlined text-sm">open_in_new</span>
                      <span>Test / View PDF</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 2: QUICK FACTS ==================== */}
      {activeTab === 2 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-base font-extrabold text-slate-900">3. Quick Facts Cards</h2>
            <p className="text-xs text-slate-500 mt-0.5">High-level highlights displayed in the Overview section.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {(formData.quickFacts || []).map((qf: any, idx: number) => (
              <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Label</label>
                  <input
                    type="text"
                    value={qf.label}
                    onChange={(e) => {
                      const updated = [...formData.quickFacts];
                      updated[idx].label = e.target.value;
                      setFormData({ ...formData, quickFacts: updated });
                    }}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs font-bold text-slate-800"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Primary Value</label>
                  <input
                    type="text"
                    value={qf.value}
                    onChange={(e) => {
                      const updated = [...formData.quickFacts];
                      updated[idx].value = e.target.value;
                      setFormData({ ...formData, quickFacts: updated });
                    }}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs font-bold text-blue-700"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Sublabel</label>
                  <input
                    type="text"
                    value={qf.sublabel}
                    onChange={(e) => {
                      const updated = [...formData.quickFacts];
                      updated[idx].sublabel = e.target.value;
                      setFormData({ ...formData, quickFacts: updated });
                    }}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-[11px] text-slate-600"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Dual Campus Hubs & Flexible Learning Modes (Image 1) */}
          <div className="pt-6 border-t border-slate-100 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Campus Hub &amp; Learning Modes Cards</h3>
              <p className="text-xs text-slate-500">Edit the two cards appearing directly below Quick Facts.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Card 1: Dual Campus Hub */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <span className="text-xs font-bold text-[#00468E] uppercase tracking-wider block">
                  Campus Hub Card
                </span>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Badge</label>
                  <input
                    type="text"
                    value={formData.overviewCards?.campusHub?.badge || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      overviewCards: {
                        ...formData.overviewCards,
                        campusHub: { ...formData.overviewCards?.campusHub, badge: e.target.value },
                      },
                    })}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs font-semibold text-slate-800"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Card Title</label>
                  <input
                    type="text"
                    value={formData.overviewCards?.campusHub?.title || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      overviewCards: {
                        ...formData.overviewCards,
                        campusHub: { ...formData.overviewCards?.campusHub, title: e.target.value },
                      },
                    })}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs font-bold text-slate-900"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Description</label>
                  <textarea
                    rows={2}
                    value={formData.overviewCards?.campusHub?.description || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      overviewCards: {
                        ...formData.overviewCards,
                        campusHub: { ...formData.overviewCards?.campusHub, description: e.target.value },
                      },
                    })}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs text-slate-700"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Feature Highlights (Comma separated)</label>
                  <input
                    type="text"
                    value={(formData.overviewCards?.campusHub?.features || []).join(', ')}
                    onChange={(e) => setFormData({
                      ...formData,
                      overviewCards: {
                        ...formData.overviewCards,
                        campusHub: {
                          ...formData.overviewCards?.campusHub,
                          features: e.target.value.split(',').map((s: string) => s.trim()).filter(Boolean),
                        },
                      },
                    })}
                    placeholder="Mon – Sat: 8 AM – 9 PM, Free High-Speed Wi-Fi"
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs text-slate-800"
                  />
                </div>
              </div>

              {/* Card 2: Flexible Learning Modes */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <span className="text-xs font-bold text-indigo-700 uppercase tracking-wider block">
                  Flexible Learning Modes Card
                </span>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Badge</label>
                  <input
                    type="text"
                    value={formData.overviewCards?.learningModes?.badge || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      overviewCards: {
                        ...formData.overviewCards,
                        learningModes: { ...formData.overviewCards?.learningModes, badge: e.target.value },
                      },
                    })}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs font-semibold text-slate-800"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Card Title</label>
                  <input
                    type="text"
                    value={formData.overviewCards?.learningModes?.title || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      overviewCards: {
                        ...formData.overviewCards,
                        learningModes: { ...formData.overviewCards?.learningModes, title: e.target.value },
                      },
                    })}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs font-bold text-slate-900"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Description</label>
                  <textarea
                    rows={2}
                    value={formData.overviewCards?.learningModes?.description || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      overviewCards: {
                        ...formData.overviewCards,
                        learningModes: { ...formData.overviewCards?.learningModes, description: e.target.value },
                      },
                    })}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs text-slate-700"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Counsellor Action Text</label>
                  <input
                    type="text"
                    value={formData.overviewCards?.learningModes?.counsellorText || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      overviewCards: {
                        ...formData.overviewCards,
                        learningModes: { ...formData.overviewCards?.learningModes, counsellorText: e.target.value },
                      },
                    })}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs text-slate-800 font-semibold"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Why Master Course Section (Image 2) */}
          <div className="pt-6 border-t border-slate-100 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Why Master This Course (Industry Macro Trends &amp; ROI)</h3>
              <p className="text-xs text-slate-500">Configure the 4 ROI cards and section heading.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">Section Tag</label>
                <input
                  type="text"
                  value={formData.whyLearnHeader?.tag || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    whyLearnHeader: { ...formData.whyLearnHeader, tag: e.target.value },
                  })}
                  className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs font-semibold text-slate-800"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Section Title</label>
                <input
                  type="text"
                  value={formData.whyLearnHeader?.title || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    whyLearnHeader: { ...formData.whyLearnHeader, title: e.target.value },
                  })}
                  className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs font-bold text-slate-900"
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase">Section Description</label>
              <textarea
                rows={2}
                value={formData.whyLearnHeader?.description || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  whyLearnHeader: { ...formData.whyLearnHeader, description: e.target.value },
                })}
                className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs text-slate-800"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {(formData.whyLearn || []).map((wl: any, idx: number) => (
                <div key={idx} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={wl.icon || 'trending_up'}
                      onChange={(e) => {
                        const updated = [...formData.whyLearn];
                        updated[idx].icon = e.target.value;
                        setFormData({ ...formData, whyLearn: updated });
                      }}
                      className="w-16 px-2 py-1 bg-white border border-slate-200 rounded text-[10px] font-mono text-slate-700"
                      placeholder="Icon"
                    />
                    <input
                      type="text"
                      value={wl.title}
                      onChange={(e) => {
                        const updated = [...formData.whyLearn];
                        updated[idx].title = e.target.value;
                        setFormData({ ...formData, whyLearn: updated });
                      }}
                      className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-xs font-bold text-slate-900"
                      placeholder="Card Title"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={wl.description}
                    onChange={(e) => {
                      const updated = [...formData.whyLearn];
                      updated[idx].description = e.target.value;
                      setFormData({ ...formData, whyLearn: updated });
                    }}
                    className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-[11px] text-slate-700"
                    placeholder="Description"
                  />
                  <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-200/60">
                    <input
                      type="text"
                      value={wl.stat}
                      onChange={(e) => {
                        const updated = [...formData.whyLearn];
                        updated[idx].stat = e.target.value;
                        setFormData({ ...formData, whyLearn: updated });
                      }}
                      className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-xs font-extrabold text-[#00468E]"
                      placeholder="Stat (85,000+)"
                    />
                    <input
                      type="text"
                      value={wl.statLabel}
                      onChange={(e) => {
                        const updated = [...formData.whyLearn];
                        updated[idx].statLabel = e.target.value;
                        setFormData({ ...formData, whyLearn: updated });
                      }}
                      className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-[10px] text-slate-500"
                      placeholder="Stat Label"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}


      {/* ==================== TAB 3: TECH STACK ==================== */}
      {activeTab === 3 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-base font-extrabold text-slate-900">4. Technologies & Tools Catalog</h2>
            <p className="text-xs text-slate-500 mt-0.5">Select from global technologies and manage category groups.</p>
          </div>

          {/* Inline Technology Creation (Request 3) */}
          <div className="p-4 bg-blue-50/60 rounded-xl border border-blue-200/80 space-y-3">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-blue-700 text-base">add_circle</span>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Create Missing Technology Inline (Available for All Courses)
                </h4>
              </div>
              <span className="text-[10px] text-blue-700 font-semibold bg-white px-2 py-0.5 rounded border border-blue-200">
                Saves directly to MongoDB
              </span>
            </div>

            {techCreateSuccess && (
              <div className="p-2.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-xs font-semibold flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">check_circle</span>
                <span>{techCreateSuccess}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Technology Name *
                </label>
                <input
                  type="text"
                  value={newTechName}
                  onChange={(e) => setNewTechName(e.target.value)}
                  placeholder="e.g. Next.js, Apache Kafka, LangChain, Pinecone, Redis"
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs text-slate-900 font-semibold focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Category
                </label>
                <select
                  value={newTechCategory}
                  onChange={(e) => setNewTechCategory(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs text-slate-900 font-semibold focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                >
                  <option value="Frontend">Frontend</option>
                  <option value="Backend">Backend</option>
                  <option value="Database">Database</option>
                  <option value="DevOps & Cloud">DevOps &amp; Cloud</option>
                  <option value="AI & Machine Learning">AI &amp; Machine Learning</option>
                  <option value="Tools & Architecture">Tools &amp; Architecture</option>
                </select>
              </div>

              <div>
                <button
                  type="button"
                  disabled={isCreatingTech || !newTechName.trim()}
                  onClick={handleCreateNewTechnology}
                  className="w-full px-4 py-2 bg-[#00468E] hover:bg-blue-800 text-white text-xs font-bold rounded-lg shadow-xs transition flex items-center justify-center gap-1.5 disabled:opacity-50"
                >
                  <span className="material-symbols-outlined text-sm">add</span>
                  <span>{isCreatingTech ? 'Adding...' : 'Create & Add Tech'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Global Technologies Selector */}
          <div>
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Select Global Tech Stack ({formData.technologyIds?.length || 0} selected)
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 p-4 bg-slate-50 rounded-xl border border-slate-200 max-h-56 overflow-y-auto">
              {globalTechnologies.map((tech) => {
                const isSelected = (formData.technologyIds || []).includes(tech._id);
                return (
                  <label
                    key={tech._id}
                    className={`flex items-center gap-2 p-2 rounded-lg text-xs font-semibold cursor-pointer border transition ${
                      isSelected
                        ? 'bg-blue-50 border-blue-300 text-[#00468E]'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={(e) => {
                        const cur = formData.technologyIds || [];
                        const updated = e.target.checked
                          ? [...cur, tech._id]
                          : cur.filter((id: string) => id !== tech._id);
                        setFormData({ ...formData, technologyIds: updated });
                      }}
                      className="rounded text-[#00468E] focus:ring-0"
                    />
                    <span className="truncate">{tech.name}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Custom Tech Category Groups */}
          <div className="pt-4 border-t border-slate-100 space-y-4">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Categorized Skill Pills Displayed on Frontend
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(formData.technologies || []).map((cat: any, idx: number) => (
                <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <input
                    type="text"
                    value={cat.title}
                    onChange={(e) => {
                      const updated = [...formData.technologies];
                      updated[idx].title = e.target.value;
                      setFormData({ ...formData, technologies: updated });
                    }}
                    placeholder="Category Title"
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs font-bold text-slate-900"
                  />
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase">
                      Comma-separated Skills
                    </label>
                    <textarea
                      rows={2}
                      value={cat.rawSkills !== undefined ? cat.rawSkills : (cat.skills || []).join(', ')}
                      onChange={(e) => {
                        const text = e.target.value;
                        const updated = [...formData.technologies];
                        updated[idx] = {
                          ...updated[idx],
                          rawSkills: text,
                          skills: text.split(',').map((s) => s.trim()).filter(Boolean),
                        };
                        setFormData({ ...formData, technologies: updated });
                      }}
                      placeholder="e.g. HTML5, CSS3, React 19, TypeScript"
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#00468E]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 4: CURRICULUM BUILDER ==================== */}
      {activeTab === 4 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">5. Interactive Nested Curriculum Builder</h2>
              <p className="text-xs text-slate-500 mt-0.5">Manage Modules, Topics, Core Syllabus items, and Hands-on Labs.</p>
            </div>
            <button
              type="button"
              onClick={() => {
                const nextNum = (formData.curriculum?.length || 0) + 1;
                const newModule = {
                  moduleNumber: String(nextNum).padStart(2, '0'),
                  title: `New Module ${nextNum}`,
                  shortTitle: `Module ${nextNum}`,
                  duration: '4 Weeks (32 Hours)',
                  description: 'Comprehensive module overview description...',
                  coreSyllabus: ['Topic 1', 'Topic 2'],
                  handsOnLab: ['Lab project 1'],
                  toolsUsed: ['VS Code'],
                  topics: [],
                };
                setFormData({ ...formData, curriculum: [...(formData.curriculum || []), newModule] });
              }}
              className="px-3.5 py-1.5 bg-[#00468E] hover:bg-[#003870] text-white text-xs font-bold rounded-lg transition flex items-center gap-1 shadow-xs"
            >
              <span className="material-symbols-outlined text-sm">add</span>
              Add Module
            </button>
          </div>

          {/* Syllabus PDF Document Quick Access & Uploader */}
          <div className="p-4 bg-blue-50/70 rounded-xl border border-blue-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-red-600 text-2xl">picture_as_pdf</span>
              <div>
                <h4 className="text-xs font-bold text-slate-900">Course Syllabus PDF File</h4>
                <p className="text-[11px] text-slate-600 font-mono">
                  {formData.syllabusPdfUrl || formData.hero?.brochurePdfUrl || '/downloads/full-stack-web-development-syllabus.pdf'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {(formData.syllabusPdfUrl || formData.hero?.brochurePdfUrl) && (
                <a
                  href={formData.syllabusPdfUrl || formData.hero?.brochurePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg text-xs font-bold flex items-center gap-1 transition shrink-0"
                >
                  <span className="material-symbols-outlined text-sm">open_in_new</span>
                  <span>View PDF</span>
                </a>
              )}
              <label className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs shrink-0 ${
                uploadingSyllabusPdf
                  ? 'bg-slate-300 text-slate-600 cursor-not-allowed'
                  : 'bg-[#00468E] hover:bg-[#003870] text-white'
              }`}>
                <span className="material-symbols-outlined text-sm">cloud_upload</span>
                <span>{uploadingSyllabusPdf ? 'Uploading...' : 'Upload New PDF'}</span>
                <input
                  type="file"
                  accept="application/pdf,.pdf"
                  disabled={uploadingSyllabusPdf}
                  onChange={handleSyllabusPdfUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="space-y-4">
            {(formData.curriculum || []).map((mod: any, mIdx: number) => (
              <div key={mIdx} className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                <div className="p-4 bg-slate-100/80 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#00468E] text-white font-black text-xs flex items-center justify-center shrink-0">
                      {mod.moduleNumber || `0${mIdx + 1}`}
                    </span>
                    <input
                      type="text"
                      value={mod.title}
                      onChange={(e) => {
                        const updated = [...formData.curriculum];
                        updated[mIdx].title = e.target.value;
                        setFormData({ ...formData, curriculum: updated });
                      }}
                      className="px-2.5 py-1 bg-white border border-slate-200 rounded text-sm font-bold text-slate-900 w-full sm:w-96"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={mod.duration}
                      onChange={(e) => {
                        const updated = [...formData.curriculum];
                        updated[mIdx].duration = e.target.value;
                        setFormData({ ...formData, curriculum: updated });
                      }}
                      className="px-2 py-1 bg-white border border-slate-200 rounded text-xs font-medium text-slate-600 w-36"
                      placeholder="Duration"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm(`Delete Module ${mod.moduleNumber}?`)) {
                          const updated = formData.curriculum.filter((_: any, i: number) => i !== mIdx);
                          setFormData({ ...formData, curriculum: updated });
                        }
                      }}
                      className="p-1 text-slate-400 hover:text-red-600 transition"
                      title="Delete module"
                    >
                      <span className="material-symbols-outlined text-base">delete</span>
                    </button>
                  </div>
                </div>

                <div className="p-5 space-y-4 bg-white">
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                      Module Description
                    </label>
                    <textarea
                      rows={2}
                      value={mod.description}
                      onChange={(e) => {
                        const updated = [...formData.curriculum];
                        updated[mIdx].description = e.target.value;
                        setFormData({ ...formData, curriculum: updated });
                      }}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs text-slate-800"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                        Core Syllabus Bullet Points (One per line)
                      </label>
                      <textarea
                        rows={4}
                        value={(mod.coreSyllabus || []).join('\n')}
                        onChange={(e) => {
                          const updated = [...formData.curriculum];
                          updated[mIdx].coreSyllabus = e.target.value.split('\n').filter(Boolean);
                          setFormData({ ...formData, curriculum: updated });
                        }}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs text-slate-800 font-mono"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                        Hands-On Labs & Tools (One per line)
                      </label>
                      <textarea
                        rows={4}
                        value={(mod.handsOnLab || []).join('\n')}
                        onChange={(e) => {
                          const updated = [...formData.curriculum];
                          updated[mIdx].handsOnLab = e.target.value.split('\n').filter(Boolean);
                          setFormData({ ...formData, curriculum: updated });
                        }}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs text-slate-800 font-mono"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 6-Stage Learning Roadmap & Career Flow (Image 3) */}
          <div className="pt-6 border-t border-slate-100 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Learning Roadmap &amp; Career Flow (6 Stages)</h3>
                <p className="text-xs text-slate-500">Configure the step-by-step career transformation stages timeline.</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const nextStepNum = (formData.roadmap?.length || 0) + 1;
                  const newStage = {
                    step: String(nextStepNum).padStart(2, '0'),
                    stageName: 'Stage ' + nextStepNum,
                    title: 'Transformation Stage ' + nextStepNum,
                    duration: 'Weeks X–Y',
                    description: 'Stage competencies description...',
                    skills: ['Skill 1', 'Skill 2'],
                  };
                  setFormData({ ...formData, roadmap: [...(formData.roadmap || []), newStage] });
                }}
                className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-lg transition flex items-center gap-1 shrink-0"
              >
                <span className="material-symbols-outlined text-sm">add</span>
                Add Roadmap Stage
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">Roadmap Tag</label>
                <input
                  type="text"
                  value={formData.roadmapHeader?.tag || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    roadmapHeader: { ...formData.roadmapHeader, tag: e.target.value },
                  })}
                  className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs font-semibold text-slate-800"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Roadmap Title</label>
                <input
                  type="text"
                  value={formData.roadmapHeader?.title || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    roadmapHeader: { ...formData.roadmapHeader, title: e.target.value },
                  })}
                  className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs font-bold text-slate-900"
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase">Roadmap Description</label>
              <textarea
                rows={2}
                value={formData.roadmapHeader?.description || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  roadmapHeader: { ...formData.roadmapHeader, description: e.target.value },
                })}
                className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs text-slate-800"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {(formData.roadmap || []).map((stage: any, idx: number) => (
                <div key={idx} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <input
                        type="text"
                        value={stage.step}
                        onChange={(e) => {
                          const updated = [...formData.roadmap];
                          updated[idx].step = e.target.value;
                          setFormData({ ...formData, roadmap: updated });
                        }}
                        className="w-10 px-1 py-0.5 bg-[#00468E] text-white rounded text-center text-xs font-black"
                      />
                      <input
                        type="text"
                        value={stage.stageName}
                        onChange={(e) => {
                          const updated = [...formData.roadmap];
                          updated[idx].stageName = e.target.value;
                          setFormData({ ...formData, roadmap: updated });
                        }}
                        placeholder="Stage Name"
                        className="px-2 py-0.5 bg-white border border-slate-200 rounded text-[10px] font-bold text-slate-600 uppercase"
                      />
                    </div>
                    <div className="flex items-center gap-1">
                      <input
                        type="text"
                        value={stage.duration}
                        onChange={(e) => {
                          const updated = [...formData.roadmap];
                          updated[idx].duration = e.target.value;
                          setFormData({ ...formData, roadmap: updated });
                        }}
                        placeholder="Weeks"
                        className="w-24 px-1.5 py-0.5 bg-white border border-slate-200 rounded text-[10px] font-bold text-blue-700 text-right"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const updated = formData.roadmap.filter((_: any, i: number) => i !== idx);
                          setFormData({ ...formData, roadmap: updated });
                        }}
                        className="text-slate-400 hover:text-red-600"
                        title="Delete stage"
                      >
                        <span className="material-symbols-outlined text-sm">close</span>
                      </button>
                    </div>
                  </div>
                  <input
                    type="text"
                    value={stage.title}
                    onChange={(e) => {
                      const updated = [...formData.roadmap];
                      updated[idx].title = e.target.value;
                      setFormData({ ...formData, roadmap: updated });
                    }}
                    placeholder="Stage Title"
                    className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-xs font-bold text-slate-900"
                  />
                  <textarea
                    rows={2}
                    value={stage.description}
                    onChange={(e) => {
                      const updated = [...formData.roadmap];
                      updated[idx].description = e.target.value;
                      setFormData({ ...formData, roadmap: updated });
                    }}
                    placeholder="Stage description..."
                    className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-[11px] text-slate-700"
                  />
                  <div>
                    <label className="text-[9px] font-bold text-slate-500 uppercase block mb-0.5">Skills (comma-separated)</label>
                    <input
                      type="text"
                      value={(stage.skills || []).join(', ')}
                      onChange={(e) => {
                        const updated = [...formData.roadmap];
                        updated[idx].skills = e.target.value.split(',').map((s: string) => s.trim()).filter(Boolean);
                        setFormData({ ...formData, roadmap: updated });
                      }}
                      placeholder="React, Node.js, AWS..."
                      className="w-full px-2 py-0.5 bg-white border border-slate-200 rounded text-[10px] text-slate-800 font-mono"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ==================== TAB 5: PROJECTS SHOWCASE ==================== */}
      {activeTab === 5 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">6. Capstone Projects Showcase</h2>
              <p className="text-xs text-slate-500 mt-0.5">Production-grade portfolio capstones showcased on the course page.</p>
            </div>
            <button
              type="button"
              onClick={() => {
                const newProject = {
                  title: 'New Production Capstone Project',
                  shortTitle: 'New Project',
                  category: 'Full-Stack SaaS',
                  deploymentBadge: 'AWS • Docker',
                  description: 'Detailed description of the capstone architecture and business logic...',
                  architectureHighlights: ['High-throughput architecture', 'Redis caching layer'],
                  technologies: ['React 19', 'Node.js', 'PostgreSQL', 'Docker'],
                  image: '/images/courses/thumbs/nodejs-enterprise-apis_main.webp',
                  githubUrl: 'https://github.com/programmerspoint',
                  liveDemoUrl: 'https://demo.programmerspoint.in',
                };
                setFormData({
                  ...formData,
                  capstoneProjects: [...(formData.capstoneProjects || []), newProject],
                });
              }}
              className="px-3.5 py-1.5 bg-[#00468E] hover:bg-[#003870] text-white text-xs font-bold rounded-lg transition flex items-center gap-1 shadow-xs"
            >
              <span className="material-symbols-outlined text-sm">add</span>
              Add Capstone Project
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {(formData.capstoneProjects || []).map((proj: any, pIdx: number) => (
              <div key={pIdx} className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <input
                    type="text"
                    value={proj.title}
                    onChange={(e) => {
                      const updated = [...formData.capstoneProjects];
                      updated[pIdx].title = e.target.value;
                      setFormData({ ...formData, capstoneProjects: updated });
                    }}
                    placeholder="Project Title"
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-sm font-bold text-slate-900 mr-2"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const updated = formData.capstoneProjects.filter((_: any, i: number) => i !== pIdx);
                      setFormData({ ...formData, capstoneProjects: updated });
                    }}
                    className="text-slate-400 hover:text-red-600 transition"
                  >
                    <span className="material-symbols-outlined text-base">delete</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={proj.category}
                    onChange={(e) => {
                      const updated = [...formData.capstoneProjects];
                      updated[pIdx].category = e.target.value;
                      setFormData({ ...formData, capstoneProjects: updated });
                    }}
                    placeholder="Category"
                    className="px-2.5 py-1 bg-white border border-slate-200 rounded text-xs text-slate-700"
                  />
                  <input
                    type="text"
                    value={proj.deploymentBadge}
                    onChange={(e) => {
                      const updated = [...formData.capstoneProjects];
                      updated[pIdx].deploymentBadge = e.target.value;
                      setFormData({ ...formData, capstoneProjects: updated });
                    }}
                    placeholder="Badge (e.g. AWS • Docker)"
                    className="px-2.5 py-1 bg-white border border-slate-200 rounded text-xs text-blue-700 font-bold"
                  />
                </div>

                <textarea
                  rows={2}
                  value={proj.description}
                  onChange={(e) => {
                    const updated = [...formData.capstoneProjects];
                    updated[pIdx].description = e.target.value;
                    setFormData({ ...formData, capstoneProjects: updated });
                  }}
                  placeholder="Project description"
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs text-slate-700"
                />

                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={proj.githubUrl}
                    onChange={(e) => {
                      const updated = [...formData.capstoneProjects];
                      updated[pIdx].githubUrl = e.target.value;
                      setFormData({ ...formData, capstoneProjects: updated });
                    }}
                    placeholder="GitHub Repo URL"
                    className="px-2.5 py-1 bg-white border border-slate-200 rounded text-xs font-mono text-slate-600"
                  />
                  <input
                    type="text"
                    value={proj.liveDemoUrl}
                    onChange={(e) => {
                      const updated = [...formData.capstoneProjects];
                      updated[pIdx].liveDemoUrl = e.target.value;
                      setFormData({ ...formData, capstoneProjects: updated });
                    }}
                    placeholder="Live Demo URL"
                    className="px-2.5 py-1 bg-white border border-slate-200 rounded text-xs font-mono text-slate-600"
                  />
                </div>
              </div>
            ))}
          </div>

        </div>
      )}


      {/* ==================== TAB 6: PEDAGOGY ==================== */}
      {activeTab === 6 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-base font-extrabold text-slate-900">7. 4-Stage Pedagogical Methodology</h2>
            <p className="text-xs text-slate-500 mt-0.5">Teaching framework and learning principles.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(formData.pedagogy || []).map((ped: any, idx: number) => (
              <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded bg-[#00468E] text-white text-xs font-black flex items-center justify-center">
                    {ped.number}
                  </span>
                  <input
                    type="text"
                    value={ped.name}
                    onChange={(e) => {
                      const updated = [...formData.pedagogy];
                      updated[idx].name = e.target.value;
                      setFormData({ ...formData, pedagogy: updated });
                    }}
                    className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-xs font-bold text-slate-900"
                  />
                </div>
                <textarea
                  rows={2}
                  value={ped.description}
                  onChange={(e) => {
                    const updated = [...formData.pedagogy];
                    updated[idx].description = e.target.value;
                    setFormData({ ...formData, pedagogy: updated });
                  }}
                  className="w-full px-2.5 py-1 bg-white border border-slate-200 rounded text-xs text-slate-700"
                />
              </div>
            ))}
          </div>

          {/* Target Audience / Who Should Join (Image 5) */}
          <div className="pt-6 border-t border-slate-100 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Who Should Join This Master Program? (4 Target Audience Profiles)</h3>
              <p className="text-xs text-slate-500">Configure eligible profiles, background prerequisites, and career badges.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">Section Tag</label>
                <input
                  type="text"
                  value={formData.audienceHeader?.tag || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    audienceHeader: { ...formData.audienceHeader, tag: e.target.value },
                  })}
                  className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs font-semibold text-slate-800"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Section Title</label>
                <input
                  type="text"
                  value={formData.audienceHeader?.title || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    audienceHeader: { ...formData.audienceHeader, title: e.target.value },
                  })}
                  className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs font-bold text-slate-900"
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase">Section Description</label>
              <textarea
                rows={2}
                value={formData.audienceHeader?.description || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  audienceHeader: { ...formData.audienceHeader, description: e.target.value },
                })}
                className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs text-slate-800"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {(formData.whoShouldJoin || []).map((item: any, idx: number) => (
                <div key={idx} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={item.icon || 'school'}
                      onChange={(e) => {
                        const updated = [...formData.whoShouldJoin];
                        updated[idx].icon = e.target.value;
                        setFormData({ ...formData, whoShouldJoin: updated });
                      }}
                      className="w-16 px-2 py-1 bg-white border border-slate-200 rounded text-[10px] font-mono text-slate-700"
                      placeholder="Icon"
                    />
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => {
                        const updated = [...formData.whoShouldJoin];
                        updated[idx].title = e.target.value;
                        setFormData({ ...formData, whoShouldJoin: updated });
                      }}
                      className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-xs font-bold text-slate-900"
                      placeholder="Profile Title"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={item.description}
                    onChange={(e) => {
                      const updated = [...formData.whoShouldJoin];
                      updated[idx].description = e.target.value;
                      setFormData({ ...formData, whoShouldJoin: updated });
                    }}
                    className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-[11px] text-slate-700"
                    placeholder="Description"
                  />
                  <div>
                    <label className="text-[9px] font-bold text-slate-500 uppercase block mb-0.5">Badge / Outcome</label>
                    <input
                      type="text"
                      value={item.badge}
                      onChange={(e) => {
                        const updated = [...formData.whoShouldJoin];
                        updated[idx].badge = e.target.value;
                        setFormData({ ...formData, whoShouldJoin: updated });
                      }}
                      className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-[10px] font-bold text-blue-700"
                      placeholder="e.g. Pre-placement prep included"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 7: PLACEMENT ROLES ==================== */}
      {activeTab === 7 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-extrabold text-slate-900">8. Placement Roles &amp; Salary Ranges</h2>
                <span className="px-2 py-0.5 bg-slate-100 text-slate-600 border border-slate-200 rounded text-[10px] font-bold uppercase tracking-wider">
                  Optional
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Target career profiles. You can submit without configuring this and add or edit anytime later.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {(formData.placement?.roles || []).map((role: any, idx: number) => (
              <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <input
                  type="text"
                  value={role.title}
                  onChange={(e) => {
                    const updated = [...formData.placement.roles];
                    updated[idx].title = e.target.value;
                    setFormData({
                      ...formData,
                      placement: { ...formData.placement, roles: updated },
                    });
                  }}
                  placeholder="Role Title"
                  className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-xs font-bold text-slate-900"
                />
                <input
                  type="text"
                  value={role.salaryRange}
                  onChange={(e) => {
                    const updated = [...formData.placement.roles];
                    updated[idx].salaryRange = e.target.value;
                    setFormData({
                      ...formData,
                      placement: { ...formData.placement, roles: updated },
                    });
                  }}
                  placeholder="Salary Range"
                  className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-xs font-bold text-emerald-700"
                />
              </div>
            ))}
          </div>

          {/* Industry-Recognized Certification & Image Upload (Image 4) */}
          <div className="pt-6 border-t border-slate-100 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Industry-Recognized Certification &amp; Certificate Image</h3>
              <p className="text-xs text-slate-500">Configure certificate credentials, bullet highlights, and upload custom certificate image.</p>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Badge</label>
                  <input
                    type="text"
                    value={formData.certification?.badge || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      certification: { ...formData.certification, badge: e.target.value },
                    })}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs font-semibold text-slate-800"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Certificate Section Title</label>
                  <input
                    type="text"
                    value={formData.certification?.title || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      certification: { ...formData.certification, title: e.target.value },
                    })}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs font-bold text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">Certificate Description</label>
                <textarea
                  rows={2}
                  value={formData.certification?.description || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    certification: { ...formData.certification, description: e.target.value },
                  })}
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs text-slate-800"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Button Text</label>
                  <input
                    type="text"
                    value={formData.certification?.buttonText || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      certification: { ...formData.certification, buttonText: e.target.value },
                    })}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs font-semibold text-slate-800"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Certificate Role / Title</label>
                  <input
                    type="text"
                    value={formData.certification?.certificateRole || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      certification: { ...formData.certification, certificateRole: e.target.value },
                    })}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs font-bold text-[#00468E]"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Credential ID</label>
                  <input
                    type="text"
                    value={formData.certification?.credentialId || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      certification: { ...formData.certification, credentialId: e.target.value },
                    })}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs font-mono text-slate-800"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Accredited Body</label>
                  <input
                    type="text"
                    value={formData.certification?.accreditedBody || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      certification: { ...formData.certification, accreditedBody: e.target.value },
                    })}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs font-semibold text-slate-800"
                  />
                </div>
              </div>

              {/* Certificate Features */}
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                  Features / Accreditations (One per line)
                </label>
                <textarea
                  rows={3}
                  value={(formData.certification?.features || []).join('\n')}
                  onChange={(e) => setFormData({
                    ...formData,
                    certification: {
                      ...formData.certification,
                      features: e.target.value.split('\n').filter(Boolean),
                    },
                  })}
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs text-slate-800 font-medium"
                />
              </div>

              {/* Certificate Image Upload (Image 4 user requirement) */}
              <div className="pt-3 border-t border-slate-200/80">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      Uploaded Certificate Graphic (Image 4)
                    </h4>
                    <p className="text-[11px] text-slate-500">
                      Upload an official certificate design image. If uploaded, the course page renders this image; otherwise it falls back to the interactive CSS preview.
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <input
                      type="file"
                      ref={certImageInputRef}
                      onChange={handleCertImageUpload}
                      accept="image/*"
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={uploadingCertImage}
                      onClick={() => certImageInputRef.current?.click()}
                      className="px-3.5 py-1.5 bg-[#00468E] hover:bg-[#003870] text-white text-xs font-bold rounded-lg transition flex items-center gap-1.5 shadow-2xs disabled:opacity-50"
                    >
                      <span className="material-symbols-outlined text-sm">upload_file</span>
                      {uploadingCertImage ? 'Uploading...' : 'Upload Certificate Image'}
                    </button>
                    {formData.certification?.certificateImage && (
                      <button
                        type="button"
                        onClick={() => setFormData({
                          ...formData,
                          certification: { ...formData.certification, certificateImage: '' },
                        })}
                        className="px-2.5 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold rounded-lg transition"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>

                {formData.certification?.certificateImage && (
                  <div className="mt-3 p-3 bg-white rounded-lg border border-slate-200 flex items-center gap-3">
                    <div className="w-24 h-16 rounded overflow-hidden border border-slate-200 bg-slate-50 shrink-0 flex items-center justify-center">
                      <img
                        src={formData.certification.certificateImage}
                        alt="Certificate Preview"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-xs font-bold text-slate-900 block truncate">
                        Certificate Image Attached
                      </span>
                      <span className="text-[11px] font-mono text-slate-500 block truncate">
                        {formData.certification.certificateImage}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 8: FEES & EMI ==================== */}
      {activeTab === 8 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-base font-extrabold text-slate-900">9. Course Fee Structure & 0% EMI Calculator</h2>
            <p className="text-xs text-slate-500 mt-0.5">Control pricing, discounts, and flexible EMI tenure cards.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Base Fee (₹)
              </label>
              <input
                type="number"
                value={formData.feesAndEmi?.baseFee || 48000}
                onChange={(e) => setFormData({
                  ...formData,
                  feesAndEmi: { ...formData.feesAndEmi, baseFee: parseInt(e.target.value, 10) || 0 },
                })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Discounted Fee (₹)
              </label>
              <input
                type="number"
                value={formData.feesAndEmi?.discountedFee || 38000}
                onChange={(e) => setFormData({
                  ...formData,
                  feesAndEmi: { ...formData.feesAndEmi, discountedFee: parseInt(e.target.value, 10) || 0 },
                })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-emerald-700"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Discount Percentage (%)
              </label>
              <input
                type="number"
                value={formData.feesAndEmi?.discountPercent || 21}
                onChange={(e) => setFormData({
                  ...formData,
                  feesAndEmi: { ...formData.feesAndEmi, discountPercent: parseInt(e.target.value, 10) || 0 },
                })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-blue-700"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
              EMI Tenures Available on Frontend
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {(formData.feesAndEmi?.emiTenures || []).map((emi: any, idx: number) => (
                <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <div className="text-xs font-bold text-slate-900">{emi.months} Months</div>
                  <input
                    type="text"
                    value={emi.monthlyAmount}
                    onChange={(e) => {
                      const updated = [...formData.feesAndEmi.emiTenures];
                      updated[idx].monthlyAmount = e.target.value;
                      setFormData({
                        ...formData,
                        feesAndEmi: { ...formData.feesAndEmi, emiTenures: updated },
                      });
                    }}
                    className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-xs font-bold text-blue-700"
                  />
                  <input
                    type="text"
                    value={emi.label}
                    onChange={(e) => {
                      const updated = [...formData.feesAndEmi.emiTenures];
                      updated[idx].label = e.target.value;
                      setFormData({
                        ...formData,
                        feesAndEmi: { ...formData.feesAndEmi, emiTenures: updated },
                      });
                    }}
                    className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-[11px] text-slate-600"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Corporate Training & Group Admission Offers (Image 7) */}
          <div className="pt-6 border-t border-slate-100 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Corporate Upskilling &amp; Group Concession Offers (Image 7)</h3>
              <p className="text-xs text-slate-500">Configure corporate team packages and college student cohort discount cards.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Card 1: Corporate Training */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <span className="text-xs font-bold text-[#00468E] uppercase tracking-wider block">
                  Corporate Training Card
                </span>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Badge</label>
                  <input
                    type="text"
                    value={formData.corporateOffers?.corporate?.badge || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      corporateOffers: {
                        ...formData.corporateOffers,
                        corporate: { ...formData.corporateOffers?.corporate, badge: e.target.value },
                      },
                    })}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs font-semibold text-slate-800"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Card Title</label>
                  <input
                    type="text"
                    value={formData.corporateOffers?.corporate?.title || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      corporateOffers: {
                        ...formData.corporateOffers,
                        corporate: { ...formData.corporateOffers?.corporate, title: e.target.value },
                      },
                    })}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs font-bold text-slate-900"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Description</label>
                  <textarea
                    rows={2}
                    value={formData.corporateOffers?.corporate?.desc || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      corporateOffers: {
                        ...formData.corporateOffers,
                        corporate: { ...formData.corporateOffers?.corporate, desc: e.target.value },
                      },
                    })}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs text-slate-700"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Highlights (Comma separated)</label>
                  <input
                    type="text"
                    value={(formData.corporateOffers?.corporate?.highlights || []).join(', ')}
                    onChange={(e) => setFormData({
                      ...formData,
                      corporateOffers: {
                        ...formData.corporateOffers,
                        corporate: {
                          ...formData.corporateOffers?.corporate,
                          highlights: e.target.value.split(',').map((s: string) => s.trim()).filter(Boolean),
                        },
                      },
                    })}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs text-slate-800"
                    placeholder="Custom Syllabus, Weekend Batches, Corporate Invoice"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Trusted By Note</label>
                    <input
                      type="text"
                      value={formData.corporateOffers?.corporate?.trustedBy || ''}
                      onChange={(e) => setFormData({
                        ...formData,
                        corporateOffers: {
                          ...formData.corporateOffers,
                          corporate: { ...formData.corporateOffers?.corporate, trustedBy: e.target.value },
                        },
                      })}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-[11px] text-slate-600"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Button Text</label>
                    <input
                      type="text"
                      value={formData.corporateOffers?.corporate?.buttonText || ''}
                      onChange={(e) => setFormData({
                        ...formData,
                        corporateOffers: {
                          ...formData.corporateOffers,
                          corporate: { ...formData.corporateOffers?.corporate, buttonText: e.target.value },
                        },
                      })}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-[11px] font-bold text-[#00468E]"
                    />
                  </div>
                </div>
              </div>

              {/* Card 2: Group Admission Discount */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <span className="text-xs font-bold text-red-600 uppercase tracking-wider block">
                  Group Admission Concession Card
                </span>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Badge</label>
                  <input
                    type="text"
                    value={formData.corporateOffers?.groupDiscount?.badge || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      corporateOffers: {
                        ...formData.corporateOffers,
                        groupDiscount: { ...formData.corporateOffers?.groupDiscount, badge: e.target.value },
                      },
                    })}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs font-semibold text-slate-800"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Card Title</label>
                  <input
                    type="text"
                    value={formData.corporateOffers?.groupDiscount?.title || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      corporateOffers: {
                        ...formData.corporateOffers,
                        groupDiscount: { ...formData.corporateOffers?.groupDiscount, title: e.target.value },
                      },
                    })}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs font-bold text-slate-900"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Description</label>
                  <textarea
                    rows={2}
                    value={formData.corporateOffers?.groupDiscount?.desc || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      corporateOffers: {
                        ...formData.corporateOffers,
                        groupDiscount: { ...formData.corporateOffers?.groupDiscount, desc: e.target.value },
                      },
                    })}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs text-slate-700"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Discount Tiers (Comma separated)</label>
                  <input
                    type="text"
                    value={(formData.corporateOffers?.groupDiscount?.tiers || []).join(', ')}
                    onChange={(e) => setFormData({
                      ...formData,
                      corporateOffers: {
                        ...formData.corporateOffers,
                        groupDiscount: {
                          ...formData.corporateOffers?.groupDiscount,
                          tiers: e.target.value.split(',').map((s: string) => s.trim()).filter(Boolean),
                        },
                      },
                    })}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs text-slate-800"
                    placeholder="2-3 Learners: Flat 15% Off, 4+ Learners: Flat 25% Off"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Instant Quote Text</label>
                    <input
                      type="text"
                      value={formData.corporateOffers?.groupDiscount?.instantQuoteText || ''}
                      onChange={(e) => setFormData({
                        ...formData,
                        corporateOffers: {
                          ...formData.corporateOffers,
                          groupDiscount: { ...formData.corporateOffers?.groupDiscount, instantQuoteText: e.target.value },
                        },
                      })}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-[11px] text-slate-600"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Button Text</label>
                    <input
                      type="text"
                      value={formData.corporateOffers?.groupDiscount?.buttonText || ''}
                      onChange={(e) => setFormData({
                        ...formData,
                        corporateOffers: {
                          ...formData.corporateOffers,
                          groupDiscount: { ...formData.corporateOffers?.groupDiscount, buttonText: e.target.value },
                        },
                      })}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-[11px] font-bold text-red-600"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 9: BATCHES ==================== */}
      {activeTab === 9 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-extrabold text-slate-900">10. Batches &amp; Schedules</h2>
                <span className="px-2 py-0.5 bg-slate-100 text-slate-600 border border-slate-200 rounded text-[10px] font-bold uppercase tracking-wider">
                  Optional
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Attach scheduled batches. You can submit without selecting batches and attach or edit them later.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Assigned Global Batches ({formData.batchIds?.length || 0} selected)
            </h3>
            <div className="space-y-2 p-4 bg-slate-50 rounded-xl border border-slate-200">
              {globalBatches.map((batch) => {
                const isSelected = (formData.batchIds || []).includes(batch._id);
                return (
                  <label
                    key={batch._id}
                    className={`flex items-center justify-between p-3 rounded-lg text-xs font-semibold cursor-pointer border transition ${
                      isSelected
                        ? 'bg-blue-50 border-blue-300 text-[#00468E]'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => {
                          const cur = formData.batchIds || [];
                          const updated = e.target.checked
                            ? [...cur, batch._id]
                            : cur.filter((id: string) => id !== batch._id);
                          setFormData({ ...formData, batchIds: updated });
                        }}
                        className="rounded text-[#00468E] focus:ring-0"
                      />
                      <div>
                        <span className="font-bold text-slate-900 block">{batch.title}</span>
                        <span className="text-[11px] text-slate-500 font-normal">
                          {batch.scheduleType} • Starts: {new Date(batch.startDate).toLocaleDateString()} • {batch.timeSlot}
                        </span>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">
                      {batch.fillingStatus}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 10: HIRING PARTNERS ==================== */}
      {activeTab === 10 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-extrabold text-slate-900">11. Hiring Partners &amp; Corporate Recruiters</h2>
                <span className="px-2 py-0.5 bg-slate-100 text-slate-600 border border-slate-200 rounded text-[10px] font-bold uppercase tracking-wider">
                  Optional
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Attach partner company logos. You can submit without partners and attach or edit them later.
              </p>
            </div>
          </div>

          {/* Heading and Tag for Hiring Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase">Hiring Section Tag</label>
              <input
                type="text"
                value={formData.placement?.hiringPartnersTag || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  placement: { ...formData.placement, hiringPartnersTag: e.target.value },
                })}
                className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs font-semibold text-slate-800"
                placeholder="HIRING ECOSYSTEM"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Hiring Section Heading</label>
              <input
                type="text"
                value={formData.placement?.hiringPartnersHeading || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  placement: { ...formData.placement, hiringPartnersHeading: e.target.value },
                })}
                className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs font-bold text-slate-900"
                placeholder="350+ Top IT Companies Actively Recruit Our Graduates"
              />
            </div>
          </div>

          {/* Selected Count Indicator (Directly addressing Image 6 "i select only 2 companies") */}
          <div className="p-3 bg-blue-50/80 border border-blue-200 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#00468E] text-base">domain_verification</span>
              <span className="font-extrabold text-[#00468E]">
                {formData.companyIds?.length || 0} Partner(s) Selected for this Course
              </span>
            </div>
            <span className="text-slate-600 font-medium">
              {formData.companyIds?.length > 0
                ? '✓ Only these selected partner logos will display in the course hiring grid.'
                : 'No specific partners selected — all default global partners will display.'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200 max-h-80 overflow-y-auto">
            {globalPartners.map((partner) => {
              const isSelected = (formData.companyIds || []).includes(partner._id);
              const pName = partner.companyName || partner.name || 'Corporate Partner';
              const pLogo = partner.logoUrl || partner.logo;
              const hasLogo = pLogo && (pLogo.startsWith('http') || pLogo.startsWith('/') || pLogo.startsWith('data:'));

              return (
                <label
                  key={partner._id}
                  className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer border transition ${
                    isSelected
                      ? 'bg-blue-50/80 border-[#00468E] text-[#00468E] shadow-2xs'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={(e) => {
                      const cur = formData.companyIds || [];
                      const updated = e.target.checked
                        ? [...cur, partner._id]
                        : cur.filter((id: string) => id !== partner._id);
                      setFormData({ ...formData, companyIds: updated });
                    }}
                    className="rounded text-[#00468E] focus:ring-0 shrink-0"
                  />

                  {/* Partner Logo */}
                  <div className="relative w-10 h-8 rounded-lg bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center shrink-0">
                    {hasLogo ? (
                      <img
                        src={pLogo}
                        alt={pName}
                        className="w-full h-full object-contain p-0.5"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    ) : (
                      <span className="font-black text-[10px] text-[#00468E] tracking-wider truncate">
                        {partner.logoText || pName.slice(0, 4).toUpperCase()}
                      </span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <span className="font-bold text-xs text-slate-900 block truncate" title={pName}>
                      {pName}
                    </span>
                    <span className="text-[10px] text-slate-400 capitalize block truncate">
                      {partner.tier === 'top_tier' ? '⭐ Top Tier' : 'Partner'}
                      {partner.courseName ? ` • ${partner.courseName}` : ''}
                    </span>
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== TAB 11: REVIEWS ==================== */}
      {activeTab === 11 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-extrabold text-slate-900">12. Verified Student Testimonials</h2>
                <span className="px-2 py-0.5 bg-slate-100 text-slate-600 border border-slate-200 rounded text-[10px] font-bold uppercase tracking-wider">
                  Optional
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Select alumni reviews. You can submit without reviews and add or edit them later.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {(formData.reviews || []).map((rev: any, idx: number) => (
              <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <input
                      type="text"
                      value={rev.name}
                      onChange={(e) => {
                        const updated = [...formData.reviews];
                        updated[idx].name = e.target.value;
                        setFormData({ ...formData, reviews: updated });
                      }}
                      className="px-2.5 py-1 bg-white border border-slate-200 rounded text-xs font-bold text-slate-900"
                      placeholder="Student Name"
                    />
                    <input
                      type="text"
                      value={rev.batchAndRole}
                      onChange={(e) => {
                        const updated = [...formData.reviews];
                        updated[idx].batchAndRole = e.target.value;
                        setFormData({ ...formData, reviews: updated });
                      }}
                      className="px-2.5 py-1 bg-white border border-slate-200 rounded text-xs text-slate-600 w-64"
                      placeholder="Placed at Company"
                    />
                  </div>
                  <span className="text-amber-500 font-bold text-xs">★★★★★</span>
                </div>
                <textarea
                  rows={2}
                  value={rev.quote}
                  onChange={(e) => {
                    const updated = [...formData.reviews];
                    updated[idx].quote = e.target.value;
                    setFormData({ ...formData, reviews: updated });
                  }}
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs text-slate-800"
                />
              </div>
            ))}
          </div>

        </div>
      )}


      {/* ==================== TAB 12: TRAINERS ==================== */}
      {activeTab === 12 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-extrabold text-slate-900">13. Lead Instructor &amp; Faculty Profile</h2>
                <span className="px-2 py-0.5 bg-slate-100 text-slate-600 border border-slate-200 rounded text-[10px] font-bold uppercase tracking-wider">
                  Optional
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Configure faculty profile. You can submit without configuring this and update it anytime later.
              </p>
            </div>
          </div>

          {/* Dynamic Trainer Selector from Global Catalog */}
          <div className="p-4 bg-blue-50/70 border border-blue-200/80 rounded-xl space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <label className="block text-xs font-bold text-[#00468E] uppercase tracking-wider flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm">person_pin</span>
                <span>Select Faculty from Global Trainers &amp; Mentors Catalog (Auto-fill)</span>
              </label>
              <Link
                href="/admin/trainers"
                target="_blank"
                className="text-[10px] font-bold text-[#00468E] hover:underline flex items-center gap-0.5"
              >
                <span>Manage Trainers</span>
                <span className="material-symbols-outlined text-[12px]">open_in_new</span>
              </Link>
            </div>

            <select
              value={formData.trainerIds?.[0] || ''}
              onChange={(e) => {
                const selectedId = e.target.value;
                if (!selectedId) return;
                const tr = globalTrainers.find((t) => String(t._id) === selectedId);
                if (tr) {
                  setFormData({
                    ...formData,
                    trainerIds: [tr._id],
                    trainer: {
                      ...formData.trainer,
                      name: tr.name,
                      role: tr.role || tr.stack || 'Senior Technical Mentor',
                      experience: tr.experience || '10+ Years Experience',
                      badge: tr.badge || (tr.isLeadTrainer ? 'Lead Technical Mentor' : 'Corporate Architect'),
                      quote: tr.quote || tr.bio || formData.trainer?.quote || '',
                      image: tr.image || '/images/chetan_rathore.png',
                      stats: tr.stats && tr.stats.length > 0 ? tr.stats : formData.trainer?.stats,
                    },
                  });
                }
              }}
              className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-900 focus:outline-none focus:ring-1 focus:ring-[#00468E]"
            >
              <option value="">-- Choose a Trainer from Catalog to Auto-Fill All Fields --</option>
              {globalTrainers.map((t) => (
                <option key={t._id} value={t._id}>
                  {t.name} — {t.role || t.stack} ({t.experience})
                </option>
              ))}
            </select>
            <p className="text-[11px] text-slate-500">
              Selecting a mentor automatically loads their verified photo, role, experience badge, and bio below. You can customize them for this course if needed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Instructor Name
              </label>
              <input
                type="text"
                value={formData.trainer?.name || ''}
                onChange={(e) => setFormData({ ...formData, trainer: { ...formData.trainer, name: e.target.value } })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-bold text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Professional Role
              </label>
              <input
                type="text"
                value={formData.trainer?.role || ''}
                onChange={(e) => setFormData({ ...formData, trainer: { ...formData.trainer, role: e.target.value } })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Experience Badge
              </label>
              <input
                type="text"
                value={formData.trainer?.experience || ''}
                onChange={(e) => setFormData({ ...formData, trainer: { ...formData.trainer, experience: e.target.value } })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-blue-700 font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Instructor Photo
              </label>
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-white border border-slate-200 shrink-0 flex items-center justify-center">
                  {formData.trainer?.image ? (
                    <img
                      src={formData.trainer.image}
                      alt="Instructor Preview"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = '/images/chetan_rathore.png';
                      }}
                    />
                  ) : (
                    <span className="material-symbols-outlined text-slate-300 text-2xl">person</span>
                  )}
                </div>

                <div className="flex-1 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => trainerPhotoInputRef.current?.click()}
                      disabled={uploadingTrainerPhoto}
                      className="px-3 py-1.5 bg-[#00468E] hover:bg-blue-800 text-white text-[11px] font-bold rounded-lg transition flex items-center gap-1 shadow-xs"
                    >
                      <span className="material-symbols-outlined text-sm">cloud_upload</span>
                      <span>{uploadingTrainerPhoto ? 'Uploading...' : 'Upload Photo'}</span>
                    </button>
                    <input
                      ref={trainerPhotoInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleTrainerPhotoUpload}
                    />
                  </div>
                  <input
                    type="text"
                    value={formData.trainer?.image || ''}
                    onChange={(e) => setFormData({ ...formData, trainer: { ...formData.trainer, image: e.target.value } })}
                    placeholder="Or enter image URL (/images/trainer-lead.png)"
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-mono text-slate-700"
                  />
                </div>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Mentor Vision / Quote
            </label>
            <textarea
              rows={3}
              value={formData.trainer?.quote || ''}
              onChange={(e) => setFormData({ ...formData, trainer: { ...formData.trainer, quote: e.target.value } })}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800"
            />
          </div>
        </div>
      )}

      {/* ==================== TAB 13: FAQS ==================== */}
      {activeTab === 13 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">14. Frequently Asked Questions (Schema.org FAQPage)</h2>
              <p className="text-xs text-slate-500 mt-0.5">Questions & answers rendered as schema-enhanced accordion items.</p>
            </div>
            <button
              type="button"
              onClick={() => {
                const newFaq = {
                  question: 'New Frequently Asked Question?',
                  shortQuestion: 'New Question',
                  answer: 'Clear, concise explanation for prospective students...',
                };
                setFormData({ ...formData, faqs: [...(formData.faqs || []), newFaq] });
              }}
              className="px-3.5 py-1.5 bg-[#00468E] hover:bg-[#003870] text-white text-xs font-bold rounded-lg transition flex items-center gap-1 shadow-xs"
            >
              <span className="material-symbols-outlined text-sm">add</span>
              Add FAQ Item
            </button>
          </div>

          <div className="space-y-4">
            {(formData.faqs || []).map((faq: any, fIdx: number) => (
              <div key={fIdx} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <input
                    type="text"
                    value={faq.question}
                    onChange={(e) => {
                      const updated = [...formData.faqs];
                      updated[fIdx].question = e.target.value;
                      setFormData({ ...formData, faqs: updated });
                    }}
                    placeholder="Full Question"
                    className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded text-xs font-bold text-slate-900 mr-2"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const updated = formData.faqs.filter((_: any, i: number) => i !== fIdx);
                      setFormData({ ...formData, faqs: updated });
                    }}
                    className="text-slate-400 hover:text-red-600 transition"
                  >
                    <span className="material-symbols-outlined text-base">delete</span>
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={faq.answer}
                  onChange={(e) => {
                    const updated = [...formData.faqs];
                    updated[fIdx].answer = e.target.value;
                    setFormData({ ...formData, faqs: updated });
                  }}
                  placeholder="Answer"
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded text-xs text-slate-700"
                />
              </div>
            ))}
          </div>

        </div>
      )}


      {/* ==================== TAB 14: SEO & META ==================== */}
      {activeTab === 14 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-base font-extrabold text-slate-900">15. Technical SEO & Social Graph Meta</h2>
            <p className="text-xs text-slate-500 mt-0.5">Control Title tags, Meta Description, Open Graph image, and Canonical URL.</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                SEO Meta Title
              </label>
              <input
                type="text"
                value={formData.seo?.metaTitle || ''}
                onChange={(e) => setFormData({ ...formData, seo: { ...formData.seo, metaTitle: e.target.value } })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                SEO Meta Description
              </label>
              <textarea
                rows={3}
                value={formData.seo?.metaDescription || ''}
                onChange={(e) => setFormData({ ...formData, seo: { ...formData.seo, metaDescription: e.target.value } })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Canonical URL
                </label>
                <input
                  type="text"
                  value={formData.seo?.canonicalUrl || ''}
                  onChange={(e) => setFormData({ ...formData, seo: { ...formData.seo, canonicalUrl: e.target.value } })}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono text-slate-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  OpenGraph Share Image URL
                </label>
                <input
                  type="text"
                  value={formData.seo?.ogImage || ''}
                  onChange={(e) => setFormData({ ...formData, seo: { ...formData.seo, ogImage: e.target.value } })}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono text-slate-700"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 15: PREVIEW & PUBLISH ==================== */}
      {activeTab === 15 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-base font-extrabold text-slate-900">16. Publication Control & Lifecycle Actions</h2>
            <p className="text-xs text-slate-500 mt-0.5">Review validation status, generate draft preview tokens, and push live.</p>
          </div>

          <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span
                  className={`inline-block w-3 h-3 rounded-full ${
                    formData.status === 'published' ? 'bg-emerald-500' : 'bg-amber-500'
                  }`}
                ></span>
                <span className="font-black text-slate-900 text-sm uppercase">
                  Current Status: {formData.status}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {formData.status === 'published'
                  ? 'This course is currently live on the public website and indexed by search engines.'
                  : 'This course is currently a private draft. It is only visible in the admin panel or with a signed preview token.'}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={saving}
                onClick={() => handleSave(formData.status === 'published' ? 'draft' : 'published')}
                className={`px-4 py-2.5 rounded-lg text-xs font-extrabold transition shadow-xs ${
                  formData.status === 'published'
                    ? 'bg-amber-500 hover:bg-amber-600 text-slate-950'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                }`}
              >
                {formData.status === 'published' ? 'Unpublish to Draft' : 'Publish Live to Public'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 bg-blue-50 border border-blue-200 rounded-xl space-y-2">
              <span className="material-symbols-outlined text-blue-700 text-xl">preview</span>
              <h3 className="text-sm font-bold text-slate-900">Preview Draft in Live Shell</h3>
              <p className="text-xs text-slate-600">
                Generate an authenticated preview URL to test this unpublished course with 100% responsive Stitch styling.
              </p>
              <button
                type="button"
                onClick={handlePreview}
                className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#00468E] text-white text-xs font-bold rounded-lg hover:bg-[#003870] transition"
              >
                Launch Draft Preview
              </button>
            </div>

            <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
              <span className="material-symbols-outlined text-slate-700 text-xl">link</span>
              <h3 className="text-sm font-bold text-slate-900">Public Live URL</h3>
              <p className="text-xs text-slate-600">
                Direct public link to the published course on the production frontend.
              </p>
              <Link
                href={`/courses/${formData.slug}`}
                target="_blank"
                className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-200 text-slate-800 text-xs font-bold rounded-lg hover:bg-slate-300 transition"
              >
                Open Live Frontend
              </Link>
            </div>
          </div>

          {/* Bottom Conversion CTA Banner Settings (Image 8) */}
          <div className="pt-6 border-t border-slate-100 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Bottom Conversion CTA Banner Settings (Image 8)</h3>
              <p className="text-xs text-slate-500">Configure the high-converting final CTA banner at the bottom of the course page.</p>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Banner Badge</label>
                  <input
                    type="text"
                    value={formData.finalCta?.badge || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      finalCta: { ...formData.finalCta, badge: e.target.value },
                    })}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs font-semibold text-slate-800"
                    placeholder="LIMITED SEATS FOR UPCOMING COHORT"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Banner Heading</label>
                  <input
                    type="text"
                    value={formData.finalCta?.title || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      finalCta: { ...formData.finalCta, title: e.target.value },
                    })}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs font-bold text-slate-900"
                    placeholder="Take the Next Step Towards Your High-Growth IT Career"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">Banner Description</label>
                <textarea
                  rows={2}
                  value={formData.finalCta?.description || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    finalCta: { ...formData.finalCta, description: e.target.value },
                  })}
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs text-slate-800"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">Checkmark Highlights (Comma separated)</label>
                <input
                  type="text"
                  value={(formData.finalCta?.benefits || []).join(', ')}
                  onChange={(e) => setFormData({
                    ...formData,
                    finalCta: {
                      ...formData.finalCta,
                      benefits: e.target.value.split(',').map((s: string) => s.trim()).filter(Boolean),
                    },
                  })}
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs text-slate-800"
                  placeholder="2-Day Free Demo Sessions, 0% Interest No-Cost EMI, Dual Campuses in Indore"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-200/80">
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Form Card Title</label>
                  <input
                    type="text"
                    value={formData.finalCta?.formTitle || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      finalCta: { ...formData.finalCta, formTitle: e.target.value },
                    })}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs font-bold text-slate-900"
                    placeholder="Schedule Free Demo & Counselling"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Form Card Subtitle</label>
                  <input
                    type="text"
                    value={formData.finalCta?.formSubtitle || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      finalCta: { ...formData.finalCta, formSubtitle: e.target.value },
                    })}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs text-slate-700"
                    placeholder="Reserve your complimentary 2-day classroom pass."
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Form Button Text</label>
                  <input
                    type="text"
                    value={formData.finalCta?.formButtonText || ''}
                    onChange={(e) => setFormData({
                      ...formData,
                      finalCta: { ...formData.finalCta, formButtonText: e.target.value },
                    })}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-xs font-bold text-red-600"
                    placeholder="Claim 2-Day Free Demo Pass"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 16: LOCATIONS & MULTI-CITY AVAILABILITY ==================== */}
      {activeTab === 16 && (
        <CourseLocationsTab
          courseId={courseId}
          courseName={formData.name || 'Course'}
          courseSlug={formData.slug || 'course'}
          globalBatches={globalBatches}
          globalTrainers={globalTrainers}
          globalReviews={globalReviews}
          onSaveDraftFirst={() => handleSave('draft')}
        />
      )}

      {/* ==================== GLOBAL BOTTOM NEXT / PREVIOUS NAVIGATION (Request 2) ==================== */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4 sticky bottom-4 z-20">
        <button
          type="button"
          disabled={activeTab === 0}
          onClick={() => {
            setActiveTab((prev) => Math.max(0, prev - 1));
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="w-full sm:w-auto px-6 py-2.5 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed border border-slate-300 shadow-2xs"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          <span>Previouse</span>
        </button>

        <div className="flex flex-col sm:flex-row items-center gap-2 text-center">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
            <span>Tab {activeTab + 1} of {tabs.length}:</span>
            <span className="text-[#00468E] font-black">{tabs[activeTab].title}</span>
          </div>

          {!canPublish ? (
            <span className="px-2.5 py-0.5 bg-amber-50 text-amber-800 border border-amber-200 rounded-full text-[10px] font-bold">
              Draft (Complete required details to Publish)
            </span>
          ) : (
            <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-full text-[10px] font-bold">
              ✓ Ready to Publish Live
            </span>
          )}
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
          <button
            type="button"
            disabled={saving}
            onClick={() => handleSave('draft')}
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5 disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-sm">save</span>
            <span>Save Draft</span>
          </button>

          {activeTab < tabs.length - 1 ? (
            <button
              type="button"
              onClick={() => {
                setActiveTab((prev) => Math.min(tabs.length - 1, prev + 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-6 py-2.5 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 border border-slate-300 shadow-2xs"
            >
              <span>Next</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </button>
          ) : (
            <button
              type="button"
              disabled={saving || !canPublish}
              onClick={() => {
                if (!canPublish) {
                  alert(`Cannot publish yet. Please complete all required details first:\n• ${missingFields.join('\n• ')}\n\nYou can save as Draft in the meantime.`);
                  return;
                }
                handleSave('published');
              }}
              className={`w-full sm:w-auto px-6 py-2.5 text-xs font-bold rounded-xl shadow-xs transition flex items-center justify-center gap-2 ${
                canPublish
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <span className="material-symbols-outlined text-base">rocket_launch</span>
              <span>Publish Live</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
