import { Request, Response, NextFunction } from 'express';
import { City } from '../models/City.js';
import { TrainingCentre } from '../models/TrainingCentre.js';
import { CourseCityMapping } from '../models/CourseCityMapping.js';
import { Course } from '../models/Course.js';
import { Category } from '../models/Category.js';
import { Blog } from '../models/Blog.js';
import { Redirect } from '../models/Redirect.js';
import { isReservedCitySlug, normalizeSlug } from '../constants/reservedSlugs.js';
import {
  evaluateCityEligibility,
  evaluateCourseCityEligibility,
  PreviewResourceType,
  verifyAdminBearer,
  verifyPreviewToken,
} from '../services/seoEligibilityService.js';

async function isAuthorizedForPreview(
  req: Request,
  expected: { resourceType: PreviewResourceType; resourceId: string }
): Promise<boolean> {
  if (verifyPreviewToken(req.query.token, expected)) {
    return true;
  }
  return verifyAdminBearer(req.headers.authorization);
}

// List published & eligible cities for navigation, footer, homepage & city selectors
export const getPublicCities = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const [cities, centres, mappings] = await Promise.all([
      City.find({ status: 'published' })
        .sort({ isPriority: -1, displayOrder: 1, name: 1 })
        .lean(),
      TrainingCentre.find({ status: 'active' }).lean(),
      CourseCityMapping.find({ status: 'published' })
        .populate('courseId', 'status overview')
        .lean(),
    ]);

    const centresByCity = new Map<string, any[]>();
    for (const c of centres) {
      const k = String(c.cityId);
      if (!centresByCity.has(k)) centresByCity.set(k, []);
      centresByCity.get(k)!.push(c);
    }

    const cityById = new Map<string, any>();
    for (const c of cities) {
      cityById.set(String(c._id), c);
    }

    const validCourseCountMap = new Map<string, number>();
    for (const m of mappings as any[]) {
      const city = cityById.get(String(m.cityId));
      if (!city || !m.courseId) continue;
      const cityCentres = centresByCity.get(String(city._id)) || [];
      const elig = evaluateCourseCityEligibility({
        course: m.courseId,
        city,
        mapping: m,
        centres: cityCentres,
      });
      if (elig.isPubliclyVisible) {
        const k = String(city._id);
        validCourseCountMap.set(k, (validCourseCountMap.get(k) || 0) + 1);
      }
    }

    const data = cities
      .map((city) => {
        const id = String(city._id);
        const cityCentres = centresByCity.get(id) || [];
        const seoEligibility = evaluateCityEligibility({ city, centres: cityCentres });
        return {
          _id: city._id,
          name: city.name,
          slug: city.slug,
          state: city.state,
          isPriority: city.isPriority,
          displayOrder: city.displayOrder,
          offlineAvailable: city.offlineAvailable,
          onlineAvailable: city.onlineAvailable,
          introHeading: city.introHeading,
          seo: {
            indexingState: seoEligibility.effectiveIndexingState,
            robots: seoEligibility.robots,
          },
          centreCount: city.offlineAvailable ? cityCentres.length : 0,
          courseCount: validCourseCountMap.get(id) || 0,
          seoEligibility,
          includeInInternalLinks: seoEligibility.includeInInternalLinks,
        };
      })
      .filter((c) => c.seoEligibility.isPubliclyVisible);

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

    const city = await City.findOne({ slug: citySlug })
      .populate('localTrainerIds')
      .populate('localReviewIds')
      .populate('localBatchIds')
      .lean();

    if (!city) {
      res.status(404).json({ success: false, message: 'City landing page not found' });
      return;
    }

    const isPreview = await isAuthorizedForPreview(req, {
      resourceType: 'city',
      resourceId: String(city._id),
    });

    if (city.status !== 'published' && !isPreview) {
      res.status(404).json({ success: false, message: 'City landing page not found' });
      return;
    }

    // Only load physical centres if offline classroom training is actually available in this city
    const centres = city.offlineAvailable
      ? await TrainingCentre.find({ cityId: city._id, status: 'active' })
          .sort({ isHQ: -1, displayOrder: 1 })
          .lean()
      : [];

    const seoEligibility = evaluateCityEligibility({ city, centres });
    if (!isPreview && !seoEligibility.isPubliclyVisible) {
      res.status(404).json({ success: false, message: 'City landing page not found' });
      return;
    }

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
      .populate('centreIds', 'name addressLine landmark pincode phone timings mapUrl isHQ facilities status cityId')
      .populate('batchIds')
      .populate('localTrainerIds')
      .populate('localReviewIds')
      .lean();

    const validMappings = rawMappings
      .map((m: any) => {
        if (!m.courseId) return null;
        const mElig = evaluateCourseCityEligibility({
          course: m.courseId,
          city,
          mapping: m,
          centres,
        });
        if (!isPreview && !mElig.isPubliclyVisible) return null;
        return {
          ...m,
          seoEligibility: mElig,
        };
      })
      .filter(Boolean);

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

    const categories =
      categoryMap.size > 0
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
        seoEligibility,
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

    const [city, course] = await Promise.all([
      City.findOne({ slug: citySlug })
        .populate('localTrainerIds')
        .populate('localReviewIds')
        .populate('localBatchIds')
        .lean(),
      Course.findOne({ slug: courseSlug })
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

    const mapping = await CourseCityMapping.findOne({
      courseId: course._id,
      cityId: city._id,
    })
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

    const isPreview = await isAuthorizedForPreview(req, {
      resourceType: 'course_city',
      resourceId: String(mapping._id),
    });

    if (
      !isPreview &&
      (city.status !== 'published' ||
        !['published', 'active'].includes(course.status) ||
        mapping.status !== 'published')
    ) {
      res.status(404).json({
        success: false,
        message: 'Course offering is not currently published.',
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
      ? (mapping.centreIds as any[]).filter(
          (c) => c && c.status === 'active' && String(c.cityId) === String(city._id)
        )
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

    const seoEligibility = evaluateCourseCityEligibility({
      course,
      city,
      mapping,
      centres: cityCentres,
    });

    if (!isPreview && (!seoEligibility.isPubliclyVisible || (!effectiveOfflineAvailable && !effectiveOnlineAvailable))) {
      res.status(404).json({
        success: false,
        message: `No valid training delivery mode is currently active for this course in ${city.name}.`,
      });
      return;
    }

    // Internal links: strictly filter through central SEO Eligibility Engine (exclude noindex / draft / archived / invalid)
    const [siblingCityMappings, siblingCourseCities, relatedBlogs, allActiveCentres] = await Promise.all([
      CourseCityMapping.find({
        cityId: city._id,
        courseId: { $ne: course._id },
        status: 'published',
      })
        .populate('courseId')
        .limit(12)
        .lean(),
      CourseCityMapping.find({
        courseId: course._id,
        cityId: { $ne: city._id },
        status: 'published',
      })
        .populate('cityId')
        .limit(16)
        .lean(),
      Blog.find({ status: 'published' })
        .select('title slug excerpt readTime category')
        .sort({ publishedAt: -1 })
        .limit(3)
        .lean(),
      TrainingCentre.find({ status: 'active' }).lean(),
    ]);

    const centresByCity = new Map<string, any[]>();
    for (const c of allActiveCentres) {
      const k = String(c.cityId);
      if (!centresByCity.has(k)) centresByCity.set(k, []);
      centresByCity.get(k)!.push(c);
    }

    const otherCoursesInCity = siblingCityMappings
      .filter((m: any) => {
        if (!m.courseId) return false;
        const elig = evaluateCourseCityEligibility({
          course: m.courseId,
          city,
          mapping: m,
          centres: cityCentres,
        });
        return elig.includeInInternalLinks;
      })
      .slice(0, 6)
      .map((m: any) => ({
        name: m.courseId.name,
        slug: m.courseId.slug,
        duration: m.courseId.duration,
        tagline: m.courseId.tagline,
      }));

    const otherCitiesForCourse = siblingCourseCities
      .filter((m: any) => {
        if (!m.cityId) return false;
        const siblingCentres = centresByCity.get(String(m.cityId._id)) || [];
        const elig = evaluateCourseCityEligibility({
          course,
          city: m.cityId,
          mapping: m,
          centres: siblingCentres,
        });
        return elig.includeInInternalLinks;
      })
      .slice(0, 8)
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
        seoEligibility,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Sitemap data strictly governed by central SEO Eligibility Engine (deduplicated, no noindex/draft/archived/invalid)
export const getPublicSitemapData = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const publishedCourseFilter: Record<string, any> = { status: { $in: ['published', 'active'] } };

    const [courses, cities, centres, mappings, blogs] = await Promise.all([
      Course.find(publishedCourseFilter).select('slug status overview updatedAt').lean(),
      City.find({ status: 'published' }).lean(),
      TrainingCentre.find({ status: 'active' }).lean(),
      CourseCityMapping.find({ status: 'published' })
        .populate('courseId', 'slug status overview updatedAt')
        .populate('cityId')
        .lean(),
      Blog.find({ status: 'published' }).select('slug updatedAt').lean(),
    ]);

    const centresByCity = new Map<string, any[]>();
    for (const c of centres) {
      const k = String(c.cityId);
      if (!centresByCity.has(k)) centresByCity.set(k, []);
      centresByCity.get(k)!.push(c);
    }

    const seenCourseSlugs = new Set<string>();
    const validCourses = courses
      .filter((c) => {
        const s = String(c.slug || '').trim().toLowerCase();
        if (!s || seenCourseSlugs.has(s)) return false;
        seenCourseSlugs.add(s);
        return true;
      })
      .map((c) => ({ slug: c.slug, updatedAt: c.updatedAt }));

    const seenCitySlugs = new Set<string>();
    const validCities = cities
      .filter((city) => {
        const s = String(city.slug || '').trim().toLowerCase();
        if (!s || seenCitySlugs.has(s)) return false;
        const cityCentres = centresByCity.get(String(city._id)) || [];
        const elig = evaluateCityEligibility({ city, centres: cityCentres });
        if (!elig.includeInSitemap) return false;
        seenCitySlugs.add(s);
        return true;
      })
      .map((c) => ({ slug: c.slug, updatedAt: c.updatedAt }));

    const seenCityCourseKeys = new Set<string>();
    const validCityCourses = mappings
      .filter((m: any) => {
        const c = m.courseId;
        const ct = m.cityId;
        if (!c || !ct) return false;
        const key = `${String(ct.slug).toLowerCase()}/${String(c.slug).toLowerCase()}`;
        if (seenCityCourseKeys.has(key)) return false;
        const cityCentres = centresByCity.get(String(ct._id)) || [];
        const elig = evaluateCourseCityEligibility({
          course: c,
          city: ct,
          mapping: m,
          centres: cityCentres,
        });
        if (!elig.includeInSitemap) return false;
        seenCityCourseKeys.add(key);
        return true;
      })
      .map((m: any) => ({
        citySlug: m.cityId.slug,
        courseSlug: m.courseId.slug,
        updatedAt: m.updatedAt,
      }));

    const seenBlogSlugs = new Set<string>();
    const validBlogs = blogs
      .filter((b) => {
        const s = String(b.slug || '').trim().toLowerCase();
        if (!s || seenBlogSlugs.has(s)) return false;
        seenBlogSlugs.add(s);
        return true;
      })
      .map((b) => ({ slug: b.slug, updatedAt: b.updatedAt }));

    const maxIso = (dates: Array<Date | string | undefined>): string => {
      const timestamps = dates
        .map((d) => (d ? new Date(d).getTime() : 0))
        .filter((n) => Number.isFinite(n) && n > 0);
      return timestamps.length > 0
        ? new Date(Math.max(...timestamps)).toISOString()
        : new Date().toISOString();
    };

    res.json({
      success: true,
      data: {
        courses: validCourses,
        cities: validCities,
        cityCourses: validCityCourses,
        blogs: validBlogs,
        meta: {
          generatedAt: new Date().toISOString(),
          latestCourseUpdatedAt: maxIso(validCourses.map((c) => c.updatedAt)),
          latestCityUpdatedAt: maxIso(validCities.map((c) => c.updatedAt)),
          latestCityCourseUpdatedAt: maxIso(validCityCourses.map((c) => c.updatedAt)),
          latestBlogUpdatedAt: maxIso(validBlogs.map((b) => b.updatedAt)),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// Bulk active redirect list for Next.js Edge middleware cache
export const getPublicActiveRedirects = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const rules = await Redirect.find({ isActive: true })
      .select('fromPath toPath statusCode updatedAt')
      .lean();
    res.json({ success: true, data: rules });
  } catch (error) {
    next(error);
  }
};

// Redirect check endpoint (single-path lookup / hit tracking)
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
