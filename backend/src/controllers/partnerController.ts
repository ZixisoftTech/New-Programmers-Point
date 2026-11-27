import { Request, Response, NextFunction } from 'express';
import { Partner } from '../models/Partner.js';

export const handleGetPartners = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const partners = await Partner.find({ status: 'active' })
      .sort({ displayOrder: 1 })
      .lean();

    res.json({
      success: true,
      data: partners,
      count: partners.length,
    });
  } catch (error) {
    next(error);
  }
};
