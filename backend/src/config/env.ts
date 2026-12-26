import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

export interface EnvironmentConfig {
  port: number;
  nodeEnv: 'development' | 'production' | 'test';
  frontendUrl: string;
  corsOrigins: string[];
  rateLimitWindowMs: number;
  rateLimitMax: number;
  mongoUri?: string;
  databaseName: string;
  resendApiKey?: string;
  contactEmail: string;
  emailFrom: string;
}

const normalizeOrigin = (origin: string): string => origin.trim().replace(/\/+$/, '');

const parseCorsOrigins = (frontendUrl?: string, rawOrigins?: string): string[] => {
  const origins = new Set<string>();

  // Add default local frontend ports
  origins.add('http://localhost:5173');
  origins.add('http://127.0.0.1:5173');

  if (frontendUrl && frontendUrl.trim()) {
    frontendUrl.split(',').forEach((o) => {
      const normalized = normalizeOrigin(o);
      if (normalized) origins.add(normalized);
    });
  }

  if (rawOrigins && rawOrigins.trim()) {
    rawOrigins.split(',').forEach((o) => {
      const normalized = normalizeOrigin(o);
      if (normalized) origins.add(normalized);
    });
  }

  return Array.from(origins).filter(Boolean);
};

export const config: EnvironmentConfig = {
  port: parseInt(process.env.PORT || '5001', 10),
  nodeEnv: (process.env.NODE_ENV as 'development' | 'production' | 'test') || 'development',
  frontendUrl: normalizeOrigin(process.env.FRONTEND_URL || 'http://localhost:5173'),
  corsOrigins: parseCorsOrigins(process.env.FRONTEND_URL, process.env.CORS_ORIGIN),
  rateLimitWindowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10), // 15 minutes
  rateLimitMax: parseInt(process.env.RATE_LIMIT_MAX || '100', 10), // 100 requests per window
  mongoUri: process.env.MONGODB_URI?.trim() || undefined,
  databaseName: process.env.DATABASE_NAME?.trim() || 'portfolio',
  resendApiKey: process.env.RESEND_API_KEY?.trim() || undefined,
  contactEmail: process.env.CONTACT_EMAIL?.trim() || 'pranavmathur0331@gmail.com',
  emailFrom: process.env.EMAIL_FROM?.trim() || 'Portfolio <onboarding@resend.dev>',
};

export default config;
