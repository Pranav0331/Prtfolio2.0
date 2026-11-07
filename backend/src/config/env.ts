import dotenv from 'dotenv';

dotenv.config();

export interface EnvironmentConfig {
  port: number;
  nodeEnv: string;
  corsOrigins: string[];
  mongoUri?: string;
}

const parseCorsOrigins = (rawOrigins?: string): string[] => {
  if (!rawOrigins || rawOrigins.trim() === '') {
    return ['http://localhost:5173'];
  }
  return rawOrigins.split(',').map((origin) => origin.trim()).filter(Boolean);
};

export const config: EnvironmentConfig = {
  port: parseInt(process.env.PORT || '5001', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigins: parseCorsOrigins(process.env.CORS_ORIGIN),
  mongoUri: process.env.MONGODB_URI,
};

export default config;

