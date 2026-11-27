export interface ICurriculumModule {
  moduleNumber: number;
  title: string;
  duration?: string;
  topics: string[];
}

export interface ICourseProject {
  title: string;
  description: string;
  technologies: string[];
}

export interface ICourseFAQ {
  question: string;
  answer: string;
}

export interface ICourse {
  _id?: string;
  slug: string;
  name: string;
  tagline: string;
  heroTag?: string;
  category:
    | 'mern'
    | 'python'
    | 'java'
    | 'data-science'
    | 'ai'
    | 'cloud'
    | 'testing'
    | 'programming'
    | 'corporate';
  categoryLabel: string;
  duration: string;
  projectCount: string;
  certification: string;
  placementAssistance: string;
  overview: string;
  whoIsFor: string[];
  keyHighlights: string[];
  curriculum: ICurriculumModule[];
  projects: ICourseProject[];
  faqs: ICourseFAQ[];
  thumbnail: string;
  batchStartDate: string;
  rating: number;
  reviewCount: number;
  isPopular: boolean;
  displayOrder: number;
  status: 'active' | 'inactive';
}

export interface IPlacement {
  _id?: string;
  studentName: string;
  role: string;
  company: string;
  packageLPA?: string;
  studentPhoto: string;
  course: string;
  tag: string;
  testimonial: string;
  displayOrder: number;
  status: 'active' | 'inactive';
}

export interface IPartner {
  _id?: string;
  companyName: string;
  logoText: string;
  logoUrl?: string;
  tier: 'top_tier' | 'regular';
  displayOrder: number;
}

export interface IBlog {
  _id?: string;
  slug: string;
  title: string;
  category: string;
  snippet: string;
  content: string;
  author: string;
  readTime: string;
  publishedDate: string;
  coverImage: string;
}

export interface ILeadFormData {
  fullName: string;
  mobile: string;
  email?: string;
  course: string;
  intention?: 'demo' | 'fees' | 'counselling' | 'corporate' | 'general';
  learningMode?: 'classroom' | 'online' | 'hybrid';
  graduationYear?: string;
  landingPage?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  honeypot?: string;
}
