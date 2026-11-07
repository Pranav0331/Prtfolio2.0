import { Router } from 'express';
import healthRoutes from './healthRoutes.js';

const apiRouter = Router();

// Mount Health Check Routes
apiRouter.use('/health', healthRoutes);

export default apiRouter;

