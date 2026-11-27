import express, { Express, Request, Response } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import path from 'path';
import { fileURLToPath } from 'url';
import { ENV } from './config/env.js';
import { apiLimiter } from './middlewares/rateLimiter.js';
import { errorHandler } from './middlewares/errorHandler.js';
import routes from './routes/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const createApp = (): Express => {
  const app = express();

  // 1. HTTP Security Headers with Helmet
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'", "'unsafe-inline'"],
          styleSrc: ["'self'", "'unsafe-inline'"],
          imgSrc: ["'self'", 'data:', 'https:', 'http://localhost:5001', 'http://localhost:3000'],
          connectSrc: ["'self'", ENV.CORS_ORIGIN, 'http://localhost:3000', 'http://127.0.0.1:3000'],
          fontSrc: ["'self'", 'https:', 'data:'],
          objectSrc: ["'none'"],
          upgradeInsecureRequests: [],
        },
      },
      crossOriginEmbedderPolicy: false,
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    })
  );

  // 2. Strict CORS
  const allowedOrigins = [
    ENV.CORS_ORIGIN,
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    'https://programmerspoint.in',
    'https://www.programmerspoint.in',
  ];

  app.use(
    cors({
      origin: (origin, callback) => {
        // Allow requests with no origin (e.g. mobile apps, curl, server-to-server)
        if (!origin || allowedOrigins.includes(origin)) {
          callback(null, true);
        } else {
          callback(new Error(`CORS blocked for origin: ${origin}`));
        }
      },
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
    })
  );

  // 3. Request Logging
  if (ENV.NODE_ENV !== 'test') {
    app.use(morgan(ENV.NODE_ENV === 'production' ? 'combined' : 'dev'));
  }

  // 4. Request Body Parsers (Increased to 50mb for rich CMS course payloads)
  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ extended: true, limit: '50mb' }));

  // Static uploads directory
  app.use('/uploads', express.static(path.join(__dirname, '../public/uploads')));

  // 5. Global API Rate Limiting
  app.use('/api', apiLimiter);

  // 6. Versioned API Routes
  app.use('/api/v1', routes);

  // Root health route
  app.get('/', (_req: Request, res: Response) => {
    res.json({
      service: 'Programmers Point Enterprise API Server',
      status: 'operational',
      version: '1.0.0',
    });
  });

  // 404 Route Handler
  app.use((_req: Request, res: Response) => {
    res.status(404).json({
      success: false,
      message: 'Resource or API endpoint not found',
    });
  });

  // Global Error Handler
  app.use(errorHandler);

  return app;
};
