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
import {
  adminListCities,
  adminGetCityById,
  adminCreateCity,
  adminUpdateCity,
  adminArchiveCity,
  adminDeleteCity,
  adminGenerateCityPreviewToken,
  adminListCentres,
  adminCreateCentre,
  adminUpdateCentre,
  adminDeleteCentre,
  adminListCourseCities,
  adminCreateCourseCityMapping,
  adminBulkAssignCourseCities,
  adminUpdateCourseCityMapping,
  adminArchiveCourseCityMapping,
  adminDeleteCourseCityMapping,
  adminGenerateCourseCityPreviewToken,
  adminListRedirects,
  adminCreateRedirect,
  adminUpdateRedirect,
  adminDeleteRedirect,
} from '../controllers/adminMultiCityController.js';
import {
  getPublicCities,
  getPublicCityBySlug,
  getPublicCourseCityDetail,
  getPublicSitemapData,
  getPublicActiveRedirects,
  checkPublicRedirect,
} from '../controllers/publicMultiCityController.js';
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

// ==================== PUBLIC MULTI-CITY SEO ====================
router.get('/cities', getPublicCities);
router.get('/cities/:citySlug', getPublicCityBySlug);
router.get('/cities/:citySlug/courses/:courseSlug', getPublicCourseCityDetail);
router.get('/seo/sitemap-data', getPublicSitemapData);
router.get('/redirects/active', getPublicActiveRedirects);
router.get('/redirects/check', checkPublicRedirect);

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

// ==================== ADMIN MULTI-CITY SEO MANAGEMENT ====================
// Cities
router.get('/admin/cities', authenticate, requireAdmin, adminListCities);
router.post('/admin/cities', authenticate, requireAdmin, adminCreateCity);
router.get('/admin/cities/:id', authenticate, requireAdmin, adminGetCityById);
router.put('/admin/cities/:id', authenticate, requireAdmin, adminUpdateCity);
router.patch('/admin/cities/:id/archive', authenticate, requireAdmin, adminArchiveCity);
router.delete('/admin/cities/:id', authenticate, requireAdmin, adminDeleteCity);
router.post('/admin/cities/:id/preview-token', authenticate, requireAdmin, adminGenerateCityPreviewToken);

// Training Centres
router.get('/admin/centres', authenticate, requireAdmin, adminListCentres);
router.post('/admin/centres', authenticate, requireAdmin, adminCreateCentre);
router.put('/admin/centres/:id', authenticate, requireAdmin, adminUpdateCentre);
router.delete('/admin/centres/:id', authenticate, requireAdmin, adminDeleteCentre);

// Course-City Mappings
router.get('/admin/course-cities', authenticate, requireAdmin, adminListCourseCities);
router.post('/admin/course-cities/bulk', authenticate, requireAdmin, adminBulkAssignCourseCities);
router.post('/admin/course-cities', authenticate, requireAdmin, adminCreateCourseCityMapping);
router.put('/admin/course-cities/:id', authenticate, requireAdmin, adminUpdateCourseCityMapping);
router.patch('/admin/course-cities/:id/archive', authenticate, requireAdmin, adminArchiveCourseCityMapping);
router.delete('/admin/course-cities/:id', authenticate, requireAdmin, adminDeleteCourseCityMapping);
router.post('/admin/course-cities/:id/preview-token', authenticate, requireAdmin, adminGenerateCourseCityPreviewToken);

// SEO Redirects
router.get('/admin/redirects', authenticate, requireAdmin, adminListRedirects);
router.post('/admin/redirects', authenticate, requireAdmin, adminCreateRedirect);
router.put('/admin/redirects/:id', authenticate, requireAdmin, adminUpdateRedirect);
router.delete('/admin/redirects/:id', authenticate, requireAdmin, adminDeleteRedirect);

export default router;
