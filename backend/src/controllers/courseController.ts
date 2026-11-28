import { Request, Response, NextFunction } from 'express';
import { Course } from '../models/Course.js';
import { CourseCityMapping } from '../models/CourseCityMapping.js';
import { TrainingCentre } from '../models/TrainingCentre.js';
import { Blog } from '../models/Blog.js';
import {
  evaluateCourseCityEligibility,
  verifyAdminBearer,
  verifyPreviewToken,
} from '../services/seoEligibilityService.js';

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

    const course = await Course.findOne({ slug })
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

    const isPublished = ['published', 'active'].includes(course.status);
    if (!isPublished) {
      const hasScopedPreview = verifyPreviewToken(token, {
        resourceType: 'course',
        resourceId: String(course._id),
      });
      const hasAdminSession = hasScopedPreview
        ? true
        : await verifyAdminBearer(req.headers.authorization);

      if (!hasScopedPreview && !hasAdminSession) {
        res.status(404).json({
          success: false,
          message: 'Course not found or currently not published.',
        });
        return;
      }
    }

    const relatedFilter: Record<string, any> = {
      _id: { $ne: course._id },
      status: { $in: ['published', 'active'] },
    };

    const [cityMappings, allActiveCentres, relatedCourses, relatedBlogs] = await Promise.all([
      CourseCityMapping.find({ courseId: course._id, status: 'published' })
        .populate('cityId')
        .lean(),
      TrainingCentre.find({ status: 'active' }).lean(),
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

    const centresByCity = new Map<string, any[]>();
    for (const centre of allActiveCentres) {
      const key = String(centre.cityId);
      if (!centresByCity.has(key)) centresByCity.set(key, []);
      centresByCity.get(key)!.push(centre);
    }

    const availableCities = cityMappings
      .filter((m: any) => {
        if (!m.cityId) return false;
        const cityCentres = centresByCity.get(String(m.cityId._id)) || [];
        const elig = evaluateCourseCityEligibility({
          course,
          city: m.cityId,
          mapping: m,
          centres: cityCentres,
        });
        return elig.includeInInternalLinks;
      })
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
    const id = String(req.params.id || '');
    const { token } = req.query;

    const hasScopedPreview = verifyPreviewToken(token, {
      resourceType: 'course',
      resourceId: id,
    });
    const hasAdminSession = hasScopedPreview
      ? true
      : await verifyAdminBearer(req.headers.authorization);

    if (!hasScopedPreview && !hasAdminSession) {
      res.status(403).json({
        success: false,
        message: 'Unauthorized preview access. Scoped preview token or admin authentication required.',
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
