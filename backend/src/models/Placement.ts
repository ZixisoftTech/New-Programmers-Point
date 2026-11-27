import mongoose, { Document, Schema } from 'mongoose';

export interface IPlacement extends Document {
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
  createdAt: Date;
  updatedAt: Date;
}

const PlacementSchema = new Schema<IPlacement>(
  {
    studentName: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    packageLPA: { type: String, trim: true },
    studentPhoto: { type: String, required: true },
    course: { type: String, required: true },
    tag: { type: String, default: 'Tech' },
    testimonial: { type: String, required: true },
    displayOrder: { type: Number, default: 0, index: true },
    status: { type: String, enum: ['active', 'inactive'], default: 'active', index: true },
  },
  { timestamps: true }
);

export const Placement = mongoose.model<IPlacement>('Placement', PlacementSchema);
