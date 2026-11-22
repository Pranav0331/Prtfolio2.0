import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import config from './config/env.js';
import apiRouter from './routes/index.js';
import healthRoutes from './routes/healthRoutes.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

// 1. Security HTTP Headers via Helmet
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

// 2. CORS configuration driven by environment variables
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (such as curl, mobile apps, or local scripts)
      if (!origin) return callback(null, true);

      if (config.corsOrigins.includes('*') || config.corsOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// 3. Request Logging via Morgan
const morganFormat = config.nodeEnv === 'production' ? 'combined' : 'dev';
app.use(
  morgan(morganFormat, {
    skip: (req) => req.url === '/api/health' && config.nodeEnv === 'test',
  })
);

// 4. Rate Limiting for API Endpoints
const apiLimiter = rateLimit({
  windowMs: config.rateLimitWindowMs,
  max: config.rateLimitMax,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again after 15 minutes.',
    error: {
      message: 'Too many requests from this IP, please try again after 15 minutes.',
      statusCode: 429,
    },
    timestamp: new Date().toISOString(),
  },
  skip: (req) => req.path === '/api/health' || req.path === '/health',
});

app.use('/api', apiLimiter);

// 5. Strict Request Payload Limits (Mitigate Denial-of-Service and oversized payloads)
app.use(express.json({ limit: '50kb' }));
app.use(express.urlencoded({ extended: true, limit: '50kb' }));

// 6. Direct Root Health Check Alias
app.use('/health', healthRoutes);

// 7. Versioned API Routes (/api/health, /api/v1)
app.use('/api', apiRouter);

// 8. 404 Route Not Found Handler
app.use(notFoundHandler);

// 9. Centralized Error Handling Middleware
app.use(errorHandler);

export default app;

