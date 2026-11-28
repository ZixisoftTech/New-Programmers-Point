import { Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import { City } from '../models/City.js';
import { TrainingCentre } from '../models/TrainingCentre.js';
import { CourseCityMapping } from '../models/CourseCityMapping.js';
import { Course } from '../models/Course.js';
import { Redirect } from '../models/Redirect.js';
import { AuthenticatedRequest } from '../middlewares/auth.js';
import { isReservedCitySlug, normalizeSlug } from '../constants/reservedSlugs.js';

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
        { $group: { _id: '$cityId', total: { $sum: 1 }, published: { $sum: { $cond: [{ $eq: ['$status', 'published'] }, 1, 0] } } } },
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
      return {
        ...city,
        centres: centreMap.get(id) || [],
        courseStats: countMap.get(id) || { total: 0, published: 0 },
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
        .populate('courseId', 'name slug status duration')
        .populate('centreIds', 'name addressLine')
        .lean(),
    ]);

    res.json({
      success: true,
      data: { ...city, centres, mappings },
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
    const body = req.body;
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

    const city = await City.create({ ...body, slug });
    res.status(201).json({ success: true, message: 'City created successfully', data: city });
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

    const body = req.body;
    if (body.slug) {
      const normalized = normalizeSlug(body.slug);
      if (isReservedCitySlug(normalized)) {
        res.status(400).json({
          success: false,
          message: `Slug "${normalized}" is a reserved application route.`,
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

    Object.assign(city, body);
    await city.save();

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

    res.json({ success: true, message: 'City updated successfully', data: city });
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
        message: `This city has ${activeMappings} published course mapping(s). Unpublish or archive them first, or archive this city instead.`,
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
    if (!name || !addressLine) {
      res.status(400).json({ success: false, message: 'Centre name and physical address are required.' });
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
    const updated = await TrainingCentre.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) {
      res.status(404).json({ success: false, message: 'Training centre not found' });
      return;
    }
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

    const mappings = await CourseCityMapping.find(filter)
      .populate('courseId', 'name slug status duration feesAndEmi')
      .populate('cityId', 'name slug state offlineAvailable onlineAvailable status')
      .populate('centreIds', 'name addressLine timings phone isHQ status')
      .populate('batchIds', 'name timing days startDate campus mode status')
      .populate('localTrainerIds', 'name role experience')
      .populate('localReviewIds', 'name quote rating')
      .sort({ updatedAt: -1 })
      .lean();

    res.json({ success: true, data: mappings });
  } catch (error) {
    next(error);
  }
};

async function validateMappingPayload(payload: any): Promise<{ ok: boolean; message?: string; resolvedCentreIds?: any[] }> {
  const { courseId, cityId, deliveryMode, offlineAvailable, onlineAvailable, centreIds } = payload;

  if (!courseId || !mongoose.Types.ObjectId.isValid(String(courseId))) {
    return { ok: false, message: 'Valid courseId is required.' };
  }
  if (!cityId || !mongoose.Types.ObjectId.isValid(String(cityId))) {
    return { ok: false, message: 'Valid cityId is required.' };
  }

  const [course, city] = await Promise.all([
    Course.findById(courseId).select('_id status name').lean(),
    City.findById(cityId).select('_id name offlineAvailable onlineAvailable status').lean(),
  ]);

  if (!course) return { ok: false, message: 'Referenced course not found.' };
  if (!city) return { ok: false, message: 'Referenced city not found.' };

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

  let resolvedCentreIds: any[] = Array.isArray(centreIds) ? centreIds.filter((c) => mongoose.Types.ObjectId.isValid(String(c))) : [];

  if (wantsOffline) {
    if (!city.offlineAvailable) {
      return {
        ok: false,
        message: `${city.name} is configured as online-only. Enable offline availability on the city and add a physical centre before enabling classroom/hybrid delivery.`,
      };
    }

    const activeCentresInCity = await TrainingCentre.find({
      cityId: city._id,
      status: 'active',
      ...(resolvedCentreIds.length > 0 ? { _id: { $in: resolvedCentreIds } } : {}),
    })
      .select('_id')
      .lean();

    if (activeCentresInCity.length === 0) {
      return {
        ok: false,
        message: `Offline/Hybrid delivery in ${city.name} requires at least one genuine active training centre in ${city.name}.`,
      };
    }

    if (resolvedCentreIds.length === 0) {
      resolvedCentreIds = activeCentresInCity.map((c) => c._id);
    } else {
      resolvedCentreIds = activeCentresInCity.map((c) => c._id);
    }
  } else {
    resolvedCentreIds = [];
  }

  return { ok: true, resolvedCentreIds };
}

export const adminCreateCourseCityMapping = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const check = await validateMappingPayload(req.body);
    if (!check.ok) {
      res.status(400).json({ success: false, message: check.message });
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
      .populate('courseId', 'name slug status duration')
      .populate('cityId', 'name slug state offlineAvailable onlineAvailable status')
      .populate('centreIds', 'name addressLine timings phone isHQ status')
      .populate('batchIds', 'name timing days startDate campus mode status')
      .populate('localTrainerIds', 'name role experience')
      .populate('localReviewIds', 'name quote rating')
      .lean();

    res.status(201).json({
      success: true,
      message: 'Course assigned to city successfully.',
      data: populated,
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

    const merged = {
      ...mapping.toObject(),
      ...req.body,
      courseId: String(mapping.courseId),
      cityId: String(mapping.cityId),
    };

    const check = await validateMappingPayload(merged);
    if (!check.ok) {
      res.status(400).json({ success: false, message: check.message });
      return;
    }

    Object.assign(mapping, req.body);
    mapping.centreIds = check.resolvedCentreIds || [];
    await mapping.save();

    const populated = await CourseCityMapping.findById(mapping._id)
      .populate('courseId', 'name slug status duration')
      .populate('cityId', 'name slug state offlineAvailable onlineAvailable status')
      .populate('centreIds', 'name addressLine timings phone isHQ status')
      .populate('batchIds', 'name timing days startDate campus mode status')
      .populate('localTrainerIds', 'name role experience')
      .populate('localReviewIds', 'name quote rating')
      .lean();

    res.json({
      success: true,
      message: 'Course-city mapping updated successfully.',
      data: populated,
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
      res.status(400).json({ success: false, message: 'Destination path (toPath) is required for 301/302 redirects.' });
      return;
    }
    const created = await Redirect.create(req.body);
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
    res.json({ success: true, message: 'Redirect deleted' });
  } catch (error) {
    next(error);
  }
};
