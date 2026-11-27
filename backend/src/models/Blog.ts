import mongoose, { Document, Schema } from 'mongoose';

export interface IBlog extends Document {
  slug: string;
  title: string;
  category: string;
  snippet: string;
  content: string;
  author: string;
  readTime: string;
  publishedDate: string;
  coverImage: string;
  status: 'published' | 'draft';
  createdAt: Date;
  updatedAt: Date;
}

const BlogSchema = new Schema<IBlog>(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    category: { type: String, required: true },
    snippet: { type: String, required: true },
    content: { type: String, required: true },
    author: { type: String, default: 'Programmers Point Technical Team' },
    readTime: { type: String, default: '5 min read' },
    publishedDate: { type: String, required: true },
    coverImage: { type: String, required: true },
    status: { type: String, enum: ['published', 'draft'], default: 'published', index: true },
  },
  { timestamps: true }
);

export const Blog = mongoose.model<IBlog>('Blog', BlogSchema);
