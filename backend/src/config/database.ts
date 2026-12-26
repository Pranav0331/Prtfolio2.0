import mongoose from 'mongoose';
import config from './env.js';
import logger from '../utils/logger.js';

export type DatabaseStatus =
  | 'connected'
  | 'connecting'
  | 'disconnected'
  | 'disconnecting'
  | 'unconfigured';

export interface DatabaseHealthInfo {
  status: DatabaseStatus;
  isHealthy: boolean;
  name?: string;
  host?: string;
}

let activeConnectionPromise: Promise<boolean> | null = null;

/**
 * Returns human-readable status for Mongoose connection state.
 */
export const getDatabaseStatus = (): DatabaseStatus => {
  if (!config.mongoUri || !config.mongoUri.trim()) {
    return 'unconfigured';
  }

  switch (mongoose.connection.readyState) {
    case 1:
      return 'connected';
    case 2:
      return 'connecting';
    case 3:
      return 'disconnecting';
    case 0:
    default:
      return 'disconnected';
  }
};

/**
 * Returns sanitized database health info without credentials or sensitive data.
 */
export const getDatabaseHealthInfo = (): DatabaseHealthInfo => {
  const status = getDatabaseStatus();
  const isHealthy = status === 'connected';

  if (status === 'connected') {
    return {
      status,
      isHealthy,
      name: mongoose.connection.name || config.databaseName,
      host: mongoose.connection.host ? 'MongoDB Atlas Cluster' : undefined,
    };
  }

  return {
    status,
    isHealthy,
    name: config.databaseName,
  };
};

/**
 * Connects to MongoDB Atlas using Mongoose with connection promise caching,
 * serverless-safe pool limits, timeouts, and retry support.
 */
export const connectDatabase = async (maxRetries = 1): Promise<boolean> => {
  if (!config.mongoUri || !config.mongoUri.trim()) {
    logger.warn('MONGODB_URI is not set in environment. Running in disconnected/unconfigured mode.');
    return false;
  }

  // Reuse existing connected pool across warm serverless invocations
  if (mongoose.connection.readyState === 1) {
    return true;
  }

  // Deduplicate concurrent cold-start connection attempts to prevent race conditions
  if (activeConnectionPromise) {
    return activeConnectionPromise;
  }

  const mongoUri = config.mongoUri;
  activeConnectionPromise = (async (): Promise<boolean> => {
    let attempt = 0;
    while (attempt <= maxRetries) {
      attempt++;
      try {
        logger.info(`Connecting to MongoDB Atlas (attempt ${attempt}/${maxRetries + 1})...`);

        await mongoose.connect(mongoUri, {
          dbName: config.databaseName,
          maxPoolSize: 10,
          minPoolSize: 0,
          serverSelectionTimeoutMS: 5000,
          connectTimeoutMS: 10000,
          socketTimeoutMS: 45000,
        });

        logger.info(`MongoDB Atlas connected successfully to database: [${mongoose.connection.name || config.databaseName}]`);
        return true;
      } catch (error: unknown) {
        const errorMsg = error instanceof Error ? error.message : String(error);
        logger.error(`MongoDB connection attempt ${attempt} failed: ${errorMsg}`);

        if (attempt <= maxRetries) {
          const backoffMs = attempt * 1000;
          logger.info(`Retrying MongoDB connection in ${backoffMs}ms...`);
          await new Promise((resolve) => setTimeout(resolve, backoffMs));
        }
      }
    }

    logger.error('Could not establish initial MongoDB connection after multiple attempts.');
    return false;
  })().finally(() => {
    activeConnectionPromise = null;
  });

  return activeConnectionPromise;
};

/**
 * Fast, single-attempt serverless readiness check invoked before DB-dependent routes.
 */
export const ensureDatabaseConnection = async (): Promise<boolean> => {
  if (!config.mongoUri || !config.mongoUri.trim()) {
    return false;
  }
  if (mongoose.connection.readyState === 1) {
    return true;
  }
  return connectDatabase(0);
};

/**
 * Gracefully disconnects from MongoDB during application shutdown.
 */
export const disconnectDatabase = async (): Promise<void> => {
  activeConnectionPromise = null;
  if (mongoose.connection.readyState !== 0) {
    try {
      logger.info('Closing MongoDB Atlas connection...');
      await mongoose.connection.close();
      logger.info('MongoDB Atlas connection closed cleanly.');
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      logger.error(`Error during MongoDB disconnection: ${errorMsg}`);
    }
  }
};

// Listen for unexpected connection lifecycle events
mongoose.connection.on('disconnected', () => {
  activeConnectionPromise = null;
  logger.warn('MongoDB connection disconnected.');
});

mongoose.connection.on('error', (err) => {
  logger.error(`MongoDB connection runtime error: ${err.message}`);
});

export default {
  connectDatabase,
  ensureDatabaseConnection,
  disconnectDatabase,
  getDatabaseStatus,
  getDatabaseHealthInfo,
};
