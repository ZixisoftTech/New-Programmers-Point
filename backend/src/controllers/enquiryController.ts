import { Request, Response, NextFunction } from 'express';
import { createEnquiryRecord } from '../services/enquiryService.js';
import { Enquiry } from '../models/Enquiry.js';

export const handleCreateEnquiry = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const ipAddress =
      (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() || req.socket.remoteAddress;
    const userAgent = req.headers['user-agent'];

    const result = await createEnquiryRecord(req.body, { ipAddress, userAgent });

    res.status(result.isDuplicate ? 200 : 201).json({
      success: true,
      message: result.isDuplicate
        ? 'We already received your request for this course and our counselling team is assigned. We will contact you shortly!'
        : 'Thank you! Your enquiry has been received. Our senior career counsellor will call you shortly.',
      data: {
        leadId: result.enquiry.leadId,
        fullName: result.enquiry.fullName,
        course: result.enquiry.course,
        intention: result.enquiry.intention,
      },
    });
  } catch (error: any) {
    if (error.message === 'Spam submission detected') {
      res.status(400).json({ success: false, message: 'Invalid submission' });
      return;
    }
    next(error);
  }
};

export const handleGetEnquiries = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string, 10) || 1;
    const limit = parseInt(req.query.limit as string, 10) || 20;
    const skip = (page - 1) * limit;

    const filter: Record<string, any> = {};
    if (req.query.status) {
      filter.status = req.query.status;
    }
    if (req.query.course) {
      filter.course = req.query.course;
    }

    const [enquiries, total] = await Promise.all([
      Enquiry.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      Enquiry.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: enquiries,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};
