import { connectDB } from '../config/db.js';
import { Course } from '../models/Course.js';
import { Placement } from '../models/Placement.js';
import { Partner } from '../models/Partner.js';
import { Blog } from '../models/Blog.js';
import { User } from '../models/User.js';
import { Category } from '../models/Category.js';
import { Technology } from '../models/Technology.js';
import { Trainer } from '../models/Trainer.js';
import { Batch } from '../models/Batch.js';
import { Review } from '../models/Review.js';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';

const seedData = async () => {
  await connectDB();

  console.log('🌱 Starting Programmers Point CMS database seeding...');

  // 1. Clear existing collections & stale indexes
  try {
    await Course.collection.dropIndexes();
  } catch (e) {}

  await Promise.all([
    Course.deleteMany({}),
    Placement.deleteMany({}),
    Partner.deleteMany({}),
    Blog.deleteMany({}),
    User.deleteMany({}),
    Category.deleteMany({}),
    Technology.deleteMany({}),
    Trainer.deleteMany({}),
    Batch.deleteMany({}),
    Review.deleteMany({}),
  ]);

  console.log('🧹 Purged existing collections.');

  // 2. Seed Admin User
  const passwordHash = await bcrypt.hash('AdminPassword2026!', 10);
  const adminUser = await User.create({
    name: 'Programmers Point Administrator',
    email: 'admin@programmerspoint.in',
    passwordHash,
    role: 'admin',
    status: 'active',
  });
  console.log('👤 Created Super Admin:', adminUser.email);

  // 3. Seed Course Categories
  const categories = await Category.insertMany([
    { name: 'Full Stack Development', slug: 'full-stack', description: 'Web & mobile full stack engineering programs', displayOrder: 1 },
    { name: 'Data Science & AI', slug: 'data-ai', description: 'AI, GenAI, Machine Learning and BI tracks', displayOrder: 2 },
    { name: 'Cloud Architecture & DevOps', slug: 'cloud-devops', description: 'AWS, Docker, Kubernetes & Terraform', displayOrder: 3 },
    { name: 'Software QA & Automation', slug: 'testing', description: 'Selenium WebDriver, Playwright, CI/CD', displayOrder: 4 },
    { name: 'Core Programming & DSA', slug: 'programming', description: 'Python, Java, Data Structures & Algorithms', displayOrder: 5 },
  ]);
  console.log(`📂 Seeded ${categories.length} categories.`);

  // 4. Seed Global Technologies
  const technologies = await Technology.insertMany([
    { name: 'React 19', category: 'Frontend', icon: 'code' },
    { name: 'Next.js 14', category: 'Frontend', icon: 'web' },
    { name: 'TypeScript', category: 'Languages', icon: 'code' },
    { name: 'Node.js', category: 'Backend', icon: 'terminal' },
    { name: 'Express.js', category: 'Backend', icon: 'dns' },
    { name: 'Spring Boot 3', category: 'Backend', icon: 'dns' },
    { name: 'MongoDB', category: 'Databases', icon: 'database' },
    { name: 'PostgreSQL', category: 'Databases', icon: 'database' },
    { name: 'Docker', category: 'DevOps', icon: 'cloud_sync' },
    { name: 'Kubernetes', category: 'DevOps', icon: 'cloud_sync' },
    { name: 'AWS Cloud', category: 'Cloud', icon: 'cloud' },
    { name: 'LangChain & GenAI', category: 'AI', icon: 'psychology' },
    { name: 'Power BI', category: 'Data', icon: 'analytics' },
    { name: 'Selenium WebDriver', category: 'Testing', icon: 'bug_report' },
  ]);
  console.log(`💻 Seeded ${technologies.length} technologies.`);

  // 5. Seed Global Trainers
  const trainers = await Trainer.insertMany([
    {
      name: 'Er. Chetan Sharma',
      role: 'Chief Technical Mentor & Enterprise Solution Architect',
      experience: '14+ Years in Enterprise Engineering',
      badge: 'Lead Enterprise Architect',
      quote:
        'Software engineering is not about memorizing code; it is about architectural logic, debugging instincts, and shipping real value.',
      stats: [
        { value: '14+', label: 'Years Experience' },
        { value: '12,000+', label: 'Engineers Mentored' },
        { value: '100+', label: 'Corporate Tech Talks' },
      ],
      image: '/images/faculty/mentor-chetan-sharma.webp',
      status: 'active',
    },
    {
      name: 'Anand Verma',
      role: 'Senior Cloud & DevOps Architect',
      experience: '11+ Years in Distributed Systems',
      badge: 'AWS Certified Solutions Architect Pro',
      quote: 'Infrastructure as Code and GitOps pipelines are no longer optional for high-velocity software engineering.',
      stats: [
        { value: '11+', label: 'Years Experience' },
        { value: '4,500+', label: 'Students Placed' },
        { value: '35+', label: 'Enterprise Migrations' },
      ],
      image: '/images/faculty/mentor-chetan-sharma.webp',
      status: 'active',
    },
  ]);
  console.log(`👨‍🏫 Seeded ${trainers.length} trainers.`);

  // 6. Seed Global Hiring Partners
  const partners = await Partner.insertMany([
    { companyName: 'Cognizant', logoText: 'Cognizant', tier: 'top_tier', displayOrder: 1 },
    { companyName: 'TCS', logoText: 'TCS', tier: 'top_tier', displayOrder: 2 },
    { companyName: 'Infosys', logoText: 'Infosys', tier: 'top_tier', displayOrder: 3 },
    { companyName: 'Tech Mahindra', logoText: 'Tech Mahindra', tier: 'top_tier', displayOrder: 4 },
    { companyName: 'Wipro', logoText: 'Wipro', tier: 'top_tier', displayOrder: 5 },
    { companyName: 'HCL Technologies', logoText: 'HCL', tier: 'top_tier', displayOrder: 6 },
    { companyName: 'Mindtree', logoText: 'Mindtree', tier: 'top_tier', displayOrder: 7 },
    { companyName: 'L&T Infotech', logoText: 'L&T Infotech', tier: 'top_tier', displayOrder: 8 },
    { companyName: 'Deloitte', logoText: 'Deloitte', tier: 'top_tier', displayOrder: 9 },
    { companyName: 'IBM', logoText: 'IBM', tier: 'top_tier', displayOrder: 10 },
    { companyName: 'Persistent Systems', logoText: 'Persistent', tier: 'top_tier', displayOrder: 11 },
    { companyName: 'Appsmith', logoText: 'Appsmith', tier: 'top_tier', displayOrder: 12 },
  ]);
  console.log(`🤝 Seeded ${partners.length} hiring partners.`);

  // 7. Seed Global Batches
  const batches = await Batch.insertMany([
    {
      campus: 'Indore — Bhawarkua HQ',
      type: 'Morning Classroom Batch',
      location: 'Near Tower Square, Opp. Apple Hospital',
      seatsStatus: '4 Seats Left',
      seatsColor: 'text-brand-red bg-rose-50 border-rose-200',
      startDate: 'Starts This Monday',
      timing: '8:00 AM – 10:00 AM (Mon–Fri)',
      tag: 'Most Popular for Freshers',
      note: 'Live coding daily in high-speed practical lab with 1-on-1 mentor guidance.',
      reserveFee: '₹1,000 Reservation Fee (Adjusted in Total Fees)',
      status: 'active',
      displayOrder: 1,
    },
    {
      campus: 'Indore — Vijay Nagar Hub',
      type: 'Evening Fast-Track Batch',
      location: 'Scheme 54, PU4 Complex, Near Velocity III',
      seatsStatus: '6 Seats Left',
      seatsColor: 'text-brand-red bg-rose-50 border-rose-200',
      startDate: 'Starts Next Wednesday',
      timing: '6:00 PM – 8:00 PM (Mon–Fri)',
      tag: 'Ideal for Working Professionals',
      note: 'Tailored for college final years and switchers balancing work schedules.',
      reserveFee: '₹1,000 Reservation Fee (Adjusted in Total Fees)',
      status: 'active',
      displayOrder: 2,
    },
    {
      campus: 'Live Interactive Online',
      type: 'Weekend Professional Cohort',
      location: 'Live Zoom + Dedicated Cloud Sandboxes',
      seatsStatus: 'Filling Fast',
      seatsColor: 'text-accent-green bg-emerald-50 border-emerald-200',
      startDate: 'Starts Next Saturday',
      timing: '10:00 AM – 2:30 PM (Sat & Sun)',
      tag: 'Hybrid Access Included',
      note: 'Includes lifetime LMS recordings, GitHub repositories, and remote mentor office hours.',
      reserveFee: '₹1,000 Reservation Fee (Adjusted in Total Fees)',
      status: 'active',
      displayOrder: 3,
    },
  ]);
  console.log(`📅 Seeded ${batches.length} global batches.`);

  // 8. Seed Global Reviews
  const reviews = await Review.insertMany([
    {
      name: 'Rahul Patidar',
      initials: 'RP',
      batchAndRole: 'MERN Stack 2025 • Placed as Software Engineer @ Cognizant (₹6.8 LPA)',
      company: 'Cognizant',
      courseName: 'Full Stack Web Development Master Program',
      quote:
        'Coming from a non-CS mechanical background, I was intimidated by coding syntax. The structured pedagogy at the Bhawarkua campus broke full stack down into real-world modules. Building microservices and deploying on AWS gave me a tangible portfolio that impressed interviewers in Pune.',
      rating: 5,
      status: 'active',
      displayOrder: 1,
    },
    {
      name: 'Pooja Sharma',
      initials: 'PS',
      batchAndRole: 'Full Stack Cohort • Associate Full Stack Engineer @ Tech Mahindra (₹6.2 LPA)',
      company: 'Tech Mahindra',
      courseName: 'Full Stack Web Development Master Program',
      quote:
        'The mock interview drills and system design sessions simulated actual corporate hiring pipelines. Rather than memorizing slide theory, we were writing real unit tests, Dockerizing containers, and resolving Git merge conflicts daily.',
      rating: 5,
      status: 'active',
      displayOrder: 2,
    },
    {
      name: 'Aman Agrawal',
      initials: 'AA',
      batchAndRole: 'Web Dev Master • Placed as Frontend Engineer @ Appsmith (₹8.5 LPA)',
      company: 'Appsmith',
      courseName: 'Full Stack Web Development Master Program',
      quote:
        'The curriculum is updated every quarter. We learned React 19 server components, Next.js App Router, and TypeScript architecture. My GitHub profile stood out because I had production capstones with live URLs and automated CI/CD.',
      rating: 5,
      status: 'active',
      displayOrder: 3,
    },
    {
      name: 'Divya Verma',
      initials: 'DV',
      batchAndRole: 'Campus to Corporate • Junior Software Engineer @ Persistent Systems (₹5.5 LPA)',
      company: 'Persistent Systems',
      courseName: 'Full Stack Web Development Master Program',
      quote:
        'The placement cell at Programmers Point is relentless. They scheduled 1-on-1 resume transformation, conducted whiteboard rounds, and arranged multiple corporate interviews until I received an offer.',
      rating: 5,
      status: 'active',
      displayOrder: 4,
    },
  ]);
  console.log(`⭐ Seeded ${reviews.length} reviews.`);

  // 9. Seed the Flagship Full Stack Course with Complete 19-Section CMS Data
  const fullStackCourse = await Course.create({
    slug: 'full-stack-web-development-master-program',
    name: 'Full Stack Web Development Master Program with AI Engineering',
    category: 'full-stack',
    categoryLabel: 'Full Stack Web Development',
    duration: '6 Months',
    courseLevel: 'Beginner to Enterprise Architect',
    language: 'English & Hindi (Hybrid)',
    tagline:
      'Master frontend, backend, cloud deployment, and AI-assisted engineering with hands-on capstone projects guided by senior corporate architects in Indore.',
    shortDescription: 'Indore’s #1 accredited MERN & Next.js master program with 100% placement assistance.',
    thumbnail: '/images/courses/thumbs/nodejs-enterprise-apis_main.webp',
    rating: 4.9,
    reviewCount: 850,
    isPopular: true,
    isFeatured: true,
    displayOrder: 1,
    status: 'published',
    version: 1,
    publishedAt: new Date(),
    batchIds: batches.map((b) => b._id),
    companyIds: partners.map((p) => p._id),
    trainerIds: trainers[0] ? [trainers[0]._id] : [],
    reviewIds: reviews.map((r) => r._id),
    technologyIds: technologies.slice(0, 10).map((t) => t._id),

    hero: {
      badge: 'INDUSTRY-ACCREDITED MASTER PROGRAM • INDORE CAMPUS & ONLINE',
      title: 'Full Stack Web Development',
      highlightedTitle: 'with AI Engineering',
      tagline:
        'Master frontend, backend, cloud deployment, and AI-assisted engineering with hands-on capstone projects guided by senior corporate architects in Indore.',
      stats: [
        { icon: 'star', title: '4.9 / 5', subtitle: '850+ Alumni' },
        { icon: 'terminal', title: '100%', subtitle: 'Practical Lab Training' },
        { icon: 'percent', title: '0% No-Cost', subtitle: 'EMI Flexible Plans' },
        { icon: 'verified_user', title: 'Dedicated Cell', subtitle: '100% Placement' },
      ],
      mobileBadge: 'TOP RATED IT COURSE INDORE',
      mobileUrgentBanner: 'Next Classroom Batch: Monday • 4 Seats Left in Indore',
      mobileRatingText: '4.9/5 from 850+ Indore Graduates • ISO 9001:2015 Accredited',
      mobileCards: [
        { icon: 'terminal', title: '100% Hands-on', subtitle: 'Live coding on professional IDEs' },
        { icon: 'workspace_premium', title: '14+ Yrs Mentors', subtitle: 'Enterprise Solution Architects' },
        { icon: 'layers', title: '15+ Capstones', subtitle: 'Real repositories on GitHub' },
        { icon: 'groups', title: 'Placement Cell', subtitle: '350+ corporate tie-ups' },
      ],
      brochurePdfUrl: '/downloads/full-stack-web-development-syllabus.pdf',
    },

    quickFacts: [
      { icon: 'schedule', label: 'Program Duration', value: '6 Months', sublabel: 'Daily 2-hour practical labs' },
      { icon: 'corporate_fare', label: 'Learning Mode', value: 'Dual Campus + Live', sublabel: 'Bhawarkua & Vijay Nagar' },
      { icon: 'trending_up', label: 'Target Salary', value: '₹5.5 – ₹14.0 LPA', sublabel: 'Based on recent Indore hiring' },
      { icon: 'badge', label: 'Credential', value: 'Industry Certified', sublabel: 'Recognized by 350+ IT firms' },
    ],

    overview:
      'The Full Stack Web Development Master Program at Programmers Point Indore is an intensive, job-oriented diploma designed from ground zero to production deployment. You learn how to architect high-performance React frontends, construct scalable Node.js microservices, optimize MongoDB query pipelines, and deploy containerized applications on AWS cloud infrastructure.',

    whyLearn: [
      {
        icon: 'trending_up',
        title: 'Huge Hiring Demand in Indore & Across India',
        description:
          'Full-stack engineers bridge the gap between UI and cloud backends. With Indore IT corridor expanding rapidly, skilled full-stack developers command high recruitment preference.',
        stat: '38,000+',
        statLabel: 'Active Full Stack Openings',
      },
      {
        icon: 'payments',
        title: 'Premium Salary Growth Trajectory',
        description:
          'Freshers and early engineers with verified project portfolios receive competitive compensation packages compared to single-skill developers.',
        stat: '₹6.5 LPA',
        statLabel: 'Average Graduate Starting CTC',
      },
      {
        icon: 'psychology',
        title: 'AI-Enhanced Developer Productivity',
        description:
          'Learn to code faster using modern AI-assisted engineering tools like GitHub Copilot and Claude Code, while mastering underlying architectural fundamentals.',
        stat: '3.2x',
        statLabel: 'Development Velocity Gain',
      },
      {
        icon: 'all_inclusive',
        title: 'Complete System Ownership',
        description:
          'From designing database schemas to styling accessible interfaces and deploying to Kubernetes clusters, you gain the confidence to build full-scale web applications independently.',
        stat: '100%',
        statLabel: 'End-to-End Architectural Competency',
      },
    ],

    technologies: [
      { icon: 'code', title: 'Frontend Technologies', skills: ['HTML5 & Semantic Markup', 'Tailwind CSS 3.4', 'JavaScript (ES2024+)', 'TypeScript 5', 'React 19 Hooks', 'Next.js 14 App Router'] },
      { icon: 'terminal', title: 'Backend Engineering', skills: ['Node.js Runtime', 'Express.js Framework', 'RESTful API Architecture', 'GraphQL Basics', 'JWT & Argon2id Auth', 'WebSocket Real-Time'] },
      { icon: 'database', title: 'Databases & Caching', skills: ['MongoDB & Mongoose', 'Aggregation Pipelines', 'PostgreSQL Basics', 'Redis Caching & PubSub', 'Database Indexing', 'Data Modeling'] },
      { icon: 'cloud_sync', title: 'DevOps & Tooling', skills: ['Git & GitHub Enterprise', 'Docker Containerization', 'Docker Compose', 'CI/CD GitHub Actions', 'AWS (EC2, S3, CloudFront)', 'Vercel Deployment'] },
    ],

    roadmap: [
      { step: '01', stageName: 'Stage 1', title: 'Foundations & Algorithm Logic', duration: 'Month 1', description: 'Master semantic web, modern responsive UI design, and JavaScript algorithmic problem solving.', skills: ['HTML5', 'TailwindCSS', 'Modern JavaScript (ES6+)', 'DOM & Event Loop'] },
      { step: '02', stageName: 'Stage 2', title: 'Modern Frontend & TypeScript', duration: 'Month 2', description: 'Build declarative, reactive user interfaces with modern React, hooks, state managers, and strict TypeScript.', skills: ['React 19', 'TypeScript', 'State Management (Redux/Zustand)', 'API Integration'] },
      { step: '03', stageName: 'Stage 3', title: 'Production Next.js & Server Components', duration: 'Month 3', description: 'Architect full-stack web applications with Next.js App Router, SSR, SSG, and SEO optimization.', skills: ['Next.js 14', 'Server Actions', 'SSR/SSG/ISR', 'Web Vitals & SEO'] },
      { step: '04', stageName: 'Stage 4', title: 'Backend APIs & Database Architecture', duration: 'Month 4', description: 'Design enterprise REST APIs, secure authentication systems, and MongoDB aggregation pipelines.', skills: ['Node.js', 'Express.js', 'MongoDB & Mongoose', 'RBAC & JWT Security'] },
      { step: '05', stageName: 'Stage 5', title: 'Advanced Microservices, Docker & Cloud', duration: 'Month 5', description: 'Containerize microservices with Docker, manage Redis caching, and deploy live applications on AWS.', skills: ['Docker', 'AWS Deployment', 'Redis', 'CI/CD Automation'] },
      { step: '06', stageName: 'Stage 6', title: 'Capstone Portfolios & Placement Drills', duration: 'Month 6', description: 'Build enterprise-grade capstones, pass architectural viva drills, polish resumes, and attend hiring drives.', skills: ['Production Capstones', 'Mock Technical Drills', 'System Design', 'Placement Drives'] },
    ],

    curriculum: [
      {
        moduleNumber: '01',
        title: 'Modern JavaScript (ES6+), TypeScript & DOM Engineering',
        shortTitle: 'Core JS & TypeScript',
        duration: '4 Weeks',
        description: 'Deep dive into JavaScript runtime mechanics, memory models, strict TypeScript typing, and DOM manipulation.',
        coreSyllabus: ['Event loop, microtasks, closures, and lexical scope', 'Promises, async/await, and error handling pipelines', 'TypeScript interfaces, generics, union types, and tsconfig setups', 'DOM events, event delegation, bubbling, and performance tuning'],
        handsOnLab: ['Build an interactive financial EMI calculator widget in strict TypeScript', 'Develop an async weather dashboard ingesting third-party REST APIs'],
        toolsUsed: ['VS Code', 'TypeScript Compiler', 'Chrome DevTools', 'Git & GitHub'],
      },
      {
        moduleNumber: '02',
        title: 'React 19 Architecture, Custom Hooks & Global State',
        shortTitle: 'React 19 & State',
        duration: '5 Weeks',
        description: 'Construct modular, high-performance user interfaces with React 19, custom hooks, and scalable state management.',
        coreSyllabus: ['Component lifecycles, virtual DOM reconciliation, and Fiber architecture', 'Hooks mastery: useState, useEffect, useMemo, useCallback, useRef, useTransition', 'Custom reusable hooks for data fetching, debouncing, and local storage', 'Global state architecture with Redux Toolkit and Zustand'],
        handsOnLab: ['Build a multi-filter e-commerce product exploration engine with instant search', 'Construct an interactive Kanban sprint board with drag-and-drop mechanics'],
        toolsUsed: ['React 19', 'Vite', 'Redux Toolkit', 'Tailwind CSS', 'Lucide React'],
      },
      {
        moduleNumber: '03',
        title: 'Next.js 14 App Router, Server Components & SEO Optimization',
        shortTitle: 'Next.js 14 Full Stack',
        duration: '4 Weeks',
        description: 'Build production-ready, lightning-fast web applications with Next.js 14 App Router, Server Actions, and Core Web Vitals.',
        coreSyllabus: ['App router architecture, layouts, templates, and parallel routes', 'React Server Components (RSC) vs Client Components', 'Server Actions for form submissions and database mutations without API routes', 'Static Site Generation (SSG), Incremental Static Regeneration (ISR), and dynamic metadata'],
        handsOnLab: ['Build an SEO-optimized tech publication with dynamic markdown rendering and ISR', 'Implement a multi-step user onboarding flow with Next.js Server Actions'],
        toolsUsed: ['Next.js 14', 'Node.js', 'Vercel CLI', 'Lighthouse Audit'],
      },
      {
        moduleNumber: '04',
        title: 'Node.js Backend Architecture & RESTful API Engineering',
        shortTitle: 'Node.js & REST APIs',
        duration: '5 Weeks',
        description: 'Engineer robust, scalable backend APIs with Node.js runtime internals, Express.js middleware pipelines, and error handling.',
        coreSyllabus: ['Node.js event loop, streams, buffers, child processes, and clustering', 'Modular Express.js routing, controller-service pattern, and middleware chaining', 'Zod schema validation, sanitize user inputs, and defensive error handling', 'Authentication pipelines: Argon2id password hashing, JWTs, HTTP-only refresh cookies, and RBAC'],
        handsOnLab: ['Construct a multi-role educational CRM backend with rate limiting and logging', 'Build a real-time collaborative notification engine with WebSockets'],
        toolsUsed: ['Node.js', 'Express.js', 'Postman / Bruno', 'Argon2id', 'Zod'],
      },
      {
        moduleNumber: '05',
        title: 'MongoDB Database Design, Indexing & Aggregation Pipelines',
        shortTitle: 'MongoDB & Mongoose',
        duration: '4 Weeks',
        description: 'Design highly scalable NoSQL database architectures, optimize complex aggregation queries, and implement Mongoose schemas.',
        coreSyllabus: ['NoSQL schema design patterns: Embedding vs Referencing trade-offs', 'Mongoose ODM: Schema types, virtuals, pre/post middleware hooks, and validation', 'Advanced Aggregation Pipelines: $match, $lookup, $unwind, $group, $facet, $project', 'Database indexing strategies: Single, compound, multikey, text, and TTL indexes'],
        handsOnLab: ['Design an omnichannel analytics aggregation pipeline calculating daily revenue metrics', 'Implement ACID multi-document transactions for an e-wallet balance transfer system'],
        toolsUsed: ['MongoDB Compass', 'Mongoose', 'Mongosh', 'Atlas Cloud'],
      },
      {
        moduleNumber: '06',
        title: 'DevOps, Docker Containerization, AWS Deployment & CI/CD',
        shortTitle: 'DevOps, Docker & AWS',
        duration: '4 Weeks',
        description: 'Containerize multi-tier applications, configure continuous integration pipelines, and deploy production workloads to AWS.',
        coreSyllabus: ['Docker fundamentals: Dockerfile multi-stage builds, layers, and caching', 'Docker Compose orchestration for multi-container frontend, backend, and DB stacks', 'Continuous Integration / Continuous Delivery (CI/CD) pipelines with GitHub Actions', 'AWS Cloud provisioning: EC2 virtual machines, S3 storage buckets, and Nginx reverse proxy'],
        handsOnLab: ['Containerize a full MERN application and deploy to AWS EC2 with Nginx SSL', 'Automate test execution and zero-downtime production deployments with GitHub Actions'],
        toolsUsed: ['Docker & Docker Compose', 'AWS EC2 & S3', 'GitHub Actions', 'Nginx', 'Certbot'],
      },
    ],

    capstoneProjects: [
      {
        title: 'SaaS Multi-Tenant Project Management & Collaboration Suite',
        shortTitle: 'SaaS Project Manager',
        category: 'Full Stack MERN & Cloud',
        deploymentBadge: 'Deployed on AWS EC2 & CloudFront',
        description:
          'A production-grade project workspace platform supporting organization hierarchies, role-based access, real-time board updates with WebSockets, automated email notifications, and Stripe subscription billing.',
        architectureHighlights: ['Next.js 14 App Router with Server Components', 'Express.js microservices with JWT refresh token rotation', 'MongoDB multi-tenant schema with compound indexes', 'Docker multi-stage containerized deployment on AWS'],
        technologies: ['Next.js 14', 'Node.js', 'MongoDB', 'Docker', 'AWS EC2', 'Tailwind CSS'],
        image: '/images/courses/thumbs/mern-full-stack_main.webp',
        githubUrl: 'https://github.com/programmerspoint/saas-project-management',
        liveDemoUrl: 'https://preview-saas.programmerspoint.in',
      },
      {
        title: 'FinTech Double-Entry Ledger & Banking Transaction Engine',
        shortTitle: 'FinTech Banking Engine',
        category: 'High-Throughput Backend',
        deploymentBadge: 'Deployed on Dockerized Cluster',
        description:
          'A mission-critical financial ledger service providing idempotent payment processing, distributed locking, audit trails, automated reconciliation, and real-time fraud alert streaming.',
        architectureHighlights: ['ACID-compliant transactions with MongoDB replica sets', 'Redis distributed lock mechanism to prevent double-spending', 'Rate-limited REST endpoints with Zod defensive validation', 'Prometheus metrics and Winston structured error logging'],
        technologies: ['Node.js', 'Express.js', 'MongoDB', 'Redis', 'Docker', 'TypeScript'],
        image: '/images/courses/thumbs/python-full-stack_main.webp',
        githubUrl: 'https://github.com/programmerspoint/fintech-payment-engine',
        liveDemoUrl: 'https://preview-fintech.programmerspoint.in',
      },
      {
        title: 'Omnichannel E-Commerce Platform with Real-Time Inventory',
        shortTitle: 'Omnichannel E-Commerce',
        category: 'Full Stack Web & BI',
        deploymentBadge: 'Deployed on Vercel & AWS',
        description:
          'High-conversion online shopping platform featuring server-side rendered product catalogs, dynamic filtering, Redis cart caching, Razorpay payment gateway integration, and admin analytics dashboards.',
        architectureHighlights: ['Instant incremental static regeneration (ISR) for product pages', 'Complex MongoDB aggregation pipelines for sales analytics', 'Razorpay webhook signature verification for order fulfillment', 'Automated transactional email receipts via Nodemailer'],
        technologies: ['Next.js 14', 'TypeScript', 'Node.js', 'MongoDB', 'Razorpay API', 'Tailwind CSS'],
        image: '/images/courses/thumbs/data-science-ai_main.webp',
        githubUrl: 'https://github.com/programmerspoint/ecommerce-omnichannel',
        liveDemoUrl: 'https://preview-ecommerce.programmerspoint.in',
      },
      {
        title: 'AI-Powered Resume Screener & Candidate Ranking System',
        shortTitle: 'AI Resume Screener',
        category: 'AI Engineering & Full Stack',
        deploymentBadge: 'Deployed on AWS Cloud',
        description:
          'An intelligent recruitment portal that parses multi-format resumes, generates vector embeddings, matches candidates against job descriptions using cosine similarity, and highlights skill gaps.',
        architectureHighlights: ['Semantic search using Pinecone vector database', 'Asynchronous background parsing with BullMQ and Redis', 'Secure document storage with AWS S3 presigned URLs', 'Interactive recruiter review dashboard in React 19'],
        technologies: ['React 19', 'Node.js', 'MongoDB', 'LangChain', 'AWS S3', 'Tailwind CSS'],
        image: '/images/courses/thumbs/ai-machine-learning_main.webp',
        githubUrl: 'https://github.com/programmerspoint/ai-resume-screener',
        liveDemoUrl: 'https://preview-airesume.programmerspoint.in',
      },
    ],

    certification: {
      title: 'Dual Recognized Certification from Programmers Point',
      description:
        'Upon completing all capstone assignments and passing the architectural panel viva, you earn an industry-verifiable certification recognized by leading IT employers.',
      features: [
        'Recognized by 350+ corporate hiring partners in Indore, Pune & Bengaluru',
        'Direct link to your verified GitHub repositories and live production deployments',
        'ISO 9001:2015 certified institutional quality credential with unique verification ID',
        'Sharable on LinkedIn with one-click credential badge integration',
      ],
      isoText: 'ISO 9001:2015 Certified Educational Quality Benchmark',
    },

    whoShouldJoin: [
      {
        icon: 'school',
        title: 'Freshers & College Graduates',
        description: 'BCA, B.Tech, BE, MCA or BSc graduates seeking their first IT software engineering job in Indore or MNC hubs.',
        badge: 'Campus to Corporate',
      },
      {
        icon: 'trending_up',
        title: 'Non-IT & Career Switchers',
        description: 'Professionals from mechanical, civil, B.Com, sales or operations looking to switch into high-growth software roles.',
        badge: 'Zero Coding to Pro',
      },
      {
        icon: 'laptop_chromebook',
        title: 'Working Frontend / Backend Devs',
        description: 'Developers wanting to bridge their knowledge gaps, master full stack architecture, and target double-digit packages.',
        badge: 'Salary Upskill',
      },
      {
        icon: 'code_blocks',
        title: 'College Students (Final Year)',
        description: 'Students who want production-grade major capstone projects that genuinely stand out in campus placement drives.',
        badge: 'Campus Placement Ready',
      },
    ],

    pedagogy: [
      { number: '01', name: 'Architectural Foundations', description: 'Grasp system architecture, JavaScript memory models, and algorithmic thinking with zero superficial slide reading.', highlight: 'Daily Interactive Whiteboard & Logic Sessions' },
      { number: '02', name: 'Practical Lab Execution', description: 'Write clean code every day on professional IDEs, debug in terminal sessions, and master Git version control.', highlight: '2 Hours Daily Hands-On Coding in High-Speed Labs' },
      { number: '03', name: 'Enterprise Capstones', description: 'Construct full-scale microservices, data pipelines, and responsive frontends deployed to live cloud environments.', highlight: '15+ Live Portfolios Inspected by Corporate Architects' },
      { number: '04', name: 'Placement Acceleration', description: 'Multi-tier mock interviews, system design whiteboard rounds, ATS resume optimization, and direct hiring interviews.', highlight: 'Dedicated Placement Cell with 350+ Hiring Partners' },
    ],

    trainer: {
      name: 'Er. Chetan Sharma',
      role: 'Chief Technical Mentor & Enterprise Solution Architect',
      experience: '14+ Years in Enterprise Engineering',
      badge: 'Lead Enterprise Architect',
      quote:
        'Software engineering is not about memorizing code; it is about architectural logic, debugging instincts, and shipping real value.',
      stats: [
        { value: '14+', label: 'Years Experience' },
        { value: '12,000+', label: 'Engineers Mentored' },
        { value: '100+', label: 'Corporate Tech Talks' },
      ],
      image: '/images/faculty/mentor-chetan-sharma.webp',
    },

    placement: {
      roles: [
        { icon: 'code', title: 'Full Stack Developer', salaryRange: '₹5.5 – ₹14.0 LPA' },
        { icon: 'desktop_windows', title: 'React / Next.js Engineer', salaryRange: '₹4.8 – ₹10.5 LPA' },
        { icon: 'dns', title: 'Node.js Backend Developer', salaryRange: '₹5.2 – ₹12.0 LPA' },
        { icon: 'cloud_sync', title: 'Cloud DevOps Associate', salaryRange: '₹6.0 – ₹13.5 LPA' },
      ],
      hiringPartnersCount: '350+',
      placementSupport: '100% Dedicated Placement Cell',
    },

    corporateOffers: {
      corporate: {
        title: 'Custom Corporate Training & Group Bootcamps',
        desc: 'We collaborate with corporate tech teams and engineering colleges across Madhya Pradesh for customized cohort upskilling.',
        highlights: [
          'Tailored coursework designed for corporate teams (SGSITS, DAVV, Medicaps, IET)',
          'Flexible weekend and evening offline or hybrid sessions',
          'Enterprise sandbox environments and live assessment reports',
          'Corporate invoicing and customized milestone payment plans',
        ],
      },
      groupDiscount: {
        title: 'College Student Group Discount',
        desc: 'Form a study cohort with 2 or more classmates from your college and claim flat fee savings.',
        tiers: ['Group of 2 Students: Flat 10% Scholarship', 'Group of 3–4 Students: Flat 15% Scholarship', 'Group of 5+ Students: Flat 20% Scholarship + Free Cloud Sandbox'],
      },
    },

    feesAndEmi: {
      showFee: true,
      feeDisplayMode: 'exact',
      baseFee: 45000,
      discountedFee: 35000,
      discountPercent: 22,
      currency: 'INR',
      emiTenures: [
        { months: 3, monthlyAmount: '₹11,666', label: '3 Months (0% Interest)' },
        { months: 6, monthlyAmount: '₹5,833', label: '6 Months (0% Interest)', isDefault: true },
        { months: 9, monthlyAmount: '₹3,888', label: '9 Months (Flexible EMI)' },
        { months: 12, monthlyAmount: '₹2,916', label: '12 Months (Affordable)' },
      ],
      paymentPlans: [
        { title: 'Full Upfront Payment', desc: 'Pay complete course fee during enrollment and get an additional ₹3,000 instant scholarship.', badge: 'Best Value' },
        { title: 'Milestone Installments', desc: 'Pay in 3 easy milestone installments (35% at admission, 35% at month 2, 30% at month 4).', badge: 'Flexible' },
        { title: '0% No-Cost EMI', desc: 'Zero interest monthly installments starting at ₹5,833/month via our verified banking partners.', badge: '0% Interest' },
      ],
      feeInclusions: [
        'Complete 6-Month Intensive Training & Practical Labs',
        'Dedicated Lab Pod Access with High-Speed Internet',
        'All 15+ Capstone Repositories & Lifetime LMS Recordings',
        '100% Placement Support & Mock Interview Whiteboard Drills',
        'Dual ISO 9001:2015 Recognized Certification',
      ],
      discountDescription: 'Flat ₹10,000 Early Bird Scholarship applied for this cohort.',
      feeNote: 'Zero hidden charges. Course fee includes examination, certification, lab usage, and placement cell access.',
    },

    batches: [
      {
        campus: 'Indore — Bhawarkua HQ',
        type: 'Morning Classroom Batch',
        location: 'Near Tower Square, Opp. Apple Hospital',
        seatsStatus: '4 Seats Left',
        seatsColor: 'text-brand-red bg-rose-50 border-rose-200',
        startDate: 'Starts This Monday',
        timing: '8:00 AM – 10:00 AM (Mon–Fri)',
        tag: 'Most Popular for Freshers',
        note: 'Live coding daily in high-speed practical lab with 1-on-1 mentor guidance.',
        reserveFee: '₹1,000 Reservation Fee (Adjusted in Total Fees)',
      },
      {
        campus: 'Indore — Vijay Nagar Hub',
        type: 'Evening Fast-Track Batch',
        location: 'Scheme 54, PU4 Complex, Near Velocity III',
        seatsStatus: '6 Seats Left',
        seatsColor: 'text-brand-red bg-rose-50 border-rose-200',
        startDate: 'Starts Next Wednesday',
        timing: '6:00 PM – 8:00 PM (Mon–Fri)',
        tag: 'Ideal for Working Professionals',
        note: 'Tailored for college final years and switchers balancing work schedules.',
        reserveFee: '₹1,000 Reservation Fee (Adjusted in Total Fees)',
      },
      {
        campus: 'Live Interactive Online',
        type: 'Weekend Professional Cohort',
        location: 'Live Zoom + Dedicated Cloud Sandboxes',
        seatsStatus: 'Filling Fast',
        seatsColor: 'text-accent-green bg-emerald-50 border-emerald-200',
        startDate: 'Starts Next Saturday',
        timing: '10:00 AM – 2:30 PM (Sat & Sun)',
        tag: 'Hybrid Access Included',
        note: 'Includes lifetime LMS recordings, GitHub repositories, and remote mentor office hours.',
        reserveFee: '₹1,000 Reservation Fee (Adjusted in Total Fees)',
      },
    ],

    reviews: [
      {
        name: 'Rahul Patidar',
        initials: 'RP',
        batchAndRole: 'MERN Stack 2025 • Placed as Software Engineer @ Cognizant (₹6.8 LPA)',
        quote:
          'Coming from a non-CS mechanical background, I was intimidated by coding syntax. The structured pedagogy at the Bhawarkua campus broke full stack down into real-world modules. Building microservices and deploying on AWS gave me a tangible portfolio that impressed interviewers in Pune.',
        rating: 5,
      },
      {
        name: 'Pooja Sharma',
        initials: 'PS',
        batchAndRole: 'Full Stack Cohort • Associate Full Stack Engineer @ Tech Mahindra (₹6.2 LPA)',
        quote:
          'The mock interview drills and system design sessions simulated actual corporate hiring pipelines. Rather than memorizing slide theory, we were writing real unit tests, Dockerizing containers, and resolving Git merge conflicts daily.',
        rating: 5,
      },
      {
        name: 'Aman Agrawal',
        initials: 'AA',
        batchAndRole: 'Web Dev Master • Placed as Frontend Engineer @ Appsmith (₹8.5 LPA)',
        quote:
          'The curriculum is updated every quarter. We learned React 19 server components, Next.js App Router, and TypeScript architecture. My GitHub profile stood out because I had production capstones with live URLs and automated CI/CD.',
        rating: 5,
      },
      {
        name: 'Divya Verma',
        initials: 'DV',
        batchAndRole: 'Campus to Corporate • Junior Software Engineer @ Persistent Systems (₹5.5 LPA)',
        quote:
          'The placement cell at Programmers Point is relentless. They scheduled 1-on-1 resume transformation, conducted whiteboard rounds, and arranged multiple corporate interviews until I received an offer.',
        rating: 5,
      },
    ],

    faqs: [
      {
        question: 'What is the fee structure and are monthly installment plans available?',
        shortQuestion: 'Course Fees & Payment Plans',
        answer:
          'The full fee for this comprehensive 6-month Master Program is ₹35,000 (after applying the flat ₹10,000 Early Bird Scholarship). We provide 0% interest monthly EMI plans starting at ₹5,833/month, as well as 3-part milestone installments. Contact our admissions team for immediate fee approval.',
        sequence: 1,
      },
      {
        question: 'Do you offer 100% placement support in Indore, Pune, and Bengaluru?',
        shortQuestion: '100% Placement Assistance',
        answer:
          'Yes. Our dedicated placement cell manages resume transformation, LinkedIn positioning, live mock interview drills, and scheduled campus recruitment drives with over 350 hiring partners across Indore Super Corridor, Pune, Bengaluru, and Hyderabad.',
        sequence: 2,
      },
      {
        question: 'Can I join this course if I come from a non-IT or non-CS background?',
        shortQuestion: 'Eligibility for Non-CS Graduates',
        answer:
          'Absolutely. More than 45% of our successful alumni come from non-computer science backgrounds (Mechanical, Civil, B.Com, B.Sc, BA). Our coursework starts from ground-zero programming logic and builds up step-by-step through practical daily coding labs.',
        sequence: 3,
      },
      {
        question: 'Where are the physical campuses located in Indore?',
        shortQuestion: 'Offline Campus Locations',
        answer:
          'We have two fully-equipped tech hubs in Indore: Bhawarkua Campus (Near Tower Square, Opposite Apple Hospital) and Vijay Nagar Campus (Scheme 54, PU4 Complex, Near Velocity III Mirage Cinema). Both centers feature high-speed coding labs, Wi-Fi, and mentor desks.',
        sequence: 4,
      },
      {
        question: 'Can I attend demo sessions before paying any fees?',
        shortQuestion: 'Free Demo Sessions',
        answer:
          'Yes! You can attend 2 complimentary trial sessions in your chosen batch. This lets you experience our mentor’s teaching methodology, lab infrastructure, and peer environment before making any financial commitment.',
        sequence: 5,
      },
      {
        question: 'What happens if I miss an offline class?',
        shortQuestion: 'Backup & Missed Classes',
        answer:
          'Every student gets full access to our LMS portal containing session recordings, code repositories, assignments, and architectural slides. You can also join parallel batches or attend weekend revision clinics at either campus.',
        sequence: 6,
      },
    ],

    seo: {
      metaTitle: 'Full Stack Web Development Course in Indore — 100% Placement Support | Programmers Point Indore',
      metaDescription:
        'Join Indore’s top-rated Full Stack Web Development Master Program. Practical MERN stack, Next.js, Node.js, and cloud engineering training with guaranteed placement assistance.',
      canonicalUrl: 'https://programmerspoint.in/courses/full-stack-web-development-master-program',
      ogImage: '/images/courses/thumbs/nodejs-enterprise-apis_main.webp',
      keywords: ['Full Stack Web Development', 'MERN Stack Indore', 'React Course Indore', 'Node js Training Indore', 'Programmers Point'],
    },
  });

  // Also create alias slug `full-stack-mern-development` pointing to the same data or as a course document so legacy links continue working
  await Course.create({
    ...fullStackCourse.toObject(),
    _id: new mongoose.Types.ObjectId(),
    slug: 'full-stack-mern-development',
    name: 'Full Stack MERN Development Master Program',
    seo: {
      ...fullStackCourse.seo,
      canonicalUrl: 'https://programmerspoint.in/courses/full-stack-mern-development',
    },
  });

  // 10. Seed other catalog courses so course catalog remains functional
  const catalogCourses: any[] = [
    {
      slug: 'python-full-stack-with-data-science-ai',
      name: 'Python Full Stack with AI & Data Science',
      category: 'data-ai',
      categoryLabel: 'Python & AI',
      duration: '6 Months',
      thumbnail: '/images/courses/thumbs/python-full-stack_main.webp',
      overview: 'Master Python, Django, FastAPI, Data Analytics, Machine Learning, and Generative AI.',
      tagline: 'Master Python, Django, FastAPI, Data Analytics, Machine Learning, and Generative AI.',
      rating: 4.9,
      reviewCount: 420,
      isPopular: true,
      displayOrder: 2,
      status: 'published',
    },
    {
      slug: 'java-full-stack-development',
      name: 'Java Enterprise Full Stack Engineering',
      category: 'full-stack',
      categoryLabel: 'Java Full Stack',
      duration: '6 Months',
      thumbnail: '/images/courses/thumbs/java-full-stack_main.webp',
      overview: 'Enterprise Java 21, Spring Boot 3, Microservices Architecture, Kafka, and React.',
      tagline: 'Enterprise Java 21, Spring Boot 3, Microservices Architecture, Kafka, and React.',
      rating: 4.9,
      reviewCount: 380,
      isPopular: true,
      displayOrder: 3,
      status: 'published',
    },
    {
      slug: 'data-science-ai-machine-learning',
      name: 'Data Science, Machine Learning & GenAI Master',
      category: 'data-ai',
      categoryLabel: 'Data Science & AI',
      duration: '5 Months',
      thumbnail: '/images/courses/thumbs/data-science-ai_main.webp',
      overview: 'Python for Data Science, Pandas, Scikit-Learn, PyTorch, Deep Learning, and LLMs.',
      tagline: 'Python for Data Science, Pandas, Scikit-Learn, PyTorch, Deep Learning, and LLMs.',
      rating: 4.9,
      reviewCount: 310,
      isPopular: false,
      displayOrder: 4,
      status: 'published',
    },
    {
      slug: 'cloud-devops-aws-architect',
      name: 'Cloud Computing, DevOps & AWS Solutions Architect',
      category: 'cloud-devops',
      categoryLabel: 'Cloud & DevOps',
      duration: '4 Months',
      thumbnail: '/images/courses/thumbs/aws-cloud-architect_main.webp',
      overview: 'AWS Multi-Account, Docker Containerization, Kubernetes Clusters, Terraform IaC.',
      tagline: 'AWS Multi-Account, Docker Containerization, Kubernetes Clusters, Terraform IaC.',
      rating: 5.0,
      reviewCount: 290,
      isPopular: false,
      displayOrder: 5,
      status: 'published',
    },
    {
      slug: 'software-testing-qa-automation',
      name: 'Software Testing & QA Automation (Selenium & Playwright)',
      category: 'testing',
      categoryLabel: 'Software Testing',
      duration: '3.5 Months',
      thumbnail: '/images/courses/thumbs/software-testing-qa_main.webp',
      overview: 'Manual Testing, Selenium WebDriver, Playwright, API Testing with Postman, and Jira.',
      tagline: 'Manual Testing, Selenium WebDriver, Playwright, API Testing with Postman, and Jira.',
      rating: 4.8,
      reviewCount: 260,
      isPopular: false,
      displayOrder: 6,
      status: 'published',
    },
  ];

  for (const c of catalogCourses) {
    await Course.create({
      ...c,
      hero: {
        badge: 'INDUSTRY MASTER PROGRAM • INDORE CAMPUS',
        title: c.name,
        highlightedTitle: 'Master Track',
        tagline: c.overview,
        stats: [
          { icon: 'star', title: '4.9 / 5', subtitle: 'Google Rating' },
          { icon: 'terminal', title: '100%', subtitle: 'Practical Labs' },
        ],
        mobileBadge: 'POPULAR IT TRACK',
        mobileUrgentBanner: 'New Batches Starting Monday',
        mobileRatingText: '4.9/5 from Verified Students',
        mobileCards: [],
      },
      feesAndEmi: {
        showFee: true,
        feeDisplayMode: 'exact',
        baseFee: 35000,
        discountedFee: 28000,
        discountPercent: 20,
        currency: 'INR',
        emiTenures: [{ months: 6, monthlyAmount: '₹4,666', label: '6 Months EMI', isDefault: true }],
        paymentPlans: [{ title: 'Full Payment', desc: 'Single payment with scholarship', badge: 'Best' }],
      },
      seo: {
        metaTitle: `${c.name} in Indore | Programmers Point`,
        metaDescription: c.overview,
      },
    });
  }

  // 11. Seed Blogs
  await Blog.insertMany([
    {
      slug: 'how-to-become-a-full-stack-developer-in-2026',
      title: 'How to Become a Full Stack Developer in 2026: The Complete Step-by-Step Guide',
      category: 'Career Roadmap',
      snippet: 'A comprehensive 2026 roadmap covering the exact technologies, portfolio projects, and interview strategies needed to land a 6+ LPA role.',
      content: 'The software industry in 2026 values versatility above all else. Master React 19, Next.js, Node.js, Express, MongoDB and Docker.',
      author: 'Chetan Rathore',
      readTime: '6 min read',
      publishedDate: '15 Jan 2026',
      coverImage: '/images/courses/thumbs/react-js-masterclass_main.webp',
      status: 'published',
    },
    {
      slug: 'top-10-data-science-jobs-salaries-in-india-2026',
      title: 'Top 10 High-Paying Data Science & AI Jobs in India (2026 Salary Trends)',
      category: 'Salary & Careers',
      snippet: 'Detailed analysis of fresher vs experienced compensation packages for Data Analysts, ML Engineers, and AI Specialists in Indian IT hubs.',
      content: 'Organizations across fintech and healthcare are converting raw data into predictive insights. Compensation ranges from 4.5 LPA to 20+ LPA.',
      author: 'Amit Rathore',
      readTime: '5 min read',
      publishedDate: '10 Feb 2026',
      coverImage: '/images/courses/thumbs/4324e68c1f29fe933e44.webp',
      status: 'published',
    },
  ]);

  console.log('✅ Successfully seeded all collections and courses into MongoDB!');
  await mongoose.disconnect();
};

seedData().catch((err) => {
  console.error('❌ Seeding failed:', err);
  process.exit(1);
});
