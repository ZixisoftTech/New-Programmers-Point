import mongoose, { Document, Schema } from 'mongoose';

export interface ITopicSubtopic {
  title: string;
  description?: string;
  sequence?: number;
}

export interface ICurriculumTopic {
  topicTitle: string;
  description?: string;
  sequence?: number;
  subtopics?: ITopicSubtopic[];
}

export interface ICurriculumModule {
  moduleNumber: string;
  title: string;
  shortTitle?: string;
  duration: string;
  description: string;
  coreSyllabus: string[];
  handsOnLab: string[];
  toolsUsed: string[];
  topics?: ICurriculumTopic[];
  sequence?: number;
}

export interface ICourseProject {
  title: string;
  shortTitle?: string;
  category: string;
  deploymentBadge: string;
  description: string;
  architectureHighlights: string[];
  technologies: string[];
  image: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  learningOutcome?: string;
  sequence?: number;
}

export interface ICourseFAQ {
  question: string;
  shortQuestion?: string;
  answer: string;
  sequence?: number;
}

export interface ICourseHeroStat {
  icon: string;
  title: string;
  subtitle: string;
}

export interface ICourseHero {
  badge: string;
  heading?: string;
  title: string;
  highlightedTitle: string;
  subheading?: string;
  tagline: string;
  stats: ICourseHeroStat[];
  mobileBadge: string;
  mobileUrgentBanner: string;
  mobileRatingText: string;
  mobileCards: ICourseHeroStat[];
  brochurePdfUrl?: string;
}

export interface ICourseQuickFact {
  icon: string;
  label: string;
  value: string;
  sublabel: string;
}

export interface IWhyLearnReason {
  icon: string;
  title: string;
  description: string;
  stat: string;
  statLabel: string;
}

export interface ITechCategory {
  icon: string;
  title: string;
  skills: string[];
}

export interface IRoadmapStage {
  step: string;
  stageName: string;
  title: string;
  duration: string;
  description: string;
  skills: string[];
}

export interface IWhoShouldJoinItem {
  icon: string;
  title: string;
  description: string;
  badge: string;
}

export interface IPedagogyStage {
  number: string;
  name: string;
  description: string;
  highlight: string;
}

export interface ITrainerEmbedded {
  name: string;
  role: string;
  experience: string;
  badge: string;
  quote: string;
  stats: { value: string; label: string }[];
  image: string;
}

export interface IPlacementRole {
  icon: string;
  title: string;
  salaryRange: string;
}

export interface IBatchEmbedded {
  campus: string;
  type: string;
  location: string;
  seatsStatus: string;
  seatsColor: string;
  startDate: string;
  timing: string;
  tag: string;
  note: string;
  reserveFee: string;
}

export interface IReviewEmbedded {
  name: string;
  initials: string;
  batchAndRole: string;
  quote: string;
  rating: number;
}

export interface IFeesAndEmi {
  showFee: boolean;
  feeDisplayMode: 'exact' | 'startingFrom' | 'enquiryOnly';
  baseFee: number;
  discountedFee: number;
  discountPercent: number;
  currency: string;
  emiTenures: { months: number; monthlyAmount: string; label: string; isDefault?: boolean }[];
  paymentPlans: { title: string; desc: string; badge?: string }[];
  feeInclusions?: string[];
  discountDescription?: string;
  feeNote?: string;
}

export interface ICourseSEO {
  metaTitle: string;
  metaDescription: string;
  canonicalUrl?: string;
  ogImage?: string;
  keywords?: string[];
}

export interface ICourse extends Document {
  slug: string;
  name: string;
  categoryId?: mongoose.Types.ObjectId;
  category: string;
  categoryLabel: string;
  subcategoryId?: mongoose.Types.ObjectId;
  subcategory?: string;
  duration: string;
  courseLevel?: string;
  language?: string;
  tagline: string;
  shortDescription?: string;
  description?: string;
  thumbnail: string;
  bannerImage?: string;
  rating: number;
  reviewCount: number;
  isPopular: boolean;
  isFeatured?: boolean;
  displayOrder: number;
  status: 'draft' | 'published' | 'archived';
  syllabusPdfUrl?: string;
  version: number;
  publishedAt?: Date;
  archivedAt?: Date;
  createdBy?: string;
  updatedBy?: string;

  // Rich CMS Sections
  hero: ICourseHero;
  quickFacts: ICourseQuickFact[];
  overview: string;
  overviewCards?: {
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
  };
  whyLearnHeader?: {
    tag?: string;
    title?: string;
    description?: string;
  };
  whyLearn: IWhyLearnReason[];
  technologies: ITechCategory[];
  technologyIds: mongoose.Types.ObjectId[];
  roadmapHeader?: {
    tag?: string;
    title?: string;
    description?: string;
  };
  roadmap: IRoadmapStage[];
  curriculum: ICurriculumModule[];
  capstoneProjects: ICourseProject[];
  certification: {
    badge?: string;
    title: string;
    description: string;
    features: string[];
    buttonText?: string;
    certificateImage?: string;
    isoText?: string;
    certificateRole?: string;
    credentialId?: string;
    accreditedBody?: string;
  };
  audienceHeader?: {
    tag?: string;
    title?: string;
    description?: string;
  };
  whoShouldJoin: IWhoShouldJoinItem[];
  pedagogy: IPedagogyStage[];
  trainer: ITrainerEmbedded;
  trainerIds: mongoose.Types.ObjectId[];
  placement: {
    roles: IPlacementRole[];
    hiringPartnersCount: string;
    placementSupport: string;
    hiringPartnersHeading?: string;
    hiringPartnersTag?: string;
  };
  companyIds: mongoose.Types.ObjectId[];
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
  finalCta?: {
    badge?: string;
    title?: string;
    description?: string;
    benefits?: string[];
    formTitle?: string;
    formSubtitle?: string;
    formButtonText?: string;
  };
  feesAndEmi: IFeesAndEmi;
  batches: IBatchEmbedded[];
  batchIds: mongoose.Types.ObjectId[];
  reviews: IReviewEmbedded[];
  reviewIds: mongoose.Types.ObjectId[];
  faqs: ICourseFAQ[];
  seo: ICourseSEO;

  // Timestamps
  createdAt: Date;
  updatedAt: Date;
}

const CourseSchema = new Schema<ICourse>(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    categoryId: { type: Schema.Types.ObjectId, ref: 'Category' },
    category: {
      type: String,
      required: true,
      default: 'full-stack',
      index: true,
    },
    categoryLabel: {
      type: String,
      required: true,
      default: 'Full Stack Web Development',
    },
    subcategoryId: { type: Schema.Types.ObjectId },
    subcategory: { type: String, trim: true },
    duration: {
      type: String,
      required: true,
      default: '6 Months',
    },
    courseLevel: {
      type: String,
      default: 'Beginner to Enterprise Architect',
    },
    language: {
      type: String,
      default: 'English & Hindi (Hybrid)',
    },
    tagline: {
      type: String,
      default: '',
    },
    shortDescription: {
      type: String,
    },
    description: {
      type: String,
    },
    thumbnail: {
      type: String,
      default: '/images/courses/thumbs/nodejs-enterprise-apis_main.webp',
    },
    bannerImage: {
      type: String,
    },
    rating: {
      type: Number,
      default: 4.9,
    },
    reviewCount: {
      type: Number,
      default: 850,
    },
    isPopular: {
      type: Boolean,
      default: true,
      index: true,
    },
    isFeatured: {
      type: Boolean,
      default: true,
      index: true,
    },
    displayOrder: {
      type: Number,
      default: 0,
      index: true,
    },
    status: {
      type: String,
      enum: ['draft', 'published', 'archived'],
      default: 'published',
      index: true,
    },
    syllabusPdfUrl: {
      type: String,
      default: '/downloads/full-stack-web-development-syllabus.pdf',
    },
    version: {
      type: Number,
      default: 1,
    },
    publishedAt: { type: Date },
    archivedAt: { type: Date },
    createdBy: { type: String, default: 'admin' },
    updatedBy: { type: String, default: 'admin' },

    // Hero Section
    hero: {
      badge: { type: String, default: 'INDUSTRY-ACCREDITED MASTER PROGRAM • INDORE CAMPUS & ONLINE' },
      heading: { type: String },
      title: { type: String, default: 'Full Stack Web Development' },
      highlightedTitle: { type: String, default: 'with AI Engineering' },
      subheading: { type: String },
      tagline: {
        type: String,
        default:
          'Master frontend, backend, cloud deployment, and AI-assisted engineering with hands-on capstone projects guided by senior corporate architects in Indore.',
      },
      stats: [
        {
          icon: { type: String },
          title: { type: String },
          subtitle: { type: String },
        },
      ],
      mobileBadge: { type: String, default: 'TOP RATED IT COURSE INDORE' },
      mobileUrgentBanner: { type: String, default: 'Next Classroom Batch: Monday • 4 Seats Left' },
      mobileRatingText: { type: String, default: '4.9/5 from 850+ Indore Graduates' },
      mobileCards: [
        {
          icon: { type: String },
          title: { type: String },
          subtitle: { type: String },
        },
      ],
      brochurePdfUrl: { type: String, default: '/downloads/full-stack-web-development-syllabus.pdf' },
    },

    // Quick Facts
    quickFacts: [
      {
        icon: { type: String },
        label: { type: String },
        value: { type: String },
        sublabel: { type: String },
      },
    ],

    overview: {
      type: String,
      default:
        'The Full Stack Web Development Master Program is an intensive, job-oriented diploma designed from ground zero to production deployment.',
    },

    overviewCards: {
      campusHub: {
        badge: { type: String, default: 'Dual Flagship Campuses in Indore' },
        title: { type: String, default: 'Bhawarkua (HQ) & Vijay Nagar Tech Corridor' },
        description: {
          type: String,
          default:
            'Attend hands-on lab sessions at Tower Square, Bhawarkua or Scheme 54, Vijay Nagar with air-conditioned gigabit coding pods, dual-monitor workstations, and on-site architect mentoring.',
        },
        features: [{ type: String }],
      },
      learningModes: {
        badge: { type: String, default: 'Flexible Learning Modes' },
        title: { type: String, default: 'Classroom, Live Interactive Online & Hybrid' },
        description: {
          type: String,
          default:
            'Seamlessly toggle between in-person classroom labs and live 2-way online streaming. All lectures recorded in HD and uploaded to your student portal with lifetime access and cloud sandboxes.',
        },
        counsellorText: { type: String, default: 'Need help picking your mode? Talk to counsellor →' },
      },
    },

    whyLearnHeader: {
      tag: { type: String, default: 'INDUSTRY MACRO TRENDS & CAREER ROI' },
      title: { type: String, default: 'Why Master Full Stack Development in 2025?' },
      description: {
        type: String,
        default:
          'Software engineering teams in Indore, Pune, Hyderabad, and Bangalore demand versatile engineers who write clean, testable code and own the complete lifecycle from browser to cloud.',
      },
    },

    whyLearn: [
      {
        icon: { type: String },
        title: { type: String },
        description: { type: String },
        stat: { type: String },
        statLabel: { type: String },
      },
    ],

    technologies: [
      {
        icon: { type: String },
        title: { type: String },
        skills: [{ type: String }],
      },
    ],
    technologyIds: [{ type: Schema.Types.ObjectId, ref: 'Technology' }],

    roadmapHeader: {
      tag: { type: String, default: 'CURRICULUM ARCHITECTURE • ZERO TO ARCHITECT' },
      title: { type: String, default: 'Full Stack Master Program Learning Roadmap & Career Flow' },
      description: {
        type: String,
        default:
          '6 progressive transformation stages designed by enterprise software architects to take you from foundational syntax to multi-tenant cloud microservices and GenAI orchestration.',
      },
    },

    roadmap: [
      {
        step: { type: String },
        stageName: { type: String },
        title: { type: String },
        duration: { type: String },
        description: { type: String },
        skills: [{ type: String }],
      },
    ],

    curriculum: [
      {
        moduleNumber: { type: String },
        title: { type: String },
        shortTitle: { type: String },
        duration: { type: String },
        description: { type: String },
        coreSyllabus: [{ type: String }],
        handsOnLab: [{ type: String }],
        toolsUsed: [{ type: String }],
        topics: [
          {
            topicTitle: { type: String },
            description: { type: String },
            sequence: { type: Number },
            subtopics: [
              {
                title: { type: String },
                description: { type: String },
                sequence: { type: Number },
              },
            ],
          },
        ],
        sequence: { type: Number },
      },
    ],

    capstoneProjects: [
      {
        title: { type: String },
        shortTitle: { type: String },
        category: { type: String },
        deploymentBadge: { type: String },
        description: { type: String },
        architectureHighlights: [{ type: String }],
        technologies: [{ type: String }],
        image: { type: String },
        githubUrl: { type: String },
        liveDemoUrl: { type: String },
        learningOutcome: { type: String },
        sequence: { type: Number },
      },
    ],

    certification: {
      badge: { type: String, default: 'CAREER VALIDATION MILESTONE' },
      title: { type: String, default: 'Dual Recognized Certification from Programmers Point' },
      description: {
        type: String,
        default:
          'Upon completing all capstone assignments and passing the architectural panel viva, you earn an industry-verifiable certification recognized by leading IT employers.',
      },
      features: [{ type: String }],
      buttonText: { type: String, default: 'Verify Credential Sample' },
      certificateImage: { type: String, default: '' },
      isoText: { type: String, default: 'ISO 9001:2015 Certified Educational Quality Benchmark' },
      certificateRole: { type: String, default: 'Full Stack Web Development & AI Architect' },
      credentialId: { type: String, default: 'PP-FSD-2025-INDORE-VERIFIED' },
      accreditedBody: { type: String, default: 'Programmers Point Council of Engineering Faculty' },
    },

    audienceHeader: {
      tag: { type: String, default: 'WHO IS THIS FOR?' },
      title: { type: String, default: 'Who Should Join This Master Program?' },
      description: {
        type: String,
        default:
          'Designed for ambitious individuals aiming for high-impact software engineering roles in Indore, Pune, Bangalore, and remote global tech companies.',
      },
    },

    whoShouldJoin: [
      {
        icon: { type: String },
        title: { type: String },
        description: { type: String },
        badge: { type: String },
      },
    ],

    pedagogy: [
      {
        number: { type: String },
        name: { type: String },
        description: { type: String },
        highlight: { type: String },
      },
    ],

    trainer: {
      name: { type: String, default: 'Er. Chetan Sharma' },
      role: { type: String, default: 'Chief Technical Mentor & Enterprise Solution Architect' },
      experience: { type: String, default: '14+ Years in Enterprise Engineering' },
      badge: { type: String, default: 'Lead Enterprise Architect' },
      quote: {
        type: String,
        default:
          'Software engineering is not about memorizing code; it is about architectural logic, debugging instincts, and shipping real value.',
      },
      stats: [
        {
          value: { type: String },
          label: { type: String },
        },
      ],
      image: { type: String, default: '/images/faculty/mentor-chetan-sharma.webp' },
    },
    trainerIds: [{ type: Schema.Types.ObjectId, ref: 'Trainer' }],

    placement: {
      roles: [
        {
          icon: { type: String },
          title: { type: String },
          salaryRange: { type: String },
        },
      ],
      hiringPartnersCount: { type: String, default: '350+' },
      placementSupport: { type: String, default: '100% Dedicated Placement Cell' },
      hiringPartnersHeading: { type: String, default: 'Our Graduates Code at Top Tech Enterprises' },
      hiringPartnersTag: { type: String, default: 'ACTIVE RECRUITMENT PARTNERS' },
    },
    companyIds: [{ type: Schema.Types.ObjectId, ref: 'Partner' }],

    corporateOffers: {
      corporate: {
        badge: { type: String, default: 'CORPORATE UPSKILLING COHORT' },
        title: { type: String, default: 'Custom Corporate Training & Group Bootcamps' },
        desc: {
          type: String,
          default:
            'We collaborate with corporate tech teams and engineering colleges across Madhya Pradesh for customized cohort upskilling.',
        },
        highlights: [{ type: String }],
        trustedBy: { type: String, default: 'Trusted by 40+ engineering organizations' },
        buttonText: { type: String, default: 'Schedule Corporate Consultation →' },
      },
      groupDiscount: {
        badge: { type: String, default: 'COLLEGE BATCH CONCESSION' },
        title: { type: String, default: 'College Student Group Discount' },
        desc: {
          type: String,
          default: 'Form a study cohort with 2 or more classmates from your college and claim flat fee savings.',
        },
        tiers: [{ type: String }],
        instantQuoteText: { type: String, default: 'Talk to counsellor for instant discount voucher' },
        buttonText: { type: String, default: 'Claim Group Discount Voucher →' },
      },
    },

    finalCta: {
      badge: { type: String, default: 'ADMISSIONS OPEN FOR UPCOMING BATCH • SCHEME 54 & BHAWARKUA' },
      title: { type: String, default: 'Take the Next Step Towards Your High-Growth IT Career' },
      description: {
        type: String,
        default:
          'Join over 850+ successful alumni who transitioned from beginners and college students into confident full-stack software architects and engineers.',
      },
      benefits: [{ type: String }],
      formTitle: { type: String, default: 'Reserve Free Demo Pass' },
      formSubtitle: { type: String, default: 'Experience 2 days of real classroom mentoring before enrolling.' },
      formButtonText: { type: String, default: 'Claim Free 2-Day Demo Pass' },
    },

    feesAndEmi: {
      showFee: { type: Boolean, default: true },
      feeDisplayMode: { type: String, enum: ['exact', 'startingFrom', 'enquiryOnly'], default: 'exact' },
      baseFee: { type: Number, default: 45000 },
      discountedFee: { type: Number, default: 35000 },
      discountPercent: { type: Number, default: 22 },
      currency: { type: String, default: 'INR' },
      emiTenures: [
        {
          months: { type: Number },
          monthlyAmount: { type: String },
          label: { type: String },
          isDefault: { type: Boolean },
        },
      ],
      paymentPlans: [
        {
          title: { type: String },
          desc: { type: String },
          badge: { type: String },
        },
      ],
      feeInclusions: [{ type: String }],
      discountDescription: { type: String },
      feeNote: { type: String },
    },

    batches: [
      {
        campus: { type: String },
        type: { type: String },
        location: { type: String },
        seatsStatus: { type: String },
        seatsColor: { type: String },
        startDate: { type: String },
        timing: { type: String },
        tag: { type: String },
        note: { type: String },
        reserveFee: { type: String },
      },
    ],
    batchIds: [{ type: Schema.Types.ObjectId, ref: 'Batch' }],

    reviews: [
      {
        name: { type: String },
        initials: { type: String },
        batchAndRole: { type: String },
        quote: { type: String },
        rating: { type: Number, default: 5 },
      },
    ],
    reviewIds: [{ type: Schema.Types.ObjectId, ref: 'Review' }],

    faqs: [
      {
        question: { type: String },
        shortQuestion: { type: String },
        answer: { type: String },
        sequence: { type: Number },
      },
    ],

    seo: {
      metaTitle: {
        type: String,
        default: 'Full Stack Web Development Course in Indore — 100% Placement Support | Programmers Point Indore',
      },
      metaDescription: {
        type: String,
        default:
          'Join Indore’s top-rated Full Stack Web Development Master Program. Practical MERN stack, Next.js, Node.js, and cloud engineering training with guaranteed placement assistance.',
      },
      canonicalUrl: { type: String },
      ogImage: { type: String },
      keywords: [{ type: String }],
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
CourseSchema.index({ status: 1, isPopular: 1 });
CourseSchema.index({ category: 1, status: 1 });
CourseSchema.index(
  { name: 'text', tagline: 'text', overview: 'text' },
  { default_language: 'english', language_override: 'none' }
);

export const Course = mongoose.model<ICourse>('Course', CourseSchema);
