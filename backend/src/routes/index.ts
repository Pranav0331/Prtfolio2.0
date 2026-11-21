import { Router } from 'express';
import healthRoutes from './healthRoutes.js';
import v1Router from './v1/index.js';
import contactRoutes from './v1/contactRoutes.js';

const apiRouter = Router();

// /api/health
apiRouter.use('/health', healthRoutes);

// Direct /api/contact alias mapping to contact routes
apiRouter.use('/contact', contactRoutes);

// /api/v1
apiRouter.use('/v1', v1Router);

export default apiRouter;
