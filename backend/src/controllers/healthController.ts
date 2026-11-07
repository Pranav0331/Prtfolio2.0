import type { Request, Response } from 'express';
import config from '../config/env.js';

export interface HealthResponsePayload {
  success: boolean;
  message: string;
  data: {
    status: 'ok';
    service: string;
    timestamp: string;
    uptime: number;
    environment: string;
  };
}

export const getHealth = (_req: Request, res: Response): void => {
  const payload: HealthResponsePayload = {
    success: true,
    message: 'Backend server is healthy and operational',
    data: {
      status: 'ok',
      service: 'pranav-portfolio-backend',
      timestamp: new Date().toISOString(),
      uptime: Math.floor(process.uptime()),
      environment: config.nodeEnv,
    },
  };

  res.status(200).json(payload);
};

