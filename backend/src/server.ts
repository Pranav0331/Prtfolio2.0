import type { Server } from 'node:http';
import app from './app.js';
import config from './config/env.js';
import logger from './utils/logger.js';

let server: Server | null = null;

// Start HTTP server unless running in a test suite
if (config.nodeEnv !== 'test') {
  server = app.listen(config.port, () => {
    logger.info(`Portfolio backend running in [${config.nodeEnv}] mode`);
    logger.info(`Listening on http://localhost:${config.port}`);
    logger.info(`Health check available at http://localhost:${config.port}/api/health`);
    logger.info(`Allowed CORS origins: ${config.corsOrigins.join(', ')}`);
  });
}

// Graceful Shutdown Handling
const handleGracefulShutdown = (signal: string): void => {
  logger.info(`Received ${signal}. Initiating graceful shutdown...`);

  if (server) {
    server.close((err) => {
      if (err) {
        logger.error('Error occurred during server close:', err);
        process.exit(1);
      }
      logger.info('HTTP server closed cleanly.');
      process.exit(0);
    });

    // Force exit if graceful cleanup exceeds timeout
    setTimeout(() => {
      logger.error('Shutdown timeout exceeded (10s). Forcing termination.');
      process.exit(1);
    }, 10000).unref();
  } else {
    process.exit(0);
  }
};

process.on('SIGTERM', () => handleGracefulShutdown('SIGTERM'));
process.on('SIGINT', () => handleGracefulShutdown('SIGINT'));

export { server, app };
export default app;
