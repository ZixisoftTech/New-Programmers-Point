import { Router } from 'express';
import { handleCreateEnquiry, handleGetEnquiries } from '../controllers/enquiryController.js';
import {
  handleGetCourses,
  handleGetCourseBySlug,
  handleGetCourseByIdForPreview,
} from '../controllers/courseController.js';
import { handleGetPlacements } from '../controllers/placementController.js';
import { handleGetPartners } from '../controllers/partnerController.js';
import { handleGetBlogs, handleGetBlogBySlug } from '../controllers/blogController.js';
import { handleLogin, handleGetMe } from '../controllers/authController.js';
import {
  handleAdminListCourses,
  handleAdminGetCourseById,
  handleAdminCreateCourse,
  handleAdminUpdateCourse,
  handleAdminDeleteCourse,
  handleAdminDuplicateCourse,
  handleAdminToggleStatus,
  handleAdminGeneratePreviewToken,
} from '../controllers/adminCourseController.js';
import {
  listCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  listTechnologies,
  createTechnology,
  updateTechnology,
  deleteTechnology,
  listTrainers,
  createTrainer,
  updateTrainer,
  deleteTrainer,
  listBatches,
  createBatch,
  updateBatch,
  deleteBatch,
  listReviews,
  createReview,
  updateReview,
  deleteReview,
  listPartners,
  createPartner,
  updatePartner,
  deletePartner,
  handleAdminUpload,
} from '../controllers/adminGlobalController.js';
import { validateBody } from '../middlewares/validateRequest.js';
import { createEnquirySchema } from '../validations/enquiryValidation.js';
import { leadEnquiryLimiter } from '../middlewares/rateLimiter.js';
import { authenticate, requireAdmin } from '../middlewares/auth.js';

const router = Router();

// ==================== HEALTH & UTILITY ====================
router.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'Programmers Point Enterprise Engine',
  });
});

// ==================== AUTHENTICATION ====================
router.post('/auth/login', handleLogin);
router.get('/auth/me', authenticate, handleGetMe);

// ==================== PUBLIC CRM & LEADS ====================
router.post(
  '/enquiries',
  leadEnquiryLimiter,
  validateBody(createEnquirySchema),
  handleCreateEnquiry
);
router.get('/enquiries', authenticate, requireAdmin, handleGetEnquiries);

// ==================== PUBLIC COURSES ====================
router.get('/courses', handleGetCourses);
router.get('/courses/preview/:id', handleGetCourseByIdForPreview);
router.get('/courses/:slug', handleGetCourseBySlug);

// ==================== OTHER PUBLIC DATA ====================
router.get('/categories', listCategories);
router.get('/placements', handleGetPlacements);
router.get('/partners', handleGetPartners);
router.get('/blogs', handleGetBlogs);
router.get('/blogs/:slug', handleGetBlogBySlug);

// ==================== ADMIN COURSE CMS ====================
router.get('/admin/courses', authenticate, requireAdmin, handleAdminListCourses);
router.post('/admin/courses', authenticate, requireAdmin, handleAdminCreateCourse);
router.get('/admin/courses/:id', authenticate, requireAdmin, handleAdminGetCourseById);
router.put('/admin/courses/:id', authenticate, requireAdmin, handleAdminUpdateCourse);
router.delete('/admin/courses/:id', authenticate, requireAdmin, handleAdminDeleteCourse);
router.post('/admin/courses/:id/duplicate', authenticate, requireAdmin, handleAdminDuplicateCourse);
router.patch('/admin/courses/:id/status', authenticate, requireAdmin, handleAdminToggleStatus);
router.post('/admin/courses/:id/preview-token', authenticate, requireAdmin, handleAdminGeneratePreviewToken);

// ==================== ADMIN GLOBAL MODULES ====================
// Uploads
router.post('/admin/upload', authenticate, requireAdmin, handleAdminUpload);

// Categories
router.get('/admin/categories', authenticate, requireAdmin, listCategories);
router.post('/admin/categories', authenticate, requireAdmin, createCategory);
router.put('/admin/categories/:id', authenticate, requireAdmin, updateCategory);
router.delete('/admin/categories/:id', authenticate, requireAdmin, deleteCategory);

// Technologies
router.get('/admin/technologies', authenticate, requireAdmin, listTechnologies);
router.post('/admin/technologies', authenticate, requireAdmin, createTechnology);
router.put('/admin/technologies/:id', authenticate, requireAdmin, updateTechnology);
router.delete('/admin/technologies/:id', authenticate, requireAdmin, deleteTechnology);

// Trainers
router.get('/admin/trainers', authenticate, requireAdmin, listTrainers);
router.post('/admin/trainers', authenticate, requireAdmin, createTrainer);
router.put('/admin/trainers/:id', authenticate, requireAdmin, updateTrainer);
router.delete('/admin/trainers/:id', authenticate, requireAdmin, deleteTrainer);

// Batches
router.get('/admin/batches', authenticate, requireAdmin, listBatches);
router.post('/admin/batches', authenticate, requireAdmin, createBatch);
router.put('/admin/batches/:id', authenticate, requireAdmin, updateBatch);
router.delete('/admin/batches/:id', authenticate, requireAdmin, deleteBatch);

// Reviews
router.get('/admin/reviews', authenticate, requireAdmin, listReviews);
router.post('/admin/reviews', authenticate, requireAdmin, createReview);
router.put('/admin/reviews/:id', authenticate, requireAdmin, updateReview);
router.delete('/admin/reviews/:id', authenticate, requireAdmin, deleteReview);

// Partners
router.get('/admin/partners', authenticate, requireAdmin, listPartners);
router.post('/admin/partners', authenticate, requireAdmin, createPartner);
router.put('/admin/partners/:id', authenticate, requireAdmin, updatePartner);
router.delete('/admin/partners/:id', authenticate, requireAdmin, deletePartner);

export default router;
