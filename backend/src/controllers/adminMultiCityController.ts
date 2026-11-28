import { Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import { City } from '../models/City.js';
import { TrainingCentre } from '../models/TrainingCentre.js';
import { CourseCityMapping } from '../models/CourseCityMapping.js';
import { Course } from '../models/Course.js';
import { Batch } from '../models/Batch.js';
import { Trainer } from '../models/Trainer.js';
import { Review } from '../models/Review.js';
import { Redirect } from '../models/Redirect.js';
import { AuthenticatedRequest } from '../middlewares/auth.js';
import { isReservedCitySlug, normalizeSlug } from '../constants/reservedSlugs.js';
import { ENV } from '../config/env.js';
import {
  evaluateCityEligibility,
  evaluateCourseCityEligibility,
  signPreviewToken,
} from '../services/seoEligibilityService.js';

function invalidateFrontendRedirectCache(): void {
  const frontendBase = String(ENV.FRONTEND_URL || 'http://localhost:3000').replace(/\/+$/, '');
  fetch(`${frontendBase}/_internal/invalidate-redirects`, {
    method: 'POST',
    headers: {
      'x-internal-secret': ENV.INTERNAL_REVALIDATE_SECRET,
    },
  }).catch(() => {
    // Non-blocking best-effort cache invalidation when frontend is reachable
  });
}

async function validateObjectIdRefs(
  ids: unknown,
  Model: mongoose.Model<any>,
  label: string
): Promise<{ ok: boolean; validIds: mongoose.Types.ObjectId[]; message?: string }> {
  if (ids === undefined || ids === null) {
    return { ok: true, validIds: [] };
  }
  if (!Array.isArray(ids)) {
    return { ok: false, validIds: [], message: `${label} must be an array of IDs.` };
  }
  const uniqueStrings = Array.from(new Set(ids.map((x) => String(x || '').trim()).filter(Boolean)));
  if (uniqueStrings.length === 0) {
    return { ok: true, validIds: [] };
  }
  const invalidFormat = uniqueStrings.filter((id) => !mongoose.Types.ObjectId.isValid(id));
  if (invalidFormat.length > 0) {
    return { ok: false, validIds: [], message: `Invalid ${label} ID format: ${invalidFormat.join(', ')}` };
  }
  const foundCount = await Model.countDocuments({ _id: { $in: uniqueStrings } });
  if (foundCount !== uniqueStrings.length) {
    return {
      ok: false,
      validIds: [],
      message: `One or more ${label} references do not exist in the database.`,
    };
  }
  return {
    ok: true,
    validIds: uniqueStrings.map((s) => new mongoose.Types.ObjectId(s)),
  };
}

function isPlaceholderCentreField(val: unknown): boolean {
  const trimmed = String(val || '').trim();
  if (!trimmed) return true;
  return /^(tbd|todo|placeholder|dummy|fake|n\/a|na|test address|coming soon)$/i.test(trimmed);
}

// ==================== CITIES ====================

export const adminListCities = async (
  _req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const cities = await City.find()
      .populate('localTrainerIds', 'name role experience')
      .populate('localReviewIds', 'name quote rating')
      .populate('localBatchIds', 'name timing days startDate campus mode')
      .sort({ isPriority: -1, displayOrder: 1, name: 1 })
      .lean();

    const [centres, mappingCounts] = await Promise.all([
      TrainingCentre.find().sort({ displayOrder: 1, name: 1 }).lean(),
      CourseCityMapping.aggregate([
        {
          $group: {
            _id: '$cityId',
            total: { $sum: 1 },
            published: { $sum: { $cond: [{ $eq: ['$status', 'published'] }, 1, 0] } },
          },
        },
      ]),
    ]);

    const centreMap = new Map<string, any[]>();
    for (const c of centres) {
      const key = String(c.cityId);
      if (!centreMap.has(key)) centreMap.set(key, []);
      centreMap.get(key)!.push(c);
    }

    const countMap = new Map<string, { total: number; published: number }>();
    for (const m of mappingCounts) {
      countMap.set(String(m._id), { total: m.total, published: m.published });
    }

    const enriched = cities.map((city) => {
      const id = String(city._id);
      const cityCentres = centreMap.get(id) || [];
      return {
        ...city,
        centres: cityCentres,
        courseStats: countMap.get(id) || { total: 0, published: 0 },
        seoEligibility: evaluateCityEligibility({ city, centres: cityCentres }),
      };
    });

    res.json({ success: true, data: enriched });
  } catch (error) {
    next(error);
  }
};

export const adminGetCityById = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = String(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ success: false, message: 'Invalid city ID' });
      return;
    }

    const city = await City.findById(id)
      .populate('localTrainerIds')
      .populate('localReviewIds')
      .populate('localBatchIds')
      .lean();

    if (!city) {
      res.status(404).json({ success: false, message: 'City not found' });
      return;
    }

    const [centres, mappings] = await Promise.all([
      TrainingCentre.find({ cityId: id }).sort({ displayOrder: 1 }).lean(),
      CourseCityMapping.find({ cityId: id })
        .populate('courseId', 'name slug status duration overview')
        .populate('centreIds', 'name addressLine status cityId')
        .lean(),
    ]);

    const seoEligibility = evaluateCityEligibility({ city, centres });
    const enrichedMappings = mappings.map((m: any) => ({
      ...m,
      seoEligibility: m.courseId
        ? evaluateCourseCityEligibility({
            course: m.courseId,
            city,
            mapping: m,
            centres,
          })
        : null,
    }));

    res.json({
      success: true,
      data: { ...city, centres, mappings: enrichedMappings, seoEligibility },
    });
  } catch (error) {
    next(error);
  }
};

export const adminCreateCity = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const body = { ...req.body };
    const rawSlug = body.slug || body.name || '';
    const slug = normalizeSlug(rawSlug);

    if (!slug) {
      res.status(400).json({ success: false, message: 'City name or slug is required.' });
      return;
    }

    if (isReservedCitySlug(slug)) {
      res.status(400).json({
        success: false,
        message: `Slug "${slug}" is a reserved application route and cannot be used as a city slug.`,
      });
      return;
    }

    const existing = await City.findOne({ slug });
    if (existing) {
      res.status(409).json({ success: false, message: `A city with slug "${slug}" already exists.` });
      return;
    }

    const [batchCheck, trainerCheck, reviewCheck] = await Promise.all([
      validateObjectIdRefs(body.localBatchIds, Batch, 'localBatchIds'),
      validateObjectIdRefs(body.localTrainerIds, Trainer, 'localTrainerIds'),
      validateObjectIdRefs(body.localReviewIds, Review, 'localReviewIds'),
    ]);
    for (const check of [batchCheck, trainerCheck, reviewCheck]) {
      if (!check.ok) {
        res.status(400).json({ success: false, message: check.message });
        return;
      }
    }

    // Cannot create a brand-new city immediately as published + offline (no physical centres exist yet)
    if (body.status === 'published') {
      const elig = evaluateCityEligibility({
        city: { ...body, slug, status: 'published' },
        centres: [],
      });
      if (!elig.canPublish) {
        res.status(400).json({
          success: false,
          message: `Cannot publish city yet: ${elig.publishBlockers.join(' ')}`,
          seoEligibility: elig,
        });
        return;
      }
      if (body.seo?.indexingState === 'published_index' && !elig.canIndex) {
        res.status(400).json({
          success: false,
          message: `Cannot approve city for indexing yet: ${elig.indexBlockers.join(' ')}`,
          seoEligibility: elig,
        });
        return;
      }
    }

    const city = await City.create({ ...body, slug });
    const seoEligibility = evaluateCityEligibility({ city: city.toObject(), centres: [] });
    res.status(201).json({
      success: true,
      message: 'City created successfully',
      data: { ...city.toObject(), seoEligibility },
    });
  } catch (error) {
    next(error);
  }
};

export const adminUpdateCity = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = String(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ success: false, message: 'Invalid city ID' });
      return;
    }

    const city = await City.findById(id);
    if (!city) {
      res.status(404).json({ success: false, message: 'City not found' });
      return;
    }

    const oldSlug = city.slug;
    const body = { ...req.body };

    if (body.slug !== undefined) {
      const normalized = normalizeSlug(body.slug);
      if (!normalized || isReservedCitySlug(normalized)) {
        res.status(400).json({
          success: false,
          message: `Slug "${normalized || '(empty)'}" is invalid or a reserved application route.`,
        });
        return;
      }
      const dup = await City.findOne({ slug: normalized, _id: { $ne: id } });
      if (dup) {
        res.status(409).json({ success: false, message: `Slug "${normalized}" is already taken.` });
        return;
      }
      body.slug = normalized;
    }

    const [batchCheck, trainerCheck, reviewCheck, centres] = await Promise.all([
      validateObjectIdRefs(body.localBatchIds, Batch, 'localBatchIds'),
      validateObjectIdRefs(body.localTrainerIds, Trainer, 'localTrainerIds'),
      validateObjectIdRefs(body.localReviewIds, Review, 'localReviewIds'),
      TrainingCentre.find({ cityId: city._id }).lean(),
    ]);
    for (const check of [batchCheck, trainerCheck, reviewCheck]) {
      if (!check.ok) {
        res.status(400).json({ success: false, message: check.message });
        return;
      }
    }

    const mergedCandidate = {
      ...city.toObject(),
      ...body,
      seo: {
        ...(city.toObject().seo || {}),
        ...(body.seo || {}),
      },
    };

    const candidateElig = evaluateCityEligibility({ city: mergedCandidate, centres });

    if (mergedCandidate.status === 'published') {
      if (!candidateElig.canPublish) {
        res.status(400).json({
          success: false,
          message: `Cannot publish city: ${candidateElig.publishBlockers.join(' ')}`,
          seoEligibility: candidateElig,
        });
        return;
      }
      if (mergedCandidate.seo?.indexingState === 'published_index' && !candidateElig.canIndex) {
        res.status(400).json({
          success: false,
          message: `Cannot mark city as published_index: ${candidateElig.indexBlockers.join(' ')}`,
          seoEligibility: candidateElig,
        });
        return;
      }
    }

    // Preserve old city & course-city URLs via 301 redirects when slug changes
    const newSlug = body.slug && body.slug !== oldSlug ? body.slug : null;
    if (newSlug && mergedCandidate.seo?.canonicalUrl?.endsWith(`/${oldSlug}`)) {
      body.seo = {
        ...mergedCandidate.seo,
        canonicalUrl: mergedCandidate.seo.canonicalUrl.replace(
          new RegExp(`/${oldSlug}$`),
          `/${newSlug}`
        ),
      };
    }

    Object.assign(city, body);
    await city.save();

    if (newSlug) {
      await Redirect.findOneAndUpdate(
        { fromPath: `/${oldSlug}` },
        {
          $set: {
            fromPath: `/${oldSlug}`,
            toPath: `/${newSlug}`,
            statusCode: 301,
            isActive: true,
            note: `Auto-created when city slug changed (${oldSlug} -> ${newSlug})`,
          },
        },
        { upsert: true, new: true }
      );

      const cityMappings = await CourseCityMapping.find({ cityId: city._id })
        .populate('courseId', 'slug')
        .lean();

      for (const m of cityMappings as any[]) {
        const courseSlug = m.courseId?.slug;
        if (!courseSlug) continue;
        await Redirect.findOneAndUpdate(
          { fromPath: `/${oldSlug}/${courseSlug}` },
          {
            $set: {
              fromPath: `/${oldSlug}/${courseSlug}`,
              toPath: `/${newSlug}/${courseSlug}`,
              statusCode: 301,
              isActive: true,
              note: `Auto-created when city slug changed (${oldSlug} -> ${newSlug})`,
            },
          },
          { upsert: true, new: true }
        );
        if (m.seo?.canonicalUrl && m.seo.canonicalUrl.endsWith(`/${oldSlug}/${courseSlug}`)) {
          await CourseCityMapping.updateOne(
            { _id: m._id },
            {
              $set: {
                'seo.canonicalUrl': m.seo.canonicalUrl.replace(
                  new RegExp(`/${oldSlug}/${courseSlug}$`),
                  `/${newSlug}/${courseSlug}`
                ),
              },
            }
          );
        }
      }
      invalidateFrontendRedirectCache();
    }

    // If city is marked online-only (offlineAvailable: false), enforce online-only on any mappings
    if (city.offlineAvailable === false) {
      await CourseCityMapping.updateMany(
        { cityId: city._id, offlineAvailable: true },
        {
          $set: {
            offlineAvailable: false,
            onlineAvailable: true,
            deliveryMode: 'online',
            centreIds: [],
          },
        }
      );
    }

    const updatedElig = evaluateCityEligibility({ city: city.toObject(), centres });
    res.json({
      success: true,
      message: newSlug
        ? `City updated and 301 redirects created from /${oldSlug} to /${newSlug}.`
        : 'City updated successfully',
      data: { ...city.toObject(), seoEligibility: updatedElig },
    });
  } catch (error) {
    next(error);
  }
};

export const adminArchiveCity = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = String(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ success: false, message: 'Invalid city ID' });
      return;
    }

    const city = await City.findById(id);
    if (!city) {
      res.status(404).json({ success: false, message: 'City not found' });
      return;
    }

    const { redirectTo } = req.body || {};
    city.status = 'archived';
    if (!city.seo) {
      city.seo = { metaTitle: '', metaDescription: '', h1: '', keywords: [], indexingState: 'archived' };
    }
    city.seo.indexingState = 'archived';
    city.seo.robots = 'noindex, nofollow';
    await city.save();

    await CourseCityMapping.updateMany(
      { cityId: city._id },
      {
        $set: {
          status: 'archived',
          'seo.indexingState': 'archived',
          'seo.robots': 'noindex, nofollow',
        },
      }
    );

    if (redirectTo && typeof redirectTo === 'string' && redirectTo.trim().startsWith('/')) {
      const target = redirectTo.trim();
      await Redirect.findOneAndUpdate(
        { fromPath: `/${city.slug}` },
        {
          $set: {
            fromPath: `/${city.slug}`,
            toPath: target,
            statusCode: 301,
            isActive: true,
            note: `Auto-created when archiving city ${city.name}`,
          },
        },
        { upsert: true, new: true }
      );
      invalidateFrontendRedirectCache();
    }

    res.json({
      success: true,
      message: 'City and associated mappings archived cleanly.',
      data: city,
    });
  } catch (error) {
    next(error);
  }
};

export const adminDeleteCity = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = String(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ success: false, message: 'Invalid city ID' });
      return;
    }

    const activeMappings = await CourseCityMapping.countDocuments({
      cityId: id,
      status: 'published',
    });

    if (activeMappings > 0 && req.query.force !== 'true') {
      res.status(400).json({
        success: false,
        message: `This city has ${activeMappings} published course mapping(s). Use Archive instead of deleting to preserve URL equity, or unpublish mappings first.`,
      });
      return;
    }

    await Promise.all([
      CourseCityMapping.deleteMany({ cityId: id }),
      TrainingCentre.deleteMany({ cityId: id }),
      City.findByIdAndDelete(id),
    ]);

    res.json({ success: true, message: 'City and associated mappings removed.' });
  } catch (error) {
    next(error);
  }
};

export const adminGenerateCityPreviewToken = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = String(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ success: false, message: 'Invalid city ID' });
      return;
    }
    const city = await City.findById(id).select('_id slug name').lean();
    if (!city) {
      res.status(404).json({ success: false, message: 'City not found' });
      return;
    }

    const previewToken = signPreviewToken({
      resourceType: 'city',
      resourceId: String(city._id),
      cityId: String(city._id),
    });

    res.json({
      success: true,
      previewToken,
      previewUrl: `/${city.slug}?token=${previewToken}`,
    });
  } catch (error) {
    next(error);
  }
};

// ==================== TRAINING CENTRES ====================

export const adminListCentres = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const filter: Record<string, any> = {};
    if (req.query.cityId && mongoose.Types.ObjectId.isValid(String(req.query.cityId))) {
      filter.cityId = req.query.cityId;
    }
    const centres = await TrainingCentre.find(filter)
      .populate('cityId', 'name slug state offlineAvailable')
      .sort({ displayOrder: 1, name: 1 })
      .lean();
    res.json({ success: true, data: centres });
  } catch (error) {
    next(error);
  }
};

export const adminCreateCentre = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { cityId, name, addressLine } = req.body;
    if (!cityId || !mongoose.Types.ObjectId.isValid(String(cityId))) {
      res.status(400).json({ success: false, message: 'Valid cityId is required.' });
      return;
    }
    const city = await City.findById(cityId);
    if (!city) {
      res.status(404).json({ success: false, message: 'Referenced city not found.' });
      return;
    }
    if (isPlaceholderCentreField(name) || isPlaceholderCentreField(addressLine)) {
      res.status(400).json({
        success: false,
        message: 'Genuine physical centre name and street address are required (placeholders are rejected).',
      });
      return;
    }

    const baseSlug = normalizeSlug(req.body.slug || `${city.slug}-${name}`);
    const existingSlug = await TrainingCentre.findOne({ slug: baseSlug });
    const slug = existingSlug ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const centre = await TrainingCentre.create({ ...req.body, slug });
    res.status(201).json({ success: true, message: 'Training centre added successfully', data: centre });
  } catch (error) {
    next(error);
  }
};

export const adminUpdateCentre = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = String(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ success: false, message: 'Invalid centre ID' });
      return;
    }
    const existing = await TrainingCentre.findById(id);
    if (!existing) {
      res.status(404).json({ success: false, message: 'Training centre not found' });
      return;
    }

    const nextName = req.body.name !== undefined ? req.body.name : existing.name;
    const nextAddr = req.body.addressLine !== undefined ? req.body.addressLine : existing.addressLine;
    if (isPlaceholderCentreField(nextName) || isPlaceholderCentreField(nextAddr)) {
      res.status(400).json({
        success: false,
        message: 'Centre name and address must be genuine (placeholders are not permitted).',
      });
      return;
    }

    if (req.body.status === 'inactive') {
      const city = await City.findById(existing.cityId).lean();
      if (city && city.status === 'published' && city.offlineAvailable) {
        const otherActive = await TrainingCentre.countDocuments({
          cityId: existing.cityId,
          _id: { $ne: existing._id },
          status: 'active',
        });
        if (otherActive === 0) {
          res.status(400).json({
            success: false,
            message: `Cannot deactivate the last active physical centre for published offline city "${city.name}". Disable offline availability on ${city.name} first.`,
          });
          return;
        }
      }
    }

    const updated = await TrainingCentre.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    res.json({ success: true, message: 'Training centre updated', data: updated });
  } catch (error) {
    next(error);
  }
};

export const adminDeleteCentre = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = String(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ success: false, message: 'Invalid centre ID' });
      return;
    }
    const existing = await TrainingCentre.findById(id).lean();
    if (!existing) {
      res.status(404).json({ success: false, message: 'Training centre not found' });
      return;
    }

    const city = await City.findById(existing.cityId).lean();
    if (city && city.status === 'published' && city.offlineAvailable) {
      const otherActive = await TrainingCentre.countDocuments({
        cityId: existing.cityId,
        _id: { $ne: existing._id },
        status: 'active',
      });
      if (otherActive === 0) {
        res.status(400).json({
          success: false,
          message: `Cannot delete the only active centre for published offline city "${city.name}". Switch the city to online-only or add another centre first.`,
        });
        return;
      }
    }

    // Pull centre reference from course-city mappings
    await CourseCityMapping.updateMany({ centreIds: id }, { $pull: { centreIds: id } });
    await TrainingCentre.findByIdAndDelete(id);
    res.json({ success: true, message: 'Training centre removed.' });
  } catch (error) {
    next(error);
  }
};

// ==================== COURSE-CITY MAPPINGS ====================

export const adminListCourseCities = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const filter: Record<string, any> = {};
    if (req.query.courseId && mongoose.Types.ObjectId.isValid(String(req.query.courseId))) {
      filter.courseId = req.query.courseId;
    }
    if (req.query.cityId && mongoose.Types.ObjectId.isValid(String(req.query.cityId))) {
      filter.cityId = req.query.cityId;
    }

    const [mappings, allCentres] = await Promise.all([
      CourseCityMapping.find(filter)
        .populate('courseId', 'name slug status duration feesAndEmi overview')
        .populate('cityId')
        .populate('centreIds', 'name addressLine timings phone isHQ status cityId')
        .populate('batchIds', 'name timing days startDate campus mode status')
        .populate('localTrainerIds', 'name role experience')
        .populate('localReviewIds', 'name quote rating')
        .sort({ updatedAt: -1 })
        .lean(),
      TrainingCentre.find({ status: 'active' }).lean(),
    ]);

    const centresByCity = new Map<string, any[]>();
    for (const c of allCentres) {
      const k = String(c.cityId);
      if (!centresByCity.has(k)) centresByCity.set(k, []);
      centresByCity.get(k)!.push(c);
    }

    const enriched = mappings.map((m: any) => ({
      ...m,
      seoEligibility:
        m.courseId && m.cityId
          ? evaluateCourseCityEligibility({
              course: m.courseId,
              city: m.cityId,
              mapping: m,
              centres: centresByCity.get(String(m.cityId._id)) || [],
            })
          : null,
    }));

    res.json({ success: true, data: enriched });
  } catch (error) {
    next(error);
  }
};

async function validateMappingPayload(payload: any): Promise<{
  ok: boolean;
  message?: string;
  resolvedCentreIds?: any[];
  eligibility?: ReturnType<typeof evaluateCourseCityEligibility>;
}> {
  const { courseId, cityId, deliveryMode, offlineAvailable, onlineAvailable, centreIds } = payload;

  if (!courseId || !mongoose.Types.ObjectId.isValid(String(courseId))) {
    return { ok: false, message: 'Valid courseId is required.' };
  }
  if (!cityId || !mongoose.Types.ObjectId.isValid(String(cityId))) {
    return { ok: false, message: 'Valid cityId is required.' };
  }

  const [course, city, batchCheck, trainerCheck, reviewCheck] = await Promise.all([
    Course.findById(courseId).select('_id status name slug overview').lean(),
    City.findById(cityId).lean(),
    validateObjectIdRefs(payload.batchIds, Batch, 'batchIds'),
    validateObjectIdRefs(payload.localTrainerIds, Trainer, 'localTrainerIds'),
    validateObjectIdRefs(payload.localReviewIds, Review, 'localReviewIds'),
  ]);

  if (!course) return { ok: false, message: 'Referenced course not found.' };
  if (!city) return { ok: false, message: 'Referenced city not found.' };

  for (const check of [batchCheck, trainerCheck, reviewCheck]) {
    if (!check.ok) return { ok: false, message: check.message };
  }

  const wantsOffline =
    deliveryMode === 'offline' ||
    deliveryMode === 'hybrid' ||
    (deliveryMode === undefined && offlineAvailable === true);

  const wantsOnline =
    deliveryMode === 'online' ||
    deliveryMode === 'hybrid' ||
    (deliveryMode === undefined && onlineAvailable === true);

  if (!wantsOffline && !wantsOnline) {
    return { ok: false, message: 'At least one delivery mode (online or offline) must be enabled.' };
  }

  const cityActiveCentres = await TrainingCentre.find({
    cityId: city._id,
    status: 'active',
  }).lean();

  let resolvedCentreIds: any[] = [];
  if (wantsOffline) {
    if (!city.offlineAvailable) {
      return {
        ok: false,
        message: `${city.name} is configured as online-only. Enable offline availability on the city and add a physical centre before enabling classroom/hybrid delivery.`,
      };
    }

    if (cityActiveCentres.length === 0) {
      return {
        ok: false,
        message: `Offline/Hybrid delivery in ${city.name} requires at least one genuine active training centre in ${city.name}.`,
      };
    }

    const requestedIds = Array.isArray(centreIds)
      ? Array.from(new Set(centreIds.map((c: any) => String(c?._id || c || '').trim()).filter(Boolean)))
      : [];

    if (requestedIds.length > 0) {
      const invalidFormat = requestedIds.filter((cid) => !mongoose.Types.ObjectId.isValid(cid));
      if (invalidFormat.length > 0) {
        return { ok: false, message: 'Invalid training centre ID provided.' };
      }
      const matched = cityActiveCentres.filter((c) => requestedIds.includes(String(c._id)));
      if (matched.length !== requestedIds.length) {
        return {
          ok: false,
          message: `One or more selected centres do not belong to ${city.name} or are inactive.`,
        };
      }
      resolvedCentreIds = matched.map((c) => c._id);
    } else {
      resolvedCentreIds = cityActiveCentres.map((c) => c._id);
    }
  } else {
    resolvedCentreIds = [];
  }

  const candidateMapping = {
    ...payload,
    deliveryMode: deliveryMode || (wantsOffline && wantsOnline ? 'hybrid' : wantsOffline ? 'offline' : 'online'),
    offlineAvailable: wantsOffline,
    onlineAvailable: wantsOnline,
    centreIds: resolvedCentreIds,
  };

  const eligibility = evaluateCourseCityEligibility({
    course,
    city,
    mapping: candidateMapping,
    centres: cityActiveCentres,
  });

  if (candidateMapping.status === 'published') {
    if (!eligibility.canPublish) {
      return {
        ok: false,
        message: `Cannot publish course-city offering: ${eligibility.publishBlockers.join(' ')}`,
        eligibility,
      };
    }
    if (candidateMapping.seo?.indexingState === 'published_index' && !eligibility.canIndex) {
      return {
        ok: false,
        message: `Cannot mark offering as indexable: ${eligibility.indexBlockers.join(' ')}`,
        eligibility,
      };
    }
  }

  return { ok: true, resolvedCentreIds, eligibility };
}

export const adminCreateCourseCityMapping = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const check = await validateMappingPayload(req.body);
    if (!check.ok) {
      res.status(400).json({
        success: false,
        message: check.message,
        seoEligibility: check.eligibility,
      });
      return;
    }

    const existing = await CourseCityMapping.findOne({
      courseId: req.body.courseId,
      cityId: req.body.cityId,
    });
    if (existing) {
      res.status(409).json({
        success: false,
        message: 'This course is already mapped to the selected city. Edit the existing mapping instead.',
      });
      return;
    }

    const mapping = await CourseCityMapping.create({
      ...req.body,
      centreIds: check.resolvedCentreIds || [],
    });

    const populated = await CourseCityMapping.findById(mapping._id)
      .populate('courseId', 'name slug status duration overview')
      .populate('cityId')
      .populate('centreIds', 'name addressLine timings phone isHQ status cityId')
      .populate('batchIds', 'name timing days startDate campus mode status')
      .populate('localTrainerIds', 'name role experience')
      .populate('localReviewIds', 'name quote rating')
      .lean();

    const cityCentres = await TrainingCentre.find({
      cityId: mapping.cityId,
      status: 'active',
    }).lean();

    res.status(201).json({
      success: true,
      message: 'Course assigned to city successfully.',
      data: {
        ...populated,
        seoEligibility:
          populated && (populated as any).courseId && (populated as any).cityId
            ? evaluateCourseCityEligibility({
                course: (populated as any).courseId,
                city: (populated as any).cityId,
                mapping: populated,
                centres: cityCentres,
              })
            : null,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const adminBulkAssignCourseCities = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { courseId, cityIds, deliveryMode = 'online', status = 'draft', seo } = req.body || {};

    if (!courseId || !mongoose.Types.ObjectId.isValid(String(courseId))) {
      res.status(400).json({ success: false, message: 'Valid courseId is required.' });
      return;
    }
    if (!Array.isArray(cityIds) || cityIds.length === 0) {
      res.status(400).json({ success: false, message: 'At least one cityId is required.' });
      return;
    }

    const results: {
      created: any[];
      skipped: { cityId: string; reason: string }[];
      errors: { cityId: string; message: string }[];
    } = {
      created: [],
      skipped: [],
      errors: [],
    };

    for (const rawCityId of Array.from(new Set(cityIds.map(String)))) {
      const existing = await CourseCityMapping.findOne({ courseId, cityId: rawCityId }).lean();
      if (existing) {
        results.skipped.push({ cityId: rawCityId, reason: 'Mapping already exists.' });
        continue;
      }

      const payload = {
        courseId,
        cityId: rawCityId,
        deliveryMode,
        offlineAvailable: deliveryMode === 'offline' || deliveryMode === 'hybrid',
        onlineAvailable: deliveryMode === 'online' || deliveryMode === 'hybrid',
        status,
        seo: seo || { indexingState: status === 'published' ? 'published_noindex' : 'draft' },
      };

      const check = await validateMappingPayload(payload);
      if (!check.ok) {
        results.errors.push({ cityId: rawCityId, message: check.message || 'Validation failed' });
        continue;
      }

      const created = await CourseCityMapping.create({
        ...payload,
        centreIds: check.resolvedCentreIds || [],
      });
      results.created.push(created);
    }

    res.status(200).json({
      success: true,
      message: `Bulk assignment complete: ${results.created.length} created, ${results.skipped.length} skipped, ${results.errors.length} rejected.`,
      data: results,
    });
  } catch (error) {
    next(error);
  }
};

export const adminUpdateCourseCityMapping = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = String(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ success: false, message: 'Invalid mapping ID' });
      return;
    }

    const mapping = await CourseCityMapping.findById(id);
    if (!mapping) {
      res.status(404).json({ success: false, message: 'Course-city mapping not found' });
      return;
    }

    const existingObj = mapping.toObject();
    const merged = {
      ...existingObj,
      ...req.body,
      seo: {
        ...(existingObj.seo || {}),
        ...(req.body.seo || {}),
      },
      courseId: String(mapping.courseId),
      cityId: String(mapping.cityId),
    };

    const check = await validateMappingPayload(merged);
    if (!check.ok) {
      res.status(400).json({
        success: false,
        message: check.message,
        seoEligibility: check.eligibility,
      });
      return;
    }

    Object.assign(mapping, req.body);
    mapping.centreIds = check.resolvedCentreIds || [];
    await mapping.save();

    const populated = await CourseCityMapping.findById(mapping._id)
      .populate('courseId', 'name slug status duration overview')
      .populate('cityId')
      .populate('centreIds', 'name addressLine timings phone isHQ status cityId')
      .populate('batchIds', 'name timing days startDate campus mode status')
      .populate('localTrainerIds', 'name role experience')
      .populate('localReviewIds', 'name quote rating')
      .lean();

    const cityCentres = await TrainingCentre.find({
      cityId: mapping.cityId,
      status: 'active',
    }).lean();

    res.json({
      success: true,
      message: 'Course-city mapping updated successfully.',
      data: {
        ...populated,
        seoEligibility:
          populated && (populated as any).courseId && (populated as any).cityId
            ? evaluateCourseCityEligibility({
                course: (populated as any).courseId,
                city: (populated as any).cityId,
                mapping: populated,
                centres: cityCentres,
              })
            : null,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const adminArchiveCourseCityMapping = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = String(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ success: false, message: 'Invalid mapping ID' });
      return;
    }

    const mapping = await CourseCityMapping.findById(id)
      .populate('courseId', 'slug name')
      .populate('cityId', 'slug name');

    if (!mapping) {
      res.status(404).json({ success: false, message: 'Course-city mapping not found' });
      return;
    }

    mapping.status = 'archived';
    if (!mapping.seo) {
      mapping.seo = { keywords: [], indexingState: 'archived' };
    }
    mapping.seo.indexingState = 'archived';
    mapping.seo.robots = 'noindex, nofollow';
    await mapping.save();

    const { redirectTo } = req.body || {};
    const citySlug = (mapping.cityId as any)?.slug;
    const courseSlug = (mapping.courseId as any)?.slug;
    const fallbackTarget = courseSlug ? `/courses/${courseSlug}` : '/';
    const finalTarget =
      redirectTo && typeof redirectTo === 'string' && redirectTo.trim().startsWith('/')
        ? redirectTo.trim()
        : fallbackTarget;

    if (citySlug && courseSlug) {
      await Redirect.findOneAndUpdate(
        { fromPath: `/${citySlug}/${courseSlug}` },
        {
          $set: {
            fromPath: `/${citySlug}/${courseSlug}`,
            toPath: finalTarget,
            statusCode: 301,
            isActive: true,
            note: `Auto-created when archiving ${citySlug}/${courseSlug}`,
          },
        },
        { upsert: true, new: true }
      );
      invalidateFrontendRedirectCache();
    }

    res.json({
      success: true,
      message: 'Course-city mapping archived and 301 redirect registered.',
      data: mapping,
    });
  } catch (error) {
    next(error);
  }
};

export const adminGenerateCourseCityPreviewToken = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = String(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ success: false, message: 'Invalid mapping ID' });
      return;
    }

    const mapping = await CourseCityMapping.findById(id)
      .populate('cityId', 'slug name')
      .populate('courseId', 'slug name')
      .lean();

    if (!mapping || !(mapping as any).cityId || !(mapping as any).courseId) {
      res.status(404).json({ success: false, message: 'Course-city mapping not found' });
      return;
    }

    const previewToken = signPreviewToken({
      resourceType: 'course_city',
      resourceId: String(mapping._id),
      courseId: String((mapping as any).courseId._id),
      cityId: String((mapping as any).cityId._id),
    });

    res.json({
      success: true,
      previewToken,
      previewUrl: `/${(mapping as any).cityId.slug}/${(mapping as any).courseId.slug}?token=${previewToken}`,
    });
  } catch (error) {
    next(error);
  }
};

export const adminDeleteCourseCityMapping = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = String(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ success: false, message: 'Invalid mapping ID' });
      return;
    }
    const existing = await CourseCityMapping.findById(id).lean();
    if (existing && existing.status === 'published' && req.query.force !== 'true') {
      res.status(400).json({
        success: false,
        message: 'Published mappings should be archived with a redirect rather than hard-deleted (or pass ?force=true).',
      });
      return;
    }
    await CourseCityMapping.findByIdAndDelete(id);
    res.json({ success: true, message: 'Course-city mapping removed.' });
  } catch (error) {
    next(error);
  }
};

// ==================== REDIRECTS ====================

export const adminListRedirects = async (
  _req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const redirects = await Redirect.find().sort({ createdAt: -1 }).lean();
    res.json({ success: true, data: redirects });
  } catch (error) {
    next(error);
  }
};

export const adminCreateRedirect = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { fromPath, toPath, statusCode } = req.body;
    if (!fromPath) {
      res.status(400).json({ success: false, message: 'Source path (fromPath) is required.' });
      return;
    }
    if (Number(statusCode) !== 410 && !toPath) {
      res.status(400).json({
        success: false,
        message: 'Destination path (toPath) is required for 301/302 redirects.',
      });
      return;
    }
    const created = await Redirect.create(req.body);
    invalidateFrontendRedirectCache();
    res.status(201).json({ success: true, message: 'Redirect rule created', data: created });
  } catch (error: any) {
    if (error?.code === 11000) {
      res.status(409).json({ success: false, message: 'A redirect for this source path already exists.' });
      return;
    }
    next(error);
  }
};

export const adminUpdateRedirect = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = String(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ success: false, message: 'Invalid redirect ID' });
      return;
    }
    const doc = await Redirect.findById(id);
    if (!doc) {
      res.status(404).json({ success: false, message: 'Redirect not found' });
      return;
    }
    Object.assign(doc, req.body);
    await doc.save();
    invalidateFrontendRedirectCache();
    res.json({ success: true, message: 'Redirect updated', data: doc });
  } catch (error) {
    next(error);
  }
};

export const adminDeleteRedirect = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const id = String(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(400).json({ success: false, message: 'Invalid redirect ID' });
      return;
    }
    await Redirect.findByIdAndDelete(id);
    invalidateFrontendRedirectCache();
    res.json({ success: true, message: 'Redirect deleted' });
  } catch (error) {
    next(error);
  }
};
