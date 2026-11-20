import type { Request, Response } from 'express';
import config from '../config/env.js';
import { getDatabaseHealthInfo, type DatabaseStatus } from '../config/database.js';

export interface HealthResponse {
  status: 'healthy' | 'degraded';
  message: string;
  timestamp: string;
  environment: string;
  database: {
    status: DatabaseStatus;
    connected: boolean;
    name?: string;
  };
  uptime: number;
  service: string;
  version: string;
}

export const getHealth = (_req: Request, res: Response): void => {
  const dbInfo = getDatabaseHealthInfo();
  const isHealthy = dbInfo.isHealthy;

  const payload: HealthResponse = {
    status: isHealthy ? 'healthy' : 'degraded',
    message: isHealthy
      ? 'Portfolio backend API is operational and connected to MongoDB Atlas'
      : `Portfolio backend API is operational (database: ${dbInfo.status})`,
    timestamp: new Date().toISOString(),
    environment: config.nodeEnv,
    database: {
      status: dbInfo.status,
      connected: dbInfo.isHealthy,
      name: dbInfo.name,
    },
    uptime: Math.floor(process.uptime()),
    service: 'pranav-portfolio-backend',
    version: '1.0.0',
  };

  const httpStatus = isHealthy ? 200 : 200; // 200 OK with degraded status payload
  res.status(httpStatus).json(payload);
};

export default getHealth;
