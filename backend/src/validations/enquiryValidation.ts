import { z } from 'zod';

export const createEnquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name cannot exceed 100 characters'),
  mobile: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit Indian mobile number (e.g. 9876543210)'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address')
    .optional()
    .or(z.literal('')),
  course: z
    .string()
    .trim()
    .min(2, 'Please select a course'),
  intention: z
    .enum(['demo', 'fees', 'counselling', 'corporate', 'general', 'syllabus'])
    .default('demo'),
  learningMode: z
    .enum(['classroom', 'online', 'hybrid'])
    .default('classroom'),
  graduationYear: z.string().trim().optional().or(z.literal('')),
  landingPage: z.string().trim().optional().or(z.literal('')),
  sourceUrl: z.string().trim().optional().or(z.literal('')),
  courseId: z.string().trim().optional().or(z.literal('')),
  cityId: z.string().trim().optional().or(z.literal('')),
  courseCityMappingId: z.string().trim().optional().or(z.literal('')),
  trainingCentreId: z.string().trim().optional().or(z.literal('')),
  deliveryMode: z.string().trim().optional().or(z.literal('')),
  utmSource: z.string().trim().optional().or(z.literal('')),
  utmMedium: z.string().trim().optional().or(z.literal('')),
  utmCampaign: z.string().trim().optional().or(z.literal('')),
  honeypot: z.string().optional(),
});

export type CreateEnquiryInput = z.infer<typeof createEnquirySchema>;
