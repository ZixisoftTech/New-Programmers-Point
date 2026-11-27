import { Request, Response, NextFunction } from 'express';
import { Blog } from '../models/Blog.js';

export const handleGetBlogs = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const blogs = await Blog.find({ status: 'published' })
      .sort({ createdAt: -1 })
      .lean();

    res.json({
      success: true,
      data: blogs,
      count: blogs.length,
    });
  } catch (error) {
    next(error);
  }
};

export const handleGetBlogBySlug = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { slug } = req.params;
    const blog = await Blog.findOne({ slug, status: 'published' }).lean();

    if (!blog) {
      res.status(404).json({ success: false, message: 'Article not found' });
      return;
    }

    res.json({
      success: true,
      data: blog,
    });
  } catch (error) {
    next(error);
  }
};
