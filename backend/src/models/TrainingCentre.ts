import mongoose, { Document, Schema } from 'mongoose';
import { normalizeSlug } from '../constants/reservedSlugs.js';

export interface ITrainingCentre extends Document {
  cityId: mongoose.Types.ObjectId;
  name: string;
  slug: string;
  isHQ: boolean;
  addressLine: string;
  landmark?: string;
  pincode?: string;
  phone: string;
  email?: string;
  timings: string;
  facilities: string[];
  mapUrl?: string;
  image?: string;
  geo?: {
    lat?: number;
    lng?: number;
  };
  displayOrder: number;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

const TrainingCentreSchema = new Schema<ITrainingCentre>(
  {
    cityId: {
      type: Schema.Types.ObjectId,
      ref: 'City',
      required: [true, 'City reference is required for a training centre'],
      index: true,
    },
    name: { type: String, required: [true, 'Centre name is required'], trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    isHQ: { type: Boolean, default: false },
    addressLine: { type: String, required: [true, 'Physical street address is required'], trim: true },
    landmark: { type: String, trim: true },
    pincode: { type: String, trim: true },
    phone: { type: String, default: '+91 93407 85115', trim: true },
    email: { type: String, default: 'info@programmerspoint.in', trim: true },
    timings: { type: String, default: 'Mon – Sat: 8:00 AM – 9:00 PM', trim: true },
    facilities: [{ type: String, trim: true }],
    mapUrl: { type: String, trim: true },
    image: { type: String, trim: true },
    geo: {
      lat: { type: Number },
      lng: { type: Number },
    },
    displayOrder: { type: Number, default: 0, index: true },
    status: { type: String, enum: ['active', 'inactive'], default: 'active', index: true },
  },
  { timestamps: true }
);

TrainingCentreSchema.pre('validate', function () {
  if (this.slug) {
    this.slug = normalizeSlug(this.slug);
  } else if (this.name) {
    this.slug = normalizeSlug(this.name);
  }
});

TrainingCentreSchema.index({ cityId: 1, status: 1, displayOrder: 1 });

export const TrainingCentre = mongoose.model<ITrainingCentre>('TrainingCentre', TrainingCentreSchema);
