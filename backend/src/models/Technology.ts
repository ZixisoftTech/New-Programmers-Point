import mongoose, { Document, Schema } from 'mongoose';

export interface ITechnology extends Document {
  name: string;
  category: string;
  icon?: string;
  image?: string;
  displayOrder: number;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

const TechnologySchema = new Schema<ITechnology>(
  {
    name: { type: String, required: true, trim: true, unique: true },
    category: { type: String, required: true, trim: true, index: true },
    icon: { type: String, default: 'code', trim: true },
    image: { type: String, trim: true },
    displayOrder: { type: Number, default: 0, index: true },
    status: { type: String, enum: ['active', 'inactive'], default: 'active', index: true },
  },
  { timestamps: true }
);

export const Technology = mongoose.model<ITechnology>('Technology', TechnologySchema);
