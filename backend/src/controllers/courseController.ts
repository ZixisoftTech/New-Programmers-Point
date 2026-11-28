import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { Course } from '../models/Course.js';
import { CourseCityMapping } from '../models/CourseCityMapping.js';
import { Blog } from '../models/Blog.js';
import { ENV } from '../config/env.js';

export const handleGetCourses = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const filter: Record<string, any> = {
      status: { $in: ['published', 'active'] },
    };

    if (req.query.category && req.query.category !== 'all') {
      filter.category = req.query.category;
    }

    if (req.query.popular === 'true') {
      filter.isPopular = true;
    }

    if (req.query.q) {
      const search = String(req.query.q).trim();
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { tagline: { $regex: search, $options: 'i' } },
        { overview: { $regex: search, $options: 'i' } },
      ];
    }

    const courses = await Course.find(filter)
      .populate('categoryId', 'name slug')
      .populate('trainerIds', 'name role experience photo rating')
      .sort({ displayOrder: 1, createdAt: 1 })
      .lean();

    res.json({
      success: true,
      data: courses,
      count: courses.length,
    });
  } catch (error) {
    next(error);
  }
};

export const handleGetCourseBySlug = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { slug } = req.params;
    const { token } = req.query;

    let isPreview = false;

    // Check preview token if provided
    if (token && typeof token === 'string') {
      try {
        const decoded = jwt.verify(token, ENV.JWT_SECRET) as { courseId?: string; type?: string };
        if (decoded && (decoded.type === 'course_preview' || decoded.courseId)) {
          isPreview = true;
        }
      } catch (e) {
        // invalid token
      }
    }

    // Also check Bearer admin token if provided in header
    if (!isPreview && req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      try {
        const parts = req.headers.authorization.split(' ');
        if (parts.length === 2 && parts[1]) {
          const decoded = jwt.verify(parts[1], ENV.JWT_SECRET) as { role?: string };
          if (decoded && decoded.role === 'admin') {
            isPreview = true;
          }
        }
      } catch (e) {}
    }

    const queryFilter: Record<string, any> = { slug };
    if (!isPreview) {
      queryFilter.status = { $in: ['published', 'active'] };
    }

    const course = await Course.findOne(queryFilter)
      .populate('categoryId')
      .populate('technologyIds')
      .populate('trainerIds')
      .populate('batchIds')
      .populate('reviewIds')
      .populate('companyIds')
      .lean();

    if (!course) {
      res.status(404).json({
        success: false,
        message: 'Course not found or currently not published.',
      });
      return;
    }

    const relatedFilter: Record<string, any> = {
      _id: { $ne: course._id },
      status: { $in: ['published', 'active'] },
    };

    const [cityMappings, relatedCourses, relatedBlogs] = await Promise.all([
      CourseCityMapping.find({ courseId: course._id, status: 'published' })
        .populate('cityId', 'name slug state offlineAvailable onlineAvailable status')
        .lean(),
      Course.find(relatedFilter)
        .select('name slug duration tagline')
        .sort({ displayOrder: 1 })
        .limit(4)
        .lean(),
      Blog.find({ status: 'published' })
        .select('title slug excerpt readTime category')
        .sort({ publishedAt: -1 })
        .limit(3)
        .lean(),
    ]);

    const availableCities = cityMappings
      .filter((m: any) => m.cityId && m.cityId.status === 'published')
      .map((m: any) => ({
        cityId: m.cityId._id,
        name: m.cityId.name,
        slug: m.cityId.slug,
        state: m.cityId.state,
        deliveryMode: m.deliveryMode,
        offlineAvailable: Boolean(m.offlineAvailable && m.cityId.offlineAvailable),
        onlineAvailable: Boolean(m.onlineAvailable && m.cityId.onlineAvailable),
      }));

    res.json({
      success: true,
      data: {
        ...course,
        availableCities,
        relatedCourses,
        relatedBlogs,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const handleGetCourseByIdForPreview = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const { token } = req.query;

    let isAuthorized = false;

    if (token && typeof token === 'string') {
      try {
        const decoded = jwt.verify(token, ENV.JWT_SECRET) as { courseId?: string; type?: string };
        if (decoded && (decoded.type === 'course_preview' || decoded.courseId === id)) {
          isAuthorized = true;
        }
      } catch (e) {}
    }

    if (!isAuthorized && req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      try {
        const parts = req.headers.authorization.split(' ');
        if (parts.length === 2 && parts[1]) {
          const decoded = jwt.verify(parts[1], ENV.JWT_SECRET) as { role?: string };
          if (decoded && decoded.role === 'admin') {
            isAuthorized = true;
          }
        }
      } catch (e) {}
    }

    if (!isAuthorized) {
      res.status(403).json({
        success: false,
        message: 'Unauthorized preview access. Valid admin or preview token required.',
      });
      return;
    }

    const course = await Course.findById(id)
      .populate('categoryId')
      .populate('technologyIds')
      .populate('trainerIds')
      .populate('batchIds')
      .populate('reviewIds')
      .populate('companyIds')
      .lean();

    if (!course) {
      res.status(404).json({
        success: false,
        message: 'Course not found.',
      });
      return;
    }

    res.json({
      success: true,
      data: course,
    });
  } catch (error) {
    next(error);
  }
};
