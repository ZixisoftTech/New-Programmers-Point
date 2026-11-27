import mongoose, { Document, Schema } from 'mongoose';

export interface IReview extends Document {
  name: string;
  initials: string;
  batchAndRole: string;
  role?: string;
  company?: string;
  courseName?: string;
  courseId?: mongoose.Types.ObjectId;
  quote: string;
  rating: number;
  avatarUrl?: string;
  displayOrder: number;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

const ReviewSchema = new Schema<IReview>(
  {
    name: { type: String, required: true, trim: true },
    initials: { type: String, required: true, trim: true },
    batchAndRole: { type: String, required: true, trim: true },
    role: { type: String, trim: true },
    company: { type: String, trim: true },
    courseName: { type: String, trim: true },
    courseId: { type: Schema.Types.ObjectId, ref: 'Course' },
    quote: { type: String, required: true, trim: true },
    rating: { type: Number, default: 5, min: 1, max: 5 },
    avatarUrl: { type: String, trim: true },
    displayOrder: { type: Number, default: 0, index: true },
    status: { type: String, enum: ['active', 'inactive'], default: 'active', index: true },
  },
  { timestamps: true }
);

export const Review = mongoose.model<IReview>('Review', ReviewSchema);
