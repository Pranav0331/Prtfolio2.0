import express from 'express';
import cors from 'cors';
import config from './config/env.js';
import apiRouter from './routes/index.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

// CORS configuration dynamically driven by environment variables
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (e.g., mobile apps, curl, server-to-server)
      if (!origin) return callback(null, true);

      if (config.corsOrigins.includes('*') || config.corsOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  })
);

// Standard JSON body parsing
app.use(express.json());

// API Base Routes
app.use('/api', apiRouter);

// Fallback handlers
app.use(notFoundHandler);
app.use(errorHandler);

// Start server if not running inside test runner
if (process.env.NODE_ENV !== 'test') {
  app.listen(config.port, () => {
    // eslint-disable-next-line no-console
    console.log(`[server]: Portfolio backend listening on http://localhost:${config.port}`);
    // eslint-disable-next-line no-console
    console.log(`[server]: Health check endpoint available at http://localhost:${config.port}/api/health`);
  });
}

export default app;

