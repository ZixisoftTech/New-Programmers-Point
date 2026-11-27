import mongoose, { Document, Schema } from 'mongoose';

export interface ISubcategory {
  _id?: mongoose.Types.ObjectId;
  name: string;
  slug: string;
  description?: string;
  directCourseLink?: string;
  attachedCourseId?: mongoose.Types.ObjectId;
  displayOrder?: number;
}

export interface ICategory extends Document {
  name: string;
  slug: string;
  description?: string;
  directCourseLink?: string;
  attachedCourseId?: mongoose.Types.ObjectId;
  subcategories: ISubcategory[];
  displayOrder: number;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

const SubcategorySchema = new Schema<ISubcategory>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    directCourseLink: { type: String, trim: true },
    attachedCourseId: { type: Schema.Types.ObjectId, ref: 'Course' },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const CategorySchema = new Schema<ICategory>(
  {
    name: { type: String, required: true, trim: true, unique: true },
    slug: { type: String, required: true, trim: true, unique: true, index: true },
    description: { type: String, trim: true },
    directCourseLink: { type: String, trim: true },
    attachedCourseId: { type: Schema.Types.ObjectId, ref: 'Course' },
    subcategories: [SubcategorySchema],
    displayOrder: { type: Number, default: 0, index: true },
    status: { type: String, enum: ['active', 'inactive'], default: 'active', index: true },
  },
  { timestamps: true }
);

export const Category = mongoose.model<ICategory>('Category', CategorySchema);
