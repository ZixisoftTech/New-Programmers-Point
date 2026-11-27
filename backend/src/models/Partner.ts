import mongoose, { Document, Schema } from 'mongoose';

export interface IPartner extends Document {
  name?: string;
  companyName: string;
  logoText: string;
  logoUrl?: string;
  tier: 'top_tier' | 'regular';
  courseId?: mongoose.Types.ObjectId;
  courseName?: string;
  displayOrder: number;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

const PartnerSchema = new Schema<IPartner>(
  {
    name: { type: String, trim: true },
    companyName: { type: String, required: true, trim: true, unique: true },
    logoText: { type: String, default: 'PARTNER' },
    logoUrl: { type: String, trim: true },
    tier: { type: String, enum: ['top_tier', 'regular'], default: 'regular' },
    courseId: { type: Schema.Types.ObjectId, ref: 'Course' },
    courseName: { type: String, trim: true },
    displayOrder: { type: Number, default: 0, index: true },
    status: { type: String, enum: ['active', 'inactive'], default: 'active', index: true },
  },
  { timestamps: true }
);

PartnerSchema.pre('save', function () {
  if (this.name && !this.companyName) this.companyName = this.name;
  if (this.companyName && !this.name) this.name = this.companyName;
});

export const Partner = mongoose.model<IPartner>('Partner', PartnerSchema);
