import { Request, Response, NextFunction } from 'express';
import { Placement } from '../models/Placement.js';

export const handleGetPlacements = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const placements = await Placement.find({ status: 'active' })
      .sort({ displayOrder: 1, createdAt: -1 })
      .lean();

    res.json({
      success: true,
      data: placements,
      count: placements.length,
    });
  } catch (error) {
    next(error);
  }
};
