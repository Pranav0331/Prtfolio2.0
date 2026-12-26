import type { Server } from 'node:http';
import app from './app.js';
import config from './config/env.js';
import { connectDatabase, disconnectDatabase } from './config/database.js';
import logger from './utils/logger.js';

let server: Server | null = null;

const startServer = async (): Promise<void> => {
  // 1. Start HTTP Server immediately (ensures fast port binding for Render & health probes)
  server = app.listen(config.port, () => {
    logger.info(`Portfolio backend running in [${config.nodeEnv}] mode`);
    logger.info(`Listening on http://localhost:${config.port}`);
    logger.info(`Health check available at http://localhost:${config.port}/api/health`);
    logger.info(`Allowed CORS origins: ${config.corsOrigins.join(', ')}`);
  });

  // 2. Establish MongoDB Atlas Connection
  const dbConnected = await connectDatabase();
  if (!dbConnected) {
    if (config.mongoUri) {
      logger.warn('Initial MongoDB connection could not be established. Server running in degraded mode.');
    } else {
      logger.info('Running without MONGODB_URI. Database features remain offline.');
    }
  }
};

const isServerlessRuntime = Boolean(process.env.VERCEL);

// Bootstrap standalone HTTP server for local development / Render (skipped on Vercel serverless runtime)
if (!isServerlessRuntime && config.nodeEnv !== 'test') {
  startServer().catch((err: unknown) => {
    logger.error('Failed to start server:', err);
    process.exit(1);
  });
}

// Graceful Shutdown Handling (HTTP server + MongoDB Atlas disconnection)
const handleGracefulShutdown = async (signal: string): Promise<void> => {
  logger.info(`Received ${signal}. Initiating graceful shutdown...`);

  // Force termination watchdog (10s)
  const forceTimer = setTimeout(() => {
    logger.error('Shutdown timeout exceeded (10s). Forcing termination.');
    process.exit(1);
  }, 10000);
  forceTimer.unref();

  try {
    if (server) {
      await new Promise<void>((resolve, reject) => {
        server?.close((err) => {
          if (err) return reject(err);
          logger.info('HTTP server closed cleanly.');
          resolve();
        });
      });
    }

    // Disconnect MongoDB Atlas cleanly
    await disconnectDatabase();

    clearTimeout(forceTimer);
    logger.info('Graceful shutdown completed successfully.');
    process.exit(0);
  } catch (err: unknown) {
    logger.error('Error occurred during graceful shutdown:', err);
    process.exit(1);
  }
};

if (!isServerlessRuntime) {
  process.on('SIGTERM', () => {
    handleGracefulShutdown('SIGTERM').catch(() => process.exit(1));
  });

  process.on('SIGINT', () => {
    handleGracefulShutdown('SIGINT').catch(() => process.exit(1));
  });
}

export { server, app };
export default app;
