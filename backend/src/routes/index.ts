import { Router } from 'express';
import healthRoutes from './healthRoutes.js';
import v1Router from './v1/index.js';

const apiRouter = Router();

// /api/health
apiRouter.use('/health', healthRoutes);

// /api/v1
apiRouter.use('/v1', v1Router);

export default apiRouter;
