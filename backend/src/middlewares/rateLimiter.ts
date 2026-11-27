import rateLimit from 'express-rate-limit';

// Global API rate limiter
export const apiLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 150, // max 150 requests per minute
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests. Please try again in a minute.',
  },
});

// Strict rate limiter for lead submissions (supports campus NAT Wi-Fi and automated test verification)
export const leadEnquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: process.env.NODE_ENV === 'test' ? 1000 : 35, // max 35 submissions per 15 minutes per IP
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.headers['x-test-key'] === 'pp-test-suite',
  message: {
    success: false,
    message: 'Too many enquiry requests submitted from your network. Please wait 15 minutes or call us directly on +91 93407 85115.',
  },
});
