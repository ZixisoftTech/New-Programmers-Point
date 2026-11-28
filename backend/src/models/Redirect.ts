import mongoose, { Document, Schema } from 'mongoose';

export interface IRedirect extends Document {
  fromPath: string;
  toPath?: string;
  statusCode: 301 | 302 | 410;
  isActive: boolean;
  note?: string;
  hits: number;
  createdAt: Date;
  updatedAt: Date;
}

function normalizeRoutePath(p: string): string {
  const trimmed = p.trim();
  if (!trimmed) return '/';
  let pathOnly = trimmed.replace(/^https?:\/\/[^/]+/i, '');
  if (!pathOnly.startsWith('/')) pathOnly = `/${pathOnly}`;
  if (pathOnly.length > 1 && pathOnly.endsWith('/')) {
    pathOnly = pathOnly.slice(0, -1);
  }
  return pathOnly.toLowerCase();
}

const RedirectSchema = new Schema<IRedirect>(
  {
    fromPath: {
      type: String,
      required: [true, 'Source path is required'],
      unique: true,
      trim: true,
      index: true,
    },
    toPath: {
      type: String,
      trim: true,
    },
    statusCode: {
      type: Number,
      enum: [301, 302, 410],
      default: 301,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    note: { type: String, trim: true },
    hits: { type: Number, default: 0 },
  },
  { timestamps: true }
);

RedirectSchema.pre('validate', function () {
  if (this.fromPath) {
    this.fromPath = normalizeRoutePath(this.fromPath);
  }
  if (this.statusCode !== 410 && this.toPath && !this.toPath.startsWith('http')) {
    this.toPath = normalizeRoutePath(this.toPath);
  }
});

export const Redirect = mongoose.model<IRedirect>('Redirect', RedirectSchema);
