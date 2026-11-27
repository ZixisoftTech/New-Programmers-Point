import mongoose, { Document, Schema } from 'mongoose';

export interface IBatch extends Document {
  courseId?: mongoose.Types.ObjectId;
  name: string;
  title?: string;
  days: string;
  scheduleType?: string;
  timing: string;
  timeSlot?: string;
  startDate: string;
  campus?: string;
  location?: string;
  type?: string;
  mode: 'classroom' | 'online' | 'hybrid';
  seatsStatus: string;
  seatsColor: string;
  totalSeats: number;
  availableSeats: number;
  tag: string;
  note?: string;
  reserveFee: string;
  displayOrder: number;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

const BatchSchema = new Schema<IBatch>(
  {
    courseId: { type: Schema.Types.ObjectId, ref: 'Course', index: true },
    name: { type: String, required: true, trim: true },
    title: { type: String, trim: true },
    days: { type: String, default: 'Mon–Fri', trim: true },
    scheduleType: { type: String, default: 'Regular Weekday Track (Mon–Fri)', trim: true },
    timing: { type: String, required: true, default: '08:30 AM – 10:30 AM', trim: true },
    timeSlot: { type: String, default: '08:30 AM – 10:30 AM', trim: true },
    startDate: { type: String, required: true, default: 'Upcoming Monday', trim: true },
    campus: { type: String, default: 'Indore Bhawarkua HQ', trim: true },
    location: { type: String, default: 'Bhawarkua HQ / Online', trim: true },
    type: { type: String, default: 'Regular Weekday Track', trim: true },
    mode: { type: String, enum: ['classroom', 'online', 'hybrid'], default: 'hybrid' },
    seatsStatus: { type: String, default: 'Filling Fast' },
    seatsColor: { type: String, default: 'text-brand-red bg-rose-50 border-rose-200' },
    totalSeats: { type: Number, default: 25 },
    availableSeats: { type: Number, default: 8 },
    tag: { type: String, default: 'Upcoming Batch' },
    note: { type: String, trim: true },
    reserveFee: { type: String, default: '₹1,000' },
    displayOrder: { type: Number, default: 0, index: true },
    status: { type: String, enum: ['active', 'inactive'], default: 'active', index: true },
  },
  { timestamps: true }
);

// Pre-save hook to keep redundant fields in sync
BatchSchema.pre('save', function () {
  if (this.name && !this.title) this.title = this.name;
  if (this.title && !this.name) this.name = this.title;
  if (this.timing && !this.timeSlot) this.timeSlot = this.timing;
  if (this.timeSlot && !this.timing) this.timing = this.timeSlot;
  if (this.days && !this.scheduleType) this.scheduleType = this.days;
  if (this.scheduleType && !this.days) this.days = this.scheduleType;
  if (this.campus && !this.location) this.location = this.campus;
  if (this.location && !this.campus) this.campus = this.location;
});

export const Batch = mongoose.model<IBatch>('Batch', BatchSchema);
