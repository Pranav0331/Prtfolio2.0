import { Router } from 'express';
import healthRoutes from '../healthRoutes.js';

const v1Router = Router();

// Version 1 Health route (/api/v1/health)
v1Router.use('/health', healthRoutes);

export default v1Router;

