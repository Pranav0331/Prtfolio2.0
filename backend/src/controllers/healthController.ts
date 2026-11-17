import type { Request, Response } from 'express';
import config from '../config/env.js';

export interface HealthResponse {
  status: 'healthy' | 'degraded';
  message: string;
  timestamp: string;
  environment: string;
  uptime: number;
  service: string;
  version: string;
}

export const getHealth = (_req: Request, res: Response): void => {
  const payload: HealthResponse = {
    status: 'healthy',
    message: 'Portfolio backend API is operational',
    timestamp: new Date().toISOString(),
    environment: config.nodeEnv,
    uptime: Math.floor(process.uptime()),
    service: 'pranav-portfolio-backend',
    version: '1.0.0',
  };

  res.status(200).json(payload);
};
