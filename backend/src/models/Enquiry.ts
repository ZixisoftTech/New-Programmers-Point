import mongoose, { Document, Schema } from 'mongoose';

export interface IEnquiry extends Document {
  leadId: string;
  fullName: string;
  mobile: string;
  email?: string;
  course: string;
  intention: 'demo' | 'fees' | 'counselling' | 'corporate' | 'general' | 'syllabus';
  learningMode: 'classroom' | 'online' | 'hybrid';
  graduationYear?: string;
  landingPage?: string;
  sourceUrl?: string;
  courseId?: mongoose.Types.ObjectId;
  cityId?: mongoose.Types.ObjectId;
  courseCityMappingId?: mongoose.Types.ObjectId;
  trainingCentreId?: mongoose.Types.ObjectId;
  deliveryMode?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  ipAddress?: string;
  userAgent?: string;
  emailNotificationSent: boolean;
  status: 'new' | 'contacted' | 'demo_scheduled' | 'enrolled' | 'closed';
  remarks?: string;
  createdAt: Date;
  updatedAt: Date;
}

const EnquirySchema = new Schema<IEnquiry>(
  {
    leadId: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
    },
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    mobile: {
      type: String,
      required: [true, 'Mobile number is required'],
      trim: true,
      index: true,
      match: [/^[6-9]\d{9}$/, 'Please provide a valid 10-digit Indian mobile number'],
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email address'],
    },
    course: {
      type: String,
      required: [true, 'Course interest is required'],
      trim: true,
      index: true,
    },
    intention: {
      type: String,
      enum: ['demo', 'fees', 'counselling', 'corporate', 'general', 'syllabus'],
      default: 'demo',
      index: true,
    },
    learningMode: {
      type: String,
      enum: ['classroom', 'online', 'hybrid'],
      default: 'classroom',
    },
    graduationYear: {
      type: String,
      trim: true,
    },
    landingPage: {
      type: String,
      trim: true,
    },
    sourceUrl: {
      type: String,
      trim: true,
    },
    courseId: {
      type: Schema.Types.ObjectId,
      ref: 'Course',
      index: true,
    },
    cityId: {
      type: Schema.Types.ObjectId,
      ref: 'City',
      index: true,
    },
    courseCityMappingId: {
      type: Schema.Types.ObjectId,
      ref: 'CourseCityMapping',
      index: true,
    },
    trainingCentreId: {
      type: Schema.Types.ObjectId,
      ref: 'TrainingCentre',
    },
    deliveryMode: {
      type: String,
      trim: true,
    },
    utmSource: {
      type: String,
      trim: true,
    },
    utmMedium: {
      type: String,
      trim: true,
    },
    utmCampaign: {
      type: String,
      trim: true,
    },
    ipAddress: {
      type: String,
      trim: true,
    },
    userAgent: {
      type: String,
      trim: true,
    },
    emailNotificationSent: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'demo_scheduled', 'enrolled', 'closed'],
      default: 'new',
      index: true,
    },
    remarks: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound indexes for CRM lookups and rate check
EnquirySchema.index({ mobile: 1, createdAt: -1 });
EnquirySchema.index({ status: 1, createdAt: -1 });

export const Enquiry = mongoose.model<IEnquiry>('Enquiry', EnquirySchema);
