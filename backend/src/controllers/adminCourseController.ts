import { Response, NextFunction } from 'express';
import { Course } from '../models/Course.js';
import { AuthenticatedRequest } from '../middlewares/auth.js';
import { signPreviewToken } from '../services/seoEligibilityService.js';

export const handleAdminListCourses = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { search, category, status, page = '1', limit = '20' } = req.query;

    const queryFilter: Record<string, any> = {};

    if (status && status !== 'all') {
      queryFilter.status = status;
    }

    if (category && category !== 'all') {
      queryFilter.category = category;
    }

    if (search) {
      const q = String(search).trim();
      queryFilter.$or = [
        { name: { $regex: q, $options: 'i' } },
        { slug: { $regex: q, $options: 'i' } },
        { tagline: { $regex: q, $options: 'i' } },
      ];
    }

    const pageNum = Math.max(1, parseInt(String(page), 10));
    const limitNum = Math.min(100, Math.max(1, parseInt(String(limit), 10)));
    const skip = (pageNum - 1) * limitNum;

    const [courses, total] = await Promise.all([
      Course.find(queryFilter)
        .select('name slug category duration level status isPopular rating reviewsCount totalStudents displayOrder updatedAt')
        .sort({ displayOrder: 1, updatedAt: -1 })
        .skip(skip)
        .limit(limitNum)
        .lean(),
      Course.countDocuments(queryFilter),
    ]);

    res.json({
      success: true,
      data: courses,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const handleAdminGetCourseById = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const course = await Course.findById(id)
      .populate('categoryId')
      .populate('technologyIds')
      .populate('trainerIds')
      .populate('batchIds')
      .populate('reviewIds')
      .populate('companyIds');

    if (!course) {
      res.status(404).json({
        success: false,
        message: 'Course not found',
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

export const handleAdminCreateCourse = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const body = req.body;

    // Check slug uniqueness
    if (!body.slug && body.name) {
      body.slug = body.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');
    }

    const existing = await Course.findOne({ slug: body.slug });
    if (existing) {
      body.slug = `${body.slug}-${Date.now().toString().slice(-4)}`;
    }

    const course = await Course.create(body);

    res.status(201).json({
      success: true,
      message: 'Course created successfully',
      data: course,
    });
  } catch (error) {
    next(error);
  }
};

export const handleAdminUpdateCourse = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // If slug is being changed, ensure uniqueness
    if (updateData.slug) {
      const existing = await Course.findOne({
        slug: updateData.slug,
        _id: { $ne: id },
      });
      if (existing) {
        res.status(400).json({
          success: false,
          message: 'A course with this slug already exists.',
        });
        return;
      }
    }

    const updatedCourse = await Course.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updatedCourse) {
      res.status(404).json({
        success: false,
        message: 'Course not found',
      });
      return;
    }

    res.json({
      success: true,
      message: 'Course updated successfully',
      data: updatedCourse,
    });
  } catch (error) {
    next(error);
  }
};

export const handleAdminDeleteCourse = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const deletedCourse = await Course.findByIdAndDelete(id);

    if (!deletedCourse) {
      res.status(404).json({
        success: false,
        message: 'Course not found',
      });
      return;
    }

    res.json({
      success: true,
      message: 'Course deleted permanently',
    });
  } catch (error) {
    next(error);
  }
};

export const handleAdminDuplicateCourse = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const original = await Course.findById(id).lean();

    if (!original) {
      res.status(404).json({
        success: false,
        message: 'Original course not found',
      });
      return;
    }

    const duplicateData = { ...original };
    delete (duplicateData as any)._id;
    delete (duplicateData as any).createdAt;
    delete (duplicateData as any).updatedAt;
    delete (duplicateData as any).__v;

    duplicateData.name = `${original.name} (Copy)`;
    duplicateData.slug = `${original.slug}-copy-${Date.now().toString().slice(-4)}`;
    duplicateData.status = 'draft';

    const duplicate = await Course.create(duplicateData);

    res.status(201).json({
      success: true,
      message: 'Course duplicated successfully as draft',
      data: duplicate,
    });
  } catch (error) {
    next(error);
  }
};

export const handleAdminToggleStatus = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['published', 'draft', 'archived'].includes(status)) {
      res.status(400).json({
        success: false,
        message: 'Status must be published, draft, or archived',
      });
      return;
    }

    const course = await Course.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!course) {
      res.status(404).json({
        success: false,
        message: 'Course not found',
      });
      return;
    }

    res.json({
      success: true,
      message: `Course status changed to ${status}`,
      data: {
        id: course._id,
        status: course.status,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const handleAdminGeneratePreviewToken = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const course = await Course.findById(id);

    if (!course) {
      res.status(404).json({
        success: false,
        message: 'Course not found',
      });
      return;
    }

    const previewToken = signPreviewToken({
      resourceType: 'course',
      resourceId: course._id.toString(),
      courseId: course._id.toString(),
    });

    res.json({
      success: true,
      previewToken,
      previewUrl: `/courses/preview/${course._id}?token=${previewToken}`,
    });
  } catch (error) {
    next(error);
  }
};
