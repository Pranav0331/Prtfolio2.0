import { Router } from 'express';
import healthRoutes from '../healthRoutes.js';
import contactRoutes from './contactRoutes.js';

const v1Router = Router();

// Version 1 Health route (/api/v1/health)
v1Router.use('/health', healthRoutes);

// Version 1 Contact route (/api/v1/contact)
v1Router.use('/contact', contactRoutes);

export default v1Router;
