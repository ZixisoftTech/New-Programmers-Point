import mongoose, { Document, Schema } from 'mongoose';

export interface ITrainerStat {
  value: string;
  label: string;
}

export interface ITrainer extends Document {
  name: string;
  role: string;
  stack?: string;
  experience: string;
  badge: string;
  quote?: string;
  bio?: string;
  stats: ITrainerStat[];
  image: string;
  isLeadTrainer?: boolean;
  studentsTrained?: number;
  rating?: number;
  displayOrder: number;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

const TrainerSchema = new Schema<ITrainer>(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, default: 'Principal Technical Mentor', trim: true },
    stack: { type: String, default: 'Full Stack & Cloud Architecture', trim: true },
    experience: { type: String, default: '5+ Years Experience', trim: true },
    badge: { type: String, default: 'Lead Enterprise Architect' },
    quote: { type: String, default: 'Passionate mentor shaping production-ready engineers.', trim: true },
    bio: { type: String, default: 'Passionate mentor shaping production-ready engineers.', trim: true },
    stats: [
      {
        value: { type: String, default: '10+' },
        label: { type: String, default: 'Years Exp' },
      },
    ],
    image: { type: String, default: '/images/trainer-lead.png', trim: true },
    isLeadTrainer: { type: Boolean, default: false },
    studentsTrained: { type: Number, default: 2500 },
    rating: { type: Number, default: 4.9 },
    displayOrder: { type: Number, default: 0, index: true },
    status: { type: String, enum: ['active', 'inactive'], default: 'active', index: true },
  },
  { timestamps: true }
);

TrainerSchema.pre('save', function () {
  if (this.bio && !this.quote) this.quote = this.bio;
  if (this.quote && !this.bio) this.bio = this.quote;
});

export const Trainer = mongoose.model<ITrainer>('Trainer', TrainerSchema);
