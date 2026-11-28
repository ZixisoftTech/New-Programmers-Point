import { ICourse, IPlacement, IPartner, IBlog } from './types';
import { LeadFormValues } from './schema';
import { API_BASE_URL } from './config';

export async function fetchCourses(params?: {
  category?: string;
  popular?: boolean;
  q?: string;
}): Promise<ICourse[]> {
  try {
    const query = new URLSearchParams();
    if (params?.category && params.category !== 'all') {
      query.set('category', params.category);
    }
    if (params?.popular) {
      query.set('popular', 'true');
    }
    if (params?.q) {
      query.set('q', params.q);
    }

    const url = `${API_BASE_URL}/courses?${query.toString()}`;
    const res = await fetch(url, { next: { revalidate: 60 } });

    if (!res.ok) {
      throw new Error(`Failed to fetch courses: ${res.statusText}`);
    }

    const data = await res.json();
    return data.data || [];
  } catch (error) {
    console.warn('API error fetching courses, using fallback catalog:', error);
    return getFallbackCourses();
  }
}

export async function fetchCourseBySlug(slug: string): Promise<ICourse | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/courses/${slug}`, { next: { revalidate: 60 } });
    if (!res.ok) return null;
    const data = await res.json();
    return data.data || null;
  } catch (error) {
    console.warn(`API error fetching course [${slug}]:`, error);
    const fallbacks = getFallbackCourses();
    return fallbacks.find((c) => c.slug === slug) || null;
  }
}

export async function fetchDynamicCourseBySlug(slug: string, token?: string): Promise<any | null> {
  try {
    const query = token ? `?token=${encodeURIComponent(token)}` : '';
    const fetchOptions: RequestInit = token
      ? { cache: 'no-store' }
      : { next: { revalidate: 60 } };
    const res = await fetch(`${API_BASE_URL}/courses/${slug}${query}`, fetchOptions);
    if (!res.ok) return null;
    const data = await res.json();
    return data.data || null;
  } catch (error) {
    console.warn(`Error fetching dynamic course [${slug}]:`, error);
    return null;
  }
}

export async function fetchDynamicCoursePreview(id: string, token: string): Promise<any | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/courses/preview/${id}?token=${encodeURIComponent(token)}`, {
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.data || null;
  } catch (error) {
    console.warn(`Error fetching dynamic preview course [${id}]:`, error);
    return null;
  }
}

export async function fetchPublicCities(): Promise<any[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/cities`, { next: { revalidate: 60 } });
    if (!res.ok) return [];
    const data = await res.json();
    return data.data || [];
  } catch (error) {
    console.warn('Error fetching public cities:', error);
    return [];
  }
}

export async function fetchCityLandingBySlug(citySlug: string, token?: string): Promise<any | null> {
  try {
    const query = token ? `?token=${encodeURIComponent(token)}` : '';
    const fetchOptions: RequestInit = token ? { cache: 'no-store' } : { next: { revalidate: 60 } };
    const res = await fetch(`${API_BASE_URL}/cities/${encodeURIComponent(citySlug)}${query}`, fetchOptions);
    if (!res.ok) return null;
    const data = await res.json();
    return data.data || null;
  } catch (error) {
    console.warn(`Error fetching city landing [${citySlug}]:`, error);
    return null;
  }
}

export async function fetchCourseCityDetail(
  citySlug: string,
  courseSlug: string,
  token?: string
): Promise<any | null> {
  try {
    const query = token ? `?token=${encodeURIComponent(token)}` : '';
    const fetchOptions: RequestInit = token ? { cache: 'no-store' } : { next: { revalidate: 60 } };
    const res = await fetch(
      `${API_BASE_URL}/cities/${encodeURIComponent(citySlug)}/courses/${encodeURIComponent(courseSlug)}${query}`,
      fetchOptions
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data.data || null;
  } catch (error) {
    console.warn(`Error fetching course-city [${citySlug}/${courseSlug}]:`, error);
    return null;
  }
}

export async function fetchSitemapData(): Promise<{
  courses: { slug: string; updatedAt?: string }[];
  cities: { slug: string; updatedAt?: string }[];
  cityCourses: { citySlug: string; courseSlug: string; updatedAt?: string }[];
  blogs: { slug: string; updatedAt?: string }[];
  meta?: {
    generatedAt?: string;
    latestCourseUpdatedAt?: string;
    latestCityUpdatedAt?: string;
    latestCityCourseUpdatedAt?: string;
    latestBlogUpdatedAt?: string;
  };
} | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/seo/sitemap-data`, { cache: 'no-store' });
    if (!res.ok) return null;
    const data = await res.json();
    return data.data || null;
  } catch (error) {
    console.warn('Error fetching sitemap data:', error);
    return null;
  }
}

export async function fetchPlacements(): Promise<IPlacement[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/placements`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error('Failed to fetch placements');
    const data = await res.json();
    return data.data || [];
  } catch (error) {
    console.warn('API error fetching placements:', error);
    return getFallbackPlacements();
  }
}

export async function fetchPartners(): Promise<IPartner[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/partners`, { next: { revalidate: 300 } });
    if (!res.ok) throw new Error('Failed to fetch partners');
    const data = await res.json();
    return data.data || [];
  } catch (error) {
    console.warn('API error fetching partners:', error);
    return getFallbackPartners();
  }
}

export async function fetchBlogs(): Promise<IBlog[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/blogs`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error('Failed to fetch blogs');
    const data = await res.json();
    return data.data || [];
  } catch (error) {
    console.warn('API error fetching blogs:', error);
    return getFallbackBlogs();
  }
}

export async function fetchBlogBySlug(slug: string): Promise<IBlog | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/blogs/${slug}`, { next: { revalidate: 60 } });
    if (!res.ok) return null;
    const data = await res.json();
    return data.data || null;
  } catch (error) {
    console.warn(`API error fetching blog [${slug}]:`, error);
    const blogs = getFallbackBlogs();
    return blogs.find((b) => b.slug === slug) || null;
  }
}

export async function submitLeadEnquiry(
  payload: LeadFormValues
): Promise<{ success: boolean; message: string; data?: any }> {
  try {
    const res = await fetch(`${API_BASE_URL}/enquiries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || 'Failed to submit enquiry');
    }

    return data;
  } catch (error: any) {
    console.error('Lead submission error:', error);
    throw error;
  }
}

// Fallback data ensuring high reliability & offline resiliency
function getFallbackCourses(): ICourse[] {
  return [
    {
      slug: 'full-stack-mern-development',
      name: 'Full Stack MERN Development',
      tagline: 'Master React, Node.js, Express, and MongoDB with 15+ live industry projects and placement assurance.',
      heroTag: 'Job Guarantee Track',
      category: 'mern',
      categoryLabel: 'MERN Stack',
      duration: '6 Months',
      projectCount: '15+ Live Projects',
      certification: 'Programmers Point Certified MERN Full Stack Developer',
      placementAssistance: '100% Placement Support with Dedicated Placement Cell',
      overview: 'The MERN Stack Development Program at Programmers Point Indore is an intensive, job-oriented diploma covering modern frontend, robust backend APIs, database architecture, and production DevOps deployment.',
      whoIsFor: ['College students and freshers seeking their first software engineering role', 'Non-IT graduates desiring a high-growth career switch', 'Frontend developers seeking full-stack mastery'],
      keyHighlights: ['Live interactive coding with senior industry architects', '15+ portfolio projects deployed to cloud', 'Weekly code reviews, mock technical interviews, and GitHub curation', '100% placement support with 500+ recruitment partner companies'],
      curriculum: [
        { moduleNumber: 1, title: 'Modern JavaScript (ES6+), TypeScript & DOM Engineering', duration: '4 Weeks', topics: ['Core JS mechanics: Event Loop, Closures, Promises', 'TypeScript strict typing, interfaces, generics', 'DOM manipulation and browser performance'] },
        { moduleNumber: 2, title: 'Advanced React.js, Next.js & State Management', duration: '6 Weeks', topics: ['React 19 hooks and custom hooks', 'Next.js App Router and Server Components (RSC)', 'Redux Toolkit and Zustand state management'] },
        { moduleNumber: 3, title: 'Backend Engineering: Node.js, Express.js & Microservices', duration: '6 Weeks', topics: ['Node.js runtime internals and buffers', 'REST API design, middleware, and request validation', 'JWT, Argon2id, HTTP-only cookies, and RBAC'] },
        { moduleNumber: 4, title: 'MongoDB Database Architecture & Aggregation', duration: '4 Weeks', topics: ['Schema design and embed vs reference strategies', 'Complex aggregation pipelines and indexing', 'Mongoose ODM transactions and automated backups'] },
        { moduleNumber: 5, title: 'DevOps, CI/CD, Cloud Deployment & Interview Masterclass', duration: '4 Weeks', topics: ['Docker containerization and multi-stage builds', 'CI/CD with GitHub Actions', 'Deploying to AWS and Vercel', 'DSA interview prep and mock interviews'] }
      ],
      projects: [
        { title: 'Enterprise Multi-Vendor E-Commerce Platform', description: 'Full-featured marketplace with payment gateway integration, order tracking, seller dashboards, and inventory management.', technologies: ['Next.js', 'Node.js', 'MongoDB', 'Stripe', 'Docker'] },
        { title: 'Real-Time Collaborative Workspace & Video Chat', description: 'WebRTC video calling, collaborative whiteboard, live document editor, and instant messaging.', technologies: ['React', 'WebSockets', 'Express', 'Redis', 'Tailwind CSS'] }
      ],
      faqs: [
        { question: 'Do I need prior coding experience to join MERN Stack?', answer: 'No prior experience is necessary. We start from ground zero with computer science fundamentals.' },
        { question: 'Are classes available offline in Indore or online?', answer: 'Both options are available. You can attend in-person classroom batches at our Indore center or join live interactive online sessions.' }
      ],
      thumbnail: '/images/courses/thumbs/nodejs-enterprise-apis_main.webp',
      batchStartDate: 'Starts 1st & 15th of Every Month',
      rating: 4.9,
      reviewCount: 520,
      isPopular: true,
      displayOrder: 1,
      status: 'active',
    },
    {
      slug: 'python-full-stack-with-data-science-ai',
      name: 'Python Full Stack with Data Science & AI',
      tagline: 'Combine full-stack Python web development (Django/FastAPI) with Data Science, Machine Learning and Generative AI.',
      heroTag: 'Highest Demand',
      category: 'python',
      categoryLabel: 'Python & AI',
      duration: '5 Months',
      projectCount: '12+ Real Projects',
      certification: 'Certified Python Full Stack & AI Specialist',
      placementAssistance: '100% Placement Support',
      overview: 'Become a versatile Python engineer capable of architecting scalable backend web systems and training machine learning models that solve complex business problems.',
      whoIsFor: ['Aspiring Data Scientists and Machine Learning Engineers', 'Engineers wanting full-stack web capabilities paired with AI toolsets'],
      keyHighlights: ['Hands-on mastery of Django, FastAPI, Pandas, NumPy, Scikit-Learn & PyTorch', '12+ end-to-end projects covering web platforms and predictive ML models'],
      curriculum: [
        { moduleNumber: 1, title: 'Python Core & Advanced OOP', duration: '4 Weeks', topics: ['Data structures, OOP principles, generators, decorators'] },
        { moduleNumber: 2, title: 'Web Engineering with Django & FastAPI', duration: '5 Weeks', topics: ['Django REST framework, async endpoints, PostgreSQL'] },
        { moduleNumber: 3, title: 'Data Analysis, SQL & Visualization', duration: '4 Weeks', topics: ['NumPy, Pandas, Seaborn, Matplotlib, advanced SQL'] },
        { moduleNumber: 4, title: 'Machine Learning, Deep Learning & GenAI', duration: '5 Weeks', topics: ['Classification, NLP, neural networks, LangChain, RAG'] }
      ],
      projects: [
        { title: 'AI Predictive Healthcare Diagnostic System', description: 'ML model deployed on FastAPI predicting patient readmission risks.', technologies: ['FastAPI', 'Scikit-Learn', 'Pandas', 'Docker'] }
      ],
      faqs: [
        { question: 'What career roles can I apply for after this course?', answer: 'Python Developer, Data Analyst, Associate Data Scientist, Backend Engineer, and Machine Learning Engineer.' }
      ],
      thumbnail: '/images/courses/thumbs/4324e68c1f29fe933e44.webp',
      batchStartDate: 'Upcoming Batch: Monday Next Week',
      rating: 4.9,
      reviewCount: 480,
      isPopular: true,
      displayOrder: 2,
      status: 'active',
    },
    {
      slug: 'java-full-stack-development',
      name: 'Java Full Stack Development',
      tagline: 'Enterprise-grade Java development with Spring Boot, Microservices, React, and cloud deployment.',
      heroTag: 'Enterprise Classic',
      category: 'java',
      categoryLabel: 'Java Full Stack',
      duration: '6 Months',
      projectCount: '12+ Industry Projects',
      certification: 'Certified Enterprise Java Full Stack Architect',
      placementAssistance: '100% Placement Support',
      overview: 'Java remains the most adopted language in banking, fintech, and global enterprises. This program prepares you for enterprise Java engineering roles at Tier-1 MNCs.',
      whoIsFor: ['Freshers aiming for software engineering jobs at MNCs like TCS, Infosys, Wipro, and Accenture'],
      keyHighlights: ['Deep dive into Core Java, Spring Boot 3, Spring Security, Hibernate/JPA, and Microservices'],
      curriculum: [
        { moduleNumber: 1, title: 'Core Java & Advanced Collections', duration: '5 Weeks', topics: ['Java 17/21 features, Streams API, Lambda expressions, Multithreading'] },
        { moduleNumber: 2, title: 'Spring Boot 3, Spring Data JPA', duration: '6 Weeks', topics: ['RESTful APIs, Spring Security 6, OAuth2, and database optimization'] },
        { moduleNumber: 3, title: 'Enterprise Microservices & Cloud', duration: '5 Weeks', topics: ['Spring Cloud, Eureka, Kafka event streaming, and Docker'] }
      ],
      projects: [
        { title: 'Core Banking & Digital Payment Microservices', description: 'High-throughput payment processing architecture with Kafka.', technologies: ['Spring Boot', 'Kafka', 'PostgreSQL', 'Docker'] }
      ],
      faqs: [
        { question: 'Are MNC placement drives conducted for Java graduates?', answer: 'Yes, over 150+ IT companies hire Java graduates from Programmers Point annually.' }
      ],
      thumbnail: '/images/courses/thumbs/4e8305407ef15a95a1c6.webp',
      batchStartDate: 'Batches Start Every Monday',
      rating: 4.8,
      reviewCount: 390,
      isPopular: true,
      displayOrder: 3,
      status: 'active',
    },
    {
      slug: 'ai-machine-learning-pro',
      name: 'Artificial Intelligence & Machine Learning Pro',
      tagline: 'Master Deep Learning, Computer Vision, Natural Language Processing, and LLM Engineering.',
      heroTag: 'Next-Gen Tech',
      category: 'ai',
      categoryLabel: 'AI & ML',
      duration: '5 Months',
      projectCount: '10+ Live AI Projects',
      certification: 'Certified AI & Deep Learning Practitioner',
      placementAssistance: '100% Placement Support',
      overview: 'A comprehensive deep dive into mathematical foundations, neural networks, PyTorch, generative AI models, and real-time model deployment.',
      whoIsFor: ['Graduates wanting to work on cutting-edge AI products'],
      keyHighlights: ['Train generative models, build RAG applications, and deploy on GPU cloud servers'],
      curriculum: [
        { moduleNumber: 1, title: 'Applied Math, Statistics & Data Engineering', duration: '4 Weeks', topics: ['Linear algebra, probability, data wrangling'] },
        { moduleNumber: 2, title: 'Deep Learning with PyTorch', duration: '5 Weeks', topics: ['CNNs, ResNet, Transfer Learning, YOLO object detection'] },
        { moduleNumber: 3, title: 'Generative AI & LLMs', duration: '4 Weeks', topics: ['Transformers, Hugging Face, LangChain, Vector search'] }
      ],
      projects: [
        { title: 'Intelligent Enterprise Document Q&A (RAG System)', description: 'Context-aware conversational agent using LangChain and vector DB.', technologies: ['Python', 'PyTorch', 'LangChain', 'FastAPI'] }
      ],
      faqs: [
        { question: 'Do I need advanced calculus before joining?', answer: 'All relevant math concepts are taught from intuition up during the first module.' }
      ],
      thumbnail: '/images/courses/thumbs/54f7e990556b2fb868ef.webp',
      batchStartDate: 'Upcoming Batch: 15th of the Month',
      rating: 4.9,
      reviewCount: 310,
      isPopular: true,
      displayOrder: 4,
      status: 'active',
    }
  ];
}

function getFallbackPlacements(): IPlacement[] {
  return [
    { studentName: 'Kamya Malhotra', role: 'Statistical Programmer', company: 'Novartis', packageLPA: '7.5 LPA', studentPhoto: '/images/student-02.jpg', course: 'Python with Data Science & AI', tag: 'Fresher Placement', testimonial: 'Programmers Point’s curriculum is by far the most practical training I have attended. Mentors guided me through every real project, which helped me crack Novartis in my first attempt.', displayOrder: 1, status: 'active' },
    { studentName: 'Daneyal Ahmad', role: 'Software Engineer', company: 'Inspiron Labs', packageLPA: '8.2 LPA', studentPhoto: '/images/student-03.jpg', course: 'Full Stack MERN Development', tag: 'Tech Career Switch', testimonial: 'I transitioned from a non-CS background into full stack engineering in 6 months. The live industry projects and mock interview drills made all the difference.', displayOrder: 2, status: 'active' },
    { studentName: 'Divya Kumari', role: 'Data Scientist', company: 'IndiaLends', packageLPA: '9.0 LPA', studentPhoto: '/images/student-04.jpg', course: 'Data Science & AI Pro', tag: 'High Package', testimonial: 'The depth of machine learning and hands-on Python model deployment taught by Amit sir was incredible. Highly recommended for serious learners in Indore.', displayOrder: 3, status: 'active' },
    { studentName: 'Aditya Sharma', role: 'Full Stack Developer', company: 'Leoprix', packageLPA: '6.0 LPA', studentPhoto: '/images/student-01.jpg', course: 'Java Full Stack Development', tag: 'B.Tech Graduate', testimonial: 'The placement cell at Programmers Point provided multiple direct interview opportunities with hiring partners until I secured my dream role.', displayOrder: 4, status: 'active' },
  ];
}

function getFallbackPartners(): IPartner[] {
  return [
    { companyName: 'Tata Consultancy Services', logoText: 'TCS', tier: 'top_tier', displayOrder: 1 },
    { companyName: 'Infosys Technologies', logoText: 'Infosys', tier: 'top_tier', displayOrder: 2 },
    { companyName: 'Wipro Technologies', logoText: 'Wipro', tier: 'top_tier', displayOrder: 3 },
    { companyName: 'Accenture India', logoText: 'Accenture', tier: 'top_tier', displayOrder: 4 },
    { companyName: 'Cognizant', logoText: 'Cognizant', tier: 'top_tier', displayOrder: 5 },
    { companyName: 'Capgemini', logoText: 'Capgemini', tier: 'top_tier', displayOrder: 6 },
    { companyName: 'HCL Technologies', logoText: 'HCL', tier: 'regular', displayOrder: 7 },
    { companyName: 'Tech Mahindra', logoText: 'Tech Mahindra', tier: 'regular', displayOrder: 8 },
    { companyName: 'IBM India', logoText: 'IBM', tier: 'regular', displayOrder: 9 },
    { companyName: 'Deloitte Consulting', logoText: 'Deloitte', tier: 'regular', displayOrder: 10 },
  ];
}

function getFallbackBlogs(): IBlog[] {
  return [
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
    },
  ];
}

// ==================== ADMIN API CLIENT ====================
export async function adminLogin(email: string, password: string) {
  const res = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  return res.json();
}

export async function adminGetMe(token: string) {
  const res = await fetch(`${API_BASE_URL}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

export async function adminFetchCourses(token: string, params?: { search?: string; category?: string; status?: string; page?: number; limit?: number }) {
  const q = new URLSearchParams();
  if (params?.search) q.set('search', params.search);
  if (params?.category) q.set('category', params.category);
  if (params?.status) q.set('status', params.status);
  if (params?.page) q.set('page', String(params.page));
  if (params?.limit) q.set('limit', String(params.limit));

  const res = await fetch(`${API_BASE_URL}/admin/courses?${q.toString()}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: 'no-store',
  });
  return res.json();
}

export async function adminGetCourseById(token: string, id: string) {
  const res = await fetch(`${API_BASE_URL}/admin/courses/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: 'no-store',
  });
  return res.json();
}

export async function adminCreateCourse(token: string, data: any) {
  const res = await fetch(`${API_BASE_URL}/admin/courses`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function adminUpdateCourse(token: string, id: string, data: any) {
  const res = await fetch(`${API_BASE_URL}/admin/courses/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function adminDeleteCourse(token: string, id: string) {
  const res = await fetch(`${API_BASE_URL}/admin/courses/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

export async function adminDuplicateCourse(token: string, id: string) {
  const res = await fetch(`${API_BASE_URL}/admin/courses/${id}/duplicate`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

export async function adminToggleCourseStatus(token: string, id: string, status: string) {
  const res = await fetch(`${API_BASE_URL}/admin/courses/${id}/status`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status }),
  });
  return res.json();
}

export async function adminGeneratePreviewToken(token: string, id: string) {
  const res = await fetch(`${API_BASE_URL}/admin/courses/${id}/preview-token`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

// Global items API helpers
export async function adminFetchCategories(token: string) {
  const res = await fetch(`${API_BASE_URL}/admin/categories`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

export async function adminFetchTechnologies(token: string) {
  const res = await fetch(`${API_BASE_URL}/admin/technologies`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

export async function adminFetchTrainers(token: string) {
  const res = await fetch(`${API_BASE_URL}/admin/trainers`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

export async function adminFetchBatches(token: string) {
  const res = await fetch(`${API_BASE_URL}/admin/batches`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

export async function adminFetchReviews(token: string) {
  const res = await fetch(`${API_BASE_URL}/admin/reviews`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

export async function adminFetchPartners(token: string) {
  const res = await fetch(`${API_BASE_URL}/admin/partners`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

