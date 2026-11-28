import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  PORT: z.string().default('5001').transform((val) => parseInt(val, 10)),
  MONGODB_URI: z.string().default('mongodb://localhost:27017/programmers_point'),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  CORS_ORIGIN: z.string().default('http://localhost:3000'),
  SITE_URL: z.string().default('https://programmerspoint.in'),
  FRONTEND_URL: z.string().default('http://localhost:3000'),
  INTERNAL_REVALIDATE_SECRET: z.string().default('pp_internal_revalidate_secret_2026'),
  EMAIL_FROM: z.string().default('Programmers Point Leads <leads@programmerspoint.in>'),
  NOTIFICATION_EMAIL: z.string().default('info@programmerspoint.in'),
  SMTP_HOST: z.string().default(''),
  SMTP_PORT: z.string().default('587').transform((val) => parseInt(val, 10)),
  SMTP_USER: z.string().default(''),
  SMTP_PASS: z.string().default(''),
  SMTP_SECURE: z.string().default('false').transform((val) => val === 'true'),
  JWT_SECRET: z.string().default('programmers_point_jwt_secret_2026_super_secure_key_indore'),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error('❌ Invalid environment variables:', parsedEnv.error.format());
  process.exit(1);
}

export const ENV = parsedEnv.data;
