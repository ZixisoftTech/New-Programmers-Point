import { Response, NextFunction } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { AuthenticatedRequest } from '../middlewares/auth.js';
import { Category } from '../models/Category.js';
import { Technology } from '../models/Technology.js';
import { Trainer } from '../models/Trainer.js';
import { Batch } from '../models/Batch.js';
import { Review } from '../models/Review.js';
import { Partner } from '../models/Partner.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../../..');
const backendUploadDir = path.resolve(projectRoot, 'backend/public/uploads');
const frontendUploadDir = path.resolve(projectRoot, 'frontend/public/uploads');

// Ensure upload directories exist
for (const dir of [backendUploadDir, frontendUploadDir]) {
  try {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  } catch (e) {
    // Ignore if path not found
  }
}

// ==================== IMAGE / FILE UPLOAD ====================
export const handleAdminUpload = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { data, filename } = req.body;
    if (!data) {
      res.status(400).json({ success: false, message: 'No image data provided' });
      return;
    }

    // Direct URL check
    if (typeof data === 'string' && (data.startsWith('http://') || data.startsWith('https://') || data.startsWith('/images/'))) {
      res.json({ success: true, url: data });
      return;
    }

    // Match Base64 data URI
    const matches = data.match(/^data:([A-Za-z0-9\-+\/]+);base64,(.+)$/);
    if (!matches || matches.length !== 3) {
      res.status(400).json({ success: false, message: 'Invalid base64 file data URI' });
      return;
    }

    const mime = matches[1].toLowerCase();
    let ext = 'png';
    if (mime.includes('jpeg') || mime.includes('jpg')) ext = 'jpg';
    else if (mime.includes('svg')) ext = 'svg';
    else if (mime.includes('webp')) ext = 'webp';
    else if (mime.includes('gif')) ext = 'gif';
    else if (mime.includes('pdf')) ext = 'pdf';

    const safeBaseName = (filename || 'upload').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 30);
    const uniqueFileName = `${Date.now()}-${safeBaseName}.${ext}`;
    const buffer = Buffer.from(matches[2], 'base64');

    // Save to backend public uploads
    try {
      fs.writeFileSync(path.join(backendUploadDir, uniqueFileName), buffer);
    } catch (e) {
      console.error('Backend upload dir write error:', e);
    }

    // Mirror to frontend public uploads for instant Next.js serving
    try {
      fs.writeFileSync(path.join(frontendUploadDir, uniqueFileName), buffer);
    } catch (e) {
      console.error('Frontend upload dir write error:', e);
    }

    const publicUrl = `/uploads/${uniqueFileName}`;
    res.status(201).json({ success: true, url: publicUrl });
  } catch (err) {
    next(err);
  }
};

// ==================== CATEGORIES ====================
export const listCategories = async (_req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const categories = await Category.find()
      .populate('attachedCourseId', 'name slug')
      .populate('subcategories.attachedCourseId', 'name slug')
      .sort({ displayOrder: 1, name: 1 });
    res.json({ success: true, data: categories });
  } catch (err) {
    next(err);
  }
};

export const createCategory = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { name, slug, description, displayOrder, directCourseLink, attachedCourseId, subcategories } = req.body;
    const cat = await Category.create({
      name,
      slug: slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      description,
      displayOrder: displayOrder || 0,
      directCourseLink,
      attachedCourseId,
      subcategories: Array.isArray(subcategories) ? subcategories : [],
    });
    res.status(201).json({ success: true, data: cat });
  } catch (err) {
    next(err);
  }
};

export const updateCategory = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const cat = await Category.findByIdAndUpdate(id, req.body, { new: true });
    res.json({ success: true, data: cat });
  } catch (err) {
    next(err);
  }
};

export const deleteCategory = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    await Category.findByIdAndDelete(id);
    res.json({ success: true, message: 'Category deleted' });
  } catch (err) {
    next(err);
  }
};

// ==================== TECHNOLOGIES ====================
export const listTechnologies = async (_req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const techs = await Technology.find().sort({ category: 1, displayOrder: 1, name: 1 });
    res.json({ success: true, data: techs });
  } catch (err) {
    next(err);
  }
};

export const createTechnology = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { name, category, icon, image, status, displayOrder } = req.body;
    const tech = await Technology.create({
      name,
      category: category || 'General',
      icon: icon || 'terminal',
      image: image || undefined,
      status: status || 'active',
      displayOrder: displayOrder || 0,
    });
    res.status(201).json({ success: true, data: tech });
  } catch (err) {
    next(err);
  }
};

export const updateTechnology = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const tech = await Technology.findByIdAndUpdate(id, req.body, { new: true });
    res.json({ success: true, data: tech });
  } catch (err) {
    next(err);
  }
};

export const deleteTechnology = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    await Technology.findByIdAndDelete(id);
    res.json({ success: true, message: 'Technology deleted' });
  } catch (err) {
    next(err);
  }
};

// ==================== TRAINERS ====================
export const listTrainers = async (_req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const trainers = await Trainer.find().sort({ isLeadTrainer: -1, displayOrder: 1, createdAt: -1 });
    res.json({ success: true, data: trainers });
  } catch (err) {
    next(err);
  }
};

export const createTrainer = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { name, role, stack, experience, badge, bio, quote, image, pic, stats, isLeadTrainer, studentsTrained, rating, status, displayOrder } = req.body;
    const expText = experience || '5+ Years Experience';
    const trainer = await Trainer.create({
      name,
      role: role || stack || 'Senior Technical Mentor',
      stack: stack || role || 'Full Stack & Cloud Architecture',
      experience: expText,
      badge: badge || 'Lead Enterprise Architect',
      bio: bio || quote || 'Passionate mentor shaping production-ready engineers.',
      quote: quote || bio || 'Passionate mentor shaping production-ready engineers.',
      image: image || pic || '/images/trainer-lead.png',
      isLeadTrainer: Boolean(isLeadTrainer),
      studentsTrained: studentsTrained || 2500,
      rating: rating || 4.9,
      stats: Array.isArray(stats) && stats.length > 0 ? stats : [
        { value: expText.split(' ')[0] || '10+', label: 'Industry Exp' },
        { value: `${studentsTrained || 2500}+`, label: 'Alumni' },
        { value: `${rating || 4.9}/5`, label: 'Rating' },
      ],
      status: status || 'active',
      displayOrder: displayOrder || 0,
    });
    res.status(201).json({ success: true, data: trainer });
  } catch (err) {
    next(err);
  }
};

export const updateTrainer = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const body = { ...req.body };
    if (body.pic && !body.image) body.image = body.pic;
    if (body.bio && !body.quote) body.quote = body.bio;
    if (body.quote && !body.bio) body.bio = body.quote;
    if (body.stack && !body.role) body.role = body.stack;
    const trainer = await Trainer.findByIdAndUpdate(id, body, { new: true });
    res.json({ success: true, data: trainer });
  } catch (err) {
    next(err);
  }
};

export const deleteTrainer = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    await Trainer.findByIdAndDelete(id);
    res.json({ success: true, message: 'Trainer deleted' });
  } catch (err) {
    next(err);
  }
};

// ==================== BATCHES ====================
export const listBatches = async (_req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const batches = await Batch.find().populate('courseId', 'name slug').sort({ displayOrder: 1, createdAt: -1 });
    res.json({ success: true, data: batches });
  } catch (err) {
    next(err);
  }
};

export const createBatch = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const {
      name,
      title,
      timing,
      timeSlot,
      days,
      scheduleType,
      startDate,
      campus,
      location,
      mode,
      type,
      seatsStatus,
      seatsColor,
      totalSeats,
      availableSeats,
      tag,
      note,
      reserveFee,
      status,
      displayOrder,
      courseId,
    } = req.body;

    const effectiveTitle = title || name || 'New Batch';
    const effectiveTiming = timing || timeSlot || '08:30 AM – 10:30 AM';
    const effectiveDays = days || scheduleType || 'Mon–Fri';

    const batch = await Batch.create({
      name: effectiveTitle,
      title: effectiveTitle,
      timing: effectiveTiming,
      timeSlot: effectiveTiming,
      days: effectiveDays,
      scheduleType: effectiveDays,
      startDate: startDate || 'Upcoming Monday',
      campus: campus || location || 'Indore Bhawarkua HQ',
      location: location || campus || 'Bhawarkua HQ / Online',
      type: type || effectiveDays,
      mode: mode || 'hybrid',
      seatsStatus: seatsStatus || 'Filling Fast',
      seatsColor: seatsColor || 'text-brand-red bg-rose-50 border-rose-200',
      totalSeats: totalSeats || 25,
      availableSeats: availableSeats || 8,
      tag: tag || 'Upcoming Batch',
      note: note || undefined,
      reserveFee: reserveFee || '₹1,000 to hold seat',
      status: status || 'active',
      displayOrder: displayOrder || 0,
      courseId: courseId || undefined,
    });
    res.status(201).json({ success: true, data: batch });
  } catch (err) {
    next(err);
  }
};

export const updateBatch = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const body = { ...req.body };
    if (body.name && !body.title) body.title = body.name;
    if (body.title && !body.name) body.name = body.title;
    if (body.timing && !body.timeSlot) body.timeSlot = body.timing;
    if (body.timeSlot && !body.timing) body.timing = body.timeSlot;
    if (body.days && !body.scheduleType) body.scheduleType = body.days;
    if (body.scheduleType && !body.days) body.days = body.scheduleType;
    if (body.campus && !body.location) body.location = body.campus;
    if (body.location && !body.campus) body.campus = body.location;

    const batch = await Batch.findByIdAndUpdate(id, body, { new: true });
    res.json({ success: true, data: batch });
  } catch (err) {
    next(err);
  }
};

export const deleteBatch = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    await Batch.findByIdAndDelete(id);
    res.json({ success: true, message: 'Batch deleted' });
  } catch (err) {
    next(err);
  }
};

// ==================== REVIEWS ====================
export const listReviews = async (_req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const reviews = await Review.find().populate('courseId', 'name slug').sort({ displayOrder: 1, createdAt: -1 });
    res.json({ success: true, data: reviews });
  } catch (err) {
    next(err);
  }
};

export const createReview = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { name, quote, rating, role, company, designation, batchAndRole, status, displayOrder, courseId, courseName } = req.body;
    const effectiveRole = role || designation || 'Software Engineer';
    const effectiveCompany = company || 'Top IT Firm';
    const effectiveBatchRole = batchAndRole || `${effectiveRole} at ${effectiveCompany}`;
    const initials = name
      ? name.trim().split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase()
      : 'AL';

    const review = await Review.create({
      name: name || 'Anonymous Student',
      quote: quote || 'Great practical course and mentor guidance.',
      rating: Number(rating) || 5,
      role: effectiveRole,
      company: effectiveCompany,
      batchAndRole: effectiveBatchRole,
      initials,
      status: status || 'active',
      displayOrder: displayOrder || 0,
      courseId: courseId || undefined,
      courseName: courseName || undefined,
    });
    res.status(201).json({ success: true, data: review });
  } catch (err) {
    next(err);
  }
};

export const updateReview = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const body = { ...req.body };
    if (body.designation && !body.role) body.role = body.designation;
    if (body.role && !body.batchAndRole) body.batchAndRole = `${body.role} at ${body.company || 'Enterprise'}`;
    const review = await Review.findByIdAndUpdate(id, body, { new: true }).populate('courseId', 'name slug');
    res.json({ success: true, data: review });
  } catch (err) {
    next(err);
  }
};

export const deleteReview = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    await Review.findByIdAndDelete(id);
    res.json({ success: true, message: 'Review deleted' });
  } catch (err) {
    next(err);
  }
};

// ==================== PARTNERS ====================
export const listPartners = async (_req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const partners = await Partner.find().populate('courseId', 'name slug').sort({ displayOrder: 1, createdAt: -1 });
    res.json({ success: true, data: partners });
  } catch (err) {
    next(err);
  }
};

export const createPartner = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { companyName, name, logoUrl, logo, logoText, tier, status, displayOrder, courseId, courseName } = req.body;
    const effectiveName = companyName || name || 'Corporate Partner';
    const effectiveLogo = logoUrl || logo;
    const effectiveLogoText = logoText || effectiveName.slice(0, 4).toUpperCase();

    const partner = await Partner.create({
      name: effectiveName,
      companyName: effectiveName,
      logoUrl: effectiveLogo,
      logoText: effectiveLogoText,
      tier: tier || 'regular',
      courseId: courseId || undefined,
      courseName: courseName || undefined,
      status: status || 'active',
      displayOrder: displayOrder || 0,
    });
    res.status(201).json({ success: true, data: partner });
  } catch (err) {
    next(err);
  }
};

export const updatePartner = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const body = { ...req.body };
    if (body.name && !body.companyName) body.companyName = body.name;
    if (body.companyName && !body.name) body.name = body.companyName;
    if (body.logo && !body.logoUrl) body.logoUrl = body.logo;
    const partner = await Partner.findByIdAndUpdate(id, body, { new: true }).populate('courseId', 'name slug');
    res.json({ success: true, data: partner });
  } catch (err) {
    next(err);
  }
};

export const deletePartner = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    await Partner.findByIdAndDelete(id);
    res.json({ success: true, message: 'Partner deleted' });
  } catch (err) {
    next(err);
  }
};
