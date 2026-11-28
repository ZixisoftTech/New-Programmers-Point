import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { City } from '../models/City.js';
import { TrainingCentre } from '../models/TrainingCentre.js';
import { CourseCityMapping } from '../models/CourseCityMapping.js';
import { Course } from '../models/Course.js';
import { Category } from '../models/Category.js';
import { Blog } from '../models/Blog.js';
import { Redirect } from '../models/Redirect.js';
import { ENV } from '../config/env.js';
import { isReservedCitySlug, normalizeSlug } from '../constants/reservedSlugs.js';

function checkPreviewAuthorization(req: Request): boolean {
  const { token } = req.query;
  if (token && typeof token === 'string') {
    try {
      const decoded = jwt.verify(token, ENV.JWT_SECRET) as { type?: string; role?: string };
      if (decoded && (decoded.type === 'course_preview' || decoded.role === 'admin')) {
        return true;
      }
    } catch {
      // ignore invalid token
    }
  }
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    try {
      const parts = req.headers.authorization.split(' ');
      if (parts.length === 2 && parts[1]) {
        const decoded = jwt.verify(parts[1], ENV.JWT_SECRET) as { role?: string };
        if (decoded && decoded.role === 'admin') return true;
      }
    } catch {
      // ignore invalid token
    }
  }
  return false;
}

// List active/published cities for navigation, footer, homepage & city selectors
export const getPublicCities = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const cities = await City.find({ status: 'published' })
      .select('name slug state isPriority displayOrder offlineAvailable onlineAvailable introHeading seo')
      .sort({ isPriority: -1, displayOrder: 1, name: 1 })
      .lean();

    const [centres, mappingCounts] = await Promise.all([
      TrainingCentre.find({ status: 'active' }).select('cityId name addressLine').lean(),
      CourseCityMapping.aggregate([
        { $match: { status: 'published' } },
        { $group: { _id: '$cityId', count: { $sum: 1 } } },
      ]),
    ]);

    const centreCountMap = new Map<string, number>();
    for (const c of centres) {
      const k = String(c.cityId);
      centreCountMap.set(k, (centreCountMap.get(k) || 0) + 1);
    }

    const courseCountMap = new Map<string, number>();
    for (const m of mappingCounts) {
      courseCountMap.set(String(m._id), m.count);
    }

    const data = cities.map((c) => ({
      ...c,
      centreCount: c.offlineAvailable ? centreCountMap.get(String(c._id)) || 0 : 0,
      courseCount: courseCountMap.get(String(c._id)) || 0,
    }));

    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

// Resolve /:citySlug landing page
export const getPublicCityBySlug = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const citySlug = normalizeSlug(String(req.params.citySlug || ''));
    if (!citySlug || isReservedCitySlug(citySlug)) {
      res.status(404).json({ success: false, message: 'City not found' });
      return;
    }

    const isPreview = checkPreviewAuthorization(req);
    const cityFilter: Record<string, any> = { slug: citySlug };
    if (!isPreview) {
      cityFilter.status = 'published';
    }

    const city = await City.findOne(cityFilter)
      .populate('localTrainerIds')
      .populate('localReviewIds')
      .populate('localBatchIds')
      .lean();

    if (!city) {
      res.status(404).json({ success: false, message: 'City landing page not found' });
      return;
    }

    // Only load physical centres if offline classroom training is actually available in this city
    const centres = city.offlineAvailable
      ? await TrainingCentre.find({ cityId: city._id, status: 'active' })
          .sort({ isHQ: -1, displayOrder: 1 })
          .lean()
      : [];

    const mappingFilter: Record<string, any> = { cityId: city._id };
    if (!isPreview) {
      mappingFilter.status = 'published';
    }

    const rawMappings = await CourseCityMapping.find(mappingFilter)
      .populate({
        path: 'courseId',
        select:
          'name slug category categoryId duration level tagline overview thumbnail rating reviewCount feesAndEmi status isPopular displayOrder',
        populate: { path: 'categoryId', select: 'name slug' },
      })
      .populate('centreIds', 'name addressLine landmark pincode phone timings mapUrl isHQ facilities status')
      .populate('batchIds')
      .populate('localTrainerIds')
      .populate('localReviewIds')
      .lean();

    // Only keep mappings whose master course is published (unless preview) and delivery is valid
    const validMappings = rawMappings.filter((m: any) => {
      if (!m.courseId) return false;
      if (!isPreview && !['published', 'active'].includes(m.courseId.status)) return false;
      const hasOnline = Boolean(m.onlineAvailable && city.onlineAvailable);
      const hasOffline = Boolean(
        m.offlineAvailable && city.offlineAvailable && centres.length > 0
      );
      return hasOnline || hasOffline;
    });

    // Derive categories available in this city
    const categoryMap = new Map<string, any>();
    for (const m of validMappings as any[]) {
      const catObj = m.courseId?.categoryId;
      if (catObj && catObj._id) {
        categoryMap.set(String(catObj._id), {
          _id: catObj._id,
          name: catObj.name,
          slug: catObj.slug,
        });
      } else if (m.courseId?.category) {
        categoryMap.set(m.courseId.category, {
          name: m.courseId.category,
          slug: normalizeSlug(m.courseId.category),
        });
      }
    }

    const categories = categoryMap.size > 0
      ? Array.from(categoryMap.values())
      : await Category.find({ status: 'active' }).select('name slug').sort({ displayOrder: 1 }).lean();

    const blogs = await Blog.find({ status: 'published' })
      .select('title slug excerpt category readTime publishedAt')
      .sort({ publishedAt: -1 })
      .limit(3)
      .lean();

    res.json({
      success: true,
      data: {
        city,
        centres,
        mappings: validMappings,
        categories,
        blogs,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Resolve /:citySlug/:courseSlug page with strict mapping & inheritance
export const getPublicCourseCityDetail = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const citySlug = normalizeSlug(String(req.params.citySlug || ''));
    const courseSlug = String(req.params.courseSlug || '').trim().toLowerCase();

    if (!citySlug || !courseSlug || isReservedCitySlug(citySlug)) {
      res.status(404).json({ success: false, message: 'Invalid course-city route' });
      return;
    }

    const isPreview = checkPreviewAuthorization(req);

    const cityFilter: Record<string, any> = { slug: citySlug };
    const courseFilter: Record<string, any> = { slug: courseSlug };
    if (!isPreview) {
      cityFilter.status = 'published';
      courseFilter.status = { $in: ['published', 'active'] };
    }

    const [city, course] = await Promise.all([
      City.findOne(cityFilter)
        .populate('localTrainerIds')
        .populate('localReviewIds')
        .populate('localBatchIds')
        .lean(),
      Course.findOne(courseFilter)
        .populate('categoryId')
        .populate('technologyIds')
        .populate('trainerIds')
        .populate('batchIds')
        .populate('reviewIds')
        .populate('companyIds')
        .lean(),
    ]);

    if (!city || !course) {
      res.status(404).json({
        success: false,
        message: 'City or course offering not found.',
      });
      return;
    }

    const mappingFilter: Record<string, any> = {
      courseId: course._id,
      cityId: city._id,
    };
    if (!isPreview) {
      mappingFilter.status = 'published';
    }

    const mapping = await CourseCityMapping.findOne(mappingFilter)
      .populate('centreIds')
      .populate('batchIds')
      .populate('localTrainerIds')
      .populate('localReviewIds')
      .lean();

    if (!mapping) {
      res.status(404).json({
        success: false,
        message: `This course is not currently offered in ${city.name}.`,
      });
      return;
    }

    // Verify real delivery availability
    const cityCentres = city.offlineAvailable
      ? await TrainingCentre.find({ cityId: city._id, status: 'active' })
          .sort({ isHQ: -1, displayOrder: 1 })
          .lean()
      : [];

    const activeAssignedCentres = Array.isArray(mapping.centreIds)
      ? (mapping.centreIds as any[]).filter((c) => c && c.status === 'active')
      : [];

    const centres =
      city.offlineAvailable && mapping.offlineAvailable
        ? activeAssignedCentres.length > 0
          ? activeAssignedCentres
          : cityCentres
        : [];

    const effectiveOfflineAvailable = Boolean(
      city.offlineAvailable && mapping.offlineAvailable && centres.length > 0
    );
    const effectiveOnlineAvailable = Boolean(city.onlineAvailable && mapping.onlineAvailable);

    if (!effectiveOfflineAvailable && !effectiveOnlineAvailable) {
      res.status(404).json({
        success: false,
        message: `No valid training delivery mode is currently active for this course in ${city.name}.`,
      });
      return;
    }

    // Internal links: other courses in same city, other cities for same course, relevant blogs
    const [siblingCityMappings, siblingCourseCities, relatedBlogs] = await Promise.all([
      CourseCityMapping.find({
        cityId: city._id,
        courseId: { $ne: course._id },
        status: 'published',
      })
        .populate('courseId', 'name slug duration tagline status')
        .limit(6)
        .lean(),
      CourseCityMapping.find({
        courseId: course._id,
        cityId: { $ne: city._id },
        status: 'published',
      })
        .populate('cityId', 'name slug state status')
        .limit(8)
        .lean(),
      Blog.find({ status: 'published' })
        .select('title slug excerpt readTime category')
        .sort({ publishedAt: -1 })
        .limit(3)
        .lean(),
    ]);

    const otherCoursesInCity = siblingCityMappings
      .filter((m: any) => m.courseId && ['published', 'active'].includes(m.courseId.status))
      .map((m: any) => ({
        name: m.courseId.name,
        slug: m.courseId.slug,
        duration: m.courseId.duration,
        tagline: m.courseId.tagline,
      }));

    const otherCitiesForCourse = siblingCourseCities
      .filter((m: any) => m.cityId && m.cityId.status === 'published')
      .map((m: any) => ({
        name: m.cityId.name,
        slug: m.cityId.slug,
        state: m.cityId.state,
      }));

    res.json({
      success: true,
      data: {
        course,
        city,
        mapping,
        centres,
        effectiveOfflineAvailable,
        effectiveOnlineAvailable,
        otherCoursesInCity,
        otherCitiesForCourse,
        relatedBlogs,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Sitemap data strictly excluding draft, noindex, archived, or invalid mappings
export const getPublicSitemapData = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const publishedCourseFilter: Record<string, any> = { status: { $in: ['published', 'active'] } };

    const [courses, cities, mappings, blogs] = await Promise.all([
      Course.find(publishedCourseFilter)
        .select('slug updatedAt')
        .lean(),
      City.find({
        status: 'published',
        'seo.indexingState': 'published_index',
      })
        .select('slug updatedAt offlineAvailable onlineAvailable')
        .lean(),
      CourseCityMapping.find({
        status: 'published',
        'seo.indexingState': 'published_index',
      })
        .populate('courseId', 'slug status')
        .populate('cityId', 'slug status offlineAvailable onlineAvailable seo.indexingState')
        .select('courseId cityId offlineAvailable onlineAvailable updatedAt')
        .lean(),
      Blog.find({ status: 'published' }).select('slug updatedAt').lean(),
    ]);

    const validCityCourses = mappings
      .filter((m: any) => {
        const c = m.courseId;
        const ct = m.cityId;
        if (!c || !ct) return false;
        if (!['published', 'active'].includes(c.status)) return false;
        if (ct.status !== 'published') return false;
        const hasDelivery =
          (m.onlineAvailable && ct.onlineAvailable) ||
          (m.offlineAvailable && ct.offlineAvailable);
        return Boolean(hasDelivery);
      })
      .map((m: any) => ({
        citySlug: m.cityId.slug,
        courseSlug: m.courseId.slug,
        updatedAt: m.updatedAt,
      }));

    res.json({
      success: true,
      data: {
        courses: courses.map((c) => ({ slug: c.slug, updatedAt: c.updatedAt })),
        cities: cities.map((c) => ({ slug: c.slug, updatedAt: c.updatedAt })),
        cityCourses: validCityCourses,
        blogs: blogs.map((b) => ({ slug: b.slug, updatedAt: b.updatedAt })),
      },
    });
  } catch (error) {
    next(error);
  }
};

// Redirect check endpoint for Next.js middleware (301/302/410)
export const checkPublicRedirect = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const rawPath = String(req.query.path || '').trim().toLowerCase();
    if (!rawPath) {
      res.json({ success: true, match: false });
      return;
    }

    const normalized = rawPath.length > 1 && rawPath.endsWith('/') ? rawPath.slice(0, -1) : rawPath;
    const rule = await Redirect.findOne({ fromPath: normalized, isActive: true }).lean();

    if (!rule) {
      res.json({ success: true, match: false });
      return;
    }

    Redirect.updateOne({ _id: rule._id }, { $inc: { hits: 1 } }).catch(() => {});

    res.json({
      success: true,
      match: true,
      statusCode: rule.statusCode,
      toPath: rule.toPath || null,
    });
  } catch (error) {
    next(error);
  }
};
