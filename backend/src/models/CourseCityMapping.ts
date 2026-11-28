import mongoose, { Document, Schema } from 'mongoose';
import { SeoIndexingState } from './City.js';

export interface ICourseCityFAQ {
  question: string;
  answer: string;
  sequence?: number;
}

export interface ICourseCityMapping extends Document {
  courseId: mongoose.Types.ObjectId;
  cityId: mongoose.Types.ObjectId;
  deliveryMode: 'offline' | 'online' | 'hybrid';
  offlineAvailable: boolean;
  onlineAvailable: boolean;
  centreIds: mongoose.Types.ObjectId[];
  batchIds: mongoose.Types.ObjectId[];
  localTrainerIds: mongoose.Types.ObjectId[];
  localReviewIds: mongoose.Types.ObjectId[];
  localIntroduction?: string;
  deliveryDetails?: string;
  ctaText?: string;
  localFaqs: ICourseCityFAQ[];
  useCustomFee: boolean;
  feeOverride?: {
    showFee?: boolean;
    feeDisplayMode?: 'exact' | 'startingFrom' | 'enquiryOnly';
    baseFee?: number;
    discountedFee?: number;
    currency?: string;
    feeNote?: string;
  };
  seo: {
    metaTitle?: string;
    metaDescription?: string;
    h1?: string;
    canonicalUrl?: string;
    ogImage?: string;
    robots?: string;
    keywords: string[];
    indexingState: SeoIndexingState;
  };
  status: 'draft' | 'published' | 'archived';
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const CourseCityMappingSchema = new Schema<ICourseCityMapping>(
  {
    courseId: {
      type: Schema.Types.ObjectId,
      ref: 'Course',
      required: [true, 'Course ObjectId is required'],
      index: true,
    },
    cityId: {
      type: Schema.Types.ObjectId,
      ref: 'City',
      required: [true, 'City ObjectId is required'],
      index: true,
    },
    deliveryMode: {
      type: String,
      enum: ['offline', 'online', 'hybrid'],
      default: 'online',
    },
    offlineAvailable: { type: Boolean, default: false },
    onlineAvailable: { type: Boolean, default: true },
    centreIds: [{ type: Schema.Types.ObjectId, ref: 'TrainingCentre' }],
    batchIds: [{ type: Schema.Types.ObjectId, ref: 'Batch' }],
    localTrainerIds: [{ type: Schema.Types.ObjectId, ref: 'Trainer' }],
    localReviewIds: [{ type: Schema.Types.ObjectId, ref: 'Review' }],
    localIntroduction: { type: String, trim: true },
    deliveryDetails: { type: String, trim: true },
    ctaText: { type: String, trim: true },
    localFaqs: [
      {
        question: { type: String, required: true, trim: true },
        answer: { type: String, required: true, trim: true },
        sequence: { type: Number, default: 0 },
      },
    ],
    useCustomFee: { type: Boolean, default: false },
    feeOverride: {
      showFee: { type: Boolean, default: true },
      feeDisplayMode: { type: String, enum: ['exact', 'startingFrom', 'enquiryOnly'], default: 'exact' },
      baseFee: { type: Number },
      discountedFee: { type: Number },
      currency: { type: String, default: 'INR' },
      feeNote: { type: String, trim: true },
    },
    seo: {
      metaTitle: { type: String, trim: true },
      metaDescription: { type: String, trim: true },
      h1: { type: String, trim: true },
      canonicalUrl: { type: String, trim: true },
      ogImage: { type: String, trim: true },
      robots: { type: String, trim: true, default: 'index, follow' },
      keywords: [{ type: String, trim: true }],
      indexingState: {
        type: String,
        enum: ['draft', 'published_index', 'published_noindex', 'archived'],
        default: 'draft',
        index: true,
      },
    },
    status: {
      type: String,
      enum: ['draft', 'published', 'archived'],
      default: 'draft',
      index: true,
    },
    publishedAt: { type: Date },
  },
  { timestamps: true }
);

// Strictly prevent duplicate course-city mappings
CourseCityMappingSchema.index({ courseId: 1, cityId: 1 }, { unique: true });
CourseCityMappingSchema.index({ cityId: 1, status: 1 });
CourseCityMappingSchema.index({ status: 1, 'seo.indexingState': 1 });

CourseCityMappingSchema.pre('save', function () {
  // Align availability flags with deliveryMode
  if (this.deliveryMode === 'online') {
    this.onlineAvailable = true;
    this.offlineAvailable = false;
    this.centreIds = [];
  } else if (this.deliveryMode === 'offline') {
    this.offlineAvailable = true;
    this.onlineAvailable = false;
  } else if (this.deliveryMode === 'hybrid') {
    this.offlineAvailable = true;
    this.onlineAvailable = true;
  }

  if (this.status === 'published' && !this.publishedAt) {
    this.publishedAt = new Date();
  }

  if (!this.seo) {
    this.seo = { keywords: [], indexingState: 'draft' };
  }

  if (this.status === 'draft') {
    this.seo.indexingState = 'draft';
    this.seo.robots = 'noindex, nofollow';
  } else if (this.status === 'archived') {
    this.seo.indexingState = 'archived';
    this.seo.robots = 'noindex, nofollow';
  } else if (this.status === 'published') {
    if (this.seo.indexingState === 'draft' || this.seo.indexingState === 'archived') {
      this.seo.indexingState = 'published_noindex';
    }
    this.seo.robots =
      this.seo.indexingState === 'published_index' ? 'index, follow' : 'noindex, follow';
  }
});

export const CourseCityMapping = mongoose.model<ICourseCityMapping>(
  'CourseCityMapping',
  CourseCityMappingSchema
);
