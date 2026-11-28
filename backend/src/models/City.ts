import mongoose, { Document, Schema } from 'mongoose';
import { isReservedCitySlug, normalizeSlug } from '../constants/reservedSlugs.js';

export type SeoIndexingState = 'draft' | 'published_index' | 'published_noindex' | 'archived';

export interface ICityFAQ {
  question: string;
  answer: string;
  sequence?: number;
}

export interface ICity extends Document {
  name: string;
  slug: string;
  state: string;
  country: string;
  isPriority: boolean;
  displayOrder: number;
  offlineAvailable: boolean;
  onlineAvailable: boolean;
  introHeading?: string;
  introduction: string;
  highlights: string[];
  whyLearnHere?: string;
  localTrainerIds: mongoose.Types.ObjectId[];
  localReviewIds: mongoose.Types.ObjectId[];
  localBatchIds: mongoose.Types.ObjectId[];
  faqs: ICityFAQ[];
  seo: {
    metaTitle: string;
    metaDescription: string;
    h1: string;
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

const CitySchema = new Schema<ICity>(
  {
    name: { type: String, required: [true, 'City name is required'], trim: true },
    slug: {
      type: String,
      required: [true, 'City slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
      validate: {
        validator: function (val: string) {
          return !isReservedCitySlug(val);
        },
        message: 'This slug is reserved by the application and cannot be used as a city slug.',
      },
    },
    state: { type: String, required: [true, 'State is required'], trim: true },
    country: { type: String, default: 'India', trim: true },
    isPriority: { type: Boolean, default: false, index: true },
    displayOrder: { type: Number, default: 0, index: true },
    offlineAvailable: { type: Boolean, default: false },
    onlineAvailable: { type: Boolean, default: true },
    introHeading: { type: String, trim: true },
    introduction: { type: String, default: '', trim: true },
    highlights: [{ type: String, trim: true }],
    whyLearnHere: { type: String, trim: true },
    localTrainerIds: [{ type: Schema.Types.ObjectId, ref: 'Trainer' }],
    localReviewIds: [{ type: Schema.Types.ObjectId, ref: 'Review' }],
    localBatchIds: [{ type: Schema.Types.ObjectId, ref: 'Batch' }],
    faqs: [
      {
        question: { type: String, required: true, trim: true },
        answer: { type: String, required: true, trim: true },
        sequence: { type: Number, default: 0 },
      },
    ],
    seo: {
      metaTitle: { type: String, trim: true, default: '' },
      metaDescription: { type: String, trim: true, default: '' },
      h1: { type: String, trim: true, default: '' },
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

CitySchema.pre('validate', function () {
  if (this.slug) {
    this.slug = normalizeSlug(this.slug);
  } else if (this.name) {
    this.slug = normalizeSlug(this.name);
  }
});

CitySchema.pre('save', function () {
  if (this.status === 'published' && !this.publishedAt) {
    this.publishedAt = new Date();
  }
  if (!this.seo) {
    this.seo = {
      metaTitle: '',
      metaDescription: '',
      h1: '',
      keywords: [],
      indexingState: 'draft',
    };
  }
  // Keep indexingState and robots aligned with status
  if (this.status === 'draft') {
    this.seo.indexingState = 'draft';
    this.seo.robots = 'noindex, nofollow';
  } else if (this.status === 'archived') {
    this.seo.indexingState = 'archived';
    this.seo.robots = 'noindex, nofollow';
  } else if (this.status === 'published') {
    if (this.seo.indexingState === 'draft' || this.seo.indexingState === 'archived') {
      // Only default to published_index if introduction has meaningful content (>= 40 chars)
      this.seo.indexingState =
        this.introduction && this.introduction.trim().length >= 40
          ? 'published_index'
          : 'published_noindex';
    }
    this.seo.robots =
      this.seo.indexingState === 'published_index' ? 'index, follow' : 'noindex, follow';
  }
});

CitySchema.index({ status: 1, isPriority: -1, displayOrder: 1 });

export const City = mongoose.model<ICity>('City', CitySchema);
